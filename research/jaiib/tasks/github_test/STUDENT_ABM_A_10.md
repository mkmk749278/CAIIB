# STUDENT_ABM_A_10: the whole subject as a student · A13 to A13

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_A_10.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 10 of 18 of Module A. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

### Class A13: One Morning at Three Desks: Expected Loss, Value at Risk, and Options

**Warm-up**
N001: At Gomti Bank's Lucknow branch, Dheeraj finishes checking the normal-curve homework from our last class before the shutters even go up. For exam scores with a mean of sixty and a standard deviation of ten, a score of seventy-five sits one point five zero standard deviations above the mean: seventy-five minus sixty divided by ten equals plus one point five zero. The band from fifty to seventy is one standard deviation on each side, which holds sixty-eight point two six per cent — roughly sixty-eight per cent — of all candidates.
N002: Keep that bell curve right beside your notebook, because today probability leaves the classroom and sits down at three real banking desks.
N003: Branch Manager Alka walks the floor before ten with three folders tucked under her arm: Dheeraj's corporate term-loan proposal at the credit desk, Farooq's government-bond risk sheet at the treasury desk, and a foreign-exchange client's option quote forwarded by Regional Credit Head Kalpana.
N004: Every single folder asks the same practical question in a different dress: how much money could this bank lose, or how should it price the risk before signing?
N005: By the end of this class, you will calculate credit Expected Loss without falling into the recovery-rate trap, compute one-day, multi-day, monthly-to-daily, and mean-adjusted Value at Risk on your basic exam calculator, and price European options using Put-Call Parity while keeping the five inputs of the classic option pricing model straight.
[MIND MAP ON SCREEN: Lesson compass — "Credit Expected Loss · Treasury VaR (1-day, √t, month→day, mean-adj) · Options & Put-Call Parity"]

**Chapter 1 · The Credit Desk: Expected Loss**
N006: Alka stops first at Dheeraj's credit desk. Regional Credit Head Kalpana has asked for one clean rupee figure before approving a forty-crore-rupee corporate term loan: what is the Expected Loss on this loan over the coming year?
N007: In plain banking words, Expected Loss — written EL — is the average rupee loss a bank anticipates on a loan over a given horizon, usually one year, taking together how likely the borrower is to default, how much money is exposed when default happens, and what share of that exposure is actually lost after collateral is sold.
N008: Notice the three building blocks. First is Probability of Default — written PD — the chance, as a decimal or percentage, that the borrower defaults within the year. Second is Exposure at Default — written EAD — the total rupee amount outstanding when default strikes.
N009: Third is Loss Given Default — written LGD — the fraction of that exposure the bank still loses after selling security and collecting recoveries. Multiply all three together and you have the core credit-risk formula: Expected Loss equals Probability of Default times Loss Given Default times Exposure at Default.
N010: Here is a common trap at the credit desk, and it has caught many candidates in past exams. A question often gives you the Recovery Rate — say sixty-five per cent — instead of giving you Loss Given Default directly.
N011: Some of us multiply by the recovery rate itself. Think in plain rupees: if the bank recovers sixty-five paise out of every rupee from the mortgaged factory, how much did the bank lose? Thirty-five paise, not sixty-five.
N012: Hold this hook at the credit desk: recovery is what you save; Loss Given Default is what you lose. So whenever a problem states a recovery rate, subtract it from one hundred per cent first to get Loss Given Default.
N013: Let us also separate Expected Loss from Unexpected Loss — written UL — in one clean sentence, because banks fund them from two different pockets. Expected Loss is a normal cost of doing lending business, so the bank covers it through loan interest pricing and provisions. Unexpected Loss — the rare, severe spike in defaults during a slump — is absorbed by the bank's regulatory capital.
N014: Let us work Dheeraj's corporate loan on the basic exam calculator. Exposure at Default is forty crore rupees, Probability of Default is two point five per cent — which is zero point zero two five — and expected recovery from collateral is sixty-five per cent.
N015: Step one: convert recovery into Loss Given Default. Press one, minus, zero point six five, equals. Your display shows zero point three five, or thirty-five per cent.
N016: Step two: multiply Exposure at Default, Probability of Default, and Loss Given Default straight across. Press forty times zero point zero two five equals. Your display shows one. Now press times zero point three five equals. Your final display shows zero point three five crore rupees, which is thirty-five lakh rupees.
N017: Let us verify that a second way by finding the Expected Loss percentage rate first. Press zero point zero two five times zero point three five equals. That gives zero point zero zero eight seven five, or zero point eight seven five per cent of the loan. Multiply that by forty to get zero point three five crore rupees — the same figure. That tells Alka that Dheeraj must build at least eighty-seven point five basis points—remember, one per cent is one hundred basis points—of expected credit cost into the loan's pricing and provisioning budget.
N017a: One more credit-desk detail before you try a sum: what if the customer has not drawn the full limit? A borrower in trouble usually draws more before he fails. So the bank counts the drawn amount plus a part of the undrawn amount. That part is called the Credit Conversion Factor, or CCF.
N017b: Say twenty crore is drawn, ten crore is undrawn, and the factor is fifty per cent. What is the Exposure at Default?
(pause 6 seconds)
N017c: Twenty plus five, twenty-five crore. And if the bank cancels the undrawn limit in time, there is nothing left to draw, so only the twenty crore counts.
N018: Your turn on the basic calculator. Dheeraj picks up a second file: a small-business loan with Exposure at Default of fifty lakh rupees, Probability of Default of zero point zero one, and expected collateral recovery of sixty per cent. Find the Expected Loss in lakh rupees and in plain rupees.
(pause 10 seconds)
N019: Check your display. First subtract recovery from one: one minus zero point six zero equals zero point four zero for Loss Given Default. Now press fifty, times, zero point zero one, equals — zero point five zero — then times, zero point four zero, equals zero point two zero lakh rupees, which is twenty thousand rupees.
N020: Notice why Alka wants that twenty-thousand-rupee figure on the sanction note: if a loan officer ignores recovery and multiplies by sixty per cent instead of forty per cent, the branch overstates expected credit cost by half and may price out a good borrower.

