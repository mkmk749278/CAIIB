# B09b · "VaR, back-testing and stress tests: the sums" · CLASS EDITION (script c1, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B2.md`, all fixes applied. **LOCKED (craft).**
* Status: c2, 2026-12-15. c1 + past-question pass (pqB3, other session) + review_pastqB3 fixes (H1 block, middle-office recall aligned with B09 c1.1 and the 2025 Guidance Note, VaR forms, N004 claim, red-zone wording, round Q4/Q7); story moved to B09's Godavari Bank (Kiran dealer, Lata middle office). No length target.
* Plan: course/bfm/B/plans_B.md §B09 (v4 split: B09 = market risk organisation, limits, trading liquidity, mitigation; B09b = VaR, back-testing and stress tests: the sums; v3 additions (5)–(8) and model-validation/stress-test frequency from (9)). Course order v4: B09 → B09b → B10.
* Syllabus: B4.3 (measurement part, with B03); C5.3 (VaR part, with C06).
* Facts: B09b_fact_sheet (35 primary rows, cited as [F1]–[F35]). Sums: B09b_numericals. Practice: B09b_practice.
* Rule version (opening card): "RBI Guidance Note on Market Risk Management (28 Nov 2025) · RBI (Commercial Banks – Prudential Norms on Capital Adequacy) Directions, 2025 (Ch. IV Sec. D & Annex IV Stress Testing, updated 9 Jan 2026) · RBI (Commercial Banks – Minimum Capital Requirements for Market Risk) Directions, 2026 (issued 21 Sep 2026, effective 1 Apr 2027: issued, coming) · BCBS MAR99 / MAR32 / MAR33 & Stress Testing Principles (2018) · as at 31 December 2026".
* Greeting / goodbye: greeting "Good evening, all. Last class ended with a promise: one number for a bad day, worked out three ways…" (picks up B09's goodbye); goodbye "That wraps up VaR, back-testing and stress tests. Try the sum before you sleep, and we'll meet at the credit desk."
* Story: Godavari Bank's trading floor (Kiran, dealer; Lata, middle office), as in B09; all positions and figures illustrative.
* Holds: 3 s on short recall questions, 4 s on twist questions, 15 s on the "your turn" calculator sum.
* Say it right: "VaR" as "var" (rhymes with "car"); "z" as "zed"; "ρ" as "rho"; "σ" as "sigma"; "√t" as "square root of t"; "MTM" as "M-T-M"; "P&L" as "P and L"; "FRTB" as "F-R-T-B"; "SSA" as "S-S-A".
* Not in this video: Market risk organisation, Product Programme vs PTM, stop-loss limits, reporting qualities, trading liquidity, mitigation (previous class); statistics derivations (earlier statistics class); Standardised Duration Method capital sums (earlier capital class); bond duration and BPV (later treasury class).
* Cue-sheet legend: S scene · N note written on page · G glow · B board mark (circle/box/underline/strike) · M map node · C card · H hold. Stable pictures: Ch 1 bell curve with left tail cut off; Ch 2 calculator keypad & formula bar; Ch 3 two-circle correlation diagram; Ch 4 traffic-light back-testing chart & VaR-vs-Stress table.


---

## Warm-up

N001 · Last class we mapped the people and guardrails on Godavari Bank's trading floor; tonight we open the engine that puts a single rupee number on a bad day, Value at Risk, VaR.
> 1 S: notebook page; opening rule-version card "as at 31 Dec 2026" [F11, F12, F13] · 2 N: title "VaR, back-testing and stress tests"


N002 · First, check the quick number from last class: a desk's one-day VaR is two crore. Using the square-root-of-time rule, what is its ten-day VaR?
> 1 S: homework card "1-day VaR ₹2 cr → 10-day?" · H: 8 s

N003 · Multiply two by the square root of ten. On a basic calculator, press ten, square root, giving three point one six two three; multiply by two, and you get about six point three two crore. Never multiply by ten to get twenty, because days always go under the square root.
> 1 S: keys "10 √ = 3.1623 · 3.1623 × 2 = 6.3246" · 2 C: trap card "× 10 = ₹20 cr ✗ · × √10 ≈ ₹6.32 cr ✓"

N004 · VaR questions, both theory and sums, appear in almost every recent exam cycle. By the end of tonight's class you will solve four kinds of VaR calculation on a basic calculator and explain clearly what VaR misses.
> 1 C: exam-signal badge "VaR: almost every recent cycle" · 2 N: goal line "4 VaR sums + what VaR misses"


N006 · One quick warm-up from our statistics class: to scale one-day volatility to nine days, do you multiply by nine, or by three?
> 1 C: recall card "1-day σ → 9-day σ: × 9 or × √9?" · H: 4 s


N007 · Three, the square root of nine. Hold onto that instinct, because it drives half of tonight's calculator work.
> 1 N: "× √9 = × 3 ✓" [F22]

## Opening

N008 · Step back onto Godavari Bank's trading floor beside Kiran's desk, holding an illustrative book of one hundred crore rupees in government bonds.
> 1 S: Godavari Bank treasury desk; bond position card "₹100 crore G-Secs (illustrative)"


N009 · Lata, in the middle office, wants to know the most this book could lose tomorrow on ninety-nine normal days out of a hundred.
> 1 N: margin question "Most we lose tomorrow, 99 days in 100?"


N010 · Pause for a second and think: is that ninety-nine percent figure the absolute worst loss possible, or can actual losses still cross it?
> 1 C: split card "A: worst loss possible | B: a line that can still be crossed" · H: 4 s

## Chapter 1 · What VaR means and the three methods


N013 · Actual losses can still cross it. VaR sounds like a worst-case ceiling, yet it is only an exceedance threshold, never the maximum possible loss.
> 1 B: strike through thought bubble · 2 C: rule card "VaR = exceedance threshold, NOT max loss" [F3]


N014 · In plain words, Value at Risk estimates the potential loss on a trading position or portfolio over a defined holding period at a chosen confidence level.
> 1 S: bell curve with left tail shaded red · 2 N: "VaR" written on page as spoken [F2]


N015 · Under RBI's twenty-eight November twenty twenty-five Guidance Note on Market Risk Management, banks usually choose ninety-five to ninety-nine percent confidence.
> 1 N: "RBI 2025 Note: 95% to 99% confidence" [F2, F11]


N016 · Remember that twenty twenty-five Guidance Note repealed the old two thousand two Note. Now read a ninety-nine percent one-day VaR of two crore carefully.
> 1 N: "2002 Note repealed → 28 Nov 2025 Note" [F11] · 2 G: 1% red tail on bell curve


N017 · On ninety-nine normal trading days out of a hundred, loss stays within two crore. On the remaining one day in a hundred, loss can cross two crore.
> 1 B: box "1% tail" · 2 N: "Prob(Loss > VaR) = 1%" [F3]


N018 · Notice the built-in blind spot: VaR measures potential loss, never gain, and tells you how often the fence breaks, never how deep the drop is once you fall past that fence.
> 1 N: "Blind spot: ignores tail severity" [F3, F9]


N019 · Every VaR figure rests on three basic parameters: the holding period, the confidence level, and the historical observation window. Raising the confidence level or lengthening the holding period always raises VaR.
> 1 N: "3 inputs: holding period · confidence · history" [F4]

N019a · Under the classic Basel nineteen ninety-six Market Risk Amendment, internal VaR models use a ninety-nine percent one-tailed confidence level, a ten-trading-day holding period, and at least one year, or two hundred and fifty trading days, of historical data.
> 1 N: "Internal VaR: 99 % one-tailed · 10 days · ≥ 1 year data"

N019b · Ten days gives a bank time to unwind illiquid positions under stress, while one full year captures a broader market cycle rather than one quiet month. A bank computing regulatory VaR under Basel cannot pick a three-day horizon or six months of calm prices.
> 1 N: "10 days to unwind · 1 year = full cycle"

N019c · That exact Basel quantitative standard appeared in past exams, including December twenty twenty-five.
> 1 C: badge "Asked: Dec 2025"

N019d · Keep two horizons cleanly apart: ten days is the Basel internal VaR holding period, whereas one day is used later for back-testing, and confidence is ninety-nine percent one-tailed, not ninety-five.
> 1 C: trap card "10-day (capital) vs 1-day (back-test) · 99 not 95"


N020 · Under RBI's twenty twenty-five note, trading-book securities are marked to market daily, sensitivity and VaR limits are measured daily, and every rate used for valuation and VaR must be sourced independently of the dealing room.
> 1 N: "Daily MTM & VaR · independent rates" [F5]


N021 · VaR models must be fully documented, independently validated, and have their assumptions reviewed annually under the Risk Management Committee's policy, while ALCO must understand how VaR works and where it falls short.
> 1 N: "Independent validation · annual assumption review" [F6, F7]

N021a · Remember Lata's middle office from last class: it measures risk daily, watches VaR and stop-loss limits, runs what-if simulations, and reports to ALCO independently of treasury.
> 1 N: "Middle office: daily risk · VaR & limits · simulations → ALCO, not treasury"


N021d · In negative-wording questions on middle-office duties, examiners often slip a front-office dealing task or a back-office settlement task into the list.
> 1 C: trap card "Dealing / settlement duty in a middle-office list ✗"


N022 · Now a classic India-specific trap: can an Indian commercial bank use internal VaR models to calculate its regulatory Pillar One market-risk capital?
> 1 C: trap card "India regulatory capital: IMA (VaR) allowed?" · H: 4 s


N023 · No. As at thirty-first December twenty twenty-six, RBI mandates the Standardised Duration Method for commercial banks, keeping VaR strictly internal.
> 1 B: box "NO IMA in India" · 2 N: "Current: Standardised Duration Method" [F12]


N024 · Even RBI's twenty-one September twenty twenty-six Market Risk Directions, issued and coming into force from first April twenty twenty-seven, adopt the Simplified Standardised Approach and still do not allow internal VaR models for regulatory capital.
> 1 N: "Issued, coming 1 Apr 2027: SSA (still no VaR)" [F13]


N025 · Banks still compute VaR every day for internal limits and performance tracking because it condenses very different desks into one comparable rupee number.
> 1 N: "VaR strength: one comparable figure across desks" [F8] · 2 M: node "VaR: meaning & limits"


N026 · There are three main methods to calculate VaR, and they can give slightly different numbers for the same book: variance-covariance, historical simulation, and Monte Carlo simulation.
> 1 C: 3-column card "1 Variance–Covariance | 2 Historical | 3 Monte Carlo" [F15]


N027 · First, variance-covariance, also called the parametric or correlation method. It plugs position sensitivities, volatilities, and correlations directly into a closed formula.
> 1 N: "1 Parametric: formula with σ & ρ" [F16]


N028 · It is fast and clean for linear trades like plain bonds and forex spots, yet it assumes a neat normal bell curve and linear payoffs, so it loses accuracy on options and underestimates crashes when returns have fat tails, meaning extreme market crashes happen more often than a normal bell curve predicts.
> 1 N: "Assumes normality · weak on options & fat tails" [F16]


N029 · Second, historical simulation, which is non-parametric. It takes actual past daily market moves over the last two hundred and fifty days, replays them on today's portfolio, sorts the resulting losses from worst to best, and reads off the chosen percentile.
> 1 N: "2 Historical: replays past moves · no normality assumed" [F17]


N030 · Because it uses real past moves, it handles options without assuming normality, though it leans heavily on the chosen history window: too short misses crises, too long stays stale. Simple historical simulation weights every past day equally.
> 1 N: "Simple HS: equal weights (1/N)" [F17, F18]


N031 · Hybrid or weighted historical simulation and the RiskMetrics approach instead apply exponentially declining weights, meaning yesterday's shock carries the heaviest weight while older days fade out smoothly, with RiskMetrics using a daily decay factor of zero point nine four.
> 1 N: "Hybrid HS / EWMA (λ = 0.94): higher weight on recent days" [F18]


N032 · Third, Monte Carlo simulation. You specify a statistical model with volatilities, correlations, and distributions, generate thousands of random future price paths, revalue the portfolio on every path, and read the target percentile.
> 1 N: "3 Monte Carlo: random paths · handles all options" [F19]


N033 · Monte Carlo handles complex non-linear instruments like options very well, yet it demands heavy computing power and carries model-specification risk if your chosen model is wrong.
> 1 N: "Trade-off: high computing cost & model risk" [F19] · 2 M: node "Three VaR methods"

N033a · Monte Carlo's random-path definition came up in past exams, including July twenty twenty-four.
> 1 C: badge "Asked: Jul 2024"

N033b · Watch a subtle naming trap: examiners sometimes attach Monte Carlo's random-path description to the correlation method, whereas correlation method is another name for parametric variance-covariance VaR.
> 1 C: trap card "Random paths = Monte Carlo, not correlation method"


N034 · Quick three-point check on VaR concepts. One: does a ninety-nine percent VaR guarantee that losses cannot cross that rupee figure?
> 1 C: pause check "Q1: Is 99% VaR the maximum possible loss?" · H: 4 s


N035 · No, one percent of days can breach it, and VaR says nothing about how large a breach can be.
> 1 N: "Q1: No — exceedance cut-off only ✓" [F3]


N036 · Two: which VaR method avoids assuming a normal distribution by replaying actual past daily market moves?
> 1 C: pause check "Q2: Replays past moves, no normality?" · H: 4 s


N037 · Historical simulation, because it uses observed past returns directly.
> 1 N: "Q2: Historical simulation ✓" [F17]


N038 · Three: under RBI's Market Risk Directions effective first April twenty twenty-seven, can Indian commercial banks use internal VaR for regulatory capital?
> 1 C: pause check "Q3 (twist): VaR for RBI regulatory capital from Apr 2027?" · H: 4 s


N039 · No, those Directions adopt the Simplified Standardised Approach, keeping VaR internal.
> 1 N: "Q3: No — SSA only ✓" [F13]


N040 · Keep this core picture steady: VaR is a cut-off crossed on one day in a hundred, never the worst possible loss; variance-covariance uses a normal formula, historical simulation replays past days, Monte Carlo draws random paths, and Indian banks keep VaR internal.
> 1 C: chapter summary card "VaR = exceedance cut-off · 3 methods · internal in India"

## Chapter 2 · Computing VaR on the calculator

N041 · Now let us work the calculator sums. Quick bridge first: which of the three VaR methods assumes normal returns and uses a closed formula?
> 1 S: chapter title "2 · VaR on the calculator" · 2 C: recall card "Which method uses a direct normal formula?" · H: 4 s


N042 · Variance-covariance, the parametric method, and that closed formula is what your exam tests on a basic calculator.
> 1 N: "Parametric formula" [F16]


N043 · Here is the single-position formula in plain words: VaR equals position value, times daily volatility, times the zed-score, times the square root of days.
> 1 C: formula bar "VaR = Position × σ × z × √t" [F20] · 2 B: box formula bar


N044 · Two one-tailed zed-scores come up constantly: ninety-five percent confidence uses one point six five, more precisely one point six four five.
> 1 C: z-score card "95% one-tailed → z = 1.65 (1.645)" [F21]


N045 · Ninety-nine percent confidence uses two point three three, more precisely two point three two six. Higher confidence always means a larger zed-score and a larger VaR.
> 1 C: z-score card adds "99% one-tailed → z = 2.33 (2.326)" [F21] · 2 B: underline "2.33"

N045a · Memorise one point six five and two point three three because no-option exam questions often omit them. However, if a question prints its own zed-score, such as two for ninety-five percent, always use the printed number.
> 1 C: trap card "Use the printed z if given"

N045b · For example, on a sixty-thousand-rupee position with two percent daily volatility, one standard deviation is one thousand two hundred rupees. With a printed zed-score of two, one-day VaR is two thousand four hundred rupees; overriding it with one point six five gives one thousand nine hundred and eighty and loses the mark.
> 1 S: "60,000 × 2 % = 1,200 · × 2 = 2,400"

N045c · Watch two quick unit traps too. If the prompt gives share count and share price, multiply them first to get position value. And always check crore versus lakh before typing your answer, remembering one crore is one hundred lakh, so zero point eight eight four two crore equals eighty-eight point four two lakh.
> 1 C: trap card "Shares × price first · crore vs lakh"


N046 · Sum one, worked step by step. Kiran's desk holds one hundred crore rupees of government bonds with a daily volatility of zero point eight zero percent.
> 1 S: calculator keypad + data card "Position = ₹100 cr · σ = 0.80%/day · 99% (z = 2.33)"


N047 · Find Kiran's one-day VaR at ninety-nine percent confidence, using zed equal to two point three three. Run the keys once on your own; I can wait if you pause.
> 1 N: "1-day VaR = 100 × 0.80% × 2.33 × √1" [F20] · H: 12 s


N048 · On your calculator, press one hundred, times, zero point eight, percent, times, two point three three, equals.
> 1 C: key strip "100 × 0.8 % × 2.33 ="


N049 · You get one point eight six four crore, or one point eight six crore rupees rounded to two decimals.
> 1 N: "= ₹1.864 cr (₹1.86 cr)" · 2 B: box "₹1.86 cr"


N050 · Watch the classic slip: forgetting the percent key gives one hundred and eighty-six crore, bigger than the entire hundred-crore bond book.
> 1 C: error note "Forgot % → ₹186.4 cr (impossible on ₹100 cr!)"

N050a · Sometimes a question gives a bond's market price, say ninety-eight point five zero rupees, and its one-standard-deviation daily move in paise, say thirty paise, instead of a percentage. First divide thirty paise by one hundred to get zero point three zero rupees.
> 1 S: "98.50 · 1 S-D = 30 paise = ₹0.30"

N050b · Since percentage volatility is zero point three zero divided by ninety-eight point five zero, multiplying by the bond price and dividing by it cancel out, one-day VaR is simply zero point three zero times the zed-score. At ninety-nine percent confidence, zero point three zero times two point three three gives zero point six nine nine rupees, or about seventy paise.
> 1 S: "0.30 × 2.33 = 0.699"

N050c · If the prompt asks for the VaR-adjusted worst valuation at that confidence level, subtract zero point six nine nine from ninety-eight point five zero to get ninety-seven point eight zero rupees.
> 1 S: "98.50 − 0.699 = 97.80"

N050d · The unit trap here is forgetting to divide paise by one hundred, which inflates your VaR by a hundred times.
> 1 C: trap card "Paise ÷ 100"


N051 · Sum two: take the same bond book with a one-day VaR of one point eight six four crore, and find its ten-day VaR.
> 1 S: data card "1-day VaR = ₹1.864 cr → find 10-day VaR"


N052 · The tempting shortcut is multiplying by ten to get eighteen point six four crore, yet that is wrong.
> 1 N: thought bubble "10-day VaR = 1.864 × 10 = ₹18.64 cr?"


N053 · Under the square-root-of-time rule, multiply one-day VaR by the square root of ten, never by ten.
> 1 B: strike through thought bubble · 2 C: trap card "Wrong: × 10 | Right: × √10" [F22]


N054 · Press ten, square root, times, one point eight six four, equals. What figure do you get?
> 1 C: key strip "10 √ × 1.864 =" · H: 8 s


N055 · Five point eight nine crore rupees, less than a third of the wrong linear guess.
> 1 N: "√10 ≈ 3.1623 → ₹5.89 cr" [F22] · 2 B: box "₹5.89 cr"


N056 · Remember the assumption behind square-root-of-time scaling: daily returns must be independent and identically distributed.
> 1 N: "Assumption: i.i.d. daily returns" [F22]


N057 · Sum three, shifting confidence levels. Suppose one-day VaR at ninety-five percent confidence is three point three zero crore rupees.
> 1 S: "Your turn" card "95% VaR (z = 1.65) = ₹3.30 cr → find 99% VaR (z = 2.33)"


N058 · Find the one-day VaR at ninety-nine percent confidence, using zed-scores one point six five and two point three three. Stop the video here if you'd like to press the keys yourself.
> 1 N: "Hint: scale by z-ratio, NOT 99 ÷ 95" [F23] · H: 12 s


N059 · Scale by the ratio of zed-scores: press three point three, divided by, one point six five, times, two point three three, equals.
> 1 C: key strip "3.3 ÷ 1.65 × 2.33 ="


N060 · That gives four point six six crore rupees.
> 1 N: "= ₹4.66 cr" [F23] · 2 B: box "₹4.66 cr"


N061 · If you got three point four four crore, you multiplied by ninety-nine over ninety-five. Never scale by the ratio of percentages; always scale by the ratio of zed-scores.
> 1 C: trap card "Wrong: × (99 ÷ 95) = ₹3.44 cr | Right: × (2.33 ÷ 1.65) = ₹4.66 cr" [F23]


N062 · Two quick scaling checks. One: if the holding period rises from one day to four days, by what factor does VaR rise?
> 1 C: pause check "Q1: 1 day → 4 days: VaR factor?" · H: 4 s


N063 · Two, which is the square root of four.
> 1 N: "Q1: × √4 = × 2 ✓" [F22]


N064 · Two: dropping from ninety-nine percent to ninety-five percent confidence makes VaR smaller or larger?
> 1 C: pause check "Q2: 99% → 95%: VaR smaller or larger?" · H: 4 s


N065 · Smaller, because the zed-score drops from two point three three to one point six five.
> 1 N: "Q2: Smaller (lower z) ✓" [F21]


N066 · Lock this second rule down: single-position VaR is position times daily volatility times zed-score times square root of days; scale days by square root of t, scale confidence by the ratio of zed-scores, and obey any printed zed-score.
> 1 C: chapter summary card "Days → × √t · Confidence → × (z_new ÷ z_old)" · 2 M: node "Single-position VaR sums"

N066a · Now let us work one multi-step branch case in today's exam style, where you derive volatility from raw daily returns before computing VaR. That exact chain, mean to variance to standard deviation to VaR, came up in June twenty twenty-six.
> 1 C: badge "Asked: Jun 2026" · title card "Case: Godavari Bank bonds"

N066b · Godavari Bank's treasury holds four thousand corporate bonds priced at one thousand rupees each. Over the last five trading days, daily returns were plus four percent, minus two percent, plus two percent, zero percent, and plus one percent.
> 1 N: "4,000 bonds × ₹1,000 · returns +4 −2 +2 0 +1"

N066c · Step one: find the total portfolio value and the mean daily return across those five days. Take the time you need on the calculator, and pause me if it helps.
> 1 C: card "Step 1: value and mean?" · H: 12 s

N066d · Four thousand times one thousand gives forty lakh rupees. For the mean, add four minus two plus two plus zero plus one, which equals five; divide by five to get one percent.
> 1 S: "₹40 lakh · mean 1 %"

N066e · Step two: find the population variance. Take those same five returns, four, minus two, two, zero, and one, subtract the one percent mean from each, square each difference, and divide the sum by five. Pause for a moment if you like.
> 1 C: card "Step 2: variance?" · H: 20 s

N066f · The five deviations from one percent are plus three, minus three, plus one, minus one, and zero. Square them to get nine, nine, one, one, and zero; they add to twenty, and twenty divided by five gives a variance of four.
> 1 S: "9 + 9 + 1 + 1 + 0 = 20 ÷ 5 = 4"

N066g · Step three: take the square root of variance to get daily volatility, the standard deviation. What is it?
> 1 C: card "Step 3: volatility?" · H: 4 s

N066h · Square root of four equals two percent daily volatility.
> 1 S: "√4 = 2 %"

N066i · Step four: compute the one-day VaR on forty lakh rupees at two percent daily volatility and ninety-nine percent confidence, using zed equal to two point three three.
> 1 C: card "Step 4: 1-day VaR, 99 %?" · H: 10 s

N066j · Two percent of forty lakh is eighty thousand rupees; multiply eighty thousand by two point three three, and one-day VaR is one lakh eighty-six thousand four hundred rupees.
> 1 S: "40 lakh × 2 % × 2.33 = 1,86,400"

N066k · Step five: scale that one-day VaR of one lakh eighty-six thousand four hundred to a twenty-five-day holding period, and state your answer in lakh rupees.
> 1 C: card "Step 5: 25-day VaR?" · H: 10 s

N066l · Square root of twenty-five is five; five times one lakh eighty-six thousand four hundred gives nine lakh thirty-two thousand rupees, or nine point three two lakh.
> 1 S: "× √25 = 9.32 lakh"

N066m · Notice how every single step feeds the next, and always check crore versus lakh before typing an option-less answer.
> 1 N: "Each step feeds the next"

## Chapter 3 · Two positions with correlation

N067 · Before we put two trading books side by side, one last quick check on time scaling: to move one-day VaR to sixteen days, what number do you multiply by?
> 1 S: chapter title "3 · Two positions with correlation" · 2 C: recall card "1-day → 16-day VaR: multiply by?" · H: 4 s


N068 · Four, the square root of sixteen. Now picture Kiran's floor holding two books side by side: bonds with a VaR of four crore, and equities with a VaR of three crore.
> 1 S: two overlapping circles "Bond VaR₁ = ₹4 cr | Equity VaR₂ = ₹3 cr (illustrative)"


N069 · Most people immediately add four plus three to get seven crore, yet that undiversified sum holds only in one extreme case.
> 1 N: thought bubble "Total VaR = 4 + 3 = ₹7 cr?"


N070 · Simple addition works only when correlation rho is plus one, meaning both books move in perfect lockstep. Whenever correlation is below plus one, diversification cuts combined risk.
> 1 B: strike through thought bubble · 2 N: "ρ = +1 → ₹7 cr (undiversified)" [F24]


N071 · Here is the two-position portfolio VaR formula in words: take the square root of VaR one squared, plus VaR two squared, plus two times rho times VaR one times VaR two.
> 1 C: formula bar "VaR_p = √(VaR₁² + VaR₂² + 2 × ρ × VaR₁ × VaR₂)" [F24]


N072 · Try it with bond VaR four crore, equity VaR three crore, and correlation rho equal to plus zero point five zero. Work the three pieces inside the root, pause if you need a second, and take the square root.
> 1 S: calculator keypad + data card "VaR₁ = 4 · VaR₂ = 3 · ρ = +0.50" · H: 18 s


N073 · Check each piece: four squared is sixteen, and three squared is nine.
> 1 C: key strip "4 × 4 = 16 | 3 × 3 = 9"


N074 · Now the middle cross term: two times zero point five times four times three equals twelve.
> 1 C: key strip "2 × 0.5 × 4 × 3 = 12"


N075 · Add sixteen plus nine plus twelve to get thirty-seven, then press square root once.
> 1 C: key strip "16 + 9 + 12 = 37 → √" · H: 4 s


N076 · You get six point zero eight crore rupees. Compared with the seven crore undiversified sum, diversification saved zero point nine two crore.
> 1 N: "VaR_p = ₹6.08 cr · Diversification benefit = ₹0.92 cr" [F24] · 2 B: box "₹6.08 cr"


N077 · Keep two quick boundary shortcuts handy. When correlation is zero, the cross term vanishes, leaving square root of sixteen plus nine, which is five crore.
> 1 N: "ρ = 0 → √(16 + 9) = ₹5.00 cr" [F24]


N078 · When correlation is minus one, the two books move in exact opposite directions, so they offset directly: four minus three leaves just one crore of VaR.
> 1 N: "ρ = −1 → |4 − 3| = ₹1.00 cr" [F24]


N079 · Two quick checks on combining books. One: when correlation is plus one, what is the diversification benefit?
> 1 C: pause check "Q1: Diversification benefit when ρ = +1?" · H: 4 s


N080 · Zero, because combined VaR simply equals the plain sum of the two standalone VaRs.
> 1 N: "Q1: Zero ✓" [F24]


N081 · Two: if correlation turns negative, is combined portfolio VaR above or below the zero-correlation figure?
> 1 C: pause check "Q2 (twist): Negative ρ → VaR above or below ρ = 0?" · H: 4 s


N082 · Below, because the two-rho cross term turns negative and subtracts from the total inside the square root.
> 1 N: "Q2: Below (2ρ term negative) ✓" [F24]


N083 · Carry this portfolio rule with you: combined VaR is square root of VaR one squared plus VaR two squared plus two rho VaR one VaR two; only correlation plus one adds straight, and anything below plus one earns diversification savings.
> 1 C: chapter summary card "ρ < +1 → VaR_p < VaR₁ + VaR₂" · 2 M: node "Two-position VaR & correlation"

## Chapter 4 · Back-testing and stress tests

N084 · Now that you can build VaR, let us ask how a bank proves its VaR model actually tells the truth.
> 1 S: chapter title "4 · Back-testing & stress tests" · 2 C: recall card "When ρ = 0, what happens to 2ρ·VaR₁·VaR₂?" · H: 3 s


N085 · How does a bank check yesterday's VaR forecast against what really happened in the market today?
> 1 N: "2ρ term = 0 ✓" · 2 N: "Back-testing" written on page as spoken [F26] · H: 4 s


N086 · Through back-testing, which is mandatory under RBI's twenty twenty-five Guidance Note. Every day you compare yesterday's one-day VaR against today's actual trading loss.
> 1 N: "RBI 2025 Note: back-testing mandatory" [F26]


N087 · Every day the loss exceeds VaR counts as an exception, or outlier. Back-testing always uses one-day VaR, never ten-day VaR, because a trading desk changes its positions over ten days.
> 1 N: "Loss > 1-day VaR = exception (outlier)" [F26, F27]


N088 · Under Basel rules, banks compare one-day VaR against both hypothetical clean profit and loss, meaning yesterday's static portfolio revalued with no intraday trades, and actual dirty profit and loss including intraday trading, excluding fees and commissions. The higher exception count governs.
> 1 N: "Compare vs hypothetical (clean) & actual P&L" [F27]


N089 · Formal back-testing runs quarterly over the most recent twelve months, or two hundred and fifty trading days, at ninety-nine percent confidence, where an accurate model averages two point five exceptions.
> 1 N: "Quarterly · 250 trading days · 99% 1-day VaR" [F28]


N090 · Basel's traffic-light table sorts those two hundred and fifty days into three zones. Green is zero to four exceptions: plus factor zero, keeping the capital multiplier at three.
> 1 S: traffic-light chart · 2 N: "Green (0–4): +0.00 → multiplier 3.00" [F25, F29]


N091 · Yellow, or Amber, is five to nine exceptions, where the bank must prove its model is sound. Notice the easy pattern in the plus factor: it starts at zero point four zero for five exceptions, climbs by zero point one zero to zero point five zero at six, jumps by zero point one five to zero point six five at seven, then steps by zero point one zero again to zero point seven five at eight and zero point eight five at nine.
> 1 N: "Yellow (5–9): +0.40 to +0.85 (bank must justify)" [F29]


N092 · Red is ten or more exceptions: an automatic plus one lifts the multiplier from three to four, the supervisor steps in, and a persistently red model can be disallowed.
> 1 N: "Red (10+): +1.00 → multiplier 4.00" [F29] · 2 M: node "Back-testing & traffic lights"


N093 · Basel lists four causes of exceptions: broken basic integrity of the model, which is the most serious; poor model precision; bad luck or an unexpected market regime shift; and intraday trading losses.
> 1 N: "4 causes: integrity · precision · market shift · intraday" [F30]


N094 · Globally, because VaR ignores how deep losses go beyond the cut-off, Basel's Fundamental Review of the Trading Book, FRTB, replaced ninety-nine percent VaR with Expected Shortfall at ninety-seven point five percent, which averages all losses beyond that cut-off.
> 1 N: "Global FRTB: Expected Shortfall at 97.5%" [F14]


N095 · Even a Green-zone VaR model can fail in a real crash when correlations suddenly jump to plus one. That is why RBI requires stress testing alongside VaR.
> 1 N: "Stress testing" written on page as spoken [F31]


N096 · Stress testing is the forward-looking evaluation of a bank's position under severe but plausible events, complementing backward-looking VaR rather than replacing it.
> 1 S: VaR vs Stress Test comparison table · 2 N: "Severe but plausible · forward-looking" [F31, F35]


N097 · Three core techniques lead: sensitivity analysis shocks one factor at a time; scenario analysis shocks several factors together using historical or hypothetical crises; and reverse stress testing starts from a survival-threatening failure and works backwards to see what could trigger it.
> 1 N: "Sensitivity · Scenario · Reverse stress testing" [F32]


N098 · Keep both RBI frequencies straight: the twenty twenty-five Guidance Note expects stress tests preferably quarterly, while the twenty twenty-five Capital Adequacy Directions Annex Four require Internal Capital Adequacy Assessment Process, ICAAP, stress tests at least half-yearly with an annual framework review.
> 1 N: "RBI: quarterly (Guidance Note) · ≥ half-yearly (CA Annex IV)" [F33]


N099 · A good stress test fits current positions, covers relevant market rates, tests regime shifts and illiquidity, sparks management debate, and links market risk with credit risk.
> 1 N: "Good test: relevant · regime shift · illiquidity · credit link" [F34]


N100 · Its main limitation is clear: unlike VaR, stress tests attach no probabilities to outcomes, the one exception being a specialist tail-statistics method called Extreme Value Theory; shock choices also stay subjective, and pulling the data together demands heavy IT work.
> 1 C: trap card "VaR = probability, misses tail | Stress = extreme tail, no probability" [F34, F35] · 2 M: node "Stress tests vs VaR"


N101 · Two quick checks on back-testing and stress tests. One: over two hundred and fifty trading days at ninety-nine percent confidence, seven exceptions put a model in which traffic-light zone?
> 1 C: pause check "Q1: 7 exceptions in 250 days → which zone?" · H: 4 s


N102 · Yellow zone, with a plus factor of zero point six five.
> 1 N: "Q1: Yellow zone (+0.65) ✓" [F29]


N103 · Two: why do banks run stress tests alongside VaR?
> 1 C: pause check "Q2: Why add stress tests to VaR?" · H: 4 s


N104 · Because VaR relies on past normal data and misses extreme tail losses and sudden correlation breakdowns.
> 1 N: "Q2: Captures extreme tails & regime shifts ✓" [F31, F35]


N105 · Keep this final check clear: back-testing checks one-day VaR over two hundred and fifty days into Green zero to four, Yellow five to nine, and Red ten plus; stress testing looks forward into extreme tails without probabilities.
> 1 C: chapter summary card "Back-testing = accuracy | Stress testing = extreme tails"

N105a · Now an exam-style practice round with seven fresh questions. Question one, no-options numerical: two thousand shares at four hundred rupees each; daily volatility one point five percent; ninety-nine percent confidence with zed two point three three. Pause if needed and find the sixteen-day VaR in rupees.
> 1 C: title card "Past-exam round" · 2 C: "Q1: 2,000 × ₹400 · 1.5 % · 16 days" · H: 18 s

N105b · One lakh eleven thousand eight hundred and forty rupees. Position is eight lakh; times one point five percent is twelve thousand; times two point three three is twenty-seven thousand nine hundred and sixty; times square root of sixteen, which is four, gives one lakh eleven thousand eight hundred and forty.
> 1 S: answer "✓ ₹1,11,840"

N105c · Question two, no-options numerical: a twenty-crore book has one percent daily volatility, and the question prints zed equal to two for ninety-five percent confidence. Pause here if you'd like a little longer.
> 1 C: card "Q2: ₹20 cr · 1 % · z = 2 · 9 days" · H: 15 s

N105d · One hundred and twenty lakh. Follow the printed zed of two: twenty crore times one percent is zero point two crore; times two is zero point four; times square root of nine, which is three, gives one point two zero crore, or one hundred and twenty lakh.
> 1 S: answer "✓ 120 lakh"

N105e · Question three, short case: a bond trades at one hundred and two point five zero rupees with a one-standard-deviation daily move of forty paise. Find one-day VaR at ninety-five percent confidence using zed one point six five.
> 1 C: card "Q3: ₹102.50 · 40 paise · 95 %" · H: 10 s

N105f · Zero point six six rupees, or sixty-six paise. Convert forty paise to zero point four zero rupees and multiply by one point six five; the one hundred and two point five zero price cancels out.
> 1 S: answer "✓ 66 paise"

N105g · Question four: over the last two hundred and fifty trading days, a bank's VaR model recorded three exceptions. Which traffic-light zone, and what capital multiplier?
> 1 C: card "Q4: 3 exceptions in 250 days?" · H: 6 s

N105h · Green zone. Three sits inside zero to four, so the plus factor is zero and the multiplier stays at three.
> 1 S: answer "✓ Green · multiplier 3"

N105i · Question five, three short statements; judge each true or false as I read. One: Basel's Market Risk Amendment uses ninety-nine percent one-tailed confidence, ten days, and at least one year of data. Two: back-testing uses ten-day VaR. Three: Indian banks use internal VaR for regulatory capital. Which statements are right?
> 1 C: card "Q5: three statements" · H: 12 s

N105j · Only statement one. Back-testing uses one-day VaR, and RBI mandates the standardised approach for regulatory capital rather than internal VaR.
> 1 S: answer "✓ only one"

N105k · Question six: which VaR method generates thousands of random price paths from a chosen model and revalues the portfolio on each: historical simulation, correlation method, Monte Carlo simulation, or sensitivity analysis?
> 1 C: card "Q6: random price paths?" · H: 6 s

N105l · Monte Carlo simulation. Remember that correlation method is another name for parametric variance-covariance VaR.
> 1 S: answer "✓ Monte Carlo"

N105m · Question seven, no-options numerical: two desks have standalone VaRs of six crore and eight crore, with correlation minus one. Find the combined VaR in crore rupees.
> 1 C: card "Q7: VaR 6 and 8, ρ = −1" · H: 8 s

N105n · Two crore. At correlation minus one the two books move exactly opposite each other, so their VaRs offset directly: eight minus six.
> 1 S: answer "✓ 8 − 6 = ₹2 cr"

N105o · That closes the round, and four branches of tonight's map are still empty. Which four ideas belong there? Name them to yourself before I fill them in.
> 1 N: "That closes the round and" · H: 6 s

## Close


N110 · First, VaR is an exceedance cut-off rather than a worst-case ceiling, built via variance-covariance, historical simulation, or Monte Carlo, and kept internal in India. Second, single-position VaR multiplies position, volatility, zed-score, and square root of days, scaling confidence only by zed-score ratios. Third, combining two books earns diversification savings whenever correlation sits below plus one. And fourth, one-day back-testing checks accuracy through Green, Yellow, and Red zones while stress testing peers forward into extreme crashes.
> 1 M: all 4 nodes illuminate and connect to "Market Risk Measurement"


N111 · With those four pillars steady, you can solve all four VaR calculations on a basic calculator and separate VaR, back-testing, and stress testing cleanly in any exam case.
> 1 C: "You can now" card "B4.3 (measurement) & C5.3 (VaR) complete"


N112 · One short sum to try before next class: fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Work out both the one-day VaR and the four-day VaR.
> 1 C: homework card "₹50 cr · σ = 1% · z = 2.33 → 1-day & 4-day VaR"


N113 · Next class we step over to the credit desk, where we meet the three numbers that turn a corporate borrower's default risk into expected loss.
> 1 N: preview question "Credit risk: what 3 numbers give Expected Loss?"


N114 · That completes VaR, back-testing, and stress testing. Rest well tonight, try that short fifty-crore sum, and OfficerOS opens the credit desk next.
> 1 S: closing card fades cleanly