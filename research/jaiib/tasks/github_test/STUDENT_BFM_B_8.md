# STUDENT_BFM_B_8: the whole subject as a student · B09b to B10

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_BFM_B_8.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 8 of 12 of Module B. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

## Who you are
You are a bank officer in a town branch, a science graduate, 29, first attempt at **CAIIB Bank Financial Management (BFM)** in May 2027. You listen on your phone after work, one class after the other, tired, with earphones. You have failed one exam before because a paid course was boring. You owe the teacher nothing.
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

## The classes

### Class B09b: VaR, back-testing and stress tests: the sums

**Warm-up**
N001: Last class we mapped the people and guardrails on Godavari Bank's trading floor; tonight we open the engine that puts a single rupee number on a bad day, Value at Risk, VaR.
N002: First, check the quick number from last class: a desk's one-day VaR is two crore. Using the square-root-of-time rule, what is its ten-day VaR?
(pause 8 seconds)
N003: Multiply two by the square root of ten. On a basic calculator, press ten, square root, giving three point one six two three; multiply by two, and you get about six point three two crore. Never multiply by ten to get twenty, because days always go under the square root.
N004: VaR questions, both theory and sums, appear in almost every recent exam cycle. By the end of tonight's class you will solve four kinds of VaR calculation on a basic calculator and explain clearly what VaR misses.
N006: One quick warm-up from our statistics class: to scale one-day volatility to nine days, do you multiply by nine, or by three?
(pause 4 seconds)
N007: Three, the square root of nine. Hold onto that instinct, because it drives half of tonight's calculator work.

**Opening**
N008: Step back onto Godavari Bank's trading floor beside Kiran's desk, holding an illustrative book of one hundred crore rupees in government bonds.
N009: Lata, in the middle office, wants to know the most this book could lose tomorrow on ninety-nine normal days out of a hundred.
N010: Pause for a second and think: is that ninety-nine percent figure the absolute worst loss possible, or can actual losses still cross it?
(pause 4 seconds)

**Chapter 1 · What VaR means and the three methods**
N013: Actual losses can still cross it. VaR sounds like a worst-case ceiling, yet it is only an exceedance threshold, never the maximum possible loss.
N014: In plain words, Value at Risk estimates the potential loss on a trading position or portfolio over a defined holding period at a chosen confidence level.
N015: Under RBI's twenty-eight November twenty twenty-five Guidance Note on Market Risk Management, banks usually choose ninety-five to ninety-nine percent confidence.
N016: Remember that twenty twenty-five Guidance Note repealed the old two thousand two Note. Now read a ninety-nine percent one-day VaR of two crore carefully.
N017: On ninety-nine normal trading days out of a hundred, loss stays within two crore. On the remaining one day in a hundred, loss can cross two crore.
N018: Notice the built-in blind spot: VaR measures potential loss, never gain, and tells you how often the fence breaks, never how deep the drop is once you fall past that fence.
N019: Every VaR figure rests on three basic parameters: the holding period, the confidence level, and the historical observation window. Raising the confidence level or lengthening the holding period always raises VaR.
N019a: Under the classic Basel nineteen ninety-six Market Risk Amendment, internal VaR models use a ninety-nine percent one-tailed confidence level, a ten-trading-day holding period, and at least one year, or two hundred and fifty trading days, of historical data.
N019b: Ten days gives a bank time to unwind illiquid positions under stress, while one full year captures a broader market cycle rather than one quiet month. A bank computing regulatory VaR under Basel cannot pick a three-day horizon or six months of calm prices.
N019c: That exact Basel quantitative standard appeared in past exams, including December twenty twenty-five.
N019d: Keep two horizons cleanly apart: ten days is the Basel internal VaR holding period, whereas one day is used later for back-testing, and confidence is ninety-nine percent one-tailed, not ninety-five.
N020: Under RBI's twenty twenty-five note, trading-book securities are marked to market daily, sensitivity and VaR limits are measured daily, and every rate used for valuation and VaR must be sourced independently of the dealing room.
N021: VaR models must be fully documented, independently validated, and have their assumptions reviewed annually under the Risk Management Committee's policy, while ALCO must understand how VaR works and where it falls short.
N021a: Remember Lata's middle office from last class: it measures risk daily, watches VaR and stop-loss limits, runs what-if simulations, and reports to ALCO independently of treasury.
N021d: In negative-wording questions on middle-office duties, examiners often slip a front-office dealing task or a back-office settlement task into the list.
N022: Now a classic India-specific trap: can an Indian commercial bank use internal VaR models to calculate its regulatory Pillar One market-risk capital?
(pause 4 seconds)
N023: No. As at thirty-first December twenty twenty-six, RBI mandates the Standardised Duration Method for commercial banks, keeping VaR strictly internal.
N024: Even RBI's twenty-one September twenty twenty-six Market Risk Directions, issued and coming into force from first April twenty twenty-seven, adopt the Simplified Standardised Approach and still do not allow internal VaR models for regulatory capital.
N025: Banks still compute VaR every day for internal limits and performance tracking because it condenses very different desks into one comparable rupee number.
[MIND MAP ON SCREEN: node "VaR: meaning & limits"]
N026: There are three main methods to calculate VaR, and they can give slightly different numbers for the same book: variance-covariance, historical simulation, and Monte Carlo simulation.
N027: First, variance-covariance, also called the parametric or correlation method. It plugs position sensitivities, volatilities, and correlations directly into a closed formula.
N028: It is fast and clean for linear trades like plain bonds and forex spots, yet it assumes a neat normal bell curve and linear payoffs, so it loses accuracy on options and underestimates crashes when returns have fat tails, meaning extreme market crashes happen more often than a normal bell curve predicts.
N029: Second, historical simulation, which is non-parametric. It takes actual past daily market moves over the last two hundred and fifty days, replays them on today's portfolio, sorts the resulting losses from worst to best, and reads off the chosen percentile.
N030: Because it uses real past moves, it handles options without assuming normality, though it leans heavily on the chosen history window: too short misses crises, too long stays stale. Simple historical simulation weights every past day equally.
N031: Hybrid or weighted historical simulation and the RiskMetrics approach instead apply exponentially declining weights, meaning yesterday's shock carries the heaviest weight while older days fade out smoothly, with RiskMetrics using a daily decay factor of zero point nine four.
N032: Third, Monte Carlo simulation. You specify a statistical model with volatilities, correlations, and distributions, generate thousands of random future price paths, revalue the portfolio on every path, and read the target percentile.
N033: Monte Carlo handles complex non-linear instruments like options very well, yet it demands heavy computing power and carries model-specification risk if your chosen model is wrong.
[MIND MAP ON SCREEN: node "Three VaR methods"]
N033a: Monte Carlo's random-path definition came up in past exams, including July twenty twenty-four.
N033b: Watch a subtle naming trap: examiners sometimes attach Monte Carlo's random-path description to the correlation method, whereas correlation method is another name for parametric variance-covariance VaR.
N034: Quick three-point check on VaR concepts. One: does a ninety-nine percent VaR guarantee that losses cannot cross that rupee figure?
(pause 4 seconds)
N035: No, one percent of days can breach it, and VaR says nothing about how large a breach can be.
N036: Two: which VaR method avoids assuming a normal distribution by replaying actual past daily market moves?
(pause 4 seconds)
N037: Historical simulation, because it uses observed past returns directly.
N038: Three: under RBI's Market Risk Directions effective first April twenty twenty-seven, can Indian commercial banks use internal VaR for regulatory capital?
(pause 4 seconds)
N039: No, those Directions adopt the Simplified Standardised Approach, keeping VaR internal.
N040: Keep this core picture steady: VaR is a cut-off crossed on one day in a hundred, never the worst possible loss; variance-covariance uses a normal formula, historical simulation replays past days, Monte Carlo draws random paths, and Indian banks keep VaR internal.