**Chapter 2 · The Treasury Desk: Value at Risk**
N021: Alka now crosses the hall to Operations Officer Farooq, who is reviewing Lucknow's share of the bank's government-bond trading portfolio. Bonds do not wait a year to default — their market prices move every single day as interest rates shift.
N022: To measure that market risk in one rupee number, banks use Value at Risk — written VaR. In plain words, Value at Risk is the maximum expected loss a portfolio could suffer over a chosen holding period at a chosen confidence level under normal market conditions.
N023: Suppose Farooq reports a one-day ninety-five per cent Value at Risk of ninety-eight point seven zero lakh rupees. What does that mean for Alka? It means on ninety-five out of one hundred normal trading days, the portfolio's one-day loss will not exceed ninety-eight point seven zero lakh rupees — and on the worst five days out of one hundred, the loss could cross that mark.
N024: That picture explains the second trap. Value at Risk only guards the left-hand loss tail — no banker loses sleep over an unexpectedly large profit on the right tail. Because Value at Risk is strictly one-tailed, we NEVER use the two-tailed normal cutoffs of one point nine six or two point five eight.
N025: Instead, remember the exact one-tailed z values for VaR. At ninety-five per cent confidence, past exams use either one point six four five or one point six five. Always use whichever the question states; if neither is given, try one point six four five first and check against the choices. At ninety-nine per cent confidence, the one-tailed cutoff is two point three three, rounded from two point three two six.
N025a: If the question says ninety per cent, the one-tailed value is one point two eight. One point six four five belongs to ninety per cent only when both tails are counted, and that is the trap.
N026: For a daily trading desk where the single-day average return is tiny and treated as zero, one-day parametric Value at Risk is simply three numbers multiplied together: Position value, times the one-tailed z value, times the daily volatility — that is, the daily standard deviation of returns.
N027: Let us work Farooq's bond portfolio together. The portfolio is worth fifty crore rupees, and its daily return volatility is one point two per cent, which is zero point zero one two. First let us find one-day ninety-five per cent Value at Risk using z equal to one point six four five.
N028: On your basic calculator, press fifty times one point six four five equals. Your display shows eighty-two point two five. Now press times zero point zero one two equals. Your final display shows zero point nine eight seven crore rupees, or ninety-eight point seven zero lakh rupees.
N029: Now let us find one-day ninety-nine per cent Value at Risk on the same fifty-crore portfolio using z equal to two point three three. Press fifty, times, two point three three, equals — one hundred sixteen point five — then times, zero point zero one two, equals. Your display shows one point three nine eight crore rupees, or one hundred thirty-nine point eight zero lakh rupees. Higher confidence always demands a wider safety cushion.
N030: Now Kalpana asks Farooq a regulator's question: the older Basel rule for market risk capital looks ten days ahead, so what is the ten-day Value at Risk on this same fifty-crore bond book?
N031: Catch the third trap before touching a key: ten-day Value at Risk is NOT ten times one-day Value at Risk. Because independent daily price swings partly offset one another, variance adds with time, which means standard deviation — and therefore Value at Risk — grows with the square root of the number of days.
N032: Let us press the keys cleanly on the basic calculator, starting with the square root so there is no need for brackets. For ninety-five per cent ten-day VaR, press ten, then press the square root key once — your display shows three point one six two two seven seven six. Now press times, zero point nine eight seven, equals. Your display shows three point one two one two crore rupees, or three hundred twelve point one two lakh rupees.
N033: Do the same for ninety-nine per cent ten-day VaR: press ten and hit the square root key to get three point one six two two seven seven six. Multiply by one point three nine eight equals four point four two zero nine crore rupees. Let us check a second way by scaling daily volatility first: zero point zero one two times square root of ten is zero point zero three seven nine four seven three. Multiply by two point three three and then by fifty to get four point four two zero nine crore rupees — the same figure. Hold this hook: VaR guards one tail, and time grows by its square root.
N034: Your turn on the basic calculator. Farooq's desk holds a twenty-crore-rupee government-securities position with daily volatility of one per cent — zero point zero one. Pause if you need your calculator, and find both the one day and the ten day ninety nine per cent Value at Risk using z equal to two point three three.
(pause 22 seconds)
N035: Check your display. For one-day VaR, press twenty times two point three three equals. Your display shows forty-six point six. Now press times zero point zero one equals to get zero point four six six zero crore rupees, or forty-six point six zero lakh rupees.
N036: Now for ten-day VaR, press ten, square root — three point one six two two seven seven six — then times, zero point four six six, equals one point four seven three six crore rupees. Notice how ten-day VaR is a little over three times one-day VaR, never ten times.
N037: Now reverse the direction of time — a move that catches many officers off guard. What if a treasury report hands you a monthly volatility, say five per cent over twenty-five trading days, and asks for a one-day Value at Risk?
N038: Never plug monthly volatility straight into a daily VaR formula, and never divide by twenty-five. Just as moving up from one day to twenty-five days multiplies by the square root of twenty-five, moving down from a month to a single day divides by the square root of the number of trading days in the month.
N039: Let us work Farooq's monthly sheet on the basic calculator. The bond desk holds forty crore rupees, monthly volatility is five per cent across twenty-five trading days, and the question asks for one-day ninety-five per cent Value at Risk using z equal to one point six five.
N040: Step one: find daily volatility. The square root of twenty-five is five, so press zero point zero five, divide, five, equals — your display shows zero point zero one, or one per cent daily volatility.
N041: Step two: multiply Position, z, and daily volatility. Press forty times one point six five equals sixty-six. Now press times zero point zero one equals zero point six six crore rupees, or sixty-six lakh rupees. Let us check a second way by computing monthly VaR first and dividing by five: forty times one point six five times zero point zero five equals three point three zero crore. Divide by five and you get zero point six six crore — the same figure.
N042: Hold this third hook whenever the horizon shrinks: month to day divides by root of trading days.
N043: Your turn on the basic calculator. A treasury book of twenty-five crore rupees has a monthly volatility of six per cent across twenty-five trading days. Find its one-day ninety-five per cent Value at Risk using z equal to one point six four five.
(pause 20 seconds)
N044: Check your display. First scale volatility down from month to day: the square root of twenty-five is five, so press zero point zero six divided by five equals zero point zero one two, or one point two per cent daily. Now press twenty-five times one point six four five equals forty-one point one two five. Multiply by zero point zero one two equals zero point four nine three five crore rupees, or forty-nine point three five lakh rupees.
N045: There is one more Value at Risk variation that has appeared in past exams: when the holding period is longer — such as one full month — the question may also give you a positive expected average return, written mu. That positive expected return acts as a cushion against loss, so we subtract it from z times sigma.
N046: Let us work a classic past-exam pattern on the basic calculator. A portfolio is valued at thirty thousand rupees, with a one-month average return of ten per cent and a one-month standard deviation of twelve per cent. Calculate the one-month ninety-five per cent Value at Risk, given z equals one point six five.
N047: Because a basic calculator has no brackets, compute z times sigma first, subtract the mean, and only then multiply by the portfolio value. Press one point six five, times, zero point one two, equals — your display shows zero point one nine eight zero.
N048: Now subtract the ten per cent expected return: press minus, zero point one zero, equals — your display shows zero point zero nine eight zero. Finally multiply by the portfolio value: press times, thirty thousand, equals. Your final display shows two thousand nine hundred forty rupees.
N049: Let us verify that a second way by multiplying each piece by thirty thousand separately: thirty thousand times zero point one nine eight equals five thousand nine hundred forty, minus the expected gain of three thousand rupees, equals two thousand nine hundred forty rupees. And notice how sensitive the last rupees are to the z value: if another exam paper stated z equal to one point six four five on these exact numbers, one point six four five times zero point one two minus zero point one zero equals zero point zero nine seven four, times thirty thousand gives two thousand nine hundred twenty-two rupees. Always follow the exact z given in the question.
N050: Your turn on the basic calculator. A portfolio is worth fifty thousand rupees, with a one-month average return of eight per cent and a one-month standard deviation of fifteen per cent. Find the one-month ninety-five per cent Value at Risk using z equal to one point six four five.
(pause 20 seconds)
N051: Check your display. Step one: press one point six four five times zero point one five equals zero point two four six seven five. Step two: press minus zero point zero eight equals zero point one six six seven five. Step three: press times fifty thousand equals eight thousand three hundred thirty-seven rupees and fifty paise. For Farooq, subtracting the expected return keeps the bank from locking up excess risk capital on a portfolio that earns a steady monthly return.
N051a: What we did till now is only one way to find Value at Risk. It is called the parametric method, or variance-covariance, because it trusts the bell curve.
N051p: Some papers call it the correlation method. Using a chosen holding period and confidence level, it plugs each asset's sensitivity, volatility, and correlations straight into a bell-curve formula, without generating random price paths.
N051b: The second way is historical simulation. Take the last, say, five hundred days of real prices, line up the losses, and read the bad end. No bell curve is needed. The third is Monte Carlo simulation: the computer invents thousands of possible price paths and counts the bad ones.
N051c: So which method needs no bell curve and uses only what really happened?
(pause 7 seconds)
N051d: Historical simulation.

