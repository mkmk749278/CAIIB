# Voice parts from `course/bfm/B/B09b/script_class.md`

One teacher voice. Paste each part into ElevenLabs text to speech and generate it in one go;
same voice and settings for every part.

## part_1.mp3 · Warm-up + Opening + Chapter 1 · What VaR means and the three methods + Chapter 2 · Computing VaR on the calculator (N001–N053) (1 turns, 8978 chars)

**1. Teacher** (N001–N053)
```
Good evening, all. Last class ended with a promise: one number for a bad day, worked out three ways. Keep the calculator by your notebook; that number is what we build now. First, last class's sum. A desk's one-day VaR is two crore. Its ten-day VaR? Two times the square root of ten. Ten, square root, three point one six two three; times two: about six point three two crore. Not twenty: days go under the square root. VaR questions, theory and sums, come up in almost every recent exam cycle. By the end you'll solve four kinds of VaR sum on a basic calculator, and say what VaR misses. First, a recall from the statistics class. To scale one-day volatility to nine days, do you multiply by nine, or by three? Three, the square root of nine. That early win is already half of today's calculator work. Back to Godavari Bank's trading floor, and Kiran's desk. He holds one hundred crore rupees of Government bonds this time. Illustrative, as before. Lata, in the middle office, asks: what's the most we could lose tomorrow, on ninety-nine days out of a hundred? Is that figure the worst loss possible? Or can losses still cross it? Decide. The answer comes straight away. Does value at risk give the maximum possible loss a bank can suffer? It sounds as if it should. That sounds reassuring, but it is wrong. VaR is an exceedance threshold, never the worst loss possible. Value at Risk estimates potential loss on a portfolio over a fixed holding period at a chosen confidence level. Under RBI's November twenty twenty-five Guidance Note on Market Risk Management, banks usually choose ninety-five to ninety-nine percent confidence. That twenty twenty-five Guidance Note repealed the old two thousand and two Note. Now read a ninety-nine percent one-day VaR of two crore carefully. On ninety-nine normal days in a hundred, loss stays below two crore. On the remaining day, loss can cross it. Notice the blind spot. VaR tells you how often the fence breaks, never how deep the fall is behind it. Every VaR needs three inputs: holding period, confidence level, and historical observation window. Under the Basel Committee Market Risk Amendment to the nineteen eighty-eight Accord, internal VaR models must use a ninety-nine percent one-tailed confidence level, a ten-day holding period, and at least one year, or two hundred and fifty trading days, of historical data. Ten days gives a bank time to unwind illiquid positions during stress, and one full year captures an entire market cycle rather than one calm month. For example, a bank computing regulatory VaR globally cannot pick a three-day horizon or six months of calm prices. This Basel quantitative rule came up in past exams, including December twenty twenty-five. Watch the examiner trap: never mix up the ten-day holding period for Basel internal VaR with the one-day horizon used later in back-testing, or swap ninety-nine percent one-tailed with ninety-five percent. Trading securities are marked to market daily, and VaR is measured daily using rates sourced independently of dealers. VaR models need independent validation and annual assumption reviews, and ALCO must understand their shortcomings. Remember Lata's middle office from last class: it values the book daily, watches VaR and the stop-loss and other limits, runs the stress tests, and reports to ALCO, the Asset Liability Committee, independent of the treasury. Middle-office duties came up in past exams, including December twenty twenty-six. In not or EXCEPT questions, the examiner often slips a Front-Office dealing duty or Back-Office settlement task into a list of middle-office functions to catch you out. Classic exam trap. Can an Indian commercial bank use internal VaR models for regulatory market risk capital? No. As at the thirty-first of December, twenty twenty-six, RBI mandates the Standardised Duration Method for commercial banks, not internal models. Even RBI's September twenty twenty-six Market Risk Directions, issued and coming on the first of April, twenty twenty-seven, use the Simplified Standardised Approach without VaR. Banks still compute VaR daily for internal limits because it turns diverse desks into one comparable rupee figure. Three methods calculate VaR: variance–covariance, historical simulation, and Monte Carlo simulation. Variance–covariance, or parametric VaR, plugs volatilities and correlations into a formula. It is fast for linear trades, but assumes normal returns and misses option curves and fat tails. Historical simulation replays actual past daily market moves on today's portfolio, sorts losses, and reads the percentile. It handles options without assuming normality, but depends on the history window. Simple historical simulation weights every day equally. Hybrid historical simulation and RiskMetrics apply exponentially declining weights, so recent shocks raise VaR faster. Monte Carlo simulation draws thousands of random price paths from a chosen model and revalues the portfolio on each. It handles complex options cleanly, but demands heavy computing power and carries model-specification risk. Monte Carlo's random-scenario definition came up in past exams, including July twenty twenty-four. Watch a subtle statement trap: the examiner sometimes attaches Monte Carlo's random-path description to the correlation method, which actually refers to variance-covariance VaR. Three questions on what VaR means. One. Does a ninety-nine percent VaR guarantee losses can't cross that rupee figure? No, one percent of days can breach it, and VaR ignores how large that breach is. Two: which VaR method avoids assuming normality by replaying actual past market moves? Historical simulation, because it uses observed empirical returns directly. Three, the dated one. Under RBI's Market Risk Directions from the first of April, twenty twenty-seven, can commercial banks use VaR for regulatory capital? No, those Directions mandate the Simplified Standardised Approach, keeping VaR internal. So VaR is a cut-off that's crossed one day in a hundred, not the worst loss, and in India it's used internally. Now the sums. But first: which VaR method assumes normal returns and uses a closed formula? Variance–covariance, the parametric method. That formula is what your exam tests on the basic calculator. Write this down once: VaR equals Position, times daily volatility, times z-score, times square root of days. Two one-tailed z-scores matter. Ninety-five percent confidence uses one point six five. Ninety-nine percent uses two point three three. Higher confidence always means a higher z-score. Memorize one point six five and two point three three because no-option exam questions often omit them. But if a question prints its own z-score, such as two for ninety-five percent, use the printed one rather than overriding it. For example, on a sixty thousand rupee position with two percent daily volatility, one standard deviation is one thousand two hundred rupees. With a given z-score of two, one-day VaR is two thousand four hundred rupees; overriding with one point six five gives one thousand nine hundred and eighty and loses the mark. Watch two extra examiner twists: first, if the prompt gives share count and share price, multiply them first to get position value; second, check whether the answer is asked in crore or lakh, since point eight eight four two crore equals eighty-eight point four two lakh. Sum one, worked in full. Kiran's desk holds one hundred crore rupees of bonds. Daily volatility is zero point eight zero percent. Find one-day VaR at ninety-nine percent confidence. Press one hundred, times zero point eight, percent, times two point three three, equals. The screen shows one point eight six four. One point eight six crore rupees. Watch the classic slip: forgetting the percent key gives one hundred eighty-six crore. Bigger than the entire bond book! Sometimes a question gives a security's market price, say ninety-eight point five zero, and its one-standard-deviation daily move in paise, say thirty paise, instead of a percentage. First convert paise to rupees by dividing by one hundred to get point three zero. Because multiplying by price and dividing by price cancel out, one-day VaR is simply point three zero times the z-score. At ninety-nine percent confidence, point three zero times two point three three gives point six nine nine, or about seventy paise. If the question asks for the VaR-adjusted worst valuation at that confidence level, subtract point six nine nine from ninety-eight point five zero to get ninety-seven point eight zero. The unit trap here is forgetting to divide paise by one hundred, which inflates your VaR by a hundred times. Sum two, and you do more of it. Same bond book, one-day VaR one point eight six four crore. Find the ten-day VaR. Is ten-day VaR ten times the one-day figure, eighteen point six four crore? That's the usual guess. Wrong. Under the square-root-of-time rule, multiply one-day VaR by the square root of ten.
```