**Chapter 2 · Computing VaR on the calculator**
N041: Now let us work the calculator sums. Quick bridge first: which of the three VaR methods assumes normal returns and uses a closed formula?
(pause 4 seconds)
N042: Variance-covariance, the parametric method, and that closed formula is what your exam tests on a basic calculator.
N043: Here is the single-position formula in plain words: VaR equals position value, times daily volatility, times the zed-score, times the square root of days.
N044: Two one-tailed zed-scores come up constantly: ninety-five percent confidence uses one point six five, more precisely one point six four five.
N045: Ninety-nine percent confidence uses two point three three, more precisely two point three two six. Higher confidence always means a larger zed-score and a larger VaR.
N045a: Memorise one point six five and two point three three because no-option exam questions often omit them. However, if a question prints its own zed-score, such as two for ninety-five percent, always use the printed number.
N045b: For example, on a sixty-thousand-rupee position with two percent daily volatility, one standard deviation is one thousand two hundred rupees. With a printed zed-score of two, one-day VaR is two thousand four hundred rupees; overriding it with one point six five gives one thousand nine hundred and eighty and loses the mark.
N045c: Watch two quick unit traps too. If the prompt gives share count and share price, multiply them first to get position value. And always check crore versus lakh before typing your answer, remembering one crore is one hundred lakh, so zero point eight eight four two crore equals eighty-eight point four two lakh.
N046: Sum one, worked step by step. Kiran's desk holds one hundred crore rupees of government bonds with a daily volatility of zero point eight zero percent.
N047: Find Kiran's one-day VaR at ninety-nine percent confidence, using zed equal to two point three three. Run the keys once on your own; I can wait if you pause.
(pause 12 seconds)
N048: On your calculator, press one hundred, times, zero point eight, percent, times, two point three three, equals.
N049: You get one point eight six four crore, or one point eight six crore rupees rounded to two decimals.
N050: Watch the classic slip: forgetting the percent key gives one hundred and eighty-six crore, bigger than the entire hundred-crore bond book.
N050a: Sometimes a question gives a bond's market price, say ninety-eight point five zero rupees, and its one-standard-deviation daily move in paise, say thirty paise, instead of a percentage. First divide thirty paise by one hundred to get zero point three zero rupees.
N050b: Since percentage volatility is zero point three zero divided by ninety-eight point five zero, multiplying by the bond price and dividing by it cancel out, one-day VaR is simply zero point three zero times the zed-score. At ninety-nine percent confidence, zero point three zero times two point three three gives zero point six nine nine rupees, or about seventy paise.
N050c: If the prompt asks for the VaR-adjusted worst valuation at that confidence level, subtract zero point six nine nine from ninety-eight point five zero to get ninety-seven point eight zero rupees.
N050d: The unit trap here is forgetting to divide paise by one hundred, which inflates your VaR by a hundred times.
N051: Sum two: take the same bond book with a one-day VaR of one point eight six four crore, and find its ten-day VaR.
N052: The tempting shortcut is multiplying by ten to get eighteen point six four crore, yet that is wrong.
N053: Under the square-root-of-time rule, multiply one-day VaR by the square root of ten, never by ten.
N054: Press ten, square root, times, one point eight six four, equals. What figure do you get?
(pause 8 seconds)
N055: Five point eight nine crore rupees, less than a third of the wrong linear guess.
N056: Remember the assumption behind square-root-of-time scaling: daily returns must be independent and identically distributed.
N057: Sum three, shifting confidence levels. Suppose one-day VaR at ninety-five percent confidence is three point three zero crore rupees.
N058: Find the one-day VaR at ninety-nine percent confidence, using zed-scores one point six five and two point three three. Stop the video here if you'd like to press the keys yourself.
(pause 12 seconds)
N059: Scale by the ratio of zed-scores: press three point three, divided by, one point six five, times, two point three three, equals.
N060: That gives four point six six crore rupees.
N061: If you got three point four four crore, you multiplied by ninety-nine over ninety-five. Never scale by the ratio of percentages; always scale by the ratio of zed-scores.
N062: Two quick scaling checks. One: if the holding period rises from one day to four days, by what factor does VaR rise?
(pause 4 seconds)
N063: Two, which is the square root of four.
N064: Two: dropping from ninety-nine percent to ninety-five percent confidence makes VaR smaller or larger?
(pause 4 seconds)
N065: Smaller, because the zed-score drops from two point three three to one point six five.
N066: Lock this second rule down: single-position VaR is position times daily volatility times zed-score times square root of days; scale days by square root of t, scale confidence by the ratio of zed-scores, and obey any printed zed-score.
[MIND MAP ON SCREEN: node "Single-position VaR sums"]
N066a: Now let us work one multi-step branch case in today's exam style, where you derive volatility from raw daily returns before computing VaR. That exact chain, mean to variance to standard deviation to VaR, came up in June twenty twenty-six.
N066b: Godavari Bank's treasury holds four thousand corporate bonds priced at one thousand rupees each. Over the last five trading days, daily returns were plus four percent, minus two percent, plus two percent, zero percent, and plus one percent.
N066c: Step one: find the total portfolio value and the mean daily return across those five days. Take the time you need on the calculator, and pause me if it helps.
(pause 12 seconds)
N066d: Four thousand times one thousand gives forty lakh rupees. For the mean, add four minus two plus two plus zero plus one, which equals five; divide by five to get one percent.
N066e: Step two: find the population variance. Take those same five returns, four, minus two, two, zero, and one, subtract the one percent mean from each, square each difference, and divide the sum by five. Pause for a moment if you like.
(pause 20 seconds)
N066f: The five deviations from one percent are plus three, minus three, plus one, minus one, and zero. Square them to get nine, nine, one, one, and zero; they add to twenty, and twenty divided by five gives a variance of four.
N066g: Step three: take the square root of variance to get daily volatility, the standard deviation. What is it?
(pause 4 seconds)
N066h: Square root of four equals two percent daily volatility.
N066i: Step four: compute the one-day VaR on forty lakh rupees at two percent daily volatility and ninety-nine percent confidence, using zed equal to two point three three.
(pause 10 seconds)
N066j: Two percent of forty lakh is eighty thousand rupees; multiply eighty thousand by two point three three, and one-day VaR is one lakh eighty-six thousand four hundred rupees.
N066k: Step five: scale that one-day VaR of one lakh eighty-six thousand four hundred to a twenty-five-day holding period, and state your answer in lakh rupees.
(pause 10 seconds)
N066l: Square root of twenty-five is five; five times one lakh eighty-six thousand four hundred gives nine lakh thirty-two thousand rupees, or nine point three two lakh.
N066m: Notice how every single step feeds the next, and always check crore versus lakh before typing an option-less answer.

