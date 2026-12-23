# Listening and line fixes: A10, A11, A12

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
- A10: N018: exclamation mark; N029: exclamation mark; N030: exclamation mark; N042: exclamation mark; N046: exclamation mark; N047: exclamation mark; N048: a list read aloud (10 commas): put it on the card, say what the items share; N055: exclamation mark; N057: exclamation mark; N057: 'exact same'; N058: exclamation mark; N062: exclamation mark; N065: a list read aloud (8 commas): put it on the card, say what the items share; N094: 'exact same'
- A11: N021: a list read aloud (7 commas): put it on the card, say what the items share
- A12: N010: 'exact same'; N040: 'stop right here'; N047: 'exact match'; N049: 'exact same'; N064: 'exact match'; N076: exclamation mark; N077: a list read aloud (7 commas): put it on the card, say what the items share; N078: 'exact match'; N116: a list read aloud (13 commas): put it on the card, say what the items share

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

# A10

## Warm-up
N001 · At Gomti Bank's Lucknow branch, Credit Officer Dheeraj folds away the thousand-account tree from our last class.
N002 · Remember how cleanly that tree worked: sixty per cent Branch Desk at two per cent Non-Performing Assets, or NPAs, gave twelve bad loans, and forty per cent Direct Selling Agents, or DSAs, at five per cent gave twenty bad loans — so twenty divided by thirty-two showed that sixty-two point five per cent of bad loans came from external agents.
N003 · Today, Regional Credit Head Kalpana sends Branch Manager Alka a harder question on a brand-new retail loan product. In a strong economy the product earns ten lakh rupees, in a normal year it earns four lakh rupees, and in a downturn it loses six lakh rupees.
N004 · Alka looks across at Dheeraj and Operations Officer Farooq and asks the two questions every banker asks before launching anything new: what may the bank expect to earn on average, and how unsure is that outcome?
N005 · Pull a chair beside Alka's desk in Lucknow, and let us turn uncertain future outcomes into one expected figure and one clear measure of risk.
N006 · By the time we finish, you will classify random variables, verify any probability table, compute expected value, variance, and standard deviation on a basic calculator, and update both instantly when fees or charges shift every outcome.

## Discrete and Continuous Random Variables
N007 · Before touching a calculator, Alka names what we are measuring. Whenever a random outcome is turned into a real number — like rupees earned or number of cash-outs at an Automated Teller Machine, or ATM — statistics calls that numerical outcome a random variable, usually written as capital X.
N008 · Recall the steel drawer of loan files we opened in our very first two classes: some figures are counted in clean whole steps, while others are measured along a smooth scale.
N009 · A discrete random variable takes countable values — like zero, one, two, or three ATM cash-outs in a week, or the number of coins landing heads when you flip three coins. You can list its values one by one with clear gaps between them.
N010 · A continuous random variable can take any value — integer or fractional — anywhere inside a specified range, because it is obtained by measuring rather than counting. Examples in a bank include a customer's waiting time in minutes, a loan's interest yield, or the exact weight of a gold ornament.
N011 · Here is one crucial difference that shows up in exams: for a continuous random variable, the probability of hitting one single exact point — like waiting for exactly four point zero zero zero minutes — is zero. We measure continuous probabilities only over intervals, such as between three and five minutes.
N012 · Keep our first memory hook simple: Count it for discrete; measure it for continuous.
N013 · Let us check that distinction cleanly. Suppose a branch tracks two numbers every Friday: first, the number of bounced cheques in a day; second, the exact time in minutes taken to clear a housing loan file. Which one is discrete, and which one is continuous? (pause 7 s)
N014 · Bounced cheques per day is discrete because you count whole cheques — zero, one, two, and so on. Exact minutes to clear a loan is continuous because time is measured along a smooth range and can take any decimal value.

## Valid Probability Distributions and Finding the Missing Probability
N015 · Now Dheeraj writes Kalpana's three economic scenarios for Lucknow's new loan product onto the board as a small three-row table: strong year earns plus ten lakh rupees with probability zero point three zero; normal year earns plus four lakh rupees with probability zero point five zero; and downturn loses six lakh rupees — written as minus six — with a blank space where its probability should be.
N016 · A table that pairs every possible value of a discrete random variable with its probability is called a probability distribution, or Probability Mass Function, PMF for short.
N017 · Every valid discrete probability distribution must pass two checks. First, every single probability must sit between zero and one inclusive — never negative, never above one. Second, all the probabilities in the table must add up to exactly one.
N018 · Notice our second memory hook: Every table adds to one before you multiply. Always run that sum check first!
N019 · Let us find the missing probability for the downturn row on our basic calculator. Press zero point three zero, plus, zero point five zero, equals zero point eight zero. Now press one, minus, zero point eight zero, equals zero point two zero. So the downturn has a twenty per cent chance.
N020 · Your turn on the calculator. Farooq tracks weekly cash-outs at Lucknow's lobby ATM: zero cash-outs has probability zero point four zero, one cash-out has probability zero point three zero, two cash-outs has probability zero point two zero, and three cash-outs has a missing probability. What is the missing probability for three cash-outs? (pause 10 s)
N021 · Add the three given probabilities: zero point four zero plus zero point three zero plus zero point two zero equals zero point nine zero. Subtract from one: one minus zero point nine zero equals zero point one zero — a ten per cent chance of three cash-outs.
N022 · For Alka, checking that probabilities sum to one guarantees no economic scenario has been accidentally left out of the branch's risk model.
N022a · The same table can be read as a running total. Zero cash-outs, zero point four zero. One or fewer, zero point four zero plus zero point three zero, that is zero point seven zero. Two or fewer, zero point nine zero. Three or fewer, one.
N022b · This running total has its own name: the Cumulative Distribution Function, or CDF, written capital F of x. It answers the question "at most how many", and at the top value it always reaches one.
N022c · Three short names look alike in the options, so sort them now. PMF, probability mass function, is for things you count. It gives the chance of each exact value.
N022d · PDF, probability density function, is for things you measure. It is the height of the smooth curve. The height is not a chance. The area under the curve is the chance, and the whole area is one.
N022e · And CDF works for both. It is the running total up to a value. So for a measured thing, which one gives you a probability straight away: the PDF, or the CDF? (pause 5 s)
N022f · The CDF. With the PDF, you still have to find an area.
N022g · One smooth curve has come up as a sum: the exponential distribution. It is used for how long you wait, or how long a machine lasts. You need only the mean.
N022h · The chance that it lasts longer than a certain time is e to the power minus time over mean. For less than that time, take it away from one.
N022i · A bulb lasts one thousand hours on average. What is the chance that it fails before five hundred hours? The paper gives e to the power minus zero point five as zero point six zero six five. (pause 8 s)
N022j · Five hundred over one thousand is zero point five. One minus zero point six zero six five is zero point three nine three five. So about thirty-nine per cent, not fifty.

## Expected Value: The Probability-Weighted Long-Term Average
N023 · Now Dheeraj answers Alka's first big question: what profit can Gomti Bank expect on average from this new retail loan product?
N024 · Farooq tries a quick shortcut: "Ten plus four minus six is eight; divide by three scenarios and we get two point six seven lakh." Dheeraj stops him gently. That simple average treats all three scenarios as equally likely — thirty-three per cent each — when in reality a normal year happens half the time and a downturn happens only one-fifth of the time.
N025 · Instead, we calculate the Expected Value, written E of X, or the Greek letter mu. Expected value is the long-term average you would get if you repeated the same experiment over and over. To find it, multiply every outcome x by its own probability P of x, and add up those products.
N026 · Let us key Lucknow's three-row product table into our basic calculator, one row at a time, writing each running figure down so a left-to-right calculator never trips us up.
N027 · Row one, strong year: press ten, times, zero point three zero, equals three point zero. Jot down plus three point zero.
N028 · Row two, normal year: press four, times, zero point five zero, equals two point zero. Jot down plus two point zero.
N029 · Row three, downturn: watch the minus sign! The loss is minus six lakh. Press six, times, zero point two zero, equals one point two — and remember it is a loss, so jot down minus one point two.
N030 · Now combine the three jotted figures: press three point zero, plus, two point zero, minus, one point two, equals three point eight. The expected profit is plus three point eight lakh rupees!
N031 · Notice one thing: in any single year, the bank will never earn exactly three point eight lakh — it earns ten, earns four, or loses six. Three point eight lakh is the long-run probability-weighted average across many similar product cycles.
N032 · Your turn with a real banking question that has come up in past exams. A bank launches a promotional deposit scheme with a prize draw: there is a ten per cent chance of winning one lakh rupees — that is one hundred thousand rupees — and a ninety per cent chance of winning zero. What is the expected value of the prize payout? (pause 10 s)
N033 · Multiply each prize by its chance: one hundred thousand times zero point one zero equals ten thousand. Zero times zero point nine zero equals zero. Add them: ten thousand plus zero equals ten thousand rupees.
N034 · For a product manager, expected value immediately tells the bank how much promotional budget per customer that prize draw really costs on average.