## part_2.mp3 · Chapter 2 · Computing VaR on the calculator + Chapter 3 · Two positions with correlation + Chapter 4 · Back-testing and stress tests (N054–N105h) (1 turns, 8892 chars)

**1. Teacher** (N054–N105h)
```
Press ten, square root, times one point eight six four, equals. What do you get? Five point eight nine crore rupees. Less than a third of the wrong answer. Note the assumption behind square-root scaling: daily returns must be independent and identically distributed. Sum three, your turn. One-day VaR at ninety-five percent confidence is three point three zero crore rupees. Find one-day VaR at ninety-nine percent confidence, using z one point six five and two point three three. Pause and compute. Press three point three, divide by one point six five, times two point three three, equals. That gives four point six six crore rupees. Getting three point four four crore meant multiplying by ninety-nine over ninety-five. Always scale by z-scores. Two questions on scaling. One. If the holding period rises from one day to four days, by what factor does VaR rise? Two, the square root of four. Two: dropping from ninety-nine percent to ninety-five percent confidence makes VaR smaller or larger? Smaller, because the z-score falls from two point three three to one point six five. So scale days by the square root of t, and confidence by the ratio of the z-scores. Now solve a multi-step branch case in today's exam style, where you derive volatility from raw returns before computing VaR. Deriving mean, variance, and standard deviation before computing VaR came up in past exams, including June twenty twenty-six. Godavari Bank's treasury holds four thousand corporate bonds priced at one thousand each. Over the last five trading days, daily percentage returns were plus four percent, minus two percent, plus two percent, zero percent, and plus one percent. Step one: find the portfolio value and the mean daily return. Press four thousand, times, one thousand, equals forty lakh rupees. For the mean, press four, minus, two, plus, two, plus, zero, plus, one, equals five, divided by five, equals one percent. Step two: find the population variance of daily returns by squaring each day's deviation from the one percent mean and dividing the sum by five. Deviations from one are plus three, minus three, plus one, minus one, and zero. Their squares are nine, nine, one, one, and zero. Press nine, plus, nine, plus, one, plus, one, equals twenty, divided by five, equals four. Step three: find daily volatility, which is the standard deviation, by taking the square root of variance. Press four, square root, equals two percent daily volatility. Step four: find the one-day VaR at ninety-nine percent confidence using z-score two point three three. Press four zero zero zero zero zero zero, times, two, percent, times, two point three three, equals one lakh eighty-six thousand four hundred. Step five: scale that one-day VaR to a twenty-five-day holding period and state the answer in lakh rupees. Press twenty-five, square root, equals five. Press five, times, one lakh eighty-six thousand four hundred, equals nine lakh thirty-two thousand, which is nine point three two lakh. Notice how each step feeds the next; keep your calculator results clean and check crore versus lakh before typing an option-less answer. Now two books together. But first. To scale one-day VaR to sixteen days, what do you multiply by? Four, the square root of sixteen. Now our desk holds two books together: bonds and equities. Bond VaR is four crore; equity VaR is three crore. So is the combined VaR seven crore? Most people say yes. That holds only at correlation plus one, perfect lockstep. Below plus one, diversification cuts combined risk. Portfolio VaR equals square root of VaR one squared, plus VaR two squared, plus two rho VaR one VaR two. Take correlation rho equal to plus zero point five zero. Compute the three pieces on your calculator. Four times four is sixteen. Three times three is nine. Jot both down. Now press two, times zero point five, times four, times three, equals twelve. Add sixteen plus nine plus twelve, equals thirty-seven. Press square root once. Six point zero eight crore rupees. Against seven crore undiversified, diversification saved zero point nine two crore. Two quick boundaries. At zero correlation, the cross term vanishes: square root of sixteen plus nine is five crore. At minus one correlation, the books move opposite: four minus three leaves one crore of VaR. Two questions on combining. One. When correlation is plus one, what's the diversification benefit? Zero, because portfolio VaR simply equals the sum of the two VaRs. Two, and this one catches people. If correlation turns negative, is portfolio VaR above or below the zero-correlation figure? Below, because the two-rho term turns negative and subtracts from variance. So diversification cuts portfolio VaR whenever correlation is below plus one. Now, does the model actually work? But first. When two positions have zero correlation, what happens to the two-rho cross term? It becomes zero. Now, how does a bank prove its VaR model actually works? Through back-testing, mandatory under RBI's twenty twenty-five Guidance Note. You compare yesterday's one-day VaR against today's loss. Every day loss exceeds VaR is an exception. Back-testing uses one-day VaR, never ten-day, because positions change over ten days. Basel compares VaR against both hypothetical clean P&L on static positions and actual P&L, excluding fees. Formal back-testing runs quarterly over the latest two hundred fifty trading days at ninety-nine percent confidence. Basel's traffic-light table maps exceptions into three zones. Green is zero to four: plus factor zero, multiplier three. Yellow is five to nine: plus factor climbs from zero point four zero to zero point eight five. Red is ten or more: an automatic plus one lifts the multiplier from three to four, and the supervisor investigates; a model that stays red can be stopped. Exceptions stem from four causes: broken integrity, poor precision, bad luck or regime shifts, and intraday trading. Globally, because VaR ignores tail severity, the Basel Committee's Fundamental Review of the Trading Book replaced ninety-nine percent VaR with Expected Shortfall at ninety-seven point five percent. Even a Green-zone model misses crashes where correlations jump to one. That is why banks run stress tests. Stress testing tests severe but plausible shocks. Forward-looking where VaR is backward-looking. Three tools lead: sensitivity shocks one factor, scenario shocks several together, and reverse stress testing works back from failure. RBI's twenty twenty-five Guidance Note expects quarterly stress tests; the twenty twenty-five Capital Adequacy Directions require at least half-yearly runs and annual reviews. A good stress test fits current books, tests regime shifts and illiquidity, spurs debate, and links market with credit risk. Its biggest limit? Unlike VaR, stress tests attach no probabilities to outcomes, and shock choices remain subjective. Two questions on testing. One. Over two hundred and fifty days at ninety-nine percent, seven exceptions put a model in which zone? Yellow zone, plus factor zero point six five. Two: why do banks run stress tests alongside VaR? Because VaR relies on past normal data and misses extreme tail losses and correlation breakdowns. So back-testing checks VaR's daily accuracy, and stress testing looks at the extreme tails VaR can't see. Exam-style practice round, seven quick questions. One, no-options numerical: a desk holds two thousand shares at four hundred each, daily volatility one point five percent, ninety-nine percent confidence with z two point three three. Find the sixteen-day VaR in rupees. One lakh eleven thousand eight hundred and forty. Position is eight lakh; times one point five percent is twelve thousand; times two point three three is twenty-seven thousand nine hundred and sixty; times square root of sixteen, which is four, gives one lakh eleven thousand eight hundred and forty. Two, no-options numerical: a twenty crore book has one percent daily volatility and the question gives z equal to two for ninety-five percent confidence. Find the nine-day VaR in lakh rupees. One hundred and twenty lakh. Use the given z of two: twenty crore times one percent times two times square root of nine gives one point two zero crore, which is one hundred and twenty lakh. Three, short case: a bond is valued at one hundred and two point five zero with a one-standard-deviation daily move of forty paise. Find one-day VaR at ninety-five percent confidence using z one point six five. Zero point six six rupees, or sixty-six paise. Convert forty paise to zero point four zero rupees and multiply by one point six five; the one hundred and two point five zero price cancels out. Four: over the last two hundred and fifty days, a bank's VaR model was crossed three times. Which zone, and what multiplier? Green zone. Three is inside zero to four, so the plus factor is zero and the multiplier stays at three.
```