**Chapter 3 · Two positions with correlation**
N067: Before we put two trading books side by side, one last quick check on time scaling: to move one-day VaR to sixteen days, what number do you multiply by?
(pause 4 seconds)
N068: Four, the square root of sixteen. Now picture Kiran's floor holding two books side by side: bonds with a VaR of four crore, and equities with a VaR of three crore.
N069: Most people immediately add four plus three to get seven crore, yet that undiversified sum holds only in one extreme case.
N070: Simple addition works only when correlation rho is plus one, meaning both books move in perfect lockstep. Whenever correlation is below plus one, diversification cuts combined risk.
N071: Here is the two-position portfolio VaR formula in words: take the square root of VaR one squared, plus VaR two squared, plus two times rho times VaR one times VaR two.
N072: Try it with bond VaR four crore, equity VaR three crore, and correlation rho equal to plus zero point five zero. Work the three pieces inside the root, pause if you need a second, and take the square root.
(pause 18 seconds)
N073: Check each piece: four squared is sixteen, and three squared is nine.
N074: Now the middle cross term: two times zero point five times four times three equals twelve.
N075: Add sixteen plus nine plus twelve to get thirty-seven, then press square root once.
(pause 4 seconds)
N076: You get six point zero eight crore rupees. Compared with the seven crore undiversified sum, diversification saved zero point nine two crore.
N077: Keep two quick boundary shortcuts handy. When correlation is zero, the cross term vanishes, leaving square root of sixteen plus nine, which is five crore.
N078: When correlation is minus one, the two books move in exact opposite directions, so they offset directly: four minus three leaves just one crore of VaR.
N079: Two quick checks on combining books. One: when correlation is plus one, what is the diversification benefit?
(pause 4 seconds)
N080: Zero, because combined VaR simply equals the plain sum of the two standalone VaRs.
N081: Two: if correlation turns negative, is combined portfolio VaR above or below the zero-correlation figure?
(pause 4 seconds)
N082: Below, because the two-rho cross term turns negative and subtracts from the total inside the square root.
N083: Carry this portfolio rule with you: combined VaR is square root of VaR one squared plus VaR two squared plus two rho VaR one VaR two; only correlation plus one adds straight, and anything below plus one earns diversification savings.
[MIND MAP ON SCREEN: node "Two-position VaR & correlation"]