## Variance and Standard Deviation Without an x-Squared Key
N035 · Alka nods at three point eight lakh, then asks her second question: "Three point eight lakh looks pleasant on paper, Dheeraj, but we could still lose six lakh in a downturn. How wide is the swing around that average?"
N036 · To measure that uncertainty, we compute the Variance and the Standard Deviation of our discrete random variable. Variance measures the probability-weighted average of the squared distances from the mean, and Standard Deviation is simply the square root of Variance — bringing the risk back into plain lakh rupees.
N037 · On a basic exam calculator that has no x-squared key, the cleanest shortcut is the two-piece formula: first find E of X squared by pressing x, times, x, times, P of x for each row and adding them up; then square your mean by pressing mu times mu; then subtract the squared mean from E of X squared.
N038 · Keep our third memory hook sharp: Square each x times p, then drop the mean squared.
N039 · Watch how smoothly Dheeraj works Lucknow's three-row product table on a basic calculator. Remember E of X is three point eight.
N040 · Step one: build E of X squared, row by row. Row one: press ten, times, ten, times, zero point three zero, equals thirty point zero. Jot down thirty point zero.
N041 · Row two: press four, times, four, times, zero point five zero, equals eight point zero. Jot down eight point zero.
N042 · Row three: remember that minus six times minus six is positive thirty-six! A squared number is never negative. Press six, times, six, times, zero point two zero, equals seven point two. Jot down seven point two.
N043 · Add the three jotted numbers: press thirty point zero, plus, eight point zero, plus, seven point two, equals forty-five point two. That is E of X squared.
N044 · Step two: square the mean. Press three point eight, times, three point eight, equals fourteen point four four. Jot down fourteen point four four.
N045 · Step three: subtract to get Variance. Press forty-five point two, minus, fourteen point four four, equals thirty point seven six.
N046 · Step four: take the square root for Standard Deviation. With thirty point seven six on screen, press the square-root key: you get five point five four six — about five point five five lakh rupees!
N047 · Look at what that number tells Alka immediately: expected profit is three point eight lakh, while the typical swing is five point five five lakh — bigger than the average profit itself! That is a high-volatility product that needs a tight credit cap before launch.
N048 · Now your turn on a four-row board table that closely mirrors a past exam sum. The table is up on the board: daily ATM outages X take the values zero, one, two, and three, with probabilities zero point two five, zero point one five, zero point two zero, and zero point four zero. First check they add to one, then find E of X, Variance, and Standard Deviation. Stop the video while you work through the four rows. (pause 15 s)
N049 · Let us walk every key press together. First check sum of probabilities: zero point two five plus zero point one five plus zero point two zero plus zero point four zero equals exactly one.
N050 · Next, E of X: zero times zero point two five is zero; one times zero point one five is zero point one five; two times zero point two zero is zero point four zero; three times zero point four zero is one point two zero. Add them: zero point one five plus zero point four zero plus one point two zero equals one point seven five outages per day.
N051 · Next, E of X squared: zero squared times zero point two five is zero; one times one times zero point one five is zero point one five; two times two times zero point two zero is zero point eight zero; three times three times zero point four zero is three point six zero. Add them: zero point one five plus zero point eight zero plus three point six zero equals four point five five.
N052 · Now square the mean: press one point seven five, times, one point seven five, equals three point zero six two five. Subtract: four point five five minus three point zero six two five equals one point four eight seven five. That is the Variance.
N053 · Finally, press the square-root key on one point four eight seven five: you get one point two one nine six — roughly one point two two outages. Notice how fast the basic calculator handled a four-row distribution with zero brackets and zero x-squared keys.
N053x · And if the paper gives you forty days and asks for the standard error too? Divide by the root of forty. One point two one nine six by six point three two four six is zero point one nine two eight.
N053a · Before we convert Lucknow's ATM outages into rupees, one small two-row table that past papers ask: a single trial with only two results, yes or no. Say a customer renews a deposit with probability zero point eight zero, and does not with probability zero point two zero. Write one for yes and zero for no.
N053b · The mean is one times zero point eight zero, that is zero point eight zero. One times one is still one, so E of X squared is also zero point eight zero. Take away zero point eight zero times zero point eight zero, which is zero point six four, and the variance is zero point one six.
N053c · Now multiply the two chances: zero point eight zero times zero point two zero is also zero point one six. That is the short way for one yes-or-no trial: variance is p times q, the chance of yes times the chance of no.
N053d · And one yes-or-no trial has a name in the papers: a Bernoulli trial.

## Linear Transformations: What Happens to Mean and Variance Under a + bX
N054 · Now Farooq brings in the rupee bill for those ATM outages. Every time Lucknow's ATM goes out of cash, the branch pays five hundred rupees in emergency cash-van charges, plus a fixed daily monitoring fee of two hundred rupees whether there is an outage or not. So total daily cost Y equals two hundred plus five hundred X.
N055 · Do we need to rebuild the entire four-row table from scratch in rupees? Not at all! Linear transformation rules update the mean, variance, and standard deviation in one quick step.
N056 · First, the mean follows both the fixed shift — two hundred here — and the multiplier — five hundred here. Expected daily cost equals two hundred plus five hundred times one point seven five. Press five hundred, times, one point seven five, equals eight hundred and seventy-five; plus two hundred equals one thousand and seventy-five rupees per day.
N057 · Now pause and think about spread! Adding a fixed two hundred rupee fee to every single day lifts Monday, Tuesday, and Wednesday by the exact same two hundred rupees. Did the gap between a busy day and a quiet day change by even one paisa? No!
N058 · That is why the constant a vanishes completely from Variance and Standard Deviation. Only the multiplier b affects spread: Standard Deviation gets multiplied by the absolute value of b, while Variance — because it is in squared units — gets multiplied by b squared!
N058a · Books change the letters. One writes a times X plus b, another writes a plus b times X. So do not learn the letter. The number that is added disappears. The number that multiplies X stays, and in variance it is squared.
N058b · And if you see such a table as a chart, the height of each bar is the probability of that value. All the heights together make one.
N059 · Keep our fourth memory hook close: Shift moves the mean alone; scale stretches the spread, and squares the variance.
N060 · Let us check Lucknow's daily cost spread. Standard deviation of outages X was one point two one nine six. Multiply by five hundred — ignoring the two hundred fixed fee: press five hundred, times, one point two one nine six, equals six hundred and nine point eight rupees.
N061 · Now try a past-exam favorite yourself — it takes three key presses. If the variance of a random variable X is three, what is the variance of four X plus two? (pause 10 s)
N062 · The constant plus two drops out completely. The multiplier four gets squared: four times four equals sixteen. Now multiply sixteen times three to get forty-eight. Never multiply three by four to get twelve, and never add two!
N063 · For Alka's budgeting sheet, linear transformations let her test new vendor fee structures instantly without re-running the entire branch outage model.

