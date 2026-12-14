# B09b · "VaR, back-testing and stress tests: the sums" · CLASS EDITION (script c1, with cue sheet)
* Status: c1, 2026-11-26. Standard style (course/spec/lesson_spec.md): one question per idea, one pause check per chapter, at most one light line per chapter, plain words; 12–15 min.
* Plan: course/bfm/B/plans_B.md §B09 (v4 split: B09 = market risk organisation, limits, trading liquidity, mitigation; B09b = VaR, back-testing and stress tests: the sums; v3 additions (5)–(8) and model-validation/stress-test frequency from (9)). Course order v4: B09 → B09b → B10.
* Syllabus: B4.3 (measurement part, with B03); C5.3 (VaR part, with C06).
* Facts: B09b_fact_sheet (35 primary rows, cited as [F1]–[F35]). Sums: B09b_numericals. Practice: B09b_practice.
* Rule version (opening card): "RBI Guidance Note on Market Risk Management (28 Nov 2025) · RBI (Commercial Banks – Prudential Norms on Capital Adequacy) Directions, 2025 (Ch. IV Sec. D & Annex IV Stress Testing, updated 9 Jan 2026) · RBI (Commercial Banks – Minimum Capital Requirements for Market Risk) Directions, 2026 (issued 21 Sep 2026, effective 1 Apr 2027: issued, coming) · BCBS MAR99 / MAR32 / MAR33 & Stress Testing Principles (2018) · as at 31 December 2026".
* Greeting / goodbye (checked against course/bfm/greetings.md, unused): greeting "Good to have you with me today. Calculator beside you? Today we put numbers on market risk."; goodbye "That wraps up VaR, back-testing, and stress tests. Try tonight's sum before sleep, and I'll see you in the next class."
* Story: Illustrative Mumbai treasury dealing desk holding ₹100 crore of Government bonds (and later a ₹3 crore equity-VaR book alongside a ₹4 crore bond-VaR book). All names, positions, volatilities, and rates are illustrative and labelled so on screen.
* Holds: 3 s on short recall questions, 4 s on twist questions, 15 s on the "your turn" calculator sum.
* Say it right: "VaR" as "var" (rhymes with "car"); "z" as "zed"; "ρ" as "rho"; "σ" as "sigma"; "√t" as "square root of t"; "MTM" as "M-T-M"; "P&L" as "P and L"; "FRTB" as "F-R-T-B"; "SSA" as "S-S-A".
* Not in this video: Market risk organisation, Product Programme vs PTM, stop-loss limits, reporting qualities, trading liquidity, mitigation (previous class); statistics derivations (earlier statistics class); Standardised Duration Method capital sums (earlier capital class); bond duration and BPV (later treasury class).
* Spoken word count: 1,830 words (target 1,600–2,000; ~14.5 minutes with holds).
* Cue-sheet legend: S scene · N note written on page · G glow · B board mark (circle/box/underline/strike) · M map node · C card · H hold. Stable pictures: Ch 1 bell curve with left tail cut off; Ch 2 calculator keypad & formula bar; Ch 3 two-circle correlation diagram; Ch 4 traffic-light back-testing chart & VaR-vs-Stress table.


---

## Warm-up

N001 · Good to have you with me today. Keep your basic calculator close. Today we put numbers on market risk.
> 1 S: notebook page; opening rule-version card "as at 31 Dec 2026" [F11, F12, F13] · 2 N: title "VaR, back-testing and stress tests"


N002 · First, last class's question. Tier one six thousand four hundred crore, Tier two one thousand six hundred. Can the Board approve a two thousand two hundred crore N-O-O-P-L?
> 1 S: homework card "Tier 1 6,400 + Tier 2 1,600 → NOOPL 2,200?" · H: 5 s


N003 · No. The ceiling is twenty-five per cent of total capital. Total capital is eight thousand crore, so the ceiling is two thousand. Two thousand two hundred is over it. And if you used Tier one alone, you fell into the trap.
> 1 S: keys "8,000 × 25 % = 2,000 < 2,200 ✗" · 2 C: trap card "Tier 1 alone ✗"


N004 · And V-a-R sums came up in six of the last seven exam cycles. By the end, you'll solve four of them on a basic calculator, and say what V-a-R misses.
> 1 C: exam-signal badge "VaR sums: 6/7 cycles" · 2 N: goal line "4 VaR sums + what VaR misses"


N005 · First, a recall from the statistics class.
> 1 N: "recall: statistics class"


N006 · To scale one-day volatility to nine days, do you multiply by nine, or by three?
> 1 C: recall card "1-day σ → 9-day σ: × 9 or × √9?" · H: 3 s