## part_3.mp3 · Chapter 4 · Back-testing and stress tests + Close (N105i–N114) (1 turns, 2190 chars)

**1. Teacher** (N105i–N114)
```
Five, statement question: One, the Basel Committee's Market Risk Amendment specifies ninety-nine percent one-tailed confidence, a ten-day holding period, and at least one year of historical data. Two, back-testing uses ten-day VaR over two hundred and fifty days. Three, Indian commercial banks use internal VaR for regulatory market risk capital. Which statements are correct: only One, One and Two, One and Three, or all three? Only One. Back-testing uses one-day VaR, and RBI mandates the standardised approach for regulatory capital rather than internal VaR. Six: which VaR method generates thousands of random price paths from a chosen model and revalues the portfolio on each: A, Historical simulation; B, Correlation method; C, Monte Carlo simulation; or D, Sensitivity analysis? C, Monte Carlo simulation. The correlation method is another name for parametric variance-covariance VaR, not Monte Carlo. Seven, no-options numerical: two desks have standalone VaRs of six crore and eight crore, and their correlation is minus one. Find the combined VaR in crore rupees. Two crore. At minus one the two books move exactly against each other, so the VaRs offset: eight minus six. Now mix them, the exam way. One. Is ten-day VaR ten times one-day VaR? No, square root of ten times one-day VaR. Two: does a stress test give crash probability? No, it measures potential loss without probabilities. Three: ten exceptions in two hundred fifty days. Which zone? Red zone, an automatic plus one. Now the mind map. Say the four branches before I reveal them. Fill them: VaR meaning and methods, single-position sums, two-position correlation, and back-testing with stress tests. You can now solve all four VaR sums, and tell VaR, back-testing and stress tests apart. That's the market-risk measurement part of the syllabus. Homework for tonight. Fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Find the one-day and four-day VaR. Next class, we move to credit risk. When a corporate borrower defaults, which three numbers give the expected loss? That wraps up VaR, back-testing and stress tests. Try the sum before you sleep, and we'll meet at the credit desk.
```