**Chapter 3 · The Options Desk: Payoffs, Put-Call Parity, and Five Pricing Inputs**
N052: Alka now walks to the third desk of the morning, where Kalpana has forwarded a client enquiry on options. Let us recall in one plain line what an option is: imagine an Indian importer who must pay dollars three months from now and buys a call option to fix a ceiling exchange rate — the option gives the importer the right, but never the obligation, to buy at that agreed strike price while walking away if the market rate turns cheaper.
N053: Two exercise styles matter on exam day. A European option can be exercised ONLY on its expiry date — the word European describes the exercise rule, not the continent. An American option can be exercised on any day up to and including its expiry date.
N054: At expiry, the payoff of a call or put can never drop below zero, because nobody exercises a losing right. A European call pays the spot price at expiry minus the strike price, or zero if that difference is negative. A European put pays the strike price minus the spot price at expiry, or zero if that difference is negative.
N055: Before expiry, an option's market price has two parts: Intrinsic Value — what you would pocket if it expired today — plus Time Value — the extra premium traders pay for the chance of a favourable move before expiry. Because wider price swings increase upside potential while the downside stays capped at zero, higher volatility raises BOTH call prices and put prices.
N056: Now comes the central equation at the options desk: Put-Call Parity. Consider two portfolios built on the same non-dividend-paying asset, with the same strike price K and the same expiry date T.
N057: On the left pan, hold one European call option plus cash equal to the Present Value — written PV — of the strike price. To find that Present Value, simply multiply K by the discount factor e to the minus r T that the exam gives you as a decimal. On the right pan, hold one European put option plus one unit of the underlying asset at today's spot price S.
N058: At expiry, whether the market finishes above the strike or below the strike, both pans pay the same rupee amount. Therefore, to prevent risk-free arbitrage profit, both pans must cost the same amount today: Call price plus Present Value of strike equals Put price plus Spot price.
N059: Catch the fourth trap right here: Put-Call Parity holds as an exact equality for European options ONLY. If the options are American, the holder can exercise early, which breaks the clean balance between the two pans. Hold this fourth hook: parity balances European options only.
N060: Let us work Kalpana's option quote on the basic calculator. A non-dividend stock trades today at a spot price of five hundred twenty rupees. A European call with a strike price of five hundred rupees costs forty-two rupees, and the discount factor e to the minus r T is given as zero point nine six. What is the fair price of the matching European put?
N061: Step one: find the Present Value of the strike price. Press five hundred, times, zero point nine six, equals — your display shows four hundred eighty rupees.
N062: Step two: rearrange the balance scale to isolate the put price — Put equals Call plus Present Value of strike minus Spot. Press four hundred eighty, plus, forty-two, equals — five hundred twenty-two — then minus, five hundred twenty, equals. Your final display shows two rupees.
N063: Let us check that a second way by weighing both pans of the scale: the left pan is forty-two plus four hundred eighty, which equals five hundred twenty-two rupees; the right pan is two plus five hundred twenty, which also equals five hundred twenty-two rupees. Exact balance. If a broker quoted that put at seven rupees instead of two, Farooq's desk would spot a five-rupee arbitrage mispricing immediately.
N064: Your turn on the basic calculator. A non-dividend stock trades at a spot price of three hundred ten rupees. A European put with a strike price of three hundred rupees costs eight rupees, and the discount factor e to the minus r T is zero point nine five. Find the fair price of the matching European call.
(pause 15 seconds)
N065: Check your display. First compute the Present Value of the strike: press three hundred times zero point nine five equals two hundred eighty-five rupees. Next isolate the call on the balance scale — Call equals Put plus Spot minus Present Value of strike. Press eight plus three hundred ten equals three hundred eighteen. Now press minus two hundred eighty-five equals thirty-three rupees. Check both pans: thirty-three plus two hundred eighty-five is three hundred eighteen, and eight plus three hundred ten is three hundred eighteen.
N066: Finally, before we leave the options desk, keep these exact five inputs of the classic European option pricing model handy: Spot price of the asset, Strike price, Time remaining until expiry, Risk-free interest rate, and Volatility of the asset's returns.
N067: Notice what is NOT one of those five inputs: the expected future growth rate of the stock does not enter the classic formula at all, because the pricing relies on hedging the payoff rather than guessing which way the stock will grow. Keep those exact five inputs clear for any quick objective question.
N067a: This five-input model has a famous name, Black-Scholes. And there is a second model, the binomial model. It goes step by step: at every step the price can only go up or go down, like a tree with two branches each time.
N067b: Traders also ask how much the option price moves when one input moves. These are called the Greeks. Delta is for the share price. Vega is for volatility. Theta is for time, the value that melts away each day.
N067c: Nothing else changes, only one more day passes, and your option is worth a little less. Which Greek is that?
(pause 4 seconds)
N067d: Theta.