N007 · Three, the square root of nine. That early win is already half of today's calculator work.
> 1 N: "× √9 = × 3 ✓" [F22]

## Opening

N008 · Back to Rohan's desk at South Bank. He holds one hundred crore rupees of Government bonds this time. Illustrative, as before.
> 1 S: South Bank treasury desk; bond position card "₹100 crore G-Secs (illustrative)"


N009 · Farhan, in the middle office, asks: what's the most we could lose tomorrow, on ninety-nine days out of a hundred?
> 1 N: margin question "Most we lose tomorrow, 99 days in 100?"


N010 · Is that figure the worst loss possible? Or can losses still cross it?
> 1 C: split card "A: worst loss possible | B: a line that can still be crossed" · H: 3 s


N011 · Decide. The answer comes straight away.
> 1 G: split card pulses once

## Chapter 1 · What VaR means and the three methods

N012 · Does value at risk give the maximum possible loss a bank can suffer? It sounds as if it should.
> 1 S: chapter title "1 · What VaR means & three methods" · 2 N: thought bubble "VaR = worst possible loss?"


N013 · That sounds reassuring, but it is wrong. VaR is an exceedance threshold, never the worst loss possible.
> 1 B: strike through thought bubble · 2 C: rule card "VaR = exceedance threshold, NOT max loss" [F3]


N014 · Value at Risk estimates potential loss on a portfolio over a fixed holding period at a chosen confidence level.
> 1 S: bell curve with left tail shaded red · 2 N: "VaR" written on page as spoken [F2]


N015 · Under RBI's November twenty twenty-five Guidance Note on Market Risk Management, banks usually choose ninety-five to ninety-nine percent confidence.
> 1 N: "RBI 2025 Note: 95% to 99% confidence" [F2, F11]


N016 · That twenty twenty-five Guidance Note repealed the old two thousand and two Note. Now read a ninety-nine percent one-day VaR of two crore carefully.
> 1 N: "2002 Note repealed → 28 Nov 2025 Note" [F11] · 2 G: 1% red tail on bell curve


N017 · On ninety-nine normal days in a hundred, loss stays below two crore. On the remaining day, loss can cross it.
> 1 B: box "1% tail" · 2 N: "Prob(Loss > VaR) = 1%" [F3]


N018 · Notice the blind spot. VaR tells you how often the fence breaks, never how deep the fall is behind it.
> 1 N: "Blind spot: ignores tail severity" [F3, F9]


N019 · Every VaR needs three inputs: holding period, confidence level, and historical observation window.
> 1 N: "3 inputs: holding period · confidence · history" [F4]

N019a · Under the Basel Committee Market Risk Amendment to the nineteen eighty-eight Accord, internal VaR models must use a ninety-nine percent one-tailed confidence level, a ten-day holding period, and at least one year, or two hundred and fifty trading days, of historical data.
> 1 N: "Internal VaR: 99 % one-tailed · 10 days · ≥ 1 year data"

N019b · Ten days gives a bank time to unwind illiquid positions during stress, and one full year captures an entire market cycle rather than one calm month. For example, a bank computing regulatory VaR globally cannot pick a three-day horizon or six months of calm prices.
> 1 N: "10 days to unwind · 1 year = full cycle"

N019c · This Basel quantitative rule came up in past exams, including December twenty twenty-five.
> 1 C: badge "Asked: Dec 2025"

N019d · Watch the examiner trap: never mix up the ten-day holding period for Basel internal VaR with the one-day horizon used later in back-testing, or swap ninety-nine percent one-tailed with ninety-five percent.
> 1 C: trap card "10-day (capital) vs 1-day (back-test) · 99 not 95"


N020 · Trading securities are marked to market daily, and VaR is measured daily using rates sourced independently of dealers.
> 1 N: "Daily MTM & VaR · independent rates" [F5]


N021 · VaR models need independent validation and annual assumption reviews, and ALCO must understand their shortcomings.
> 1 N: "Independent validation · annual assumption review" [F6, F7]

N021a · All of these checks sit with the Treasury Mid-Office, which handles independent risk monitoring, daily mark-to-market valuation, monitoring VaR, NOOP, AGL, and stop-loss limits, running stress tests, and reporting directly to the Chief Risk Officer.
> 1 N: "Mid-Office: MTM · VaR · NOOP · AGL · stop-loss · stress tests → CRO"

N021b · Keeping the Mid-Office separate from the dealing room ensures the people taking market bets never control the yardstick that measures their losses. For example, if bond losses hit a stop-loss limit, the Mid-Office escalates it to the CRO independently of the dealer.
> 1 S: "Dealer ≠ measurer"

N021c · Treasury Mid-Office duties came up in past exams, including December twenty twenty-six.
> 1 C: badge "Asked: Dec 2026"

