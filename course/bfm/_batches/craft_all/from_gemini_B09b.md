id: B09b
clarity_before: 7   flow_before: 6   live_feel_before: 6   remember_before: 7
clarity_after: 9    flow_after: 9    live_feel_after: 9    remember_after: 9
stops_left: 0
verdict: PASS

## Hooks
- N040: VaR is a cut-off crossed on one day in a hundred, never the worst possible loss; variance-covariance uses a normal formula, historical simulation replays past days, Monte Carlo draws random paths, and Indian banks keep VaR internal.
- N066: Single-position VaR is position times daily volatility times z-score times square root of days; scale days by square root of t, scale confidence by the ratio of z-scores, and obey any printed z-score.
- N083: Combined VaR is square root of VaR one squared plus VaR two squared plus two rho VaR one VaR two; only correlation plus one adds straight, and anything below plus one earns diversification savings.
- N105: Back-testing checks one-day VaR over two hundred and fifty days into Green zero to four, Yellow five to nine, and Red ten plus; stress testing looks forward into extreme tails without probabilities.

## Edits
```edits
N001 | Last class we mapped the people and guardrails on Godavari Bank's trading floor; tonight we open the engine that puts a single rupee number on a bad day, Value at Risk, VaR.
N002 | First, check the quick number from last class: a desk's one-day VaR is two crore. Using the square-root-of-time rule, what is its ten-day VaR? [hold 8s]
N003 | Multiply two by the square root of ten. On a basic calculator, press ten, square root, giving three point one six two three; multiply by two, and you get about six point three two crore. Never multiply by ten to get twenty, because days always go under the square root.
N004 | VaR questions, both theory and sums, appear in almost every recent exam cycle. By the end of tonight's class you will solve four kinds of VaR calculation on a basic calculator and explain clearly what VaR misses.
N005 | DELETE
N006 | One quick warm-up from our statistics class: to scale one-day volatility to nine days, do you multiply by nine, or by three? [hold 4s]
N007 | Three, the square root of nine. Hold onto that instinct, because it drives half of tonight's calculator work.
N008 | Step back onto Godavari Bank's trading floor beside Kiran's desk, holding an illustrative book of one hundred crore rupees in government bonds.
N009 | Lata, in the middle office, wants to know the most this book could lose tomorrow on ninety-nine normal days out of a hundred.
N010 | Pause for a second and think: is that ninety-nine percent figure the absolute worst loss possible, or can actual losses still cross it? [hold 4s]
N011 | DELETE
N012 | DELETE
N013 | Actual losses can still cross it. VaR sounds like a worst-case ceiling, yet it is only an exceedance threshold, never the maximum possible loss.
N014 | In plain words, Value at Risk estimates the potential loss on a trading position or portfolio over a defined holding period at a chosen confidence level.
N015 | Under RBI's twenty-eight November twenty twenty-five Guidance Note on Market Risk Management, banks usually choose ninety-five to ninety-nine percent confidence.
N016 | Remember that twenty twenty-five Guidance Note repealed the old two thousand two Note. Now read a ninety-nine percent one-day VaR of two crore carefully.
N017 | On ninety-nine normal trading days out of a hundred, loss stays within two crore. On the remaining one day in a hundred, loss can cross two crore.
N018 | Notice the built-in blind spot: VaR measures potential loss, never gain, and tells you how often the fence breaks, never how deep the drop is once you fall past that fence.
N019 | Every VaR figure rests on three basic parameters: the holding period, the confidence level, and the historical observation window. Raising the confidence level or lengthening the holding period always raises VaR.
N019a | Under the classic Basel nineteen ninety-six Market Risk Amendment, internal VaR models use a ninety-nine percent one-tailed confidence level, a ten-trading-day holding period, and at least one year, or two hundred and fifty trading days, of historical data.
N019b | Ten days gives a bank time to unwind illiquid positions under stress, while one full year captures a broader market cycle rather than one quiet month. A bank computing regulatory VaR under Basel cannot pick a three-day horizon or six months of calm prices.
N019c | That exact Basel quantitative standard appeared in past exams, including December twenty twenty-five.
N019d | Keep two horizons cleanly apart: ten days is the Basel internal VaR holding period, whereas one day is used later for back-testing, and confidence is ninety-nine percent one-tailed, not ninety-five.
N020 | Under RBI's twenty twenty-five note, trading-book securities are marked to market daily, sensitivity and VaR limits are measured daily, and every rate used for valuation and VaR must be sourced independently of the dealing room.
N021 | VaR models must be fully documented, independently validated, and have their assumptions reviewed annually under the Risk Management Committee's policy, while ALCO must understand how VaR works and where it falls short.
N021a | Remember Lata's middle office from last class: it measures risk daily, watches VaR and stop-loss limits, runs what-if simulations, and reports to ALCO independently of treasury.
N021d | In negative-wording questions on middle-office duties, examiners often slip a front-office dealing task or a back-office settlement task into the list.
N022 | Now a classic India-specific trap: can an Indian commercial bank use internal VaR models to calculate its regulatory Pillar One market-risk capital? [hold 4s]
N023 | No. As at thirty-first December twenty twenty-six, RBI mandates the Standardised Duration Method for commercial banks, keeping VaR strictly internal.
N024 | Even RBI's twenty-one September twenty twenty-six Market Risk Directions, issued and coming into force from first April twenty twenty-seven, adopt the Simplified Standardised Approach and still do not allow internal VaR models for regulatory capital.
N025 | Banks still compute VaR every day for internal limits and performance tracking because it condenses very different desks into one comparable rupee number.
N026 | There are three main methods to calculate VaR, and they can give slightly different numbers for the same book: variance-covariance, historical simulation, and Monte Carlo simulation.
N027 | First, variance-covariance, also called the parametric or correlation method. It plugs position sensitivities, volatilities, and correlations directly into a closed formula.
N028 | It is fast and clean for linear trades like plain bonds and forex spots, yet it assumes a neat normal bell curve and linear payoffs, so it loses accuracy on options and underestimates crashes when returns have fat tails, meaning extreme market crashes happen more often than a normal bell curve predicts.
N029 | Second, historical simulation, which is non-parametric. It takes actual past daily market moves over the last two hundred and fifty days, replays them on today's portfolio, sorts the resulting losses from worst to best, and reads off the chosen percentile.
N030 | Because it uses real past moves, it handles options without assuming normality, though it leans heavily on the chosen history window: too short misses crises, too long stays stale. Simple historical simulation weights every past day equally.
N031 | Hybrid or weighted historical simulation and the RiskMetrics approach instead apply exponentially declining weights, meaning yesterday's shock carries the heaviest weight while older days fade out smoothly, with RiskMetrics using a daily decay factor of zero point nine four.
N032 | Third, Monte Carlo simulation. You specify a statistical model with volatilities, correlations, and distributions, generate thousands of random future price paths, revalue the portfolio on every path, and read the target percentile.
N033 | Monte Carlo handles complex non-linear instruments like options very well, yet it demands heavy computing power and carries model-specification risk if your chosen model is wrong.
N033a | Monte Carlo's random-path definition came up in past exams, including July twenty twenty-four.
N033b | Watch a subtle naming trap: examiners sometimes attach Monte Carlo's random-path description to the correlation method, whereas correlation method is another name for parametric variance-covariance VaR.
N034 | Quick three-point check on VaR concepts. One: does a ninety-nine percent VaR guarantee that losses cannot cross that rupee figure? [hold 4s]
N035 | No, one percent of days can breach it, and VaR says nothing about how large a breach can be.
N036 | Two: which VaR method avoids assuming a normal distribution by replaying actual past daily market moves? [hold 4s]
N037 | Historical simulation, because it uses observed past returns directly.
N038 | Three: under RBI's Market Risk Directions effective first April twenty twenty-seven, can Indian commercial banks use internal VaR for regulatory capital? [hold 4s]
N039 | No, those Directions adopt the Simplified Standardised Approach, keeping VaR internal.
N040 | Keep this core picture steady: VaR is a cut-off crossed on one day in a hundred, never the worst possible loss; variance-covariance uses a normal formula, historical simulation replays past days, Monte Carlo draws random paths, and Indian banks keep VaR internal.
N041 | Now let us work the calculator sums. Quick bridge first: which of the three VaR methods assumes normal returns and uses a closed formula? [hold 4s]
N042 | Variance-covariance, the parametric method, and that closed formula is what your exam tests on a basic calculator.
N043 | Here is the single-position formula in plain words: VaR equals position value, times daily volatility, times the zed-score, times the square root of days.
N044 | Two one-tailed zed-scores come up constantly: ninety-five percent confidence uses one point six five, more precisely one point six four five.
N045 | Ninety-nine percent confidence uses two point three three, more precisely two point three two six. Higher confidence always means a larger zed-score and a larger VaR.
N045a | Memorise one point six five and two point three three because no-option exam questions often omit them. However, if a question prints its own zed-score, such as two for ninety-five percent, always use the printed number.
N045b | For example, on a sixty-thousand-rupee position with two percent daily volatility, one standard deviation is one thousand two hundred rupees. With a printed zed-score of two, one-day VaR is two thousand four hundred rupees; overriding it with one point six five gives one thousand nine hundred and eighty and loses the mark.
N045c | Watch two quick unit traps too. If the prompt gives share count and share price, multiply them first to get position value. And always check crore versus lakh before typing your answer, remembering one crore is one hundred lakh, so zero point eight eight four two crore equals eighty-eight point four two lakh.
N046 | Sum one, worked step by step. Kiran's desk holds one hundred crore rupees of government bonds with a daily volatility of zero point eight zero percent.
N047 | Find Kiran's one-day VaR at ninety-nine percent confidence, using zed equal to two point three three. Pause the video if you want a moment with your calculator. [hold 12s]
N048 | On your calculator, press one hundred, times, zero point eight, percent, times, two point three three, equals.
N049 | You get one point eight six four crore, or one point eight six crore rupees rounded to two decimals.
N050 | Watch the classic slip: forgetting the percent key gives one hundred and eighty-six crore, bigger than the entire hundred-crore bond book.
N050a | Sometimes a question gives a bond's market price, say ninety-eight point five zero rupees, and its one-standard-deviation daily move in paise, say thirty paise, instead of a percentage. First divide thirty paise by one hundred to get zero point three zero rupees.
N050b | Since percentage volatility is zero point three zero divided by ninety-eight point five zero, multiplying by the bond price and dividing by it cancel out, one-day VaR is simply zero point three zero times the zed-score. At ninety-nine percent confidence, zero point three zero times two point three three gives zero point six nine nine rupees, or about seventy paise.
N050c | If the prompt asks for the VaR-adjusted worst valuation at that confidence level, subtract zero point six nine nine from ninety-eight point five zero to get ninety-seven point eight zero rupees.
N050d | The unit trap here is forgetting to divide paise by one hundred, which inflates your VaR by a hundred times.
N051 | Sum two: take the same bond book with a one-day VaR of one point eight six four crore, and find its ten-day VaR.
N052 | The tempting shortcut is multiplying by ten to get eighteen point six four crore, yet that is wrong.
N053 | Under the square-root-of-time rule, multiply one-day VaR by the square root of ten, never by ten.
N054 | Press ten, square root, times, one point eight six four, equals. What figure do you get? [hold 8s]
N055 | Five point eight nine crore rupees, less than a third of the wrong linear guess.
N056 | Remember the assumption behind square-root-of-time scaling: daily returns must be independent and identically distributed.
N057 | Sum three, shifting confidence levels. Suppose one-day VaR at ninety-five percent confidence is three point three zero crore rupees.
N058 | Find the one-day VaR at ninety-nine percent confidence, using zed-scores one point six five and two point three three. Pause the video if you want a moment with your calculator. [hold 12s]
N059 | Scale by the ratio of zed-scores: press three point three, divided by, one point six five, times, two point three three, equals.
N060 | That gives four point six six crore rupees.
N061 | If you got three point four four crore, you multiplied by ninety-nine over ninety-five. Never scale by the ratio of percentages; always scale by the ratio of zed-scores.
N062 | Two quick scaling checks. One: if the holding period rises from one day to four days, by what factor does VaR rise? [hold 4s]
N063 | Two, which is the square root of four.
N064 | Two: dropping from ninety-nine percent to ninety-five percent confidence makes VaR smaller or larger? [hold 4s]
N065 | Smaller, because the zed-score drops from two point three three to one point six five.
N066 | Lock this second rule down: single-position VaR is position times daily volatility times zed-score times square root of days; scale days by square root of t, scale confidence by the ratio of zed-scores, and obey any printed zed-score.
N066a | Now let us work one multi-step branch case in today's exam style, where you derive volatility from raw daily returns before computing VaR. That exact chain, mean to variance to standard deviation to VaR, came up in June twenty twenty-six.
N066b | Godavari Bank's treasury holds four thousand corporate bonds priced at one thousand rupees each. Over the last five trading days, daily returns were plus four percent, minus two percent, plus two percent, zero percent, and plus one percent.
N066c | Step one: find the total portfolio value and the mean daily return across those five days. Pause if you want a moment with your calculator. [hold 12s]
N066d | Four thousand times one thousand gives forty lakh rupees. For the mean, add four minus two plus two plus zero plus one, which equals five; divide by five to get one percent.
N066e | Step two: find the population variance. Take those same five returns, four, minus two, two, zero, and one, subtract the one percent mean from each, square each difference, and divide the sum by five. Pause for a moment if you like. [hold 20s]
N066f | The five deviations from one percent are plus three, minus three, plus one, minus one, and zero. Square them to get nine, nine, one, one, and zero; they add to twenty, and twenty divided by five gives a variance of four.
N066g | Step three: take the square root of variance to get daily volatility, the standard deviation. What is it? [hold 4s]
N066h | Square root of four equals two percent daily volatility.
N066i | Step four: compute the one-day VaR on forty lakh rupees at two percent daily volatility and ninety-nine percent confidence, using zed equal to two point three three. [hold 10s]
N066j | Two percent of forty lakh is eighty thousand rupees; multiply eighty thousand by two point three three, and one-day VaR is one lakh eighty-six thousand four hundred rupees.
N066k | Step five: scale that one-day VaR of one lakh eighty-six thousand four hundred to a twenty-five-day holding period, and state your answer in lakh rupees. [hold 10s]
N066l | Square root of twenty-five is five; five times one lakh eighty-six thousand four hundred gives nine lakh thirty-two thousand rupees, or nine point three two lakh.
N066m | Notice how every single step feeds the next, and always check crore versus lakh before typing an option-less answer.
N067 | Before we put two trading books side by side, one last quick check on time scaling: to move one-day VaR to sixteen days, what number do you multiply by? [hold 4s]
N068 | Four, the square root of sixteen. Now picture Kiran's floor holding two books side by side: bonds with a VaR of four crore, and equities with a VaR of three crore.
N069 | Most people immediately add four plus three to get seven crore, yet that undiversified sum holds only in one extreme case.
N070 | Simple addition works only when correlation rho is plus one, meaning both books move in perfect lockstep. Whenever correlation is below plus one, diversification cuts combined risk.
N071 | Here is the two-position portfolio VaR formula in words: take the square root of VaR one squared, plus VaR two squared, plus two times rho times VaR one times VaR two.
N072 | Try it with bond VaR four crore, equity VaR three crore, and correlation rho equal to plus zero point five zero. Work the three pieces inside the root, pause if you need a second, and take the square root. [hold 18s]
N073 | Check each piece: four squared is sixteen, and three squared is nine.
N074 | Now the middle cross term: two times zero point five times four times three equals twelve.
N075 | Add sixteen plus nine plus twelve to get thirty-seven, then press square root once.
N076 | You get six point zero eight crore rupees. Compared with the seven crore undiversified sum, diversification saved zero point nine two crore.
N077 | Keep two quick boundary shortcuts handy. When correlation is zero, the cross term vanishes, leaving square root of sixteen plus nine, which is five crore.
N078 | When correlation is minus one, the two books move in exact opposite directions, so they offset directly: four minus three leaves just one crore of VaR.
N079 | Two quick checks on combining books. One: when correlation is plus one, what is the diversification benefit? [hold 4s]
N080 | Zero, because combined VaR simply equals the plain sum of the two standalone VaRs.
N081 | Two: if correlation turns negative, is combined portfolio VaR above or below the zero-correlation figure? [hold 4s]
N082 | Below, because the two-rho cross term turns negative and subtracts from the total inside the square root.
N083 | Carry this portfolio rule with you: combined VaR is square root of VaR one squared plus VaR two squared plus two rho VaR one VaR two; only correlation plus one adds straight, and anything below plus one earns diversification savings.
N084 | Now that you can build VaR, let us ask how a bank proves its VaR model actually tells the truth.
N085 | How does a bank check yesterday's VaR forecast against what really happened in the market today? [hold 4s]
N086 | Through back-testing, which is mandatory under RBI's twenty twenty-five Guidance Note. Every day you compare yesterday's one-day VaR against today's actual trading loss.
N087 | Every day the loss exceeds VaR counts as an exception, or outlier. Back-testing always uses one-day VaR, never ten-day VaR, because a trading desk changes its positions over ten days.
N088 | Under Basel rules, banks compare one-day VaR against both hypothetical clean profit and loss, meaning yesterday's static portfolio revalued with no intraday trades, and actual dirty profit and loss including intraday trading, excluding fees and commissions. The higher exception count governs.
N089 | Formal back-testing runs quarterly over the most recent twelve months, or two hundred and fifty trading days, at ninety-nine percent confidence, where an accurate model averages two point five exceptions.
N090 | Basel's traffic-light table sorts those two hundred and fifty days into three zones. Green is zero to four exceptions: plus factor zero, keeping the capital multiplier at three.
N091 | Yellow, or Amber, is five to nine exceptions, where the bank must prove its model is sound. Notice the easy pattern in the plus factor: it starts at zero point four zero for five exceptions, climbs by zero point one zero to zero point five zero at six, jumps by zero point one five to zero point six five at seven, then steps by zero point one zero again to zero point seven five at eight and zero point eight five at nine.
N092 | Red is ten or more exceptions: an automatic plus one lifts the multiplier from three to four, the supervisor steps in, and a persistently red model can be disallowed.
N093 | Basel lists four causes of exceptions: broken basic integrity of the model, which is the most serious; poor model precision; bad luck or an unexpected market regime shift; and intraday trading losses.
N094 | Globally, because VaR ignores how deep losses go beyond the cut-off, Basel's Fundamental Review of the Trading Book, FRTB, replaced ninety-nine percent VaR with Expected Shortfall at ninety-seven point five percent, which averages all losses beyond that cut-off.
N095 | Even a Green-zone VaR model can fail in a real crash when correlations suddenly jump to plus one. That is why RBI requires stress testing alongside VaR.
N096 | Stress testing is the forward-looking evaluation of a bank's position under severe but plausible events, complementing backward-looking VaR rather than replacing it.
N097 | Three core techniques lead: sensitivity analysis shocks one factor at a time; scenario analysis shocks several factors together using historical or hypothetical crises; and reverse stress testing starts from a survival-threatening failure and works backwards to see what could trigger it.
N098 | Keep both RBI frequencies straight: the twenty twenty-five Guidance Note expects stress tests preferably quarterly, while the twenty twenty-five Capital Adequacy Directions Annex Four require Internal Capital Adequacy Assessment Process, ICAAP, stress tests at least half-yearly with an annual framework review.
N099 | A good stress test fits current positions, covers relevant market rates, tests regime shifts and illiquidity, sparks management debate, and links market risk with credit risk.
N100 | Its main limitation is clear: unlike VaR, stress tests attach no probabilities to outcomes, except a specialist tail-statistics tool called Extreme Value Theory, and shock choices stay subjective while demanding heavy IT aggregation.
N101 | Two quick checks on back-testing and stress tests. One: over two hundred and fifty trading days at ninety-nine percent confidence, seven exceptions put a model in which traffic-light zone? [hold 4s]
N102 | Yellow zone, with a plus factor of zero point six five.
N103 | Two: why do banks run stress tests alongside VaR? [hold 4s]
N104 | Because VaR relies on past normal data and misses extreme tail losses and sudden correlation breakdowns.
N105 | Keep this final check clear: back-testing checks one-day VaR over two hundred and fifty days into Green zero to four, Yellow five to nine, and Red ten plus; stress testing looks forward into extreme tails without probabilities.
N105a | Take a quick breath; now an exam-style practice round with seven fresh questions. Question one, no-options numerical: two thousand shares at four hundred rupees each; daily volatility one point five percent; ninety-nine percent confidence with zed two point three three. Pause if needed and find the sixteen-day VaR in rupees. [hold 18s]
N105b | One lakh eleven thousand eight hundred and forty rupees. Position is eight lakh; times one point five percent is twelve thousand; times two point three three is twenty-seven thousand nine hundred and sixty; times square root of sixteen, which is four, gives one lakh eleven thousand eight hundred and forty.
N105c | Question two, no-options numerical: a twenty-crore book has one percent daily volatility, and the question prints zed equal to two for ninety-five percent confidence. Pause the video if you want a moment, and find the nine-day VaR in lakh rupees. [hold 15s]
N105d | One hundred and twenty lakh. Follow the printed zed of two: twenty crore times one percent is zero point two crore; times two is zero point four; times square root of nine, which is three, gives one point two zero crore, or one hundred and twenty lakh.
N105e | Question three, short case: a bond trades at one hundred and two point five zero rupees with a one-standard-deviation daily move of forty paise. Find one-day VaR at ninety-five percent confidence using zed one point six five. [hold 10s]
N105f | Zero point six six rupees, or sixty-six paise. Convert forty paise to zero point four zero rupees and multiply by one point six five; the one hundred and two point five zero price cancels out.
N105g | Question four: over the last two hundred and fifty trading days, a bank's VaR model recorded three exceptions. Which traffic-light zone, and what capital multiplier? [hold 6s]
N105h | Green zone. Three sits inside zero to four, so the plus factor is zero and the multiplier stays at three.
N105i | Question five, three short statements; judge each true or false as I read. One: Basel's Market Risk Amendment uses ninety-nine percent one-tailed confidence, ten days, and at least one year of data. Two: back-testing uses ten-day VaR. Three: Indian banks use internal VaR for regulatory capital. Which statements are right? [hold 12s]
N105j | Only statement one. Back-testing uses one-day VaR, and RBI mandates the standardised approach for regulatory capital rather than internal VaR.
N105k | Question six: which VaR method generates thousands of random price paths from a chosen model and revalues the portfolio on each: historical simulation, correlation method, Monte Carlo simulation, or sensitivity analysis? [hold 6s]
N105l | Monte Carlo simulation. Remember that correlation method is another name for parametric variance-covariance VaR.
N105m | Question seven, no-options numerical: two desks have standalone VaRs of six crore and eight crore, with correlation minus one. Find the combined VaR in crore rupees. [hold 8s]
N105n | Two crore. At correlation minus one the two books move exactly opposite each other, so their VaRs offset directly: eight minus six.
N106 | DELETE
N107 | DELETE
N108 | DELETE
N109 | DELETE
N110 | First, VaR is an exceedance cut-off rather than a worst-case ceiling, built via variance-covariance, historical simulation, or Monte Carlo, and kept internal in India. Second, single-position VaR multiplies position, volatility, zed-score, and square root of days, scaling confidence only by zed-score ratios. Third, combining two books earns diversification savings whenever correlation sits below plus one. And fourth, one-day back-testing checks accuracy through Green, Yellow, and Red zones while stress testing peers forward into extreme crashes.
N111 | With those four pillars steady, you can solve all four VaR calculations on a basic calculator and separate VaR, back-testing, and stress testing cleanly in any exam case.
N112 | One short sum to try before next class: fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Work out both the one-day VaR and the four-day VaR.
N113 | Next class we step over to the credit desk, where we meet the three numbers that turn a corporate borrower's default risk into expected loss.
N114 | That completes VaR, back-testing, and stress testing. Rest well tonight, try that short fifty-crore sum, and next time we open the credit desk.
```