**Case Study · Hooghly Commercial Bank, Kolkata Branch**
N068: Let us now step out of Lucknow and visit a fresh desk at Hooghly Commercial Bank's Kolkata branch, where Branch Manager Subir sits down with Credit Officer Anindita and Treasury Officer Debashish for their weekly risk review. Five questions wait there.
N069: Here is the Kolkata branch's morning sheet. First, Anindita manages a twenty-five-crore-rupee corporate loan with a two per cent Probability of Default and sixty per cent expected collateral recovery. Second, Debashish manages a twenty-crore-rupee government-bond position with daily volatility of zero point eight per cent. Third, the treasury desk tracks two European options on non-dividend stocks.
N070: Question one: compute the Expected Loss on Anindita's twenty-five-crore corporate loan in crore rupees and in lakh rupees.
(pause 10 seconds)
N071: Check your display. Subtract sixty per cent recovery from one hundred per cent to get forty per cent — zero point four zero — for Loss Given Default. Press twenty-five, times, zero point zero two, equals — zero point five zero — then times, zero point four zero, equals zero point two zero crore rupees, which is twenty lakh rupees.
N072: Question two: compute the one-day ninety-nine per cent Value at Risk on Debashish's twenty-crore government-bond position, using z equal to two point three three.
(pause 15 seconds)
N073: Check your display. Press twenty, times, two point three three, equals — forty-six point six — then times, zero point zero zero eight, equals zero point three seven two eight crore rupees, or thirty-seven point two eight lakh rupees.
N074: Question three: using that one-day figure from question two, compute the nine-day ninety-nine per cent Value at Risk on Debashish's bond position, and tell Subir why the nine-day figure does not multiply by nine.
(pause 15 seconds)
N075: Check your display. The square root of nine is exactly three. Press zero point three seven two eight, times, three, equals one point one one eight four crore rupees. It triples rather than multiplying by nine because under independent daily returns, risk scales with the square root of the holding period, never linearly with the number of days.
N076: Question four: Debashish checks a European call option with a strike price of one hundred rupees that expires today when the spot price finishes at ninety-two rupees. What is the call option's payoff at expiry?
(pause 5 seconds)
N077: The payoff is zero rupees — never minus eight rupees. The near miss is subtracting one hundred from ninety-two and writing minus eight, forgetting that an option holder simply lets a losing right expire worthless.
N078: Question five: a non-dividend stock trades at a spot price of four hundred ten rupees. A European call with a strike price of four hundred rupees trades at thirty-six rupees, and the discount factor e to the minus r T is zero point nine five. Using Put-Call Parity, find the fair price of the matching European put.
(pause 15 seconds)
N079: Check your display. First compute the Present Value of the strike: press four hundred times zero point nine five equals three hundred eighty rupees. Now press three hundred eighty plus thirty-six equals four hundred sixteen. Then press minus four hundred ten equals six rupees. Check both pans: thirty-six plus three hundred eighty equals four hundred sixteen, and six plus four hundred ten equals four hundred sixteen.