N021d · In NOT or EXCEPT questions, the examiner often slips a Front-Office dealing duty or Back-Office settlement task into a list of Mid-Office functions to catch you out.
> 1 C: trap card "Dealing / settlement duty in a Mid-Office list ✗"


N022 · Classic exam trap. Can an Indian commercial bank use internal VaR models for regulatory market risk capital?
> 1 C: trap card "India regulatory capital: IMA (VaR) allowed?" · H: 3 s


N023 · No. As at the thirty-first of December, twenty twenty-six, RBI mandates the Standardised Duration Method for commercial banks, not internal models.
> 1 B: box "NO IMA in India" · 2 N: "Current: Standardised Duration Method" [F12]


N024 · Even RBI's September twenty twenty-six Market Risk Directions, issued and coming on the first of April, twenty twenty-seven, use the Simplified Standardised Approach without VaR.
> 1 N: "Issued, coming 1 Apr 2027: SSA (still no VaR)" [F13]


N025 · Banks still compute VaR daily for internal limits because it turns diverse desks into one comparable rupee figure.
> 1 N: "VaR strength: one comparable figure across desks" [F8] · 2 M: node "VaR: meaning & limits"


N026 · Three methods calculate VaR: variance–covariance, historical simulation, and Monte Carlo simulation.
> 1 C: 3-column card "1 Variance–Covariance | 2 Historical | 3 Monte Carlo" [F15
]
	N027 · Variance–covariance, or parametric VaR, plugs volatilities and correlations into a formula.
	

N026a · Variance-covariance, or parametric VaR, plugs volatilities and correlations into a formula.
> 1 N: "Variance-covariance = parametric (formula)"

> 1 N: "1 Parametric: formula with σ & ρ" [F16]



N028 · It is fast for linear trades, but assumes normal returns and misses option curves and fat tails.
> 1 N: "Assumes normality · weak on options & fat tails" [F16]


N029 · Historical simulation replays actual past daily market moves on today's portfolio, sorts losses, and reads the percentile.
> 1 N: "2 Historical: replays past moves · no normality assumed" [F17]


N030 · It handles options without assuming normality, but depends on the history window. Simple historical simulation weights every day equally.
> 1 N: "Simple HS: equal weights (1/N)" [F17, F18]


N031 · Hybrid historical simulation and RiskMetrics apply exponentially declining weights, so recent shocks raise VaR faster.
> 1 N: "Hybrid HS / EWMA (λ = 0.94): higher weight on recent days" [F18]


N032 · Monte Carlo simulation draws thousands of random price paths from a chosen model and revalues the portfolio on each.
> 1 N: "3 Monte Carlo: random paths · handles all options" [F19]


N033 · It handles complex options cleanly, but demands heavy computing power and carries model-specification risk.
> 1 N: "Trade-off: high computing cost & model risk" [F19] · 2 M: node "Three VaR methods"

N033a · Monte Carlo's random-scenario definition came up in past exams, including July twenty twenty-four.
> 1 C: badge "Asked: Jul 2024"

N033b · Watch a subtle statement trap: the examiner sometimes attaches Monte Carlo's random-path description to the correlation method, which actually refers to variance-covariance VaR.
> 1 C: trap card "Random paths = Monte Carlo, not correlation method"


N034 · Three questions on what V-a-R means. One. Does a ninety-nine percent V-a-R guarantee losses can't cross that rupee figure?
> 1 C: pause check "Q1: Is 99% VaR the maximum possible loss?" · H: 3 s


N035 · No, one percent of days can breach it, and VaR ignores how large that breach is.
> 1 N: "Q1: No — exceedance cut-off only ✓" [F3]


N036 · Two: which VaR method avoids assuming normality by replaying actual past market moves?
> 1 C: pause check "Q2: Replays past moves, no normality?" · H: 3 s


N037 · Historical simulation, because it uses observed empirical returns directly.
> 1 N: "Q2: Historical simulation ✓" [F17]


N038 · Three, the dated one. Under R-B-I's Market Risk Directions from the first of April, twenty twenty-seven, can commercial banks use V-a-R for regulatory capital?
> 1 C: pause check "Q3 (twist): VaR for RBI regulatory capital from Apr 2027?" · H: 4 s


N039 · No, those Directions mandate the Simplified Standardised Approach, keeping VaR internal.
> 1 N: "Q3: No — SSA only ✓" [F13]


N040 · So V-a-R is a cut-off that's crossed one day in a hundred, not the worst loss, and in India it's used internally.
> 1 C: chapter summary card "VaR = exceedance cut-off · 3 methods · internal in India"

## Chapter 2 · Computing VaR on the calculator