**Chapter 4 · Back-testing and stress tests**
N084: Now that you can build VaR, let us ask how a bank proves its VaR model actually tells the truth.
(pause 3 seconds)
N085: How does a bank check yesterday's VaR forecast against what really happened in the market today?
(pause 4 seconds)
N086: Through back-testing, which is mandatory under RBI's twenty twenty-five Guidance Note. Every day you compare yesterday's one-day VaR against today's actual trading loss.
N087: Every day the loss exceeds VaR counts as an exception, or outlier. Back-testing always uses one-day VaR, never ten-day VaR, because a trading desk changes its positions over ten days.
N088: Under Basel rules, banks compare one-day VaR against both hypothetical clean profit and loss, meaning yesterday's static portfolio revalued with no intraday trades, and actual dirty profit and loss including intraday trading, excluding fees and commissions. The higher exception count governs.
N089: Formal back-testing runs quarterly over the most recent twelve months, or two hundred and fifty trading days, at ninety-nine percent confidence, where an accurate model averages two point five exceptions.
N090: Basel's traffic-light table sorts those two hundred and fifty days into three zones. Green is zero to four exceptions: plus factor zero, keeping the capital multiplier at three.
N091: Yellow, or Amber, is five to nine exceptions, where the bank must prove its model is sound. Notice the easy pattern in the plus factor: it starts at zero point four zero for five exceptions, climbs by zero point one zero to zero point five zero at six, jumps by zero point one five to zero point six five at seven, then steps by zero point one zero again to zero point seven five at eight and zero point eight five at nine.
N092: Red is ten or more exceptions: an automatic plus one lifts the multiplier from three to four, the supervisor steps in, and a persistently red model can be disallowed.
[MIND MAP ON SCREEN: node "Back-testing & traffic lights"]
N093: Basel lists four causes of exceptions: broken basic integrity of the model, which is the most serious; poor model precision; bad luck or an unexpected market regime shift; and intraday trading losses.
N094: Globally, because VaR ignores how deep losses go beyond the cut-off, Basel's Fundamental Review of the Trading Book, FRTB, replaced ninety-nine percent VaR with Expected Shortfall at ninety-seven point five percent, which averages all losses beyond that cut-off.
N095: Even a Green-zone VaR model can fail in a real crash when correlations suddenly jump to plus one. That is why RBI requires stress testing alongside VaR.
N096: Stress testing is the forward-looking evaluation of a bank's position under severe but plausible events, complementing backward-looking VaR rather than replacing it.
N097: Three core techniques lead: sensitivity analysis shocks one factor at a time; scenario analysis shocks several factors together using historical or hypothetical crises; and reverse stress testing starts from a survival-threatening failure and works backwards to see what could trigger it.
N098: Keep both RBI frequencies straight: the twenty twenty-five Guidance Note expects stress tests preferably quarterly, while the twenty twenty-five Capital Adequacy Directions Annex Four require Internal Capital Adequacy Assessment Process, ICAAP, stress tests at least half-yearly with an annual framework review.
N099: A good stress test fits current positions, covers relevant market rates, tests regime shifts and illiquidity, sparks management debate, and links market risk with credit risk.
N100: Its main limitation is clear: unlike VaR, stress tests attach no probabilities to outcomes, the one exception being a specialist tail-statistics method called Extreme Value Theory; shock choices also stay subjective, and pulling the data together demands heavy IT work.
[MIND MAP ON SCREEN: node "Stress tests vs VaR"]
N101: Two quick checks on back-testing and stress tests. One: over two hundred and fifty trading days at ninety-nine percent confidence, seven exceptions put a model in which traffic-light zone?
(pause 4 seconds)
N102: Yellow zone, with a plus factor of zero point six five.
N103: Two: why do banks run stress tests alongside VaR?
(pause 4 seconds)
N104: Because VaR relies on past normal data and misses extreme tail losses and sudden correlation breakdowns.
N105: Keep this final check clear: back-testing checks one-day VaR over two hundred and fifty days into Green zero to four, Yellow five to nine, and Red ten plus; stress testing looks forward into extreme tails without probabilities.
N105a: Now an exam-style practice round with seven fresh questions. Question one, no-options numerical: two thousand shares at four hundred rupees each; daily volatility one point five percent; ninety-nine percent confidence with zed two point three three. Pause if needed and find the sixteen-day VaR in rupees.
(pause 18 seconds)
N105b: One lakh eleven thousand eight hundred and forty rupees. Position is eight lakh; times one point five percent is twelve thousand; times two point three three is twenty-seven thousand nine hundred and sixty; times square root of sixteen, which is four, gives one lakh eleven thousand eight hundred and forty.
N105c: Question two, no-options numerical: a twenty-crore book has one percent daily volatility, and the question prints zed equal to two for ninety-five percent confidence. Pause here if you'd like a little longer.
(pause 15 seconds)
N105d: One hundred and twenty lakh. Follow the printed zed of two: twenty crore times one percent is zero point two crore; times two is zero point four; times square root of nine, which is three, gives one point two zero crore, or one hundred and twenty lakh.
N105e: Question three, short case: a bond trades at one hundred and two point five zero rupees with a one-standard-deviation daily move of forty paise. Find one-day VaR at ninety-five percent confidence using zed one point six five.
(pause 10 seconds)
N105f: Zero point six six rupees, or sixty-six paise. Convert forty paise to zero point four zero rupees and multiply by one point six five; the one hundred and two point five zero price cancels out.
N105g: Question four: over the last two hundred and fifty trading days, a bank's VaR model recorded three exceptions. Which traffic-light zone, and what capital multiplier?
(pause 6 seconds)
N105h: Green zone. Three sits inside zero to four, so the plus factor is zero and the multiplier stays at three.
N105i: Question five, three short statements; judge each true or false as I read. One: Basel's Market Risk Amendment uses ninety-nine percent one-tailed confidence, ten days, and at least one year of data. Two: back-testing uses ten-day VaR. Three: Indian banks use internal VaR for regulatory capital. Which statements are right?
(pause 12 seconds)
N105j: Only statement one. Back-testing uses one-day VaR, and RBI mandates the standardised approach for regulatory capital rather than internal VaR.
N105k: Question six: which VaR method generates thousands of random price paths from a chosen model and revalues the portfolio on each: historical simulation, correlation method, Monte Carlo simulation, or sensitivity analysis?
(pause 6 seconds)
N105l: Monte Carlo simulation. Remember that correlation method is another name for parametric variance-covariance VaR.
N105m: Question seven, no-options numerical: two desks have standalone VaRs of six crore and eight crore, with correlation minus one. Find the combined VaR in crore rupees.
(pause 8 seconds)
N105n: Two crore. At correlation minus one the two books move exactly opposite each other, so their VaRs offset directly: eight minus six.
N105o: That closes the round, and four branches of tonight's map are still empty. Which four ideas belong there? Name them to yourself before I fill them in.
(pause 6 seconds)

**Close**
N110: First, VaR is an exceedance cut-off rather than a worst-case ceiling, built via variance-covariance, historical simulation, or Monte Carlo, and kept internal in India. Second, single-position VaR multiplies position, volatility, zed-score, and square root of days, scaling confidence only by zed-score ratios. Third, combining two books earns diversification savings whenever correlation sits below plus one. And fourth, one-day back-testing checks accuracy through Green, Yellow, and Red zones while stress testing peers forward into extreme crashes.
[MIND MAP ON SCREEN: all 4 nodes illuminate and connect to "Market Risk Measurement"]
N111: With those four pillars steady, you can solve all four VaR calculations on a basic calculator and separate VaR, back-testing, and stress testing cleanly in any exam case.
N112: One short sum to try before next class: fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Work out both the one-day VaR and the four-day VaR.
N113: Next class we step over to the credit desk, where we meet the three numbers that turn a corporate borrower's default risk into expected loss.
N114: That completes VaR, back-testing, and stress testing. Rest well tonight, try that short fifty-crore sum, and OfficerOS opens the credit desk next.