## Case Study: Subarnarekha Bank, Jamshedpur Branch
N064 · Now let us step out of Lucknow and test our full toolkit at a fresh branch. Meet Branch Manager Dipankar, Credit Officer Barnali, and Risk Analyst Pranjal at Subarnarekha Bank's Jamshedpur branch.
N065 · Jamshedpur has rolled out a Point of Sale, or POS, card-machine scheme for small merchants, and the board displays the branch's three-row daily service-ticket distribution. Daily service tickets X take the values zero, one, or two, with probabilities zero point two zero for zero tickets, zero point five zero for one ticket, and a missing value k for two tickets.
N066 · Each technician visit costs four hundred rupees per ticket, plus a fixed one hundred rupee daily software monitoring fee — so total daily cost C equals one hundred plus four hundred X. Let us work through five exam-style questions.
N067 · Question one. What must the missing probability k be for two daily tickets so that Barnali's table is a valid probability distribution? (pause 7 s)
N068 · Zero point two zero plus zero point five zero equals zero point seven zero. Subtract from one: one minus zero point seven zero equals zero point three zero. Do not mix it up with zero point seven zero, which is the sum of the first two rows rather than the remaining share.
N069 · Question two. Using the complete table on the board — zero at zero point two zero, one at zero point five zero, and two at zero point three zero — calculate the expected number of daily POS tickets, E of X. (pause 10 s)
N070 · Multiply each row: zero times zero point two zero is zero; one times zero point five zero is zero point five zero; two times zero point three zero is zero point six zero. Add them: zero plus zero point five zero plus zero point six zero equals one point one tickets per day. Many pick one point zero by taking a simple unweighted average of zero, one, and two.
N071 · Question three. Using E of X equal to one point one, calculate the variance and standard deviation of daily POS tickets X on your basic calculator. (pause 15 s)
N072 · First find E of X squared: zero times zero times zero point two zero is zero; one times one times zero point five zero is zero point five zero; two times two times zero point three zero is one point two zero. Add them: zero point five zero plus one point two zero equals one point seven zero.
N073 · Next square the mean: one point one times one point one equals one point two one. Subtract: one point seven zero minus one point two one equals zero point four nine for Variance. Press square root on zero point four nine: you get exactly zero point seven zero tickets for Standard Deviation. Watch out for zero point six zero, which comes from forgetting to square the mean one point one before subtracting.
N074 · Question four. Given Dipankar's daily cost formula C equals one hundred plus four hundred X, what is the expected daily POS support cost in rupees? (pause 10 s)
N075 · Multiply four hundred times one point one to get four hundred and forty, then add the fixed one hundred rupee software fee: five hundred and forty rupees per day. A common slip is stopping at four hundred and forty and forgetting the fixed fee.
N076 · Question five. Using Standard Deviation of X equal to zero point seven zero tickets and the same cost formula C equals one hundred plus four hundred X, what is the standard deviation of daily support cost in rupees? (pause 10 s)
N077 · The fixed one hundred rupee shift drops out completely. Multiply four hundred times zero point seven zero: two hundred and eighty rupees. The near miss is three hundred and eighty rupees, from mistakenly adding the fixed one hundred rupee fee onto the standard deviation.

## Rapid-Fire Past-Exam Round
N078 · Let us finish with six quick questions, in the style of past papers.
N079 · One. A list of all possible outcomes of a random variable together with their corresponding probability values is called what? (pause 5 s)
N080 · A probability distribution.
N081 · Two. Which of these three is not a continuous random variable: a loan interest rate, a customer's waiting time, or the number of coins landing heads when three coins are flipped? (pause 5 s)
N082 · The number of coins landing heads when three coins are flipped — that is countable, so it is a discrete random variable.
N083 · Three. The Normal distribution is the smooth bell curve of measured things, like exact waiting times. Is it an example of a discrete probability distribution or a continuous probability distribution? (pause 5 s)
N084 · A continuous probability distribution.
N085 · Four. For a continuous random variable such as exact borrower waiting time, what is the probability that X equals one exact single number, like five point zero zero zero minutes? (pause 5 s)
N086 · Zero — continuous probability is always measured over an interval, never at one single exact point.
N087 · Five. In a single loan trial, a borrower either pays the Equated Monthly Instalment, or EMI, on time with probability zero point nine zero, or defaults with probability zero point one zero. What is the variance of this single trial? (pause 7 s)
N088 · Multiply p times q: zero point nine zero times zero point one zero equals zero point zero nine.
N089 · Six. A question paper prints capital F of three. In words, which probability is it asking for? (pause 5 s)
N090 · The probability that X is three or less. Capital F is the cumulative function, the running total up to that value, not the chance of exactly three.

## Close
N091 · Before we close today's notebook, pause for a moment and recall the four core steps we used to judge any uncertain bank product today. (pause 8 s)
N092 · First, verify that all probabilities add to one; second, compute Expected Value by summing x times P of x; third, find Variance and Standard Deviation by summing x times x times P of x and subtracting the mean squared; and fourth, apply a plus b X linear rules whenever fixed fees or scaling change.
N093 · Try this one small habit at your desk this week: whenever a new deposit or loan pitch quotes an average return across optimistic, normal, and downturn scenarios, ask to see the probability weight on each row before trusting the headline number.
N094 · Today we finished with a single yes-or-no borrower EMI check; next class, Alka asks what happens when Lucknow runs that exact same yes-or-no check across ten independent loans in a row — moving straight into the Binomial and Poisson distributions.
N095 · Keep that weighted-average-and-spread habit open on your desk, and I will meet you in Lucknow when one yes-or-no check repeats ten times.

---

# A11

## Warm-up & The Two Counting Worlds
N001 · Keep your basic calculator beside your notebook, and let us count what repeats.
N002 · Last class ended with one yes-or-no trial: one borrower pays the EMI, or does not. We found that its variance is simply p times q, the chance of yes times the chance of no. Keep that p and q; today they carry the whole class.
N003 · Now Branch Manager Alka puts the exact follow-up question on the conference table: what happens when Gomti Bank repeats that same yes-or-no check across ten independent loans in a row?
N004 · Right beside Alka's loan batch sits a second counting problem from Operations Officer Farooq: unexpected breakdowns at the lobby ATM, averaging three breakdowns a day, with no fixed upper limit on how many could strike.
N005 · Those two branch problems introduce the two most tested discrete probability distributions in banking: the Binomial distribution for a fixed number of yes-or-no trials, and the Poisson distribution for rare independent events arriving over a fixed window of time or space.