N041 · Now the sums. But first: which V-a-R method assumes normal returns and uses a closed formula?
> 1 S: chapter title "2 · VaR on the calculator" · 2 C: recall card "Which method uses a direct normal formula?" · H: 3 s


N042 · Variance–covariance, the parametric method. That formula is what your exam tests on the basic calculator.
> 1 N: "Parametric formula" [F16]


N043 · Write this down once: VaR equals Position, times daily volatility, times z-score, times square root of days.
> 1 C: formula bar "VaR = Position × σ × z × √t" [F20] · 2 B: box formula bar


N044 · Two one-tailed z-scores matter. Ninety-five percent confidence uses one point six five.
> 1 C: z-score card "95% one-tailed → z = 1.65 (1.645)" [F21]


N045 · Ninety-nine percent uses two point three three. Higher confidence always means a higher z-score.
> 1 C: z-score card adds "99% one-tailed → z = 2.33 (2.326)" [F21] · 2 B: underline "2.33"

N045a · Memorize one point six five and two point three three because no-option exam questions often omit them. But if a question prints its own z-score, such as two for ninety-five percent, use the printed one rather than overriding it.
> 1 C: trap card "Use the printed z if given"

N045b · For example, on a sixty thousand rupee position with two percent daily volatility, one standard deviation is one thousand two hundred rupees. With a given z-score of two, one-day VaR is two thousand four hundred rupees; overriding with one point six five gives one thousand nine hundred and eighty and loses the mark.
> 1 S: "60,000 × 2 % = 1,200 · × 2 = 2,400"

N045c · Watch two extra examiner twists: first, if the prompt gives share count and share price, multiply them first to get position value; second, check whether the answer is asked in crore or lakh, since point eight eight four two crore equals eighty-eight point four two lakh.
> 1 C: trap card "Shares × price first · crore vs lakh"


N046 · Sum one, worked in full. Rohan's desk holds one hundred crore rupees of bonds.
> 1 S: calculator keypad + data card "Position = ₹100 cr · σ = 0.80%/day · 99% (z = 2.33)"


N047 · Daily volatility is zero point eight zero percent. Find one-day VaR at ninety-nine percent confidence.
> 1 N: "1-day VaR = 100 × 0.80% × 2.33 × √1" [F20]


N048 · Press one hundred, times zero point eight, percent, times two point three three, equals.
> 1 C: key strip "100 × 0.8 % × 2.33 ="


N049 · The screen shows one point eight six four. One point eight six crore rupees.
> 1 N: "= ₹1.864 cr (₹1.86 cr)" · 2 B: box "₹1.86 cr"


N050 · Watch the classic slip: forgetting the percent key gives one hundred eighty-six crore. Bigger than the entire bond book!
> 1 C: error note "Forgot % → ₹186.4 cr (impossible on ₹100 cr!)"

N050a · Sometimes a question gives a security's market price, say ninety-eight point five zero, and its one-standard-deviation daily move in paise, say thirty paise, instead of a percentage. First convert paise to rupees by dividing by one hundred to get point three zero.
> 1 S: "98.50 · 1 S-D = 30 paise = ₹0.30"

N050b · Because multiplying by price and dividing by price cancel out, one-day VaR is simply point three zero times the z-score. At ninety-nine percent confidence, point three zero times two point three three gives point six nine nine, or about seventy paise.
> 1 S: "0.30 × 2.33 = 0.699"

N050c · If the question asks for the VaR-adjusted worst valuation at that confidence level, subtract point six nine nine from ninety-eight point five zero to get ninety-seven point eight zero.
> 1 S: "98.50 − 0.699 = 97.80"

N050d · The unit trap here is forgetting to divide paise by one hundred, which inflates your VaR by a hundred times.
> 1 C: trap card "Paise ÷ 100"


N051 · Sum two, and you do more of it. Same bond book, one-day V-a-R one point eight six four crore. Find the ten-day V-a-R.
> 1 S: data card "1-day VaR = ₹1.864 cr → find 10-day VaR"


N052 · Is ten-day V-a-R ten times the one-day figure, eighteen point six four crore? That's the usual guess.
> 1 N: thought bubble "10-day VaR = 1.864 × 10 = ₹18.64 cr?"


N053 · Wrong. Under the square-root-of-time rule, multiply one-day VaR by the square root of ten.
> 1 B: strike through thought bubble · 2 C: trap card "Wrong: × 10 | Right: × √10" [F22]


N054 · Press ten, square root, times one point eight six four, equals. What do you get?
> 1 C: key strip "10 √ × 1.864 =" · H: 4 s


N055 · Five point eight nine crore rupees. Less than a third of the wrong answer.
> 1 N: "√10 ≈ 3.1623 → ₹5.89 cr" [F22] · 2 B: box "₹5.89 cr"