### Class B10: Credit risk measured

**Warm-up**
N001: Tonight we leave the dealing floor behind and walk straight to the credit desk, where the largest slice of any Indian bank's risk sits.
N002: First, check the short sum from last class: fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Take a moment to work out the one-day VaR and the four-day VaR.
(pause 12 seconds)
N003: One-day VaR is fifty times one percent times two point three three, which gives one point one six five crore. Four-day VaR multiplies by the square root of four, which is two, giving two point three three crore.
N004: One quick bridge from our Basel classes: under the Foundation Internal Ratings-Based approach, Foundation IRB, who supplies Loss Given Default, LGD?
(pause 4 seconds)
N005: The regulator supplies LGD, while the bank estimates only Probability of Default, PD.
N006: Tonight's unit carries heavy exam weight: Expected Loss sums, Altman's Zed-score, and CreditMetrics show up repeatedly in recent papers.
N007: By the end of tonight's class you will map who governs credit risk inside a bank, calculate Expected Loss across different facilities, and score a corporate borrower.

**Opening**
N008: Picture a mid-corporate branch on Monday morning where two companies each request a twenty-crore term loan.
N009: Hosur Precision Tools carries a one percent chance of default, while Krishnapatnam Infra carries a five percent chance.
N011: Same twenty-crore loan size, yet very different average expected losses. Should the bank cover that average expected loss from its capital, or from loan pricing and provisions?
(pause 4 seconds)

**Chapter 1 · What credit risk is, where it lives, and who runs it**
N012: Keep that answer in mind; we test it once the numbers are on the board. First, credit risk is the possibility of loss when a borrower's or counterparty's credit quality deteriorates.
N013: It is tempting to think credit risk lives only inside loans, yet that is incomplete.
N014: Under RBI's Guidance Note on Credit Risk Management, credit risk arises in five places, and direct lending is only the first.
N015: Second is non-fund facilities, guarantees and letters of credit, when they crystallise, meaning the bank has to pay out and the customer fails to reimburse.
N016: Third is treasury operations when a counterparty stops paying; fourth is securities trading when settlement fails; and fifth is cross-border exposures when a sovereign restricts foreign-currency transfers.
N017: Credit risk has two distinct components. First is default risk: outright inability or unwillingness to pay principal or interest.
N017a: In a bank's quarterly risk report, even delayed repayments or overdue instalments from large borrowers signal credit risk well before formal default, because cash-flow strain weakens repayment capacity.
N017b: For instance, if three large textile borrowers delay their term-loan instalments by forty days, the branch flags rising credit risk immediately rather than waiting for non-performing asset status.
N017c: Spotting credit risk from borrower repayment delays came up in past exams, including June twenty twenty-six.
N017d: In a multi-risk report case, delayed borrower instalments often sit beside liquidity or market numbers; link payment delays straight to credit risk, not liquidity or operational risk.
N018: The second component is credit-spread or downgrade risk: portfolio value drops because credit quality weakens or is perceived to weaken, even without an outright default.
N019: Under RBI's twenty twenty-five Credit Risk Management Directions, updated first October twenty twenty-six, every commercial bank must strictly follow RBI's twelve October two thousand two Guidance Note on Credit Risk Management.
N020: That framework runs across four stages, identify, measure, monitor and control, and mitigate, resting on three building blocks: Policy and Strategy, Organisational Structure, and Operations and Systems.
N021: Now trace the four-tier governance pyramid from the top down. At the apex sits the Board of Directors.
N022: The Board holds overall responsibility, approves the credit risk strategy, risk appetite, comprehensive policy, and aggregate limits, while senior management implements them.
N023: Tier two is the Risk Management Committee of the Board, RMCB, which must have a majority of non-executive directors and meet at least quarterly with a quorum of three members.
N024: An independent director chairs the RMCB, and it coordinates integrated risk management across credit, market, and operational risk.
N025: Tier three is the executive Credit Risk Management Committee, CRMC, headed by the Chairman, CEO, or Executive Director, alongside the heads of Credit, Treasury, Credit Risk Management Department, and the Chief Economist.
N026: Watch this classic governance trap: who decides prudential limits on large credit exposures, the Credit Department, or the CRMC?
(pause 4 seconds)
N027: The CRMC, never the Credit Department. The CRMC implements Board policy, recommends rating standards, and decides delegation of sanction powers and prudential limits on large credit exposures.
N028: Tier four is the Credit Risk Management Department, CRMD, strictly independent of the Credit Administration Department. Notice the one-letter anchor: CRMC ends in C for Committee, the executives who set prudential limits; CRMD ends in D for Department, the independent risk staff who measure risk, enforce limits, design rating systems, and run loan reviews.
N029: RBI mandates strict separation between credit risk management and credit sanction. Under the twenty twenty-five Governance Directions, the Chief Risk Officer, CRO, holds a fixed tenure with Board approval and carries zero business targets.
N030: The CRO reports directly to the MD and CEO or to the RMCB; if reporting to the MD and CEO, the RMCB meets the CRO quarterly without the MD and CEO present.
[MIND MAP ON SCREEN: node "Credit risk: organisation"]
N031: Test yourself on three quick governance scenarios. One: if a bank issues a performance guarantee, does that carry credit risk?
(pause 4 seconds)
N032: Yes, if the guarantee crystallises and the customer fails to pay. Two: a corporate bond loses value after a rating downgrade with no default. Which component of credit risk is that?
(pause 4 seconds)
N033: Downgrade or credit-spread risk. Three: can a bank's Chief Risk Officer also serve as Chief Financial Officer or Head of Internal Audit?
(pause 4 seconds)
N034: No. RBI strictly prohibits dual hatting for the CRO.
N035: Anchor this first block cleanly: credit risk spans loans, guarantees, treasury, settlements, and cross-border transfers, through default or downgrade; the Board sets appetite, RMCB coordinates, CRMC sets prudential limits, CRMD enforces independently, and the CRO never wears a second hat.