## Part 1 · The Binomial Distribution: Conditions and Probability Formula
N006 · Let us start with Alka's fixed loan batch and set out the four conditions a Binomial setting must satisfy, remembered cleanly by the letters B, I, N, S.
N007 · B stands for Binary: every single trial has exactly two mutually exclusive outcomes—either success or failure, such as rejected or approved, default or paid on time.
N008 · I stands for Independent: the outcome of one loan file never changes the probability of the next loan file.
N009 · N stands for Number fixed: you know the exact count of trials n in advance—say five loans or ten loans—before you begin counting.
N010 · S stands for Same probability: the probability of success p stays constant on every single trial, and the probability of failure q is always one minus p.
N011 · Whenever all four BINS conditions hold, the probability of getting exactly r successes out of n trials equals n C r, multiplied by p raised to the power r, multiplied by q raised to the power n minus r.
N012 · Remember from our probability class that n C r counts how many ways r successes can land inside n slots, while p to the power r times q to the power n minus r gives the chance of each specific sequence.
N013 · Let us work Credit Officer Dheeraj's first small batch right now on a basic eight-function calculator with no power key and no brackets.
N014 · Suppose Dheeraj checks a fixed batch of five independent retail loans, where each loan has a ten per cent—zero point one zero—chance of defaulting, so q is zero point nine zero.
N015 · First, what is the probability that exactly two loans out of five default?
N016 · Step one: compute five C two—five times four divided by two equals ten. Jot down ten.
N017 · Step two: compute zero point one zero squared—press zero point one, times, zero point one, equals zero point zero one. Multiply by ten: your display shows zero point one. Jot that down.
N018 · Step three: compute zero point nine zero cubed—press zero point nine, times, zero point nine, times, zero point nine, equals zero point seven two nine.
N019 · Step four: multiply zero point one by zero point seven two nine—your display reads zero point zero seven two nine, or seven point two nine per cent.
N020 · Now watch how fast the complement rule handles the follow-up question often paired with this: what is the probability that at least one loan defaults?
N021 · Instead of adding one, two, three, four, and five defaults separately, compute zero defaults first: five C zero is one, zero point one to the zero is one, so P of zero is simply zero point nine to the fifth power.
N022 · On your basic calculator, multiply zero point nine by itself five times in a row, and the display reads zero point five nine zero four nine.
N023 · Subtract from one: press one, minus, zero point five nine zero four nine, equals zero point four zero nine five one—rounded to zero point four zero nine five.
N024 · One more slice from the same five-loan batch: what is the probability of at most one default, meaning X less than or equal to one?
N025 · Never forget zero. At most one always means zero defaults plus one default.
N026 · Compute P of one: five C one is five, times zero point one zero gives zero point five, times zero point nine to the fourth power—zero point six five six one—gives zero point three two eight zero five.
N027 · Add P of zero and P of one: zero point five nine zero four nine plus zero point three two eight zero five equals zero point nine one eight five four—or zero point nine one eight five.
N028 · Now pick up your basic calculator and try a four-loan batch yourself.
N029 · Out of four independent loans, each has a zero point two zero chance of late payment and a zero point eight zero chance of timely payment; pause the video and take a minute to find the probability of zero late loans, exactly one late loan, at least one late loan, and at most one late loan. (pause 15 s)
N030 · Check your display step by step: P of zero is zero point eight to the fourth power—zero point eight times zero point eight is zero point six four, times zero point six four gives zero point four zero nine six; so P of at least one is one minus zero point four zero nine six, equal to zero point five nine zero four.
N031 · For P of one, four times zero point two zero is zero point eight zero, times zero point eight cubed—zero point five one two—gives zero point four zero nine six; adding P of zero plus P of one gives zero point eight one nine two for at most one late loan.

## Part 2 · Binomial Mean, Variance, Standard Deviation, Reverse Sums, and Mode
N032 · Now let us return to Alka's full batch of ten retail loan applications, where each application independently has a twenty per cent—zero point two zero—rejection probability, so q is zero point eight zero.
N033 · You never need a giant probability table to find the average and spread of a Binomial count: Mean equals n times p, Variance equals n times p times q, and Standard Deviation equals the square root of n times p times q.
N034 · On Alka's ten-loan batch, press ten, times, zero point two, equals two point zero zero for the Mean; multiply two by zero point eight to get one point six zero for the Variance; then press the square-root key on one point six zero to get a Standard Deviation of one point two six four nine.
N035 · Here is the most asked rule of the Binomial distribution: because Variance equals Mean multiplied by q, and q is strictly less than one, in a Binomial distribution Variance is always strictly smaller than the Mean.
N036 · If an exam option claims a Binomial distribution has a Mean of five and a Variance of six, cross it out instantly—that is mathematically impossible.
N037 · That exact relationship—Variance equals Mean times q—unlocks a classic reverse exam problem: what if a question gives you only the Mean and the Variance, and asks you to recover q, p, and the sample size n?
N038 · Suppose Regional Credit Head Kalpana hands Dheeraj a Binomial summary showing a Mean of six and a Variance of four point two, and asks how many loans were in the batch.
N039 · Step one: divide Variance by Mean to isolate q—press four point two, divided by, six, equals zero point seven zero.
N040 · Step two: subtract q from one to find p—one minus zero point seven zero equals zero point three zero.
N041 · Step three: divide Mean by p to recover n—press six, divided by, zero point three zero, equals twenty loans.
N042 · Check it forward: twenty times zero point three zero is six, and six times zero point seven zero is four point two.
N043 · Your turn on the calculator: a Binomial distribution has a Mean of eight and a Variance of four point eight; find q, p, and n. (pause 15 s)
N044 · Divide four point eight by eight to get q equal to zero point six zero; subtract from one to get p equal to zero point four zero; divide eight by zero point four zero to get n equal to twenty—verify: twenty times zero point four is eight, times zero point six is four point eight.
N045 · Now a question that past exams like to ask: finding the Mode—the single most likely count of successes.
N046 · Compute the test number m equal to n plus one, multiplied by p.
N047 · Look at our first case, Alka's ten-loan batch with p equal to zero point two zero: ten plus one is eleven, times zero point two zero equals two point two—not an integer, so drop the decimal and keep only the whole number part: the unique mode is two.
N048 · Now take the famous past-exam trap: n equals eight and p equals zero point five zero. Eight plus one is nine, times zero point five zero equals four point five—never pick four point five as the mode. A discrete loan count cannot be four point five, so drop the decimal to get the unique mode of four.
N049 · Now take the second case, where m lands on an exact whole integer: suppose n equals eleven and p equals zero point two five. Eleven plus one is twelve, times zero point two five equals exactly three.
N050 · Whenever n plus one times p is an exact integer, the Binomial distribution is bimodal—two neighbouring counts tie for the peak, at m minus one and m, so here both two and three are modes with the same probability.
N051 · Keep that rule clear in one line: non-integer drops the decimal; exact integer keeps itself and one below.
N052 · Your turn right now: a Binomial batch has n equal to fourteen and p equal to zero point four zero; find its mode or modes. (pause 10 s)
N053 · Fourteen plus one is fifteen, times zero point four zero equals exactly six—an exact integer, so the distribution is bimodal with two modes, five and six.