N056 · Note the assumption behind square-root scaling: daily returns must be independent and identically distributed.
> 1 N: "Assumption: i.i.d. daily returns" [F22]


N057 · Sum three, your turn. One-day VaR at ninety-five percent confidence is three point three zero crore rupees.
> 1 S: "Your turn" card "95% VaR (z = 1.65) = ₹3.30 cr → find 99% VaR (z = 2.33)"


N058 · Find one-day VaR at ninety-nine percent confidence, using z one point six five and two point three three. Pause and compute.
> 1 N: "Hint: scale by z-ratio, NOT 99 ÷ 95" [F23] · H: 15 s


N059 · Press three point three, divide by one point six five, times two point three three, equals.
> 1 C: key strip "3.3 ÷ 1.65 × 2.33 ="


N060 · That gives four point six six crore rupees.
> 1 N: "= ₹4.66 cr" [F23] · 2 B: box "₹4.66 cr"


N061 · Getting three point four four crore meant multiplying by ninety-nine over ninety-five. Always scale by z-scores.
> 1 C: trap card "Wrong: × (99 ÷ 95) = ₹3.44 cr | Right: × (2.33 ÷ 1.65) = ₹4.66 cr" [F23]


N062 · Two questions on scaling. One. If the holding period rises from one day to four days, by what factor does V-a-R rise?
> 1 C: pause check "Q1: 1 day → 4 days: VaR factor?" · H: 3 s


N063 · Two, the square root of four.
> 1 N: "Q1: × √4 = × 2 ✓" [F22]


N064 · Two: dropping from ninety-nine percent to ninety-five percent confidence makes VaR smaller or larger?
> 1 C: pause check "Q2: 99% → 95%: VaR smaller or larger?" · H: 3 s


N065 · Smaller, because the z-score falls from two point three three to one point six five.
> 1 N: "Q2: Smaller (lower z) ✓" [F21]


N066 · So scale days by the square root of t, and confidence by the ratio of the z-scores.
> 1 C: chapter summary card "Days → × √t · Confidence → × (z_new ÷ z_old)" · 2 M: node "Single-position VaR sums"

N066a · Now solve a multi-step branch case in today's exam style, where you derive volatility from raw returns before computing VaR. Deriving mean, variance, and standard deviation before computing VaR came up in past exams, including June twenty twenty-six.
> 1 C: badge "Asked: Jun 2026" · title card "Case: South Bank bonds"

N066b · South Bank's treasury holds four thousand corporate bonds priced at one thousand each. Over the last five trading days, daily percentage returns were plus four percent, minus two percent, plus two percent, zero percent, and plus one percent.
> 1 N: "4,000 bonds × ₹1,000 · returns +4 −2 +2 0 +1"

N066c · Step one: find the portfolio value and the mean daily return.
> 1 C: card "Step 1: value and mean?" · H: 6 s

N066d · Press four thousand, times, one thousand, equals forty lakh rupees. For the mean, press four, minus, two, plus, two, plus, zero, plus, one, equals five, divided by five, equals one percent.
> 1 S: "₹40 lakh · mean 1 %"

N066e · Step two: find the population variance of daily returns by squaring each day's deviation from the one percent mean and dividing the sum by five.
> 1 C: card "Step 2: variance?" · H: 8 s

N066f · Deviations from one are plus three, minus three, plus one, minus one, and zero. Their squares are nine, nine, one, one, and zero. Press nine, plus, nine, plus, one, plus, one, equals twenty, divided by five, equals four.
> 1 S: "9 + 9 + 1 + 1 + 0 = 20 ÷ 5 = 4"

N066g · Step three: find daily volatility, which is the standard deviation, by taking the square root of variance.
> 1 C: card "Step 3: volatility?" · H: 5 s

N066h · Press four, square root, equals two percent daily volatility.
> 1 S: "√4 = 2 %"

N066i · Step four: find the one-day VaR at ninety-nine percent confidence using z-score two point three three.
> 1 C: card "Step 4: 1-day VaR, 99 %?" · H: 7 s

N066j · Press forty lakh, times, two, percent, times, two point three three, equals one lakh eighty-six thousand four hundred.
> 1 S: "40 lakh × 2 % × 2.33 = 1,86,400"

N066k · Step five: scale that one-day VaR to a twenty-five-day holding period and state the answer in lakh rupees.
> 1 C: card "Step 5: 25-day VaR?" · H: 7 s

N066l · Press twenty-five, square root, equals five. Press five, times, one lakh eighty-six thousand four hundred, equals nine lakh thirty-two thousand, which is nine point three two lakh.
> 1 S: "× √25 = 9.32 lakh"