**Chapter 2 · Identifying and rating the borrower**
N036: Now let us step from governance into how a bank spots credit risk before sanction. First, who approves the bank's credit risk appetite, the Board, or the CRMC?
(pause 4 seconds)
N037: The Board approves risk appetite, while the CRMC implements policy. Before sanctioning any loan, a bank identifies credit risk using five tools.
N038: Five tools work together: independent credit appraisal, rigorous KYC, audited financials checking promoter equity quality, Credit Information Reports from credit bureaus, and industry plus concentration checks.
N039: Appraisal must be the bank's own, never outsourced blindly to a borrower's consultant. And while banks fix Board-approved consumer-credit sub-limits and mandate bureau checks, specific score cut-offs like seven hundred or seven fifty are bank-internal illustrations, not RBI regulatory floors.
N040: Next comes the Credit-risk Rating Framework, CRF. Instead of crude good-or-bad labels, it assigns a summary grade used for credit selection, pricing, portfolio analysis, monitoring, and measuring aggregate risk.
N041: RBI advises using an internal scale distinct from external agency grades like triple-A, for example numeric one to nine where one is safest, so nobody confuses internal and external ratings.
N042: Quick check on scope: should a bank rate only large corporate loans, or all credit exposures?
(pause 4 seconds)
N043: All exposures, because smaller long-tenure loans can also suffer serious credit erosion. And while front-office staff may assign an initial rating, final approval and monitoring must stay with independent risk staff.
N044: For corporate borrowers, a rating model weighs four parameter families: financial risk, business risk, industry risk, and management risk.
N045: Financial risk checks ratios like debt-to-equity and debt service coverage ratio, DSCR; business and industry risk look at market position and cyclicality; and management risk checks integrity, track record, and succession.
N046: Now compare credit rating with credit scoring: which one is used standalone for high-volume retail and small-business loans?
(pause 4 seconds)
N047: Credit scoring. Retail and small-business lending relies on statistical scorecards, whereas large corporate lending combines quantitative ratios with qualitative business, industry, and management judgement.
N048: Peculiar sectors like real-estate developers, finance companies, and project finance need separate segment-wise rating models. Banks also track rating migration, meaning how borrowers upgrade or downgrade across grades over time.
N049: Overall, banks measure credit risk through three routes: internal credit ratings, external agency ratings under the Standardised Approach, and regulatory IRB parameters, PD, LGD, Exposure at Default or EAD, and maturity.
[MIND MAP ON SCREEN: node "Credit risk: rating"]
N050: Check three rating distinctions before we move to numbers. One: name the four corporate rating-parameter families.
(pause 5 seconds)
N051: Financial, business, industry, and management risk. Two: what is the term for tracking borrowers moving from grade two down to grade five over time?
(pause 4 seconds)
N052: Rating migration. Three: can the relationship manager who sourced a corporate loan also give final approval to its risk rating?
(pause 4 seconds)
N053: No, assigning and approving ratings must always be segregated.
N054: Keep this second rule steady: rate all exposures on an internal scale distinct from external agency grades, separate who assigns a rating from who approves it, weigh financial, business, industry, and management risk for corporates, use credit scoring standalone for retail, and track migration.