**Quick Five-Question Exam Round**
N080: Five quick questions to finish. Leave the calculator; these are about the ideas.
N081: Question one: under bank credit-risk management, which loss is meant to be covered by loan interest pricing and provisions, and which loss is meant to be absorbed by regulatory capital?
(pause 8 seconds)
N082: Expected Loss is covered by loan pricing and provisions; Unexpected Loss is absorbed by regulatory capital.
N083: Question two: a junior analyst uses a z-score of one point nine six to calculate a ninety-five per cent one-day Value at Risk. What is wrong with that choice, and which z-value should be used instead?
(pause 8 seconds)
N084: One point nine six is a two-tailed cutoff that splits five per cent across both ends of the curve. Value at Risk is strictly one-tailed on the loss side, so ninety-five per cent uses one point six four five — or one point six five if stated in the question.
N085: Question three: a treasury risk report gives monthly return volatility over twenty-five trading days and asks for a one-day Value at Risk. Should you divide the monthly volatility by twenty-five, or by the square root of twenty-five?
(pause 5 seconds)
N086: Divide by the square root of twenty-five — which is five — never by twenty-five.
N087: Question four: does Put-Call Parity hold as an exact equality for both European and American options, or for European options only?
(pause 5 seconds)
N088: European options only — early exercise in an American option breaks the exact parity equation.
N089: Question five — our last check, drawn from the classic five-input option pricing card: if the volatility of the underlying asset rises while all other inputs stay fixed, what happens to the value of a European call and the value of a European put?
(pause 5 seconds)
N090: Both rise — higher volatility increases the upside payoff potential for both calls and puts while their downside stays floored at zero.