## Line order (for the edit)
- N001: Good evening, all. Last class ended with a promise: one number for a b
- N002: First, last class's sum. A desk's one-day VaR is two crore. Its ten-da
- N003: Two times the square root of ten. Ten, square root, three point one si
- N004: VaR questions, theory and sums, come up in almost every recent exam cy
- N005: First, a recall from the statistics class.
- N006: To scale one-day volatility to nine days, do you multiply by nine, or 
- N007: Three, the square root of nine. That early win is already half of toda
- N008: Back to Godavari Bank's trading floor, and Kiran's desk. He holds one 
- N009: Lata, in the middle office, asks: what's the most we could lose tomorr
- N010: Is that figure the worst loss possible? Or can losses still cross it?
- N011: Decide. The answer comes straight away.
- N012: Does value at risk give the maximum possible loss a bank can suffer? I
- N013: That sounds reassuring, but it is wrong. VaR is an exceedance threshol
- N014: Value at Risk estimates potential loss on a portfolio over a fixed hol
- N015: Under RBI's November twenty twenty-five Guidance Note on Market Risk M
- N016: That twenty twenty-five Guidance Note repealed the old two thousand an
- N017: On ninety-nine normal days in a hundred, loss stays below two crore. O
- N018: Notice the blind spot. VaR tells you how often the fence breaks, never
- N019: Every VaR needs three inputs: holding period, confidence level, and hi
- N019a: Under the Basel Committee Market Risk Amendment to the nineteen eighty
- N019b: Ten days gives a bank time to unwind illiquid positions during stress,
- N019c: This Basel quantitative rule came up in past exams, including December
- N019d: Watch the examiner trap: never mix up the ten-day holding period for B
- N020: Trading securities are marked to market daily, and VaR is measured dai
- N021: VaR models need independent validation and annual assumption reviews, 
- N021a: Remember Lata's middle office from last class: it values the book dail
- N021c: Middle-office duties came up in past exams, including December twenty 
- N021d: In not or EXCEPT questions, the examiner often slips a Front-Office de
- N022: Classic exam trap. Can an Indian commercial bank use internal VaR mode
- N023: No. As at the thirty-first of December, twenty twenty-six, RBI mandate
- N024: Even RBI's September twenty twenty-six Market Risk Directions, issued 
- N025: Banks still compute VaR daily for internal limits because it turns div
- N026: Three methods calculate VaR: variance–covariance, historical simulatio
- N027: Variance–covariance, or parametric VaR, plugs volatilities and correla
- N028: It is fast for linear trades, but assumes normal returns and misses op
- N029: Historical simulation replays actual past daily market moves on today'
- N030: It handles options without assuming normality, but depends on the hist
- N031: Hybrid historical simulation and RiskMetrics apply exponentially decli
- N032: Monte Carlo simulation draws thousands of random price paths from a ch
- N033: It handles complex options cleanly, but demands heavy computing power 
- N033a: Monte Carlo's random-scenario definition came up in past exams, includ
- N033b: Watch a subtle statement trap: the examiner sometimes attaches Monte C
- N034: Three questions on what VaR means. One. Does a ninety-nine percent VaR
- N035: No, one percent of days can breach it, and VaR ignores how large that 
- N036: Two: which VaR method avoids assuming normality by replaying actual pa
- N037: Historical simulation, because it uses observed empirical returns dire
- N038: Three, the dated one. Under RBI's Market Risk Directions from the firs
- N039: No, those Directions mandate the Simplified Standardised Approach, kee
- N040: So VaR is a cut-off that's crossed one day in a hundred, not the worst
- N041: Now the sums. But first: which VaR method assumes normal returns and u
- N042: Variance–covariance, the parametric method. That formula is what your 
- N043: Write this down once: VaR equals Position, times daily volatility, tim
- N044: Two one-tailed z-scores matter. Ninety-five percent confidence uses on
- N045: Ninety-nine percent uses two point three three. Higher confidence alwa
- N045a: Memorize one point six five and two point three three because no-optio
- N045b: For example, on a sixty thousand rupee position with two percent daily
- N045c: Watch two extra examiner twists: first, if the prompt gives share coun
- N046: Sum one, worked in full. Kiran's desk holds one hundred crore rupees o
- N047: Daily volatility is zero point eight zero percent. Find one-day VaR at
- N048: Press one hundred, times zero point eight, percent, times two point th
- N049: The screen shows one point eight six four. One point eight six crore r
- N050: Watch the classic slip: forgetting the percent key gives one hundred e
- N050a: Sometimes a question gives a security's market price, say ninety-eight
- N050b: Because multiplying by price and dividing by price cancel out, one-day
- N050c: If the question asks for the VaR-adjusted worst valuation at that conf
- N050d: The unit trap here is forgetting to divide paise by one hundred, which
- N051: Sum two, and you do more of it. Same bond book, one-day VaR one point 
- N052: Is ten-day VaR ten times the one-day figure, eighteen point six four c
- N053: Wrong. Under the square-root-of-time rule, multiply one-day VaR by the
- N054: Press ten, square root, times one point eight six four, equals. What d
- N055: Five point eight nine crore rupees. Less than a third of the wrong ans
- N056: Note the assumption behind square-root scaling: daily returns must be 
- N057: Sum three, your turn. One-day VaR at ninety-five percent confidence is
- N058: Find one-day VaR at ninety-nine percent confidence, using z one point 
- N059: Press three point three, divide by one point six five, times two point
- N060: That gives four point six six crore rupees.
- N061: Getting three point four four crore meant multiplying by ninety-nine o
- N062: Two questions on scaling. One. If the holding period rises from one da
- N063: Two, the square root of four.
- N064: Two: dropping from ninety-nine percent to ninety-five percent confiden
- N065: Smaller, because the z-score falls from two point three three to one p
- N066: So scale days by the square root of t, and confidence by the ratio of 
- N066a: Now solve a multi-step branch case in today's exam style, where you de
- N066b: Godavari Bank's treasury holds four thousand corporate bonds priced at
- N066c: Step one: find the portfolio value and the mean daily return.
- N066d: Press four thousand, times, one thousand, equals forty lakh rupees. Fo
- N066e: Step two: find the population variance of daily returns by squaring ea
- N066f: Deviations from one are plus three, minus three, plus one, minus one, 
- N066g: Step three: find daily volatility, which is the standard deviation, by
- N066h: Press four, square root, equals two percent daily volatility.
- N066i: Step four: find the one-day VaR at ninety-nine percent confidence usin
- N066j: Press four zero zero zero zero zero zero, times, two, percent, times, 
- N066k: Step five: scale that one-day VaR to a twenty-five-day holding period 
- N066l: Press twenty-five, square root, equals five. Press five, times, one la
- N066m: Notice how each step feeds the next; keep your calculator results clea
- N067: Now two books together. But first. To scale one-day VaR to sixteen day
- N068: Four, the square root of sixteen. Now our desk holds two books togethe
- N069: Bond VaR is four crore; equity VaR is three crore. So is the combined 
- N070: That holds only at correlation plus one, perfect lockstep. Below plus 
- N071: Portfolio VaR equals square root of VaR one squared, plus VaR two squa
- N072: Take correlation rho equal to plus zero point five zero. Compute the t
- N073: Four times four is sixteen. Three times three is nine. Jot both down.
- N074: Now press two, times zero point five, times four, times three, equals 
- N075: Add sixteen plus nine plus twelve, equals thirty-seven. Press square r
- N076: Six point zero eight crore rupees. Against seven crore undiversified, 
- N077: Two quick boundaries. At zero correlation, the cross term vanishes: sq
- N078: At minus one correlation, the books move opposite: four minus three le
- N079: Two questions on combining. One. When correlation is plus one, what's 
- N080: Zero, because portfolio VaR simply equals the sum of the two VaRs.
- N081: Two, and this one catches people. If correlation turns negative, is po
- N082: Below, because the two-rho term turns negative and subtracts from vari
- N083: So diversification cuts portfolio VaR whenever correlation is below pl
- N084: Now, does the model actually work? But first. When two positions have 
- N085: It becomes zero. Now, how does a bank prove its VaR model actually wor
- N086: Through back-testing, mandatory under RBI's twenty twenty-five Guidanc
- N087: Every day loss exceeds VaR is an exception. Back-testing uses one-day 
- N088: Basel compares VaR against both hypothetical clean P&L on static posit
- N089: Formal back-testing runs quarterly over the latest two hundred fifty t
- N090: Basel's traffic-light table maps exceptions into three zones. Green is
- N091: Yellow is five to nine: plus factor climbs from zero point four zero t
- N092: Red is ten or more: an automatic plus one lifts the multiplier from th
- N093: Exceptions stem from four causes: broken integrity, poor precision, ba
- N094: Globally, because VaR ignores tail severity, the Basel Committee's Fun
- N095: Even a Green-zone model misses crashes where correlations jump to one.
- N096: Stress testing tests severe but plausible shocks. Forward-looking wher
- N097: Three tools lead: sensitivity shocks one factor, scenario shocks sever
- N098: RBI's twenty twenty-five Guidance Note expects quarterly stress tests;
- N099: A good stress test fits current books, tests regime shifts and illiqui
- N100: Its biggest limit? Unlike VaR, stress tests attach no probabilities to
- N101: Two questions on testing. One. Over two hundred and fifty days at nine
- N102: Yellow zone, plus factor zero point six five.
- N103: Two: why do banks run stress tests alongside VaR?
- N104: Because VaR relies on past normal data and misses extreme tail losses 
- N105: So back-testing checks VaR's daily accuracy, and stress testing looks 
- N105a: Exam-style practice round, seven quick questions. One, no-options nume
- N105b: One lakh eleven thousand eight hundred and forty. Position is eight la
- N105c: Two, no-options numerical: a twenty crore book has one percent daily v
- N105d: One hundred and twenty lakh. Use the given z of two: twenty crore time
- N105e: Three, short case: a bond is valued at one hundred and two point five 
- N105f: Zero point six six rupees, or sixty-six paise. Convert forty paise to 
- N105g: Four: over the last two hundred and fifty days, a bank's VaR model was
- N105h: Green zone. Three is inside zero to four, so the plus factor is zero a
- N105i: Five, statement question: One, the Basel Committee's Market Risk Amend
- N105j: Only One. Back-testing uses one-day VaR, and RBI mandates the standard
- N105k: Six: which VaR method generates thousands of random price paths from a
- N105l: C, Monte Carlo simulation. The correlation method is another name for 
- N105m: Seven, no-options numerical: two desks have standalone VaRs of six cro
- N105n: Two crore. At minus one the two books move exactly against each other,
- N106: Now mix them, the exam way. One. Is ten-day VaR ten times one-day VaR?
- N107: No, square root of ten times one-day VaR. Two: does a stress test give
- N108: No, it measures potential loss without probabilities. Three: ten excep
- N109: Red zone, an automatic plus one. Now the mind map. Say the four branch
- N110: Fill them: VaR meaning and methods, single-position sums, two-position
- N111: You can now solve all four VaR sums, and tell VaR, back-testing and st
- N112: Homework for tonight. Fifty crore of bonds, daily volatility one perce
- N113: Next class, we move to credit risk. When a corporate borrower defaults
- N114: That wraps up VaR, back-testing and stress tests. Try the sum before y