## Part 3 · The Poisson Distribution: Rare Events, Scaling, and Approximation
N054 · Now turn from Alka's fixed loan batch to Operations Officer Farooq's lobby ATM log, where breakdowns arrive randomly through the day with no fixed cap n.
N055 · Whenever we count rare, independent events occurring at a constant average rate lambda inside a fixed interval of time or space—ATM breakdowns per day, helpdesk calls per hour, or printing errors per page—we use the Poisson distribution.
N056 · Notice the signature identity that separates Poisson from Binomial in one glance: in a Poisson distribution, Mean equals Variance equals lambda, and Standard Deviation equals the square root of lambda.
N057 · The Poisson probability formula for exactly x events is e raised to the power minus lambda, times lambda raised to the power x, all divided by x factorial.
N058 · And on a basic calculator, you do not even need factorials after P of zero: since P of zero equals e to the minus lambda, each new probability P of x equals the previous probability times lambda, divided by that new count x.
N059 · One quick warning about the letter e in this formula: e is not an error term—it is the mathematical constant approximately equal to two point seven one eight.
N060 · Usually the exam prints e to the minus lambda right inside the question, and if it ever omits it, you can still compute e to the minus lambda on a basic calculator by dividing one by two point seven one eight multiplied by itself lambda times.
N061 · Let us work Farooq's ATM log together: breakdowns average lambda equal to three per day, and we are given e to the minus three equal to zero point zero four nine eight; find the Standard Deviation, P of zero, P of two, and P of at most two breakdowns.
N062 · First, Standard Deviation is the square root of three—press three, press square root, and the display shows one point seven three two one. Next, P of zero is simply e to the minus three, which is zero point zero four nine eight.
N063 · Now use the recurrence shortcut on your calculator: with zero point zero four nine eight on display, press times three, equals zero point one four nine four—that is P of one. Jot it down.
N064 · With zero point one four nine four still on display, press times three, divided by two, equals zero point two two four one—that is P of two.
N065 · Finally, for at most two breakdowns, add all three counts—never forget zero. Zero point zero four nine eight plus zero point one four nine four plus zero point two two four one equals zero point four two three three.
N066 · Quick check by factoring out e to the minus three: one, plus three, plus three squared over two — which is four point five — equals eight point five, times zero point zero four nine eight equals zero point four two three three.
N067 · Now your turn on the basic calculator: suppose helpdesk errors average lambda equal to two per shift, with e to the minus two given as zero point one three five three; find P of one error, and P of at least one error. (pause 15 s)
N068 · P of one equals zero point one three five three times two, which is zero point two seven zero six.
N069 · And P of at least one uses the complement rule—one minus P of zero: press one, minus, zero point one three five three, equals zero point eight six four seven.
N070 · Now watch a very common time-window twist in Poisson problems: what if the question gives an hourly rate, yet asks for a twenty-minute window or a six-hour shift?
N071 · Suppose Farooq's call desk receives an average of six calls per hour, and Alka asks for the probability of receiving exactly two calls in a twenty-minute window, given e to the minus two equal to zero point one three five three.
N072 · Never compute an hourly probability and divide it by three—always scale lambda proportionally first.
N073 · Twenty minutes is one-third of sixty minutes, so press six, times twenty, divided by sixty, equals a new lambda of two calls per twenty minutes.
N074 · Now apply the Poisson formula with lambda equal to two: P of two equals zero point one three five three times two times two divided by two, which is zero point two seven zero six.
N075 · Try scaling lambda yourself: a branch server averages one glitch every two hours; find the probability of exactly one glitch during a six-hour banking day, given e to the minus three equal to zero point zero four nine eight. (pause 10 s)
N076 · Six hours is three blocks of two hours, so scale lambda first: one times six divided by two equals three glitches per six-hour day.
N077 · Now multiply e to the minus three by three: zero point zero four nine eight times three equals zero point one four nine four.
N078 · Keep that scaling rule locked: change the window, scale lambda first, then compute the probability.
N079 · Finally, what connects our two worlds—Binomial and Poisson—into one bridge?
N080 · Whenever a Binomial problem has a very large number of trials n and a very small success probability p, computing huge powers like zero point nine nine to the two hundredth power is painful on a basic calculator, so Poisson steps in cleanly by setting lambda equal to n times p.
N081 · Suppose Lucknow's clearing cell processes two hundred cheques with a one per cent—zero point zero one—bounce probability, and we are given e to the minus two equal to zero point one three five three.
N082 · Set lambda equal to two hundred times zero point zero one, which is two. Then P of zero bounces is zero point one three five three, and P of one bounce is zero point one three five three times two, which is zero point two seven zero six.
N083 · Adding P of zero and P of one gives zero point four zero five nine for at most one bounce, so the probability of two or more bounces is one minus zero point four zero five nine, equal to zero point five nine four one.
N084 · Check how close the two spreads are: exact Binomial Standard Deviation is the square root of two hundred times zero point zero one times zero point nine nine—square root of one point nine eight, equal to one point four zero seven one—while Poisson Standard Deviation is square root of two, equal to one point four one four two; almost identical.
N085 · Try one fast Poisson approximation yourself: five hundred new debit cards are issued with a defect rate of zero point zero zero two, and e to the minus one is given as zero point three six seven nine; find the probability that zero cards are defective. (pause 10 s)
N086 · Multiply five hundred by zero point zero zero two to get lambda equal to one.
N087 · With lambda equal to one, P of zero is simply e to the minus one, which is zero point three six seven nine.
N087a · One strange-looking question came up once. A restaurant gets one hundred visitors a day on average, Poisson. What is the chance of exactly one hundred? Your calculator can't work out the factorial of one hundred.
N087b · When the count asked is the average itself, and it is large, there is a short way. One, divided by the square root of two times pi times lambda.
N087c · Two times three point one four one six, times a hundred, is six hundred and twenty-eight point three two. Its square root is twenty-five point zero seven. One divided by that is about zero point zero four.
N087d · So even the most likely number has only a four per cent chance. The options were close to that, so pick the one near zero point zero four.
N087e · And how far can the crowd go on a normal day? For a large lambda, use the bell curve. The standard deviation is the square root of lambda, so ten. Ninety-five per cent of days lie within one point nine six times ten: from about eighty to about one hundred twenty visitors.

## Part 4 · Shape Card: Skewness and Kurtosis of Binomial and Poisson
N088 · Before we test everything in a branch audit, past exams also ask how these two curves are shaped. A Poisson curve is highest near its average, lambda. Two measures tell us more: skewness, how far a curve leans, and kurtosis, how sharp its peak is. Each curve has one short formula for each.
N089 · For a Binomial distribution, skewness equals q minus p divided by the square root of n times p times q—so when p equals zero point five, q minus p is zero and the Binomial curve is perfectly symmetrical—and kurtosis beta-two equals three, plus the fraction one minus six p q divided by n p q.
N090 · For a Poisson distribution, skewness equals one divided by the square root of lambda—meaning Poisson is always positively skewed and becomes more symmetrical as lambda grows larger—and kurtosis beta-two equals three plus one divided by lambda.
N091 · Quick numbers check on lambda equal to four: square root of four is two, so Poisson skewness is one divided by two equal to zero point five zero, and kurtosis beta-two is three plus one divided by four, equal to three point two five.

## Part 5 · Five-Question Case Study: Mahakoshal Bank, Jabalpur
N092 · Now let us test every tool together at another branch: Mahakoshal Bank in Jabalpur, where Branch Manager Sudhakar, Credit Officer Nidhi, and Risk Officer Arjun are reviewing two audit sheets.
N093 · Question one: Nidhi tracks one hundred independent microloans where forty per cent—zero point four zero—are repeat borrowers and sixty per cent—zero point six zero—are first-timers; calculate the Binomial Variance and Standard Deviation of repeat borrowers. (pause 10 s)
N094 · Variance is one hundred times zero point four zero times zero point six zero, equal to twenty-four; press square root on twenty-four, and the display shows four point eight nine nine zero.
N095 · Question two: Sudhakar checks a small batch of five independent loan files where each has an equal zero point five zero chance of needing collateral re-valuation; find the mode or modes of this Binomial count. (pause 7 s)
N096 · Five plus one is six, times zero point five zero equals exactly three—an exact integer, so the distribution is bimodal with modes two and three.
N097 · Question three: Arjun reviews lobby ATM cash-jam logs averaging lambda equal to two jams per day, with e to the minus two equal to zero point one three five three; find the probability of strictly fewer than two jams in a day. (pause 15 s)
N098 · Strictly fewer than two means zero jams plus one jam: P of zero is zero point one three five three, P of one is zero point one three five three times two equal to zero point two seven zero six, and adding them gives zero point four zero five nine.
N099 · Question four: on peak festival days, Arjun's ATM alert rate rises to a Poisson mean of lambda equal to four per day; state the Variance and compute the Standard Deviation. (pause 7 s)
N100 · In a Poisson distribution, Variance equals the Mean, so Variance is four, and Standard Deviation is the square root of four, which is exactly two.
N101 · Question five: if Arjun's daily Poisson rate climbs further from four to six, does the skewness of the distribution increase or decrease? (pause 7 s)
N102 · It decreases: Poisson skewness is one divided by the square root of lambda, so it drops from zero point five zero at lambda four down to zero point four zero eight two at lambda six as the curve grows more symmetrical.