## Facts to check
none

## Numbers checked
- HW 10-day VaR (crore): 6.32 (checked twice, right)
- Warmup sqrt(9): 3.0 (checked twice, right)
- Printed-z 1-SD (Rs): 1200.0 (checked twice, right)
- Printed-z VaR with z=2 (Rs): 2400.0 (checked twice, right)
- Wrong override with z=1.65 (Rs): 1980.0 (checked twice, right)
- Crore to lakh conversion: 88.42 (checked twice, right)
- Sum1 1-day 99% VaR exact (crore): 1.864 (checked twice, right)
- Sum1 rounded (crore): 1.86 (checked twice, right)
- Paise to Rs: 0.3 (checked twice, right)
- Paise 1-day 99% VaR (Rs): 0.699 (checked twice, right)
- Worst valuation (Rs): 97.8 (checked twice, right)
- Sum2 10-day VaR (crore): 5.89 (checked twice, right)
- Sum3 95% to 99% VaR (crore): 4.66 (checked twice, right)
- Sum3 wrong pct ratio (crore): 3.44 (checked twice, right)
- Scaling sqrt(4): 2.0 (checked twice, right)
- Case portfolio value (Rs): 4000000.0 (checked twice, right)
- Case mean return (%): 1.0 (checked twice, right)
- Case sum sq devs: 20.0 (checked twice, right)
- Case pop variance: 4.0 (checked twice, right)
- Case daily vol (%): 2.0 (checked twice, right)
- Case 1-day VaR (Rs): 186400.0 (checked twice, right)
- Case 25-day VaR (Rs): 932000.0 (checked twice, right)
- Case 25-day VaR (lakh): 9.32 (checked twice, right)
- Warmup sqrt(16): 4.0 (checked twice, right)
- Two-pos undiversified (crore): 7.0 (checked twice, right)
- Two-pos cross term rho=0.5: 12.0 (checked twice, right)
- Two-pos inside sqrt: 37.0 (checked twice, right)
- Two-pos VaR rho=0.5 (crore): 6.08 (checked twice, right)
- Two-pos div saving (crore): 0.92 (checked twice, right)
- Two-pos VaR rho=0 (crore): 5.0 (checked twice, right)
- Two-pos VaR rho=-1 (crore): 1.0 (checked twice, right)
- Q1 Position (Rs): 800000.0 (checked twice, right)
- Q1 1-SD (Rs): 12000.0 (checked twice, right)
- Q1 1-day VaR (Rs): 27960.0 (checked twice, right)
- Q1 16-day VaR (Rs): 111840.0 (checked twice, right)
- Q2 9-day VaR (crore): 1.2 (checked twice, right)
- Q2 9-day VaR (lakh): 120.0 (checked twice, right)
- Q3 1-day 95% VaR (Rs): 0.66 (checked twice, right)
- Q7 rho=-1 VaR (crore): 2.0 (checked twice, right)
- Teaser 1-day VaR (crore): 1.165 (checked twice, right)
- Teaser 4-day VaR (crore): 2.33 (checked twice, right)

## Self-audit
- ALL-CAPS ordinary words: 0
- Long dashes: 0
- Exclamation marks: 0 (across 4216 words; limit <= 12 per 3,000 words)
- Hype or invented claims: 0
- Spoken lesson codes: 0
- Template phrases: 0
- Numbered hook labels: 0
- `[hold]` inside a sentence: 0
- Questions to the student: 24; questions ending with `[hold Ns]`: 24 (total holds: 35)
- Hooks: 4, plain and true, none borrowed from another lesson
- Facts: every number and rule in edited lines appears in the original line or in `B09b_facts.md`; 0 `[FACT?]` tags
- Opening: opens directly on Godavari Bank's trading floor (no welcome-back), answers previous homework in N002-N003, does not replay itself 5 lines later
- Final spoken lines: 153 (4216 words)