**Chapter 3 · Expected Loss, Unexpected Loss, and Risk-Based Pricing**
N055: Now let us open the quantitative numbers. One fast check before we do: should a steel manufacturer and a real-estate developer share the exact same rating model?
(pause 4 seconds)
N056: No, peculiar sectors need their own segment-wise models. Now return to our opening Monday-morning question about Hosur Precision Tools and Krishnapatnam Infra.
N057: If you guessed that bank capital covers the average expected loss, you just spotted the single biggest exam trap in this unit.
N058: Average forecast credit loss is called Expected Loss, EL, and banks treat it as a normal cost of doing business.
N059: Expected Loss is covered by loan pricing, through the interest spread, and by provisions, never by capital.
N060: Peak tail losses that spike far above Expected Loss are Unexpected Loss, UL, and that is what bank capital absorbs.
N061: Here is the core formula in plain words: Expected Loss equals Probability of Default, PD, times Loss Given Default, LGD, times Exposure at Default, EAD.
N062: PD is the one-year likelihood that a borrower defaults. LGD is the percentage of exposure lost if default happens, which equals one minus the recovery rate.
N062a: Both the full forms of PD, LGD, and EAD and the Expected Loss calculation appeared in June twenty twenty-three and June twenty twenty-six.
N062b: Watch two common slips on option-less Expected Loss sums: multiplying by the recovery rate directly instead of one minus recovery, and mixing up crore and lakh in the final answer.
N063: EAD is the rupee amount exposed at default: drawn on-balance-sheet balance plus any undrawn commitment multiplied by its credit conversion factor, CCF.
N064: Let us solve Hosur Precision Tools first: EAD twenty crore, PD one percent, LGD forty percent.
N065: Press twenty, times, one percent, times, forty percent, equals zero point zero eight crore, or eight lakh rupees.
N066: Now Krishnapatnam Infra: EAD twenty crore, PD five percent, LGD sixty percent. Press twenty, times, five percent, times, sixty percent.
N067: Zero point six zero crore, or sixty lakh rupees, seven and a half times higher on the exact same loan size, which is why Krishnapatnam pays a higher credit risk premium.
N068: Your turn on a classic trap: EAD is fifty crore, PD is two percent, and the recovery rate is sixty-five percent. Compute Expected Loss.
(pause 10 seconds)
N069: Zero point three five crore, or thirty-five lakh rupees. Because recovery is sixty-five percent, LGD is one hundred minus sixty-five, which is thirty-five percent.
N070: If you landed on sixty-five lakh, you multiplied by the recovery rate itself. Always subtract recovery from one hundred percent first.
N071: Now suppose a branch portfolio holds three loans whose individual Expected Losses are zero point two four crore, zero point four five crore, and zero point three six crore.
N072: Add them straight across: zero point two four plus zero point four five plus zero point three six equals one point zero five crore.
N073: Portfolio Expected Loss is always the simple sum of individual Expected Losses; correlation matters for Unexpected Loss, never for Expected Loss.
N073a: Now work one full branch case in today's exam style across three facilities for a single borrower, Krishna Polymers Limited, where you compute EAD and LGD before finding Expected Loss.
N073b: Krishna Polymers holds three facilities at your branch: a term loan, a cash credit limit with an undrawn slice, and a performance guarantee. We will take each facility's numbers one at a time.
N073e: Step one, term-loan Expected Loss: forty crore fully drawn, PD two percent, recovery sixty percent so LGD is forty percent. Work forty times two percent times forty percent.
(pause 8 seconds)
N073f: Zero point three two crore, or thirty-two lakh rupees.
N073g: Step two, cash-credit EAD: fifteen crore drawn plus twenty-five crore undrawn at a twenty percent CCF. What is the total EAD?
(pause 8 seconds)
N073h: Twenty-five times twenty percent is five crore; add fifteen drawn, giving twenty crore EAD.
N073i: Now find cash-credit Expected Loss on that twenty crore EAD at PD two percent and LGD forty percent.
(pause 6 seconds)
N073j: Zero point one six crore, or sixteen lakh rupees.
N073k: Step three, performance-guarantee EAD: thirty crore face value at a fifty percent CCF. What is the EAD?
(pause 6 seconds)
N073l: Fifteen crore.
N073m: With fifty percent recovery, guarantee LGD is fifty percent. Now find guarantee Expected Loss on fifteen crore EAD at PD two percent and LGD fifty percent.
(pause 8 seconds)
N073n: Zero point one five crore, or fifteen lakh rupees.
N073o: Step four, add all three Expected Losses, thirty-two lakh plus sixteen lakh plus fifteen lakh, for Krishna Polymers' total Expected Loss.
(pause 6 seconds)
N073p: Zero point six three crore, or sixty-three lakh rupees.
N073q: Notice how EAD shifts by facility before you touch Expected Loss: term loans use drawn balance, working capital adds undrawn times CCF, and guarantees convert face value via CCF.
N074: Under RBI's Interest Rate on Advances Directions, the credit risk premium in a loan's interest spread reflects borrower rating, Expected Loss, and collateral.
N075: Important borrower-protection rule: a bank cannot raise an existing borrower's credit risk premium simply because market costs rise; it may raise the credit spread only when that borrower's credit risk profile actually deteriorates, backed by a full risk-profile review.
N076: Under RAROC, Risk-Adjusted Return on Capital, banks also price for Unexpected Loss economic capital against a minimum hurdle rate, which we will build in detail in the profitability classes.
N077: Note one regulatory timeline: on twenty-seven April twenty twenty-six, RBI issued its three-stage Expected Credit Loss, ECL, provisioning Directions and its revised Basel Three Credit Risk Standardised Directions.
N078: Both take effect on first April twenty twenty-seven, so as at thirty-first December twenty twenty-six they are issued and coming, while current asset-classification and capital rules still govern.
[MIND MAP ON SCREEN: node "Credit risk: EL/UL"]
N079: Run three fast checks on Expected Loss. One: what absorbs Unexpected Loss, provisions, or bank capital?
(pause 4 seconds)
N080: Bank capital. Two: EAD is ten crore, PD is three percent, and LGD is fifty percent. What is Expected Loss in lakh?
(pause 8 seconds)
N081: Fifteen lakh rupees. Three: can a bank raise an existing borrower's credit risk premium just because the bank's own funding costs went up?
(pause 4 seconds)
N082: No; credit risk premium rises only when the borrower's own credit risk profile deteriorates, supported by a full review.
N083: Carry this third rule with you: Expected Loss is PD times LGD times EAD, where LGD is one minus recovery and EAD adds undrawn commitments times CCF; pricing and provisions absorb Expected Loss, while bank capital absorbs Unexpected Loss.