## Part 6 · Five-Question Exam Round, Recall, and Homework
N103 · Let us finish with five fast exam-style questions. Question one: in which distribution is Variance strictly smaller than the Mean, and in which distribution does Variance equal the Mean? (pause 5 s)
N104 · Variance is strictly smaller than Mean in the Binomial distribution, and Variance equals Mean in the Poisson distribution.
N105 · Question two: in the Poisson probability formula, what does the letter e represent, and what is its approximate numerical value? (pause 5 s)
N106 · It is a mathematical constant approximately equal to two point seven one eight—never an error term.
N107 · Question three, in the style of a past paper: a call centre averages one hundred calls per day under a Poisson distribution; if the daily average rises from one hundred to one hundred and twenty calls, what happens to the probability of receiving exactly one hundred calls? (pause 10 s)
N108 · That probability decreases, because the peak of the Poisson curve shifts rightward from one hundred toward one hundred and twenty.
N109 · Question four: if a branch averages two errors per hour, can you compute the hourly probability of one error and multiply that probability by three to get the three-hour probability? (pause 5 s)
N110 · No—never multiply probabilities by time; scale lambda to six first, then compute the Poisson probability.
N111 · Question five: what is the formula for the skewness of a Binomial distribution, and when does it equal zero? (pause 7 s)
N112 · Skewness equals q minus p divided by the square root of n p q, and it equals zero whenever p equals zero point five zero.
N113 · Before we close today's notebook, recall four things: the Binomial conditions and spread, the Binomial mode, the Poisson mean and its scaling, and the bridge from Binomial to Poisson. (pause 12 s)
N114 · Binomial needs fixed n independent yes-or-no trials with Variance smaller than Mean; Binomial mode drops decimals on non-integers and is bimodal on exact integers; Poisson has Mean equal to Variance equal to lambda and always scales lambda before computing; and large n with small p links Binomial to Poisson via lambda equal to n p.
N115 · Watch two slips: picking four point five as the Binomial mode for eight trials at half probability, and forgetting P of zero inside an at-most Poisson sum.
N116 · Here is your homework sum for our next class: if a Poisson random variable has a variance of sixteen, what are its mean and standard deviation?
N117 · Today we counted discrete whole numbers; next class, Alka opens a file of continuous measurements—exact borrower wait times and asset returns—as we enter the Normal distribution and the Z-table.
N118 · Keep that Binomial-versus-Poisson split clear in your head, and I will meet you in our next class.

---

# A12

## Warm-up
N001 · At Gomti Bank's Lucknow branch, Dheeraj shuts his previous notebook on that quick Poisson check from last class: when a Poisson random variable has a variance of sixteen, its mean is also sixteen because mean equals variance, and its standard deviation is the square root of sixteen, which is four.
N002 · Just as he slides that register aside, a fresh message from Regional Credit Head Kalpana lands on Branch Manager Alka's desk.
N003 · Kalpana writes that personal loans across the region take eighteen days on average to clear, with a standard deviation of four days, following a smooth normal curve.
N004 · She wants two numbers from Alka before the afternoon review: what share of files pass the bank's twenty-four-day promise, and which day marks the slowest five per cent of loans?
N005 · Glad to have you alongside us in Lucknow for this class — settle in with a quiet desk and a simple calculator, and let us trace how a single bell-shaped curve answers both of Kalpana's questions.
N006 · By the end of this class, you will be able to turn any normal figure into a z-score, read upper tails, lower tails, and middle slices from a centre-based table without slipping on subtraction, and work backwards from a percentage to an exact branch cut-off.

## The Bell Curve and Its Three Bands
N007 · Farooq pulls out last quarter's dispatch register and notices something right away: most personal loans cluster near eighteen days, fewer finish in twelve or twenty-four days, and almost none take under six or over thirty days.
N008 · When a measured quantity like loan processing time bunches around its average and tapers off smoothly and evenly on both sides, it forms the normal distribution — a smooth, symmetric, bell-shaped continuous curve.
N009 · This has come up in past exams as a straight recognition question: the normal curve is bell-shaped, and because turnaround time can take fractional days like eighteen point four days, it is a continuous probability distribution, never a discrete one.
N010 · Picture the peak right in the middle: because both halves are exact mirror images, the mean, the median, and the mode all sit at that exact same centre point of eighteen days.
N011 · The total area under the entire bell curve equals one — or one hundred per cent — split into zero point five zero on the left of the mean and zero point five zero on the right.
N012 · Both tails stretch out on either side getting closer and closer to the bottom line without ever touching it, and two numbers alone fix the entire curve: the mean, written with the Greek letter mu, which sets the centre, and the standard deviation, written with sigma, which sets the width.
N013 · Before opening any table, Dheeraj tells Alka there is a quick mental ruler built right into every normal bell, known as the empirical rule, built around one, two, and three steps of standard deviation from the centre.
N014 · Take one standard deviation on each side of the mean: for Lucknow, eighteen minus four is fourteen days, and eighteen plus four is twenty-two days.
N015 · Inside that plus-or-minus one standard deviation band sit sixty-eight point two six per cent of all observations — roughly sixty-eight per cent.
N016 · Now step out two standard deviations on each side: two times four is eight, so eighteen minus eight is ten days, and eighteen plus eight is twenty-six days.
N017 · Inside plus-or-minus two standard deviations sit ninety-five point four four per cent of all files — roughly ninety-five per cent, and on exam day often rounded to ninety-five point five per cent.
N018 · Step out three standard deviations on each side: three times four is twelve, so eighteen minus twelve is six days, and eighteen plus twelve is thirty days, holding ninety-nine point seven three per cent — almost every file the branch touches.
N019 · Right here is a subtle number that catches many officers off guard: plus-or-minus two standard deviations holds ninety-five point four four per cent, not ninety-five point zero zero per cent.
N020 · If a question asks for the exact middle ninety-five per cent, you step out one point nine six standard deviations on each side — not two — and for an exact ninety-nine per cent, you step out two point five eight standard deviations.
N020a · And for the exact middle ninety per cent, it is one point six four five on each side. So keep the three together: ninety, one point six four five. Ninety-five, one point nine six. Ninety-nine, two point five eight.
N021 · On Lucknow's desk, press one point nine six times four equals seven point eight four; then eighteen minus seven point eight four is ten point one six days, and eighteen plus seven point eight four is twenty-five point eight four days. Keep this rhyme handy: sixty-eight, ninety-five, ninety-nine point seven — and one point nine six for ninety-five clean.
N022 · Your turn for a quick check on the bands: suppose a branch's account-opening time follows a normal curve with a mean of twenty minutes and a standard deviation of three minutes. Between which two minute marks do ninety-five point four four per cent of accounts fall? (pause 7 s)
N023 · Ninety-five point four four per cent is the plus-or-minus two standard deviation band: two times three is six, so twenty minus six is fourteen minutes, and twenty plus six is twenty-six minutes.
N024 · Notice why a branch manager cares: Alka now knows at a glance that nearly all regular files clear between six and thirty days, so any file sitting past thirty days is a genuine red flag, not normal daily noise.

## The Z-Score: Putting Every Bell on One Ruler
N025 · Now Alka points back to Kalpana's twenty-four-day promise: twenty-four is not one, two, or three whole steps of four days above eighteen — it lands halfway between one and two steps.
N026 · Because every bank metric has its own unit — days, rupees, or marks — we cannot print a separate table for every branch. Instead, we convert any raw value x into a universal ruler called the z-score, also called the standard normal variate.
N027 · A z-score simply counts how many standard deviations a value sits above or below the mean, turning any bell into the standard normal curve with mean zero and standard deviation one.
N028 · The formula is two short operations: take your raw value x, subtract the mean mu, and divide that gap by the standard deviation sigma.
N029 · Let us press the keys on a basic exam calculator for Alka's twenty-four-day promise, where x is twenty-four, the mean is eighteen, and the standard deviation is four.
N030 · Press twenty-four, minus, eighteen, equals — the screen shows six. Now press divide, four, equals — the screen shows one point five.
N031 · That equals key after the subtraction is a good habit. On paper, or on a phone, eighteen divided by four would be worked first and spoil the answer, so finish the top line, then divide.
N032 · What if Farooq picks up a speedy file that cleared in twelve days? Press twelve, minus, eighteen, equals — you get minus six. Press divide, four, equals — you get minus one point five.
N033 · Do not flinch at that minus sign: minus z means left of average, never below zero chance. A z of minus one point five simply says twelve days sits one and a half standard deviations faster than the eighteen-day average.
N034 · Your turn with the calculator: suppose a slow file at the same Lucknow desk — mean eighteen days, standard deviation four days — takes twenty-eight days to clear. What is its z-score? (pause 10 s)
N035 · Press twenty-eight minus eighteen equals ten, then divide by four equals two point five. That file sits two and a half standard deviations slower than the branch average.
N036 · For a branch head, a z-score lets Alka compare apples with oranges: a loan at z plus two point five is far more overdue relative to its desk than a cheque-clearing batch at z plus one, even though one is measured in days and the other in hours.