N066m · Notice how each step feeds the next; keep your calculator results clean and check crore versus lakh before typing an option-less answer.
> 1 N: "Each step feeds the next"

## Chapter 3 · Two positions with correlation

N067 · Now two books together. But first. To scale one-day V-a-R to sixteen days, what do you multiply by?
> 1 S: chapter title "3 · Two positions with correlation" · 2 C: recall card "1-day → 16-day VaR: multiply by?" · H: 3 s


N068 · Four, the square root of sixteen. Now our desk holds two books together: bonds and equities.
> 1 S: two overlapping circles "Bond VaR₁ = ₹4 cr | Equity VaR₂ = ₹3 cr (illustrative)"


N069 · Bond V-a-R is four crore; equity V-a-R is three crore. So is the combined V-a-R seven crore? Most people say yes.
> 1 N: thought bubble "Total VaR = 4 + 3 = ₹7 cr?"


N070 · That holds only at correlation plus one, perfect lockstep. Below plus one, diversification cuts combined risk.
> 1 B: strike through thought bubble · 2 N: "ρ = +1 → ₹7 cr (undiversified)" [F24]


N071 · Portfolio VaR equals square root of VaR one squared, plus VaR two squared, plus two rho VaR one VaR two.
> 1 C: formula bar "VaR_p = √(VaR₁² + VaR₂² + 2 × ρ × VaR₁ × VaR₂)" [F24]


N072 · Take correlation rho equal to plus zero point five zero. Compute the three pieces on your calculator.
> 1 S: calculator keypad + data card "VaR₁ = 4 · VaR₂ = 3 · ρ = +0.50"


N073 · Four times four is sixteen. Three times three is nine. Jot both down.
> 1 C: key strip "4 × 4 = 16 | 3 × 3 = 9"


N074 · Now press two, times zero point five, times four, times three, equals twelve.
> 1 C: key strip "2 × 0.5 × 4 × 3 = 12"


N075 · Add sixteen plus nine plus twelve, equals thirty-seven. Press square root once.
> 1 C: key strip "16 + 9 + 12 = 37 → √" · H: 4 s


N076 · Six point zero eight crore rupees. Against seven crore undiversified, diversification saved zero point nine two crore.
> 1 N: "VaR_p = ₹6.08 cr · Diversification benefit = ₹0.92 cr" [F24] · 2 B: box "₹6.08 cr"


N077 · Two quick boundaries. At zero correlation, the cross term vanishes: square root of sixteen plus nine is five crore.
> 1 N: "ρ = 0 → √(16 + 9) = ₹5.00 cr" [F24]


N078 · At minus one correlation, the books move opposite: four minus three leaves one crore of VaR.
> 1 N: "ρ = −1 → |4 − 3| = ₹1.00 cr" [F24]


N079 · Two questions on combining. One. When correlation is plus one, what's the diversification benefit?
> 1 C: pause check "Q1: Diversification benefit when ρ = +1?" · H: 3 s


N080 · Zero, because portfolio VaR simply equals the sum of the two VaRs.
> 1 N: "Q1: Zero ✓" [F24]


N081 · Two, and this one catches people. If correlation turns negative, is portfolio V-a-R above or below the zero-correlation figure?
> 1 C: pause check "Q2 (twist): Negative ρ → VaR above or below ρ = 0?" · H: 4 s


N082 · Below, because the two-rho term turns negative and subtracts from variance.
> 1 N: "Q2: Below (2ρ term negative) ✓" [F24]


N083 · So diversification cuts portfolio V-a-R whenever correlation is below plus one.
> 1 C: chapter summary card "ρ < +1 → VaR_p < VaR₁ + VaR₂" · 2 M: node "Two-position VaR & correlation"

## Chapter 4 · Back-testing and stress tests

N084 · Now, does the model actually work? But first. When two positions have zero correlation, what happens to the two-rho cross term?
> 1 S: chapter title "4 · Back-testing & stress tests" · 2 C: recall card "When ρ = 0, what happens to 2ρ·VaR₁·VaR₂?" · H: 3 s


N085 · It becomes zero. Now, how does a bank prove its VaR model actually works?
> 1 N: "2ρ term = 0 ✓" · 2 N: "Back-testing" written on page as spoken [F26]


N086 · Through back-testing, mandatory under RBI's twenty twenty-five Guidance Note. You compare yesterday's one-day VaR against today's loss.
> 1 N: "RBI 2025 Note: back-testing mandatory" [F26]


N087 · Every day loss exceeds VaR is an exception. Back-testing uses one-day VaR, never ten-day, because positions change over ten days.
> 1 N: "Loss > 1-day VaR = exception (outlier)" [F26, F27]


