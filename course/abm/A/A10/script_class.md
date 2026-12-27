# A10 · "From Single Odds to Expected Rupees: Random Variables, Expectation, and Standard Deviation" · CLASS EDITION (c1, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, then r7, every point fixed · before that: c1.2 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A10_r1.md`), corrected by Claude; every sum checked · blind listening r1 asked · second listen before recording, 27 Dec 2026, r10: 9 / 8 / 9.5 / 9, mended
- Syllabus: A6.3, A6.4, A6.5. Facts with opened sources: `gemini_ABM_SCRIPT_A10_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Subarnarekha Bank, Jamshedpur: Dipankar, Barnali, Pranjal.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · At Gomti Bank's Lucknow branch, Credit Officer Dheeraj folds away the thousand-account tree from our last class.

> 1 S: title card "From Single Odds to Expected Rupees" · subtitle "CAIIB Advanced Bank Management · Module A · May / June 2027"

N002 · Remember how cleanly that tree worked: sixty per cent Branch Desk at two per cent Non-Performing Assets, or NPAs, gave twelve bad loans, and forty per cent Direct Selling Agents, or DSAs, at five per cent gave twenty bad loans — so twenty divided by thirty-two showed that sixty-two point five per cent of bad loans came from external agents.

> 1 N: "Last class recall: 20 ÷ (12 + 20) = 20 ÷ 32 = 62.5% posterior DSA share"

N003 · Today, Regional Credit Head Kalpana sends Branch Manager Alka a harder question on a brand-new retail loan product. In a strong economy the product earns ten lakh rupees, in a normal year it earns four lakh rupees, and in a downturn it loses six lakh rupees.

> 1 S: Lucknow branch desk · Alka reading Kalpana's new-product proposal

N004 · Alka looks across at Dheeraj and Operations Officer Farooq and asks the two questions every banker asks before launching anything new: what may the bank expect to earn on average, and how unsure is that outcome?

> 1 N: "Alka's two questions: Expected return E(X) & Uncertainty SD(X)"

N005 · Pull a chair beside Alka's desk in Lucknow, and let us turn uncertain future outcomes into one expected figure and one clear measure of risk.

> 1 C: "Allowed exam calculator: + − × ÷ % √ · 12 digits · no brackets · no x² key"

N006 · By the time we finish, you will classify random variables, verify any probability table, compute expected value, variance, and standard deviation on a basic calculator, and update both instantly when fees or charges shift every outcome.

> 1 C: "Goal: Random Variables → Valid Table → E(X), Var(X) & SD(X) → Linear Transform a + bX"

## Discrete and Continuous Random Variables

N007 · Before touching a calculator, Alka names what we are measuring. Whenever a random outcome is turned into a real number, like rupees earned or number of ATM cash-outs, statistics calls that numerical outcome a random variable, usually written as capital X.

> 1 C: "Random Variable (X): Maps each random outcome to a real number"

N008 · Recall the steel drawer of loan files we opened in our very first two classes: some figures are counted in clean whole steps, while others are measured along a smooth scale.

> 1 N: "Recall from earlier: Counted steps vs. Measured smooth scale"

N009 · A discrete random variable takes countable values — like zero, one, two, or three ATM cash-outs in a week, or the number of coins landing heads when you flip three coins. You can list its values one by one with clear gaps between them.

> 1 C: "Discrete Random Variable: Countable values (0, 1, 2, 3...) · Described by PMF"

N010 · A continuous random variable can take any value — integer or fractional — anywhere inside a specified range, because it is obtained by measuring rather than counting. Examples in a bank include a customer's waiting time in minutes, a loan's interest yield, or the exact weight of a gold ornament.

> 1 C: "Continuous Random Variable: Any value in an interval · Described by PDF"

N011 · Here is one crucial difference that shows up in exams: for a continuous random variable, the probability of hitting one single exact point — like waiting for exactly four point zero zero zero minutes — is zero. We measure continuous probabilities only over intervals, such as between three and five minutes.

> 1 C: "Continuous RV rule: P(X = single exact point) = 0 · Probability = area over an interval"

N012 · Keep our first memory hook simple: Count it for discrete; measure it for continuous.

> 1 C: "Hook: Count it for discrete; measure it for continuous"

N013 · Let us check that distinction cleanly. Suppose a branch tracks two numbers every Friday: first, the number of bounced cheques in a day; second, the exact time in minutes taken to clear a housing loan file. Which one is discrete, and which one is continuous?

> 1 C: "Check: (a) Bounced cheques per day · (b) Exact minutes to clear a loan · Which is discrete / continuous?" · H: 7 s

N014 · Bounced cheques per day is discrete because you count whole cheques — zero, one, two, and so on. Exact minutes to clear a loan is continuous because time is measured along a smooth range and can take any decimal value.

> 1 B: "Bounced cheques = Discrete (counted) · Clearance time = Continuous (measured)"

## Valid Probability Distributions and Finding the Missing Probability

N015 · Now Dheeraj writes Kalpana's three economic scenarios for Lucknow's new loan product onto the board as a small three-row table: strong year earns plus ten lakh rupees with probability zero point three zero; normal year earns plus four lakh rupees with probability zero point five zero; and downturn loses six lakh rupees — written as minus six — with a blank space where its probability should be.

> 1 S: Lucknow 3-Scenario Product Table on board: +10 lakh (0.30) · +4 lakh (0.50) · −6 lakh (?)

N016 · A table that pairs every possible value of a discrete random variable with its probability is called a probability distribution, or Probability Mass Function, PMF for short.

> 1 C: "Discrete Probability Distribution (PMF): Every x paired with P(x)"

N017 · Every valid discrete probability distribution must pass two checks. First, every single probability must sit between zero and one inclusive — never negative, never above one. Second, all the probabilities in the table must add up to exactly one.

> 1 C: "Two Validity Checks: (1) 0 ≤ P(x) ≤ 1 for every x · (2) ∑ P(x) = 1 exactly"

N018 · Remember this simple check before you multiply: every probability table must add up to one. Always run that sum check first.

> 1 C: "Hook: Every table adds to one before you multiply"

N019 · Let us find the missing probability for the downturn row on our basic calculator. Press zero point three zero, plus, zero point five zero, equals zero point eight zero. Now press one, minus, zero point eight zero, equals zero point two zero. So the downturn has a twenty per cent chance.

> 1 B: "0.30 + 0.50 = 0.80 · Missing P(−6) = 1 − 0.80 = 0.20"

N020 · Your turn on the calculator. Farooq tracks weekly cash-outs at Lucknow's lobby ATM: zero cash-outs has probability zero point four zero, one cash-out has probability zero point three zero, two cash-outs has probability zero point two zero, and three cash-outs has a missing probability. What is the missing probability for three cash-outs?

> 1 C: "ATM cash-outs: 0 (0.40) · 1 (0.30) · 2 (0.20) · 3 (?) · Find missing P(3)" · H: 10 s

N021 · Add the three given probabilities: zero point four zero plus zero point three zero plus zero point two zero equals zero point nine zero. Subtract from one: one minus zero point nine zero equals zero point one zero — a ten per cent chance of three cash-outs.

> 1 B: "1 − (0.40 + 0.30 + 0.20) = 1 − 0.90 = 0.10"

N022 · For Alka, checking that probabilities sum to one guarantees no economic scenario has been accidentally left out of the branch's risk model.

> 1 N: "Branch takeaway: Checking ∑ P(x) = 1 ensures no scenario is missing"

N022a · Now look back at Farooq's ATM cash-outs table. That same table can also be read as a running total: zero cash-outs is zero point four zero; one or fewer is zero point four zero plus zero point three zero, which is zero point seven zero; two or fewer is zero point nine zero; and three or fewer is one.

> 1 B: "0: 0.40 | ≤ 1: 0.70 | ≤ 2: 0.90 | ≤ 3: 1.00"

N022b · This running total has its own name: the Cumulative Distribution Function, or CDF, written capital F of x. It answers the question "at most how many", and at the top value it always reaches one.

> 1 C: "CDF, F(x) = chance that X is x or less"

N022c · Three short names look alike in the options, so sort them now. PMF, probability mass function, is for things you count. It gives the chance of each exact value.


> 1 C: "PMF · counted · chance of each exact value"

N022d · PDF, probability density function, is for things you measure. It is the height of the smooth curve. For a continuous curve, the height at one point is not a probability. The area under the curve is the chance, and the whole area is one.


> 1 C: "PDF · measured · height of the curve · area = probability · total area = 1"

N022e · And CDF works for both. It is the running total up to a value. So for a measured thing, which one gives you a probability straight away: the PDF, or the CDF?


> 1 B: "PDF or CDF: which one is already a probability?" · H: 5 s

N022f · The CDF. With the PDF, you still have to find an area.


> 1 G: "CDF ✓"

N022g · Since we just looked at continuous curves, take one quick minute for a continuous distribution that shows up in past papers before we return to Lucknow's profit table: the exponential distribution. It is used for how long you wait or how long a machine lasts, and you need only the mean.


> 1 S: a curve that starts high and falls away · "exponential: waiting time, lifetime"

N022h · The chance that it lasts longer than a certain time is e — a fixed mathematical number whose value the exam gives you — to the power minus time over mean. For less than that time, take it away from one.


> 1 C: "P(X > t) = e to the power −(t ÷ mean) · P(X < t) = 1 − that" · 2 N: "mean = SD in this curve"

N022i · A bulb lasts one thousand hours on average. What is the chance that it fails before five hundred hours? The paper gives e to the power minus zero point five as zero point six zero six five.


> 1 B: "mean 1,000 h · t = 500 h · e to the power −0.5 = 0.6065 · P(X < 500) = ?" · H: 12 s

N022j · Five hundred over one thousand is zero point five. One minus zero point six zero six five is zero point three nine three five. So about thirty-nine per cent, not fifty.


> 1 B: "1 − 0.6065 = 0.3935" · 2 N: "half the mean ≠ half the chance"

## Expected Value: The Probability-Weighted Long-Term Average

N023 · Now Dheeraj answers Alka's first big question: what profit can Gomti Bank expect on average from this new retail loan product?

> 1 S: Lucknow 3-Scenario Product Table complete: +10 (0.30) · +4 (0.50) · −6 (0.20)

N024 · Farooq tries a quick shortcut: "Ten plus four minus six is eight; divide by three scenarios and we get two point six seven lakh." Dheeraj stops him gently. That simple average treats all three scenarios as equally likely — thirty-three per cent each — when in reality a normal year happens half the time and a downturn happens only one-fifth of the time.

> 1 N: "Trap: Simple average (10 + 4 − 6) ÷ 3 = 2.67 ignores different probabilities!"

N025 · Instead, we calculate the Expected Value, written E of X, or the Greek letter mu. Expected value is the long-term average you would get if you repeated the same experiment over and over. To find it, multiply every outcome x by its own probability P of x, and add up those products.

> 1 C: "Expected Value (Mean): E(X) = μ = ∑ [ x × P(x) ]"

N026 · Let us key Lucknow's three-row product table into our basic calculator, one row at a time, writing each running figure down so a left-to-right calculator never trips us up.

> 1 B: "Step-by-step E(X) on basic calculator (no brackets)"

N027 · Row one, strong year: press ten, times, zero point three zero, equals three point zero. Jot down plus three point zero.

> 1 B: "Row 1: 10 × 0.30 = +3.0"

N028 · Row two, normal year: press four, times, zero point five zero, equals two point zero. Jot down plus two point zero.

> 1 B: "Row 2: 4 × 0.50 = +2.0"

N029 · Row three, downturn: watch the minus sign. The loss is minus six lakh. Press six times zero point two zero to get one point two, and because it is a loss, jot down minus one point two.

> 1 B: "Row 3: −6 × 0.20 = −1.2 (keep the minus sign!)"

N030 · Now combine the three jotted figures: press three point zero plus two point zero minus one point two, which equals three point eight. The expected profit is plus three point eight lakh rupees.

> 1 B: "E(X) = 3.0 + 2.0 − 1.2 = +3.8 lakh rupees"

N031 · Notice one thing: in any single year, the bank will never earn exactly three point eight lakh — it earns ten, earns four, or loses six. Three point eight lakh is the long-run probability-weighted average across many similar product cycles.

> 1 N: "Meaning: E(X) = +3.8 lakh is the long-term average, not one single year's payout"

N032 · Your turn with a real banking question that has come up in past exams. A bank launches a promotional deposit scheme with a prize draw: there is a ten per cent chance of winning one lakh rupees — that is one hundred thousand rupees — and a ninety per cent chance of winning zero. What is the expected value of the prize payout?

> 1 C: "Prize draw: 10% win ₹1,00,000 · 90% win ₹0 · Find E(X)" · H: 10 s

N033 · Multiply each prize by its chance: one hundred thousand times zero point one zero equals ten thousand. Zero times zero point nine zero equals zero. Add them: ten thousand plus zero equals ten thousand rupees.

> 1 B: "E(X) = (1,00,000 × 0.10) + (0 × 0.90) = ₹10,000"

N034 · For a product manager, expected value immediately tells the bank how much promotional budget per customer that prize draw really costs on average.

> 1 N: "Branch takeaway: E(X) prices uncertain promotions and loan returns accurately"

## Variance and Standard Deviation Without an x-Squared Key

N035 · Alka nods at three point eight lakh, then asks her second question: "Three point eight lakh looks pleasant on paper, Dheeraj, but we could still lose six lakh in a downturn. How wide is the swing around that average?"

> 1 S: Alka pointing to −6 lakh downturn row beside E(X) = +3.8 lakh

N036 · To measure that uncertainty, we compute the Variance and the Standard Deviation of our discrete random variable. Variance measures the probability-weighted average of the squared distances from the mean, and Standard Deviation is simply the square root of Variance — bringing the risk back into plain lakh rupees.

> 1 C: "Variance: Var(X) = σ² = E(X²) − [E(X)]² · Standard Deviation: SD(X) = √Var(X)"

N037 · On a basic exam calculator that has no x-squared key, the cleanest shortcut is the two-piece formula: first find E of X squared by pressing x, times, x, times, P of x for each row and adding them up; then square your mean by pressing mu times mu; then subtract the squared mean from E of X squared.

> 1 C: "No-x² Shortcut: (1) Find E(X²) = ∑ (x × x × P) · (2) Find μ × μ · (3) Subtract · (4) Press √"

N038 · Keep this memory hook sharp: Square x first, multiply by p, add them up, and then subtract the mean squared.

> 1 C: "Hook: Square each x times p, then drop the mean squared"

N039 · Watch how smoothly Dheeraj works Lucknow's three-row product table on a basic calculator. Remember E of X is three point eight.

> 1 B: "Lucknow table: +10 (0.30) · +4 (0.50) · −6 (0.20) · E(X) = 3.8"

N040 · Step one: build E of X squared, row by row. Row one: press ten, times, ten, times, zero point three zero, equals thirty point zero. Jot down thirty point zero.

> 1 B: "Row 1: 10 × 10 × 0.30 = 30.0"

N041 · Row two: press four, times, four, times, zero point five zero, equals eight point zero. Jot down eight point zero.

> 1 B: "Row 2: 4 × 4 × 0.50 = 8.0"

N042 · Row three: remember that minus six times minus six is positive thirty-six. A squared number is never negative. Press six times six times zero point two zero to get seven point two, and jot down seven point two.

> 1 B: "Row 3: (−6) × (−6) × 0.20 = 36 × 0.20 = 7.2 (always positive!)"

N043 · Add the three jotted numbers: press thirty point zero, plus, eight point zero, plus, seven point two, equals forty-five point two. That is E of X squared.

> 1 B: "E(X²) = 30.0 + 8.0 + 7.2 = 45.2"

N044 · Step two: square the mean. Press three point eight, times, three point eight, equals fourteen point four four. Jot down fourteen point four four.

> 1 B: "[E(X)]² = 3.8 × 3.8 = 14.44"

N045 · Step three: subtract to get Variance. Press forty-five point two, minus, fourteen point four four, equals thirty point seven six.

> 1 B: "Var(X) = 45.2 − 14.44 = 30.76"

N046 · Step four: take the square root for Standard Deviation. With thirty point seven six on screen, press the square-root key and you get five point five four six, or about five point five five lakh rupees.

> 1 B: "SD(X) = √30.76 ≈ 5.546 lakh rupees"

N047 · Look at what that number tells Alka right away: expected profit is three point eight lakh, while the typical swing is five point five five lakh, bigger than the average profit itself. That is a high-volatility product that needs a tight credit cap before launch.

> 1 N: "Branch takeaway: SD (₹5.55L) > E(X) (₹3.80L) → high risk, needs credit cap"

N048 · Now your turn on a four-row board table of daily ATM outages that mirrors a past exam sum. Listen to the four rows of that table: zero outages has probability zero point two five, one outage has zero point one five, two outages has zero point two zero, and three outages has zero point four zero. First check that they add to one, then find E of X, Variance, and Standard Deviation. Stop the video while you work through the four rows.

> 1 C: "Board Table (ATM Outages): X = 0 (0.25) · 1 (0.15) · 2 (0.20) · 3 (0.40) · Find E(X), Var(X), SD(X)" · H: 25 s

N049 · Let us walk every key press together. First check sum of probabilities: zero point two five plus zero point one five plus zero point two zero plus zero point four zero equals exactly one.

> 1 B: "Check: 0.25 + 0.15 + 0.20 + 0.40 = 1.00 ✓"

N050 · Next, E of X: zero times zero point two five is zero; one times zero point one five is zero point one five; two times zero point two zero is zero point four zero; three times zero point four zero is one point two zero. Add them: zero point one five plus zero point four zero plus one point two zero equals one point seven five outages per day.

> 1 B: "E(X) = 0 + 0.15 + 0.40 + 1.20 = 1.75 outages"

N051 · Next, E of X squared: zero squared times zero point two five is zero; one times one times zero point one five is zero point one five; two times two times zero point two zero is zero point eight zero; three times three times zero point four zero is three point six zero. Add them: zero point one five plus zero point eight zero plus three point six zero equals four point five five.

> 1 B: "E(X²) = 0 + 0.15 + 0.80 + 3.60 = 4.55"

N052 · Now square the mean: press one point seven five, times, one point seven five, equals three point zero six two five. Subtract: four point five five minus three point zero six two five equals one point four eight seven five. That is the Variance.

> 1 B: "Var(X) = 4.55 − 3.0625 = 1.4875"

N053 · Finally, press the square-root key on one point four eight seven five: you get one point two one nine six — roughly one point two two outages. Notice how fast the basic calculator handled a four-row distribution with zero brackets and zero x-squared keys.

> 1 B: "SD(X) = √1.4875 ≈ 1.22 outages"

N053x · One quick exam extension on this same standard deviation: if a paper asks for the standard error of a forty-day average, meaning how much the sample mean itself can vary, simply divide the standard deviation by the square root of forty. Here, one point two one nine six divided by six point three two four six gives zero point one nine two eight.

> 1 B: "n = 40: SE = 1.2196 ÷ √40 = 1.2196 ÷ 6.3246 = 0.1928 · (÷ 40 ✗)"

N053a · One more tiny two-row table comes up in past papers right here: a single trial with only two results, yes or no. Say a customer renews a deposit with probability zero point eight zero, and does not with probability zero point two zero. Write one for yes and zero for no.

> 1 B: "Yes = 1 · p = 0.80 | No = 0 · q = 0.20"

N053b · The mean is one times zero point eight zero, that is zero point eight zero. One times one is still one, so E of X squared is also zero point eight zero. Subtract the squared mean — zero point eight zero times zero point eight zero, which is zero point six four — and you get a variance of zero point one six.

> 1 B: "0.80 − 0.64 = 0.16"

N053c · Now multiply the two chances: zero point eight zero times zero point two zero is also zero point one six. That is the short way for one yes-or-no trial: variance is p times q, the chance of yes times the chance of no.

> 1 G: "One trial: variance = p × q = 0.80 × 0.20 = 0.16"

N053d · And one yes-or-no trial has a name in the papers: a Bernoulli trial.


> 1 C: "Bernoulli trial = one trial, two results · variance = p × q"

## Linear Transformations: What Happens to Mean and Variance Under a + bX

N054 · Now Farooq brings in the rupee bill for those ATM outages. Every time Lucknow's ATM goes out of cash, the branch pays five hundred rupees in emergency cash-van charges, plus a fixed daily monitoring fee of two hundred rupees whether there is an outage or not. So total daily cost Y equals two hundred plus five hundred X.

> 1 S: Farooq's cash-van invoice · Daily Cost Y = ₹200 fixed + ₹500 × X outages

N055 · Do we need to rebuild the entire four-row table from scratch in rupees? Not at all. Linear transformation rules update the mean, variance, and standard deviation in one quick step.

> 1 C: "Linear Transform Y = a + bX · Mean: E(a + bX) = a + b·E(X)"

N056 · First, the mean follows both the fixed shift — two hundred here — and the multiplier — five hundred here. Expected daily cost equals two hundred plus five hundred times one point seven five. Press five hundred, times, one point seven five, equals eight hundred and seventy-five; plus two hundred equals one thousand and seventy-five rupees per day.

> 1 B: "E(Y) = 200 + (500 × 1.75) = 200 + 875 = ₹1,075/day"

N057 · Now pause and think about spread. Adding a fixed two hundred rupee fee to every single day lifts Monday, Tuesday, and Wednesday by the same two hundred rupees. Did the gap between a busy day and a quiet day change by even one paisa? No.

> 1 G: "Fixed shift (+a) moves all values equally → adds ZERO to Variance or SD!"

N058 · That is why the constant a vanishes completely from Variance and Standard Deviation. Only the multiplier b affects spread: Standard Deviation gets multiplied by the absolute value of b, while Variance — because it is in squared units — gets multiplied by b squared.

> 1 C: "Spread Rules: SD(a + bX) = |b| · SD(X) · Var(a + bX) = b² · Var(X)"

N058a · Books change the letters. One writes a times X plus b, another writes a plus b times X. So do not learn the letter. The number that is added disappears. The number that multiplies X stays, and in variance it is squared.

> 1 C: "aX + b or a + bX: the ADDED number drops out · the MULTIPLIER stays (squared in variance)"

N058b · One quick visual note before we finish Lucknow's cost spread: how does any discrete probability table look as a bar chart? When any discrete probability table is drawn as a bar chart, the height of each bar shows the probability of that value, and all the bar heights together add up to one.

> 1 C: "Probability chart: bar height = P(X = x) · heights add to 1"

N059 · Keep this last memory hook close: Shift moves the mean alone; scale stretches the spread, and squares the variance.

> 1 C: "Hook: Shift moves the mean alone; scale stretches the spread, and squares the variance"

N060 · Let us check Lucknow's daily cost spread. Standard deviation of outages X was one point two one nine six. Multiply by five hundred — ignoring the two hundred fixed fee: press five hundred, times, one point two one nine six, equals six hundred and nine point eight rupees.

> 1 B: "SD(Y) = 500 × 1.2196 ≈ ₹609.80 (the +200 drops out!)"

N061 · Now try a past-exam favorite yourself — it takes three key presses. If the variance of a random variable X is three, what is the variance of four X plus two?

> 1 C: "Given Var(X) = 3 · Find Var(4X + 2)" · H: 12 s

N062 · The constant plus two drops out completely. The multiplier four gets squared: four times four equals sixteen. Now multiply sixteen times three to get forty-eight. Never multiply three by four to get twelve, and never add two.

> 1 B: "Var(4X + 2) = 4² × Var(X) = 16 × 3 = 48"

N063 · For Alka's budgeting sheet, linear transformations let her test new vendor fee structures instantly without re-running the entire branch outage model.

> 1 N: "Branch takeaway: Test vendor price hikes instantly with a + bX rules"

## Case Study: Subarnarekha Bank, Jamshedpur Branch

N064 · Now let us step out of Lucknow and test our full toolkit at a fresh branch. Meet Branch Manager Dipankar, Credit Officer Barnali, and Risk Analyst Pranjal at Subarnarekha Bank's Jamshedpur branch.

> 1 S: Subarnarekha Bank, Jamshedpur branch · Dipankar, Barnali and Pranjal reviewing POS support sheets

N065 · Jamshedpur has rolled out a Point of Sale, or POS, card-machine scheme for small merchants, and the board shows the three-row daily service-ticket table. Tickets X run from zero to two, with probability zero point two zero for zero tickets, zero point five zero for one ticket, and a missing value k for two tickets.

> 1 C: "Jamshedpur POS Tickets (X): 0 (P = 0.20) · 1 (P = 0.50) · 2 (P = k)"

N066 · Each technician visit costs four hundred rupees per ticket, plus a fixed one hundred rupee daily software monitoring fee — so total daily cost C equals one hundred plus four hundred X. Let us work through five exam-style questions.

> 1 C: "Daily Cost Formula: C = ₹100 fixed + ₹400 × X tickets"

N067 · Question one. What must the missing probability k be for two daily tickets so that Barnali's table is a valid probability distribution?

> 1 C: "Case Q1: P(0) = 0.20 · P(1) = 0.50 · P(2) = k · Find k" · H: 10 s

N068 · Zero point two zero plus zero point five zero equals zero point seven zero. Subtract from one: one minus zero point seven zero equals zero point three zero. Do not mix it up with zero point seven zero, which is the sum of the first two rows rather than the remaining share.

> 1 B: "Q1 Answer: k = 1 − (0.20 + 0.50) = 0.30"

N069 · Question two. Using that complete three-row table — zero at zero point two zero, one at zero point five zero, and two at zero point three zero — calculate the expected number of daily POS tickets, E of X.

> 1 C: "Case Q2: X = 0 (0.20), 1 (0.50), 2 (0.30) · Find E(X)" · H: 15 s

N070 · Multiply each row: zero times zero point two zero is zero; one times zero point five zero is zero point five zero; two times zero point three zero is zero point six zero. Add them: zero plus zero point five zero plus zero point six zero equals one point one tickets per day. Many pick one point zero by taking a simple unweighted average of zero, one, and two.

> 1 B: "Q2 Answer: E(X) = 0 + 0.50 + 0.60 = 1.1 tickets/day (not unweighted 1.0)"

N071 · Question three. Using E of X equal to one point one, calculate the variance and standard deviation of daily POS tickets X on your basic calculator.

> 1 C: "Case Q3: X = 0 (0.20), 1 (0.50), 2 (0.30) · E(X) = 1.1 · Find Var(X) and SD(X)" · H: 30 s

N072 · First find E of X squared: zero times zero times zero point two zero is zero; one times one times zero point five zero is zero point five zero; two times two times zero point three zero is one point two zero. Add them: zero point five zero plus one point two zero equals one point seven zero.

> 1 B: "E(X²) = 0 + 0.50 + 1.20 = 1.70"

N073 · Next square the mean: one point one times one point one equals one point two one. Subtract: one point seven zero minus one point two one equals zero point four nine for Variance. Press square root on zero point four nine: you get exactly zero point seven zero tickets for Standard Deviation. Watch out for zero point six zero, which comes from forgetting to square the mean one point one before subtracting.

> 1 B: "Q3 Answer: Var(X) = 1.70 − 1.21 = 0.49 · SD(X) = √0.49 = 0.70 tickets"

N074 · Question four. Given Dipankar's daily cost formula C equals one hundred plus four hundred X, what is the expected daily POS support cost in rupees?

> 1 C: "Case Q4: C = 100 + 400X · E(X) = 1.1 · Find E(C)" · H: 10 s

N075 · Multiply four hundred times one point one to get four hundred and forty, then add the fixed one hundred rupee software fee: five hundred and forty rupees per day. A common slip is stopping at four hundred and forty and forgetting the fixed fee.

> 1 B: "Q4 Answer: E(C) = 100 + (400 × 1.1) = ₹540/day"

N076 · Question five. Using Standard Deviation of X equal to zero point seven zero tickets and the same cost formula C equals one hundred plus four hundred X, what is the standard deviation of daily support cost in rupees?

> 1 C: "Case Q5: C = 100 + 400X · SD(X) = 0.70 · Find SD(C)" · H: 10 s

N077 · The fixed one hundred rupee shift drops out completely. Multiply four hundred times zero point seven zero: two hundred and eighty rupees. The near miss is three hundred and eighty rupees, from mistakenly adding the fixed one hundred rupee fee onto the standard deviation.

> 1 B: "Q5 Answer: SD(C) = 400 × 0.70 = ₹280 (fixed +100 drops out!)"

## Rapid-Fire Past-Exam Round

N078 · Let us finish with six quick questions, in the style of past papers.

> 1 C: "Rapid-Fire Round · 6 Quick Exam Checks"

N079 · One. A list of all possible outcomes of a random variable together with their corresponding probability values is called what?

> 1 C: "RF 1: All outcomes of a random variable paired with their probabilities = ?" · H: 5 s

N080 · A probability distribution.

> 1 B: "RF 1 Answer: Probability distribution"

N081 · Two. Which of these three is not a continuous random variable: a loan interest rate, a customer's waiting time, or the number of coins landing heads when three coins are flipped?

> 1 C: "RF 2: NOT continuous — interest rate, waiting time, or heads in 3 coin flips?" · H: 5 s

N082 · The number of coins landing heads when three coins are flipped — that is countable, so it is a discrete random variable.

> 1 B: "RF 2 Answer: Number of heads in 3 coin flips (Discrete)"

N083 · Three. The Normal distribution is the familiar bell curve. Is it a discrete probability distribution, or a continuous one?

> 1 C: "RF 3: Normal distribution — Discrete or Continuous?" · H: 5 s

N084 · A continuous probability distribution.

> 1 B: "RF 3 Answer: Continuous probability distribution"

N085 · Four. For a continuous random variable such as exact borrower waiting time, what is the probability that X equals one exact single number, like five point zero zero zero minutes?

> 1 C: "RF 4: Continuous RV · P(X = exact single point) = ?" · H: 5 s

N086 · Zero — continuous probability is always measured over an interval, never at one single exact point.

> 1 B: "RF 4 Answer: Zero (intervals only)"

N087 · Five. In a single loan trial, a borrower either pays the EMI on time with probability zero point nine zero, or defaults with probability zero point one zero. What is the variance of this single trial?

> 1 C: "RF 5: Single trial · p = 0.90, q = 0.10 · Variance?" · H: 7 s

N088 · Multiply p times q: zero point nine zero times zero point one zero equals zero point zero nine.

> 1 B: "RF 5 Answer: Var = p × q = 0.90 × 0.10 = 0.09"

N089 · Six. A question paper prints capital F of three. In words, which probability is it asking for?

> 1 C: "6: F(3) = the chance of what?" · H: 5 s

N090 · The probability that X is three or less. Capital F is the cumulative function, the running total up to that value, not the chance of exactly three.

> 1 B: "RF 6 Answer: F(x) = P(X ≤ x), rising to 1"

## Close

N091 · Before we close today's notebook, pause for a moment and recall the four core steps we used to judge any uncertain bank product today.

> 1 C: "Final Recall: Name the 4 steps to evaluate a discrete random variable" · H: 12 s

N092 · First, verify that all probabilities add to one; second, compute Expected Value by summing x times P of x; third, find Variance and Standard Deviation by summing x times x times P of x and subtracting the mean squared; and fourth, apply a plus b X linear rules whenever fixed fees or scaling change.

> 1 B: "1. Check ∑P=1 · 2. E(X)=∑xP · 3. Var=E(X²)−μ² & SD=√Var · 4. a+bX rules"

> 1 M: centre "Random Variables and Expectation" · "Discrete vs Continuous: Discrete counts jumps, Continuous measures smooth range; Continuous exact point probability = 0 (trap)" · "Distribution Functions: PMF discrete chance, PDF area equals chance; CDF F(x) = running total P(X<=x); Valid table: 0<=P<=1, total sums to 1; Exponential survival: P(T>t) = e to the power -t/mean" · "Expected Value: E(X) = sum of x*P(x); Probability-weighted long-run average outcome" · "Variance SD Bernoulli: Var(X) = E(X²) - [E(X)]²; SD = sqrt(Var), Standard Error = SD/sqrt(n); Bernoulli yes/no trial: Variance = p*q" · "Linear Rules: Y = a+bX: Mean = a+b*E(X); Constant a vanishes from spread (trap); SD(Y) = |b|*SD(X), Var(Y) = b²*Var(X)"

N093 · Try this one small habit at your desk this week: whenever a new deposit or loan pitch quotes an average return across optimistic, normal, and downturn scenarios, ask to see the probability weight on each row before trusting the headline number.

> 1 N: "Desk habit: Always ask for scenario probabilities behind any projected return"

N094 · Today we finished with a single yes-or-no borrower EMI check; next class, Alka asks what happens when Lucknow runs that same yes-or-no check across ten independent loans in a row — moving straight into the Binomial and Poisson distributions.

> 1 C: "Next class (A11): Binomial & Poisson Distributions"

N095 · Keep that weighted-average-and-spread habit open on your desk, and I will meet you in Lucknow when one yes-or-no check repeats ten times.

> 1 S: Closing card · "CAIIB ABM · Module A · Random Variables, Expectation & Standard Deviation"