**Chapter 4 · Credit Risk Models: CreditMetrics, KMV, and Altman Z-Score**
N084: Now let us meet the three classic credit-risk models that exams love. Warm up with one number: if recovery rate is seventy percent, what is LGD?
(pause 4 seconds)
N085: Thirty percent. Now look closely at CreditMetrics, Moody's KMV structural default model, and Altman's Zed-score.
N086: First is CreditMetrics, developed by JP Morgan in nineteen ninety-seven, a mark-to-market portfolio credit-risk model.
N086a: Identifying CreditMetrics as JP Morgan's model appeared in June twenty twenty-three and June twenty twenty-six.
N086b: Watch a favourite statement trap: examiners sometimes attach the equity-as-a-call-option idea to CreditMetrics, when that belongs to KMV.
N087: CreditMetrics does not wait for outright default. It starts with a transition matrix showing one-year probabilities of migrating across rating grades, covering upgrades, downgrades, and default.
N088: It revalues each future rating state using forward credit spreads, meaning projected extra yields for riskier grades, then aggregates portfolio risk using correlations of rating migrations across borrowers.
N089: Second is the KMV model, built on Robert Merton's nineteen seventy-four structural framework, which treats a company's equity as a call option on its underlying assets.
N090: Using share-price value and volatility, KMV calculates Distance to Default and maps it to an Expected Default Frequency, EDF, measuring how far firm asset value sits above the debt threshold, called the default point, where default triggers.
N090a: A fourth name sometimes stands in the options: CreditRisk Plus, from Credit Suisse, in nineteen ninety-seven. It looks only at default, like an insurance company counts accidents. Downgrades do not interest it.
N091: Third is Edward Altman's Zed-score from nineteen sixty-eight, a multiple discriminant analysis statistical model built for listed manufacturing companies.
N091a: It combines five financial ratios to score companies, never individual retail borrowers. In Altman's original test it flagged failing firms correctly about ninety-five percent of the time one year before failure and about seventy-two percent two years before.
N092: Watch the direction trap: a high Zed-score is not like a high fever; it means the exact opposite.
N093: Because every weight in the formula is positive, a higher Zed-score means healthier ratios and lower default risk.
N094: Memorise the three zones cleanly: above two point nine nine is the Safe Zone; one point eight one to two point nine nine is the Grey Zone; and below one point eight one is the Distress Zone.
N094a: Examiners love reversing that sign in statement questions, claiming a higher Zed-score signals higher default risk; higher always means safer.
N095: Build the five-ratio formula one pair at a time: one point two times X one, which is working capital over total assets; plus one point four times X two, retained earnings over total assets.
N095a: Next carries the heaviest weight: three point three times X three, which is EBIT, earnings before interest and tax, over total assets.
N096: Then zero point six times X four, market value of equity over book value of total liabilities; and one point zero times X five, sales over total assets.
N097: Keep two variants in mind: private manufacturers use Zed-prime with book equity in X four, and non-manufacturers use Zed-double-prime, which drops X five.
N098: Let us score Southern Gears Limited, a listed manufacturer with one hundred crore in total assets.
N099: Its first three ratios as decimals are: X one zero point one five, X two zero point two zero, and X three zero point one zero.
N099a: X four is market equity sixty over liabilities fifty, which equals one point two zero; and X five, sales over assets, is one point one zero.
N100: Multiply the first three in order: one point two times zero point one five is zero point one eight; one point four times zero point two zero is zero point two eight; and three point three times zero point one zero is zero point three three.
N100a: Now the last two: zero point six times one point two zero is zero point seven two, and one point zero times one point one zero is one point one zero.
N101: Adding those five terms gives a Zed-score of two point six one. Which zone does Southern Gears fall into?
(pause 5 seconds)
N102: The Grey Zone, sitting between one point eight one and two point nine nine: not in distress yet, yet needing close monitoring.
N103: Watch the commonest calculator slip: entering fifteen instead of zero point one five for X one inflates the score wildly. Always enter ratios X one through X five as decimals.
[MIND MAP ON SCREEN: node "Credit risk: models"]
N104: Check three model details while they are fresh. One: which model uses a transition matrix to capture rating upgrades, downgrades, and default?
(pause 4 seconds)
N105: CreditMetrics. Two: which ratio carries the heaviest weight in Altman's Zed-score?
(pause 4 seconds)
N106: X three, EBIT over total assets, weighted at three point three. Three: if a company's Zed-score is one point six zero, which zone is it in?
(pause 4 seconds)
N107: The Distress Zone, since one point six zero is below one point eight one.
N108: Lock this fourth rule down: CreditMetrics tracks rating migration through a transition matrix, KMV treats equity as a call option for Distance to Default, and Altman's five-ratio Zed-score puts higher scores in the safe zone above two point nine nine and distress below one point eight one.
N108a: Six fresh questions now, set the way the paper sets them. Question one, no options: a term loan has EAD of eighty crore, PD of four percent, and a recovery rate of seventy-five percent. Find Expected Loss in lakh rupees.
(pause 12 seconds)
N108b: Eighty lakh rupees. LGD is one hundred minus seventy-five, which is twenty-five percent; eighty times four percent times twenty-five percent equals zero point eight zero crore, or eighty lakh.
N108c: Question two, three brief statements. One: JP Morgan built CreditMetrics. Two: CreditMetrics ignores downgrades and counts only default. Three: KMV treats equity as a call option on assets. Which ones are right?
(pause 12 seconds)
N108d: Statements one and three only. CreditMetrics is a mark-to-market model that captures upgrades, downgrades, and default through a transition matrix.
N108e: Question three: which of these four is not a credit-risk source under RBI's Guidance Note: direct loans, crystallised guarantees, treasury counterparty default, or a bond price drop caused purely by a general interest-rate hike?
(pause 6 seconds)
N108f: A bond price drop caused purely by a general interest-rate hike, which is market interest-rate risk rather than credit risk.
N108g: Question four: how many ratios does Altman's Zed-score use, and is it built for individual retail borrowers?
(pause 5 seconds)
N108h: Five ratios, and no: it scores companies from their financial statements and market value, not individuals.
N108i: Question five, no options: a cash credit facility has thirty crore drawn, twenty crore undrawn at a fifty percent CCF, PD of three percent, and LGD of fifty percent. Stop the video if you want a few more seconds.
(pause 15 seconds)
N108j: Sixty lakh rupees. EAD is thirty drawn plus half of twenty, which is forty crore; forty times three percent times fifty percent equals zero point six zero crore, or sixty lakh.
N108k: Question six, spot the one false line: higher Altman Zed means lower risk; EBIT over assets has the top weight of three point three; bank capital covers Expected Loss; pricing and provisions cover Expected Loss. Which one is false?
(pause 10 seconds)
N108l: Bank capital covers Expected Loss is false: bank capital absorbs Unexpected Loss, while pricing and provisions absorb Expected Loss.

**Close**
N109: One final tie-breaker before we close the folder: a credit conversion factor changes which of the three, PD, LGD, or EAD?
(pause 4 seconds)
N110: EAD, by turning undrawn commitments into exposure.
(pause 3 seconds)
N112: Before we close the credit desk, four boxes wait on tonight's map. Can you name all four before I fill them in?
(pause 6 seconds)
N113: Governance keeps risk independent from sanction, with CRMC setting prudential limits, CRMD enforcing them, and an independent CRO; rating covers all exposures on an internal scale, keeping scoring for retail.
[MIND MAP ON SCREEN: all 4 nodes fill: "Credit risk: organisation · rating · EL/UL · models"]
N113a: In numbers, pricing and provisions cover Expected Loss while capital covers Unexpected Loss; and among the models, CreditMetrics tracks migration, KMV reads equity as a call option, and higher Altman Zed-scores mean safer firms.
N114: With those four pillars in place, you can map credit governance, separate rating from scoring, compute Expected Loss across facilities, and interpret Altman's Zed-score cleanly.
N115: One short calculation to try before next class: find Altman's Zed-score and its zone for these five decimal ratios: X one zero point zero five, X two zero point one zero, X three zero point zero five, X four zero point five zero, and X five zero point nine zero.
N116: Next class we move from measuring credit risk to controlling it after sanction, opening loan files six months later to spot early warning signals before an account turns bad.
N117: That wraps up credit governance, Expected Loss, and credit models. Leave that Zed-score sum on your desk for the morning; next class on OfficerOS, we open the post-sanction loan files.