## Reading Tails from a Centre-to-Z Table
N037 · With z equals one point five in hand for the twenty-four-day promise, Dheeraj opens the standard normal table. In Indian banking exams, you do not carry a full book of tables — the question itself prints the exact table value you need.
N038 · Almost every exam table in this paper gives the area from the centre, z equals zero, up to your positive z value. Let us keep a tiny six-row reference table on the board for Lucknow's work today.
N039 · Read the row for z equals one point five zero: the table gives zero point four three three two.
N039a · Some papers print another kind of table, which starts from the far left. How do you know? Look at the row for z equals zero. If it says zero, the table starts from the centre, like ours. If it says zero point five, it starts from the far left.
N039b · In that second table, one point five zero shows zero point nine three three two. It has already added the left half. So for the upper tail, take it from one, not from half.
N040 · Stop right here before pressing a single key. This is the commonest slip in the whole lesson, and past papers go for it again and again.
N041 · Many officers see zero point four three three two next to one point five zero and write down forty-three point three two per cent as the share of loans breaching twenty-four days. That answer is wrong.
N042 · Always draw a rough bell curve before any subtraction. Mark eighteen in the middle as z equals zero, and mark twenty-four to the right as z equals plus one point five.
N043 · The table value zero point four three three two is the middle slice sitting between eighteen days and twenty-four days. Kalpana did not ask for files between eighteen and twenty-four days — she asked for files passing twenty-four days, which is the tiny upper tail to the right of twenty-four.
N044 · Because the entire right half of the bell from the centre onward equals zero point five zero zero zero, the upper tail is what remains after you take away that centre slice.
N045 · Press zero point five, minus, zero point four three three two, equals — the screen shows zero point zero six six eight.
N046 · Multiply by one hundred to read it as a percentage: six point six eight per cent of personal loans pass the twenty-four-day promise. Out of one thousand files in a quarter, press one thousand times zero point zero six six eight equals sixty-six point eight — about sixty-seven files breach the promise.
N047 · Let us double-check that another way: the full cumulative area to the left of z equals one point five is the left half zero point five zero zero zero plus the centre slice zero point four three three two, which is zero point nine three three two; subtracting from one gives one minus zero point nine three three two equals zero point zero six six eight. Exact match.
N048 · Now Farooq asks about the lower tail: what share of Lucknow loans finish faster than twelve days, where we found z equals minus one point five?
N049 · Because the normal bell is a perfect mirror image, the slice from the centre down to minus one point five has the exact same area as the slice from the centre up to plus one point five: zero point four three three two.
N050 · And because the entire left half equals zero point five zero zero zero, the lower tail below twelve days is again zero point five minus zero point four three three two, which equals zero point zero six six eight — six point six eight per cent.
N051 · Notice again: a negative z-score never gives a negative probability. You look up the positive magnitude in the table, sketch the left half, and subtract from zero point five zero zero zero.
N052 · Your turn to solve a lower-tail sum on your calculator: at the same Lucknow desk, where mean is eighteen days and standard deviation is four days, what share of files clear in fewer than thirteen days? The question gives you the centre-to-z table value for one point two five as zero point three nine four four. (pause 10 s)
N053 · First find z: press thirteen minus eighteen equals minus five, divide by four equals minus one point two five. Sketch the left tail below minus one point two five: press zero point five minus zero point three nine four four equals zero point one zero five six, or ten point five six per cent of files.
N054 · That tells Farooq roughly one in ten borrowers gets a super-fast sanction in under thirteen days — useful proof when a borrower asks how quick a clean digital file can move.

## Between Two Values: Add Across Zero, Subtract on One Side
N055 · Next, Alka asks Dheeraj a practical staffing question: what share of loans finish between fourteen days and twenty-four days?
N056 · First turn both ends into z-scores. For fourteen days, press fourteen minus eighteen equals minus four, divide by four equals minus one point zero zero; the table gives zero point three four one three.
N057 · For twenty-four days, we already know z equals plus one point five zero, and the table gives zero point four three three two.
N058 · Sketch the bell: fourteen sits to the left of the eighteen-day mean, and twenty-four sits to the right. Because the two values straddle the centre on opposite sides of zero, you simply add their two centre slices together.
N059 · Press zero point three four one three, plus, zero point four three three two, equals zero point seven seven four five — seventy-seven point four five per cent of all loans land in that ten-day window.
N060 · Now watch what happens when both values sit on the same side of the mean. Alka asks for the share of loans landing in the watch-list zone between twenty days and twenty-four days — both above eighteen.
N061 · For twenty days, press twenty minus eighteen equals two, divide by four equals plus zero point five zero; the table gives zero point one nine one five. For twenty-four days, z is plus one point five zero with area zero point four three three two.
N062 · Sketch the bell: the slice from eighteen to twenty-four holds zero point four three three two, and the slice from eighteen to twenty sits inside it holding zero point one nine one five. To leave only the strip between twenty and twenty-four, subtract the smaller area from the larger area.
N063 · Press zero point four three three two, minus, zero point one nine one five, equals zero point two four one seven — twenty-four point one seven per cent of files sit in that four-day watch-list strip.
N064 · Quick second check using cumulative areas, each slice with the left half added: zero point nine three three two minus zero point six nine one five equals zero point two four one seven. Exact match.
N065 · Hold all four area recipes in one line: sketch the bell first — half minus centre for a tail, add across zero, subtract on one side.
N066 · Your turn for a full two-end sum. This takes more than three calculator presses, so feel free to pause the video if you want an extra moment. At the Lucknow desk — mean eighteen days, standard deviation four days — what share of loans finish between thirteen days and twenty-two days? The table gives zero point three nine four four for one point two five, and zero point three four one three for one point zero zero. (pause 15 s)
N067 · First, for thirteen days: thirteen minus eighteen equals minus five, divide by four equals minus one point two five, giving area zero point three nine four four. Second, for twenty-two days: twenty-two minus eighteen equals four, divide by four equals plus one point zero zero, giving area zero point three four one three.
N068 · Because thirteen is below eighteen and twenty-two is above eighteen, they sit on opposite sides of the mean — so add them: press zero point three nine four four plus zero point three four one three equals zero point seven three five seven, or seventy-three point five seven per cent of files.
N069 · That tells Alka nearly three out of every four loans clear cleanly inside the thirteen-to-twenty-two-day band, which helps her plan weekly sanction-letter dispatches.

## Working Backwards: From a Percentage to a Cut-Off
N070 · Now only Kalpana's second question remains: which exact day-mark separates the slowest five per cent of personal loans from the rest?
N071 · Notice the direction has flipped: earlier we knew the day and hunted for a percentage; now we know the percentage — five per cent in the upper tail — and we need the day cut-off x.
N072 · Draw the bell first. The slowest five per cent sits in the upper right tail with area zero point zero five zero zero.
N073 · Since the whole right half is zero point five zero zero zero, the centre slice up to our cut-off is zero point five zero zero zero minus zero point zero five zero zero, which equals zero point four five zero zero.
N074 · Look up zero point four five zero zero in the table — or read the value printed in the exam question — and you get z equals plus one point six four five. This has come up in past exams repeatedly, especially for top five per cent cut-offs and ninety-five per cent one-tailed risk limits.
N075 · Now reverse the z-score formula: since z counts how many standard deviations you are from the mean, your cut-off x equals the mean mu plus z times sigma.
N076 · Watch your basic calculator order here! Never type eighteen plus one point six four five times four, because a simple left-to-right calculator will add eighteen and one point six four five first and wreck the sum.
N077 · Instead, multiply z by the standard deviation first, then add the mean: press one point six four five, times, four, equals — the screen shows six point five eight. Now press plus, eighteen, equals — the screen shows twenty-four point five eight days.
N078 · Let us verify by plugging twenty-four point five eight back into the forward z formula: twenty-four point five eight minus eighteen equals six point five eight, divided by four equals one point six four five. Exact match. Keep the keystroke rule simple: multiply z by spread first, then add to the mean.
N079 · Alka now has both numbers for Kalpana: six point six eight per cent of loans pass the twenty-four-day promise, and twenty-four point five eight days is the exact line where the slowest five per cent begin — so any file crossing day twenty-five gets automatic regional escalation.
N080 · Your turn to work backwards on your calculator: flip the question to the fastest five per cent of Lucknow loans — the bottom five per cent cut-off in the lower tail, where z is minus one point six four five. With mean eighteen days and standard deviation four days, below which day-mark do the fastest five per cent finish? (pause 10 s)
N081 · Multiply first: press one point six four five times four equals six point five eight. Because the cut-off is below the mean, subtract it from eighteen: press eighteen minus six point five eight equals eleven point four two days.
N082 · Any loan cleared under eleven point four two days sits in Lucknow's fastest five per cent — the best-practice files Farooq wants to study to speed up the rest of the desk.