**Close**
N091: Before we step away from Lucknow's three desks, pause and name all four hooks that carried this class.
(pause 12 seconds)
N092: First: recovery is what you save; Loss Given Default is what you lose, so Expected Loss equals Probability of Default times one minus recovery times Exposure at Default. Second: VaR guards one tail, and time grows by its square root. Third: month to day divides by root of trading days. Fourth: parity balances European options only.
[MIND MAP ON SCREEN: centre "Applied Risk Models" · "Credit Expected Loss: EL = PD × LGD × EAD; LGD = 1 minus recovery rate (trap); EL covered by pricing and provisions; Unexpected Loss absorbed by regulatory capital" · "Value at Risk Basics: Max loss over horizon at confidence; One-tailed left loss tail only; 95% uses 1.645 or 1.65 (trap); 99% one-tailed z = 2.33" · "VaR Scaling and Mean: One-day VaR = Position×z×sigma; Multi-day scales by root of days; Month to day divides by root days; Mean-adjusted VaR = Position(z×sigma - mu)" · "Option Basics: Right without obligation at strike K; European exercises only on expiry date; American exercises any day until expiry; Payoff floored at zero, Intrinsic + Time" · "Put-Call Parity: Call + PV(K) = Put + Spot; PV(K) = K × e⁻ʳᵀ; Holds for European options only; Five inputs: Spot, Strike, Time, Rate, Volatility"]
N093: Here is one short homework problem to bring to our next class: if a portfolio's one-day ninety-five per cent Value at Risk is forty lakh rupees, what is its four-day ninety-five per cent Value at Risk, assuming independent daily returns with zero mean?
N094: Close those three morning folders, and next time we step out of probability models into how a bank draws a reliable sample from thousands of customer accounts.