N088 · Basel compares VaR against both hypothetical clean P&L on static positions and actual P&L, excluding fees.
> 1 N: "Compare vs hypothetical (clean) & actual P&L" [F27]


N089 · Formal back-testing runs quarterly over the latest two hundred fifty trading days at ninety-nine percent confidence.
> 1 N: "Quarterly · 250 trading days · 99% 1-day VaR" [F28]


N090 · Basel's traffic-light table maps exceptions into three zones. Green is zero to four: plus factor zero, multiplier three.
> 1 S: traffic-light chart · 2 N: "Green (0–4): +0.00 → multiplier 3.00" [F25, F29]


N091 · Yellow is five to nine: plus factor climbs from zero point four zero to zero point eight five.
> 1 N: "Yellow (5–9): +0.40 to +0.85 (bank must justify)" [F29]


N092 · Red is ten or more: automatic plus one raises multiplier from three to four, or the supervisor disallows the model.
> 1 N: "Red (10+): +1.00 → multiplier 4.00" [F29] · 2 M: node "Back-testing & traffic lights"


N093 · Exceptions stem from four causes: broken integrity, poor precision, bad luck or regime shifts, and intraday trading.
> 1 N: "4 causes: integrity · precision · market shift · intraday" [F30]


N094 · Globally, because VaR ignores tail severity, Basel FRTB replaced ninety-nine percent VaR with Expected Shortfall at ninety-seven point five percent.
> 1 N: "Global FRTB: Expected Shortfall at 97.5%" [F14]


N095 · Even a Green-zone model misses crashes where correlations jump to one. That is why banks run stress tests.
> 1 N: "Stress testing" written on page as spoken [F31]


N096 · Stress testing tests severe but plausible shocks. Forward-looking where VaR is backward-looking.
> 1 S: VaR vs Stress Test comparison table · 2 N: "Severe but plausible · forward-looking" [F31, F35]


N097 · Three tools lead: sensitivity shocks one factor, scenario shocks several together, and reverse stress testing works back from failure.
> 1 N: "Sensitivity · Scenario · Reverse stress testing" [F32]


N098 · RBI's twenty twenty-five Guidance Note expects quarterly stress tests; the twenty twenty-five Capital Adequacy Directions require at least half-yearly runs and annual reviews.
> 1 N: "RBI: quarterly (Guidance Note) · ≥ half-yearly (CA Annex IV)" [F33]


N099 · A good stress test fits current books, tests regime shifts and illiquidity, spurs debate, and links market with credit risk.
> 1 N: "Good test: relevant · regime shift · illiquidity · credit link" [F34]


N100 · Its biggest limit? Unlike VaR, stress tests attach no probabilities to outcomes, and shock choices remain subjective.
> 1 C: trap card "VaR = probability, misses tail | Stress = extreme tail, no probability" [F34, F35] · 2 M: node "Stress tests vs VaR"


N101 · Two questions on testing. One. Over two hundred and fifty days at ninety-nine percent, seven exceptions put a model in which zone?
> 1 C: pause check "Q1: 7 exceptions in 250 days → which zone?" · H: 3 s


N102 · Yellow zone, plus factor zero point six five.
> 1 N: "Q1: Yellow zone (+0.65) ✓" [F29]


N103 · Two: why do banks run stress tests alongside VaR?
> 1 C: pause check "Q2: Why add stress tests to VaR?" · H: 3 s


N104 · Because VaR relies on past normal data and misses extreme tail losses and correlation breakdowns.
> 1 N: "Q2: Captures extreme tails & regime shifts ✓" [F31, F35]


N105 · So back-testing checks V-a-R's daily accuracy, and stress testing looks at the extreme tails V-a-R can't see.
> 1 C: chapter summary card "Back-testing = accuracy | Stress testing = extreme tails"

N105a · Exam-style practice round, seven quick questions. One, no-options numerical: a desk holds two thousand shares at four hundred each, daily volatility one point five percent, ninety-nine percent confidence with z two point three three. Find the sixteen-day VaR in rupees.
> 1 C: title card "Past-exam round" · 2 C: "Q1: 2,000 × ₹400 · 1.5 % · 16 days" · H: 10 s

N105b · One lakh eleven thousand eight hundred and forty. Position is eight lakh; times one point five percent is twelve thousand; times two point three three is twenty-seven thousand nine hundred and sixty; times square root of sixteen, which is four, gives one lakh eleven thousand eight hundred and forty.
> 1 S: answer "✓ ₹1,11,840"

N105c · Two, no-options numerical: a twenty crore book has one percent daily volatility and the question gives z equal to two for ninety-five percent confidence. Find the nine-day VaR in lakh rupees.
> 1 C: card "Q2: ₹20 cr · 1 % · z = 2 · 9 days" · H: 8 s