## Case Study: Vamsadhara Bank's Visakhapatnam ATM
N083 · Let us step away from Lucknow and test every piece on a fresh five-question case study — a five-mark block of the kind officers meet on exam day for the normal curve.
N084 · At Vamsadhara Bank's Visakhapatnam main ATM, daily cash withdrawals follow a normal distribution with a mean of twelve lakh rupees and a standard deviation of two point five lakh rupees.
N085 · Cash Officer Murali tracks two hundred operating days, Branch Head Aruna wants stockout risk controlled, and Operations Auditor Venkatesh checks the numbers. The question prints three centre-to-z table values: zero point two eight eight one for z equals zero point eight zero, zero point three eight four nine for z equals one point two zero, and zero point four five zero zero for z equals one point six four five.
N086 · Question one: Murali loads fifteen lakh rupees into the ATM for the day. With mean twelve lakh, standard deviation two point five lakh, and table value zero point three eight four nine for one point two zero, what is the probability that daily withdrawals exceed fifteen lakh rupees and the machine runs dry? (pause 10 s)
N087 · Press fifteen minus twelve equals three, divide by two point five equals plus one point two zero. Sketch the upper tail above fifteen lakh: press zero point five minus zero point three eight four nine equals zero point one one five one, or eleven point five one per cent.
N088 · The near miss is stopping at zero point three eight four nine, or thirty-eight point four nine per cent — that is the centre slice from twelve lakh to fifteen lakh, not the stockout tail above fifteen lakh.
N089 · Question two: over two hundred operating days, on about how many days do withdrawals sit between ten lakh rupees and the twelve-lakh average? Use mean twelve lakh, standard deviation two point five lakh, and table value zero point two eight eight one for zero point eight zero. (pause 10 s)
N090 · Press ten minus twelve equals minus two, divide by two point five equals minus zero point eight zero. Now picture the bell: the window asked is from ten lakh right up to the twelve-lakh mean — that window IS the centre-to-z slice itself, zero point two eight eight one, with no subtraction from zero point five.
N091 · Press two hundred times zero point two eight eight one equals fifty-seven point six two — about fifty-eight days out of two hundred.
N092 · Many pick forty-two days by subtracting zero point two eight eight one from zero point five to get zero point two one one nine — that gives days below ten lakh, not days between ten lakh and twelve lakh.
N093 · Question three: what share of days see withdrawals between fourteen lakh rupees and fifteen lakh rupees? Remember mean is twelve lakh, standard deviation is two point five lakh, table area for zero point eight zero is zero point two eight eight one, and for one point two zero is zero point three eight four nine. (pause 15 s)
N094 · For fourteen lakh, press fourteen minus twelve equals two, divide by two point five equals plus zero point eight zero, giving area zero point two eight eight one. For fifteen lakh, we know z is plus one point two zero with area zero point three eight four nine. Both lie above twelve lakh on the same side of the mean, so subtract: zero point three eight four nine minus zero point two eight eight one equals zero point zero nine six eight, or nine point six eight per cent.
N095 · Do not mix it up with adding the two areas to get sixty-seven point three zero per cent — adding works only when one value lies below the mean and the other lies above it.
N096 · Question four: Branch Head Aruna tells Murali to load enough cash so stockout risk stays at or below five per cent. Using mean twelve lakh, standard deviation two point five lakh, and one-tailed five per cent z of one point six four five, how many lakh rupees must Murali load? (pause 15 s)
N097 · Multiply first: press one point six four five times two point five equals four point one one two five. Then press plus twelve equals sixteen point one one two five lakh rupees — about sixteen lakh eleven thousand two hundred fifty rupees.
N098 · Watch out for using one point nine six here — that gives sixteen point nine zero lakh, which leaves only two point five per cent in the upper tail rather than five per cent, because one point nine six splits five per cent across both tails.
N099 · Question five: Auditor Venkatesh asks Murali for the exact probability that withdrawals tomorrow equal precisely fourteen point zero zero lakh rupees down to the last paisa. What is the right answer? (pause 5 s)
N100 · Zero. Because the normal distribution is continuous, a single exact point has zero width and therefore zero probability — only an interval between two points carries a positive area.
N101 · Another common slip is plugging fourteen into the z-table and answering zero point two eight eight one — that is the area across the entire interval from twelve lakh to fourteen lakh, never the probability of hitting fourteen lakh on the dot.

## Past-Exam Style Round
N102 · Before we close, six quick questions, in the style of past papers.
N103 · Question one: for the standard normal distribution, what are its exact mean and its exact standard deviation? (pause 5 s)
N104 · Mean zero and standard deviation one.
N105 · Question two: which pair of z-values captures exactly ninety-five per cent of the middle area, and which pair captures ninety-nine per cent? (pause 7 s)
N106 · Plus and minus one point nine six for ninety-five per cent, and plus and minus two point five eight for ninety-nine per cent.
N107 · Question three: a population mean is fifty, a sample mean is fifty-three, and the standard error, the spread of such averages, is two. Using the same standardisation idea, what is the z-value? (pause 7 s)
N108 · Press fifty-three minus fifty equals three, divided by two equals one point five. This has come up in past exams as a bridge straight into sampling and confidence intervals.
N109 · Question four: a clearing cell checks four hundred cheques where half are local, so the count of cheques, n, is four hundred and the local-cheque chance, p, is zero point five. Before using a normal bell to approximate this binomial count, what mean and standard deviation do you feed into the curve? (pause 15 s)
N110 · Mean is n times p: four hundred times zero point five equals two hundred. From our binomial formula, variance is n times p times one minus p — so two hundred times zero point five equals one hundred — and pressing the square root key gives a standard deviation of ten.
N111 · Question five: if a borrower's score produces a z-value of minus two, can the probability of scoring below that mark ever be negative? (pause 5 s)
N112 · Never — probability always stays between zero and one. Minus two simply tells you the value sits two standard deviations to the left of the mean.
N113 · Question six: why do the mean, the median, and the mode always coincide on a normal distribution? (pause 5 s)
N114 · Because the normal bell is perfectly symmetric around its single central peak, so half the area lies on each side and the highest point sits right at the mean.

## Close
N115 · Pause for a moment and pull back the four core ideas from today's desk before I name them. (pause 12 s)
N116 · First, the bell and its bands: sixty-eight point two six, ninety-five point four four, and ninety-nine point seven three per cent, with one point nine six for an exact ninety-five. Second, the z-score: raw value minus mean, divided by standard deviation, where a minus sign only means left of average. Third, reading a centre-to-z table: sketch the bell first, subtract from zero point five for a tail, add across zero, and subtract on the same side. Fourth, working backwards: multiply z by standard deviation first, then add to the mean to get your branch cut-off.
N117 · Try this small homework on your own desk before we meet again: if exam scores follow a normal distribution with a mean of sixty and a standard deviation of ten, what z-score corresponds to a score of seventy-five, and what percentage of candidates fall between fifty and seventy?
N118 · Keep that sketch-before-you-subtract habit beside your calculator, and next time we put this exact bell curve to work measuring how much money a bank's loan book and trading desk can lose on a bad day.