N105d · One hundred and twenty lakh. Use the given z of two: twenty crore times one percent times two times square root of nine gives one point two zero crore, which is one hundred and twenty lakh.
> 1 S: answer "✓ 120 lakh"

N105e · Three, short case: a bond is valued at one hundred and two point five zero with a one-standard-deviation daily move of forty paise. Find one-day VaR at ninety-five percent confidence using z one point six five.
> 1 C: card "Q3: ₹102.50 · 40 paise · 95 %" · H: 8 s

N105f · Zero point six six rupees, or sixty-six paise. Convert forty paise to zero point four zero rupees and multiply by one point six five; the one hundred and two point five zero price cancels out.
> 1 S: answer "✓ 66 paise"

N105g · Four, NOT question: which is NOT a Treasury Mid-Office function: A, monitoring VaR and stop-loss limits; B, daily mark-to-market valuation; C, executing customer forex deals; or D, reporting risk breaches to the CRO?
> 1 C: card "Q4: NOT Mid-Office?" · H: 5 s

N105h · C, executing customer forex deals. Deal execution belongs to the Front Office, while the Mid-Office independently monitors risk.
> 1 S: answer "✓ C · executing deals"

N105i · Five, statement question: One, the BCBS Market Risk Amendment specifies ninety-nine percent one-tailed confidence, a ten-day holding period, and at least one year of historical data. Two, back-testing uses ten-day VaR over two hundred and fifty days. Three, Indian commercial banks use internal VaR for regulatory market risk capital. Which statements are correct: only One, One and Two, One and Three, or all three?
> 1 C: card "Q5: three statements" · H: 7 s

N105j · Only One. Back-testing uses one-day VaR, and RBI mandates the standardised approach for regulatory capital rather than internal VaR.
> 1 S: answer "✓ only one"

N105k · Six: which VaR method generates thousands of random price paths from a chosen model and revalues the portfolio on each: A, Historical simulation; B, Correlation method; C, Monte Carlo simulation; or D, Sensitivity analysis?
> 1 C: card "Q6: random price paths?" · H: 5 s

N105l · C, Monte Carlo simulation. The correlation method is another name for parametric variance-covariance VaR, not Monte Carlo.
> 1 S: answer "✓ Monte Carlo"

N105m · Seven, no-options numerical: two desks have standalone VaRs of six crore and eight crore with zero correlation. Find the combined portfolio VaR in crore rupees.
> 1 C: card "Q7: VaR 6 and 8, ρ = 0" · H: 7 s

N105n · Ten crore. At zero correlation the cross term vanishes, so square root of thirty-six plus sixty-four gives ten crore, saving four crore through diversification.
> 1 S: answer "✓ √(36 + 64) = 10"

## Close

N106 · Now mix them, the exam way. One. Is ten-day V-a-R ten times one-day V-a-R?
> 1 C: mixed check "1: 10-day VaR = 10 × 1-day VaR?" · H: 3 s


N107 · No, square root of ten times one-day VaR. Two: does a stress test give crash probability?
> 1 N: "1: No, × √10 ✓" [F22] · 2 C: mixed check "2: Stress test gives crash probability?" · H: 3 s


N108 · No, it measures potential loss without probabilities. Three: ten exceptions in two hundred fifty days. Which zone?
> 1 N: "2: No probability ✓" [F34] · 2 C: mixed check "3: 10 exceptions in 250 days?" · H: 3 s


N109 · Red zone, an automatic plus one. Now the mind map. Say the four branches before I reveal them.
> 1 N: "3: Red zone (+1.00) ✓" [F29] · 2 S: blank mind map with 4 empty nodes · H: 3 s


N110 · Fill them: VaR meaning and methods, single-position sums, two-position correlation, and back-testing with stress tests.
> 1 M: all 4 nodes illuminate and connect to "Market Risk Measurement"


N111 · You can now solve all four V-a-R sums, and tell V-a-R, back-testing and stress tests apart. That's the market-risk measurement part of the syllabus.
> 1 C: "You can now" card "B4.3 (measurement) & C5.3 (VaR) complete"


N112 · Homework for tonight. Fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Find the one-day and four-day V-a-R.
> 1 C: homework card "₹50 cr · σ = 1% · z = 2.33 → 1-day & 4-day VaR"


N113 · Next class, we move to credit risk. When a corporate borrower defaults, which three numbers give the expected loss?
> 1 N: preview question "Credit risk: what 3 numbers give Expected Loss?"


N114 · That wraps up V-a-R, back-testing and stress tests. Try the sum before you sleep, and we'll meet at the credit desk.
> 1 S: closing card fades cleanly