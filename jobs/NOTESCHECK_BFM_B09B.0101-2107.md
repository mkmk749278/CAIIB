# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B09b · 2027-01-01 21:07 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "B09b",
 "title": "VaR sums, back-testing and stress tests",
 "line": "Work four VaR sums on a calculator and separate back-testing from stress.",
 "video": "AlVLEMWG70c",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Value at Risk (VaR)", "arms": [ [ "Concept and methods", [ "Exceedance cut-off, never maximum loss", "Variance-covariance, historical, Monte Carlo", "Kept internal in India, not capital" ] ], [ "One-position sums", [ "Position × volatility × z-score × √days", "Scale days by √t, confidence by z-ratio", "Always obey a printed z-score" ] ], [ "Two-book portfolio", [ "√(VaR₁² + VaR₂² + 2ρVaR₁VaR₂)", "Only ρ = +1 adds straight", "Lower ρ earns diversification savings" ] ], [ "Back-testing & stress", [ "1-day VaR over 250 days", "Green 0 to 4, Yellow 5 to 9, Red 10+", "Stress tests tails without probabilities" ] ] ] }
    }
   ]
  },
  {
   "t": "What VaR is and Basel rules",
   "at": 116,
   "b": [
    { "p": "Value at Risk (VaR) estimates potential loss over a holding period at a chosen confidence level (RBI 28 Nov 2025 Note: usually **95% to 99%**; repealed 2002 Note)."
    },
    { "p": "Three parameters: holding period, confidence level, and historical window. Raising confidence or holding period raises VaR."
    },
    { "key": "Basel 1996 Market Risk Amendment: **99% one-tailed**, **10 trading days**, **at least 1 year (250 trading days)** of data."
    },
    { "trap": "“99% VaR is the worst possible loss.” No. It is an exceedance cut-off crossed on 1 day in 100, and ignores how deep a breach goes."
    }
   ]
  },
  {
   "t": "VaR stays internal in India",
   "at": 249,
   "b": [
    { "p": "Under RBI’s 2025 Note: trading securities are marked to market daily; sensitivity and VaR limits run daily; rates are sourced independently; models are documented, independently validated, and reviewed yearly (RMC policy)."
    },
    { "p": "For regulatory Pillar 1 market-risk capital, RBI mandates the **Standardised Duration Method**, not internal VaR. RBI’s 21 Sept 2026 Directions (effective 1 April 2027) adopt the **Simplified Standardised Approach**, still keeping VaR internal."
    },
    { "trap": "“Indian commercial banks use internal VaR for regulatory capital.” No. VaR is strictly an internal risk tool."
    }
   ]
  },
  {
   "t": "Three ways to build VaR",
   "at": 347,
   "b": [
    { "head": [ "Method", "How it works and limits" ], "row": [ [ "Variance-covariance (parametric / correlation)", "Closed formula with volatilities and correlations; fast for linear trades, weak on options and fat tails" ], [ "Historical simulation (non-parametric)", "Replays past 250 days’ moves; handles options; simple weights equally, RiskMetrics uses 0.94 daily decay" ], [ "Monte Carlo simulation", "Draws thousands of random price paths, revalues each; handles options; heavy computing and model risk" ] ]
    },
    { "trap": "“Correlation method draws thousands of random paths.” No. Correlation method is another name for **variance-covariance**, not Monte Carlo."
    }
   ]
  },
  {
   "t": "Single-position VaR formula",
   "at": 589,
   "b": [
    { "p": "**VaR = Position × daily volatility × z-score × √days**. One-tailed z-scores: **1.65** (1.645) for 95%; **2.33** (2.326) for 99%. Always obey a printed z-score."
    },
    { "calc": { "t": "₹100 crore bonds, 0.80% volatility, 99%, 1-day", "keys": [ "100", "×", "0.8", "%", "×", "2.33", "=" ], "a": "₹1.864 crore", "note": "Rounded: ₹1.86 crore. 1 crore = 100 lakh." }
    },
    { "p": "Paise shortcut: ₹98.50 bond, 30 paise SD -> ₹0.30 × 2.33 = ₹0.699; worst valuation = ₹98.50 − ₹0.699 = ₹97.80."
    },
    { "trap": "Forgetting `%` gives ₹186 crore (bigger than the book); forgetting ÷ 100 on paise inflates VaR 100×."
    }
   ]
  },
  {
   "t": "Scaling days and confidence",
   "at": 791,
   "b": [
    { "p": "Scale days by **√t** (assumes independent, identically distributed daily returns). Scale confidence by the **ratio of z-scores**."
    },
    { "calc": { "t": "10-day VaR from ₹1.864 crore 1-day VaR", "keys": [ "10", "√", "×", "1.864", "=" ], "a": "₹5.8945 crore", "note": "Rounded: ₹5.89 crore." }
    },
    { "calc": { "t": "Scale 95% VaR ₹3.30 crore to 99%", "keys": [ "3.3", "÷", "1.65", "×", "2.33", "=" ], "a": "₹4.66 crore" }
    },
    { "trap": "Multiplying 1-day VaR by 10 (₹18.64 crore) or scaling by 99 ÷ 95 (₹3.44 crore) are both wrong."
    }
   ]
  },
  {
   "t": "One full case: returns to VaR",
   "at": 947,
   "b": [
    { "p": "4,000 bonds at ₹1,000 each. Five daily returns: +4%, −2%, +2%, 0%, +1%. Find 25-day VaR at 99% (z = 2.33)."
    },
    { "steps": [ [ "Value & mean", "4,000 × ₹1,000 = ₹40 lakh. Mean = (4 − 2 + 2 + 0 + 1) ÷ 5 = 1%." ], [ "Variance", "Deviations (+3, −3, +1, −1, 0) squared = 9, 9, 1, 1, 0. Sum 20 ÷ 5 = 4." ], [ "Volatility", "√4 = 2% daily standard deviation." ], [ "1-day VaR", "₹40,00,000 × 2% = ₹80,000; × 2.33 = ₹1,86,400." ], [ "25-day VaR", "√25 = 5; 5 × ₹1,86,400 = **₹9,32,000** (₹9.32 lakh)." ] ]
    }
   ]
  },
  {
   "t": "Combining two books with ρ",
   "at": 1160,
   "b": [
    { "p": "**Portfolio VaR = √(VaR₁² + VaR₂² + 2 × ρ × VaR₁ × VaR₂)**. Bonds VaR ₹4 crore, equities ₹3 crore, ρ = +0.50: 4² = 16, 3² = 9, 2 × 0.5 × 4 × 3 = 12."
    },
    { "calc": { "t": "Combined VaR at ρ = +0.50", "keys": [ "16", "+", "9", "+", "12", "=", "√" ], "a": "₹6.0828 crore", "note": "Saves ₹0.92 crore vs ₹7 crore undiversified sum." }
    },
    { "key": "Shortcuts: ρ = +1 adds straight (7, zero saving); ρ = 0 gives √(16+9) = 5; ρ = −1 subtracts (4 − 3 = 1)."
    }
   ]
  },
  {
   "t": "Back-testing traffic lights",
   "at": 1346,
   "b": [
    { "p": "Mandatory under RBI’s 2025 Note: checks yesterday’s **1-day VaR** (never 10-day) against both **hypothetical (clean)** and **actual (dirty)** P&L (higher exceptions govern), quarterly over **250 trading days** at 99% (expected: 2.5)."
    },
    { "head": [ "Zone", "Exceptions (250d)", "Plus factor (base 3)" ], "row": [ [ "Green", "0 to 4", "0 (multiplier 3)" ], [ "Yellow (Amber)", "5 to 9", "0.40, 0.50, 0.65, 0.75, 0.85" ], [ "Red", "10 or more", "+1 (multiplier 4); supervisor acts" ] ]
    },
    { "p": "Four causes: broken integrity (worst), poor precision, bad luck / regime shift, intraday losses."
    }
   ]
  },
  {
   "t": "FRTB and stress testing",
   "at": 1472,
   "b": [
    { "p": "Globally, Fundamental Review of the Trading Book (FRTB) replaced 99% VaR with **97.5% Expected Shortfall** (averages losses past the cut-off)."
    },
    { "head": [ "Stress technique", "What it does" ], "row": [ [ "Sensitivity analysis", "Shocks one market factor at a time" ], [ "Scenario analysis", "Shocks several factors together (historical or hypothetical)" ], [ "Reverse stress testing", "Starts from survival-threatening failure and works backwards" ] ]
    },
    { "p": "Frequencies: 2025 Note = **preferably quarterly**; Capital Adequacy Annex 4 ICAAP = **at least half-yearly** (annual review). Main limit: **no probabilities** (except Extreme Value Theory)."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1644,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "2,000 shares at ₹400 each, 1.5% daily volatility, 99% confidence (z = 2.33). Find 16-day VaR in rupees.", "A ₹20 crore book has 1% daily volatility and a printed z = 2 for 95%. Find 9-day VaR in lakh.", "A bond trades at ₹102.50 with a 1-SD daily move of 40 paise. Find 1-day VaR at 95% (z = 1.65).", "Over 250 days at 99%, a model has 7 exceptions. Which traffic-light zone and plus factor?", "Two desks have standalone VaRs of ₹6 crore and ₹8 crore with ρ = −1. Find combined VaR.", "Which VaR method uses a 0.94 daily decay factor to weight recent shocks more heavily?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1644,
   "b": [
    { "ask": [ "**₹1,11,840.** Position ₹8,00,000 × 1.5% = ₹12,000; × 2.33 = ₹27,960; × √16 (4) = ₹1,11,840.", "**₹120 lakh.** Obey printed z = 2: 20 × 1% × 2 × √9 (3) = ₹1.20 crore = ₹120 lakh.", "**₹0.66 (66 paise).** ₹0.40 × 1.65 = ₹0.66; the ₹102.50 price cancels out.", "**Yellow zone; plus factor 0.65.** 5 to 9 is Yellow (0.40 at 5, 0.50 at 6, 0.65 at 7).", "**₹2 crore.** At ρ = −1, books offset directly: 8 − 6 = ₹2 crore.", "**RiskMetrics (weighted historical simulation).** Exponentially declining weights with 0.94 decay." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1926,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Basel 1996 internal VaR standards?", "99% one-tailed, 10 days, at least 250 trading days" ], [ "Indian regulatory capital uses VaR?", "No: Standardised Duration (Simplified Standardised from Apr 2027)" ], [ "Z-scores for 95% and 99%?", "1.65 (1.645) and 2.33 (2.326); obey printed z" ], [ "Scale 1-day VaR to t days?", "Multiply by √t, never by t" ], [ "Scale VaR across confidence?", "Multiply by ratio of z-scores, not percentages" ], [ "Two-book VaR when ρ = +1 or −1?", "+1: VaR₁ + VaR₂; −1: |VaR₁ − VaR₂|" ], [ "Back-testing horizon and window?", "1-day VaR over 250 days (clean and dirty P&L)" ], [ "Traffic-light zones?", "Green 0 to 4 (0), Yellow 5 to 9 (0.40 to 0.85), Red 10+ (+1)" ], [ "FRTB replacement for 99% VaR?", "Expected Shortfall at 97.5%" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Last class we met the people and the guardrails on Godavari Bank's trading floor. Tonight we work out the number they watch every day, Value at Risk, VaR. You will want the calculator for it.
[15] First, check the quick number from last class: a desk's one-day VaR is two crore. Using the square-root-of-time rule, what is its ten-day VaR?
[34] Multiply two by the square root of ten. On a basic calculator, press ten, square root, giving three point one six two three; multiply by two, and you get about six point three two crore. Never multiply by ten to get twenty, because days always go under the square root.
[53] Theory or sums, VaR comes in almost every recent paper. Tonight you will solve four kinds of VaR calculation on a basic calculator and see clearly what VaR misses.
[66] One quick warm-up from our statistics class: to scale one-day volatility to nine days, do you multiply by nine, or by three?
[78] Three, the square root of nine. Hold onto that instinct, because it drives half of tonight's calculator work.
## Opening
[86] Step back onto Godavari Bank's trading floor beside Kiran's desk, holding an illustrative book of one hundred crore rupees in government bonds.
[94] Lata, in the middle office, wants to know the most this book could lose tomorrow on ninety-nine normal days out of a hundred.
[103] Pause for a second and think: is that ninety-nine percent figure the absolute worst loss possible, or can actual losses still cross it?
## Chapter 1 · What VaR means and the three methods
[116] Actual losses can still cross it. VaR sounds like a worst-case ceiling, yet it is only an exceedance threshold, never the maximum possible loss.
[126] In plain words, Value at Risk estimates the potential loss on a trading position or portfolio over a defined holding period at a chosen confidence level.
[137] Under RBI's twenty-eight November twenty twenty-five Guidance Note on Market Risk Management, banks usually choose ninety-five to ninety-nine percent confidence.
[147] Remember that twenty twenty-five Guidance Note repealed the old two thousand two Note. Now read a ninety-nine percent one-day VaR of two crore carefully.
[157] On ninety-nine normal trading days out of a hundred, loss stays within two crore. On the remaining one day in a hundred, loss can cross two crore.
[167] Notice the built-in blind spot: VaR measures potential loss, never gain, and tells you how often the fence breaks, never how deep the drop is once you fall past that fence.
[179] Every VaR figure rests on three basic parameters: the holding period, the confidence level, and the historical observation window. Raising the confidence level or lengthening the holding period always raises VaR.
[195] Under the classic Basel nineteen ninety-six Market Risk Amendment, internal VaR models use a ninety-nine percent one-tailed confidence level, a ten-trading-day holding period, and at least one year, or two hundred and fifty trading days, of historical data.
[211] Ten days gives a bank time to unwind illiquid positions under stress, while one full year captures a broader market cycle rather than one quiet month. A bank computing regulatory VaR under Basel cannot pick a three-day horizon or six months of calm prices.
[228] That exact Basel quantitative standard appeared in past exams, including December twenty twenty-five.
[235] Keep two horizons cleanly apart: ten days is the Basel internal VaR holding period, whereas one day is used later for back-testing, and confidence is ninety-nine percent one-tailed, not ninety-five.
[249] Under RBI's twenty twenty-five note, trading-book securities are marked to market daily, sensitivity and VaR limits are measured daily, and every rate used for valuation and VaR must be sourced independently of the dealing room.
[264] VaR models must be fully documented, independently validated, and have their assumptions reviewed annually under the Risk Management Committee's policy, while ALCO must understand how VaR works and where it falls short.
[278] Remember Lata's middle office from last class: it measures risk daily, watches VaR and stop-loss limits, runs what-if simulations, and reports to ALCO independently of treasury.
[290] In negative-wording questions on middle-office duties, examiners often slip a front-office dealing task or a back-office settlement task into the list.
[300] Now a classic India-specific trap: can an Indian commercial bank use internal VaR models to calculate its regulatory Pillar One market-risk capital?
[313] No. For capital, RBI asks commercial banks to use the Standardised Duration Method. VaR stays an internal tool.
[322] Even RBI's twenty-one September twenty twenty-six Market Risk Directions, issued and coming into force from first April twenty twenty-seven, adopt the Simplified Standardised Approach and still do not allow internal VaR models for regulatory capital.
[338] Banks still compute VaR every day for internal limits and performance tracking because it condenses very different desks into one comparable rupee number.
[347] There are three main methods to calculate VaR, and they can give slightly different numbers for the same book: variance-covariance, historical simulation, and Monte Carlo simulation.
[359] First, variance-covariance, also called the parametric or correlation method. It plugs position sensitivities, volatilities, and correlations directly into a closed formula.
[371] It is fast and clean for linear trades like plain bonds and forex spots, yet it assumes a neat normal bell curve and linear payoffs, so it loses accuracy on options and underestimates crashes when returns have fat tails, meaning extreme market crashes happen more often than a normal bell curve predicts.
[392] Second, historical simulation, which is non-parametric. It takes actual past daily market moves over the last two hundred and fifty days, replays them on today's portfolio, sorts the resulting losses from worst to best, and reads off the chosen percentile.
[409] Because it uses real past moves, it handles options without assuming normality, though it leans heavily on the chosen history window: too short misses crises, too long stays stale. Simple historical simulation weights every past day equally.
[427] Hybrid or weighted historical simulation and the RiskMetrics approach instead apply exponentially declining weights, meaning yesterday's shock carries the heaviest weight while older days fade out smoothly, with RiskMetrics using a daily decay factor of zero point nine four.
[445] Third, Monte Carlo simulation. You specify a statistical model with volatilities, correlations, and distributions, generate thousands of random future price paths, revalue the portfolio on every path, and read the target percentile.
[460] Monte Carlo handles complex non-linear instruments like options very well, yet it demands heavy computing power and carries model-specification risk if your chosen model is wrong.
[472] July twenty twenty-four tested that exact random-path definition of Monte Carlo.
[478] Watch a subtle naming trap: examiners sometimes attach Monte Carlo's random-path description to the correlation method, whereas correlation method is another name for parametric variance-covariance VaR.
[492] Quick three-point check on VaR concepts. One: does a ninety-nine percent VaR guarantee that losses cannot cross that rupee figure?
[505] No, one percent of days can breach it, and VaR says nothing about how large a breach can be.
[512] Two: which VaR method avoids assuming a normal distribution by replaying actual past daily market moves?
[523] Historical simulation, because it uses observed past returns directly.
[528] Three: under RBI's Market Risk Directions effective first April twenty twenty-seven, can Indian commercial banks use internal VaR for regulatory capital?
[543] No, those Directions adopt the Simplified Standardised Approach, keeping VaR internal.
[550] VaR is a cut-off crossed on one day in a hundred, never the worst possible loss. Variance-covariance uses a normal formula, historical simulation replays past days, Monte Carlo draws random paths. And Indian banks keep VaR internal.
## Chapter 2 · Computing VaR on the calculator
[568] Now let us work the calculator sums. Quick bridge first: which of the three VaR methods assumes normal returns and uses a closed formula?
[581] Variance-covariance, the parametric method, and that closed formula is what your exam tests on a basic calculator.
[589] Here is the single-position formula in plain words: VaR equals position value, times daily volatility, times the zed-score, times the square root of days.
[600] Two one-tailed zed-scores come up constantly: ninety-five percent confidence uses one point six five, more precisely one point six four five.
[608] Ninety-nine percent confidence uses two point three three, more precisely two point three two six. Higher confidence always means a larger zed-score and a larger VaR.
[620] Memorise one point six five and two point three three because no-option exam questions often omit them. However, if a question prints its own zed-score, such as two for ninety-five percent, always use the printed number.
[634] For example, on a sixty-thousand-rupee position with two percent daily volatility, one standard deviation is one thousand two hundred rupees. With a printed zed-score of two, one-day VaR is two thousand four hundred rupees; overriding it with one point six five gives one thousand nine hundred and eighty and loses the mark.
[654] Watch two quick unit traps too. If the prompt gives share count and share price, multiply them first to get position value. And always check crore versus lakh before typing your answer, remembering one crore is one hundred lakh, so zero point eight eight four two crore equals eighty-eight point four two lakh.
[675] Sum one, worked step by step. Kiran's desk holds one hundred crore rupees of government bonds with a daily volatility of zero point eight zero percent.
[687] Find Kiran's one-day VaR at ninety-nine percent confidence, using zed equal to two point three three.
[706] On your calculator, press one hundred, times, zero point eight, percent, times, two point three three, equals.
[715] You get one point eight six four crore, or one point eight six crore rupees rounded to two decimals.
[722] Watch the classic slip: forgetting the percent key gives one hundred and eighty-six crore, bigger than the entire hundred-crore bond book.
[731] Sometimes a question gives a bond's market price, say ninety-eight point five zero rupees, and its one-standard-deviation daily move in paise, say thirty paise, instead of a percentage. First divide thirty paise by one hundred to get zero point three zero rupees.
[749] Since percentage volatility is zero point three zero divided by ninety-eight point five zero, multiplying by the bond price and dividing by it cancel out, one-day VaR is simply zero point three zero times the zed-score. At ninety-nine percent confidence, zero point three zero times two point three three gives zero point six nine nine rupees, or about seventy paise.
[771] If the prompt asks for the VaR-adjusted worst valuation at that confidence level, subtract zero point six nine nine from ninety-eight point five zero to get ninety-seven point eight zero rupees.
[784] The unit trap here is forgetting to divide paise by one hundred, which inflates your VaR by a hundred times.
[791] Sum two: take the same bond book with a one-day VaR of one point eight six four crore, and find its ten-day VaR.
[799] The tempting shortcut is multiplying by ten to get eighteen point six four crore, yet that is wrong.
[806] Under the square-root-of-time rule, multiply one-day VaR by the square root of ten, never by ten.
[813] Press ten, square root, times, one point eight six four, equals. What figure do you get?
[828] Five point eight nine crore rupees, less than a third of the wrong linear guess.
[833] Remember the assumption behind square-root-of-time scaling: daily returns must be independent and identically distributed.
[841] Sum three, shifting confidence levels. Suppose one-day VaR at ninety-five percent confidence is three point three zero crore rupees.
[851] Find the one-day VaR at ninety-nine percent confidence, using zed-scores one point six five and two point three three. Stop the video here if you'd like to press the keys yourself.
[874] Scale by the ratio of zed-scores: press three point three, divided by, one point six five, times, two point three three, equals.
[883] That gives four point six six crore rupees.
[887] If you got three point four four crore, you multiplied by ninety-nine over ninety-five. Never scale by the ratio of percentages; always scale by the ratio of zed-scores.
[898] Two quick scaling checks. One: if the holding period rises from one day to four days, by what factor does VaR rise?
[911] Two, which is the square root of four.
[913] Two: dropping from ninety-nine percent to ninety-five percent confidence makes VaR smaller or larger?
[924] Smaller, because the zed-score drops from two point three three to one point six five.
[930] So VaR for one position is position times daily volatility times zed-score times square root of days. For more days, use the square root of t; for another confidence level, use the ratio of the zed-scores; and always obey a printed zed-score.
[947] Now let us work one multi-step branch case in today's exam style, where you derive volatility from raw daily returns before computing VaR. That exact chain, mean to variance to standard deviation to VaR, came up in June twenty twenty-six.
[963] Godavari Bank's treasury holds four thousand corporate bonds priced at one thousand rupees each. Over the last five trading days, daily returns were plus four percent, minus two percent, plus two percent, zero percent, and plus one percent.
[979] Step one: find the total portfolio value and the mean daily return across those five days.
[997] Four thousand times one thousand gives forty lakh rupees. For the mean, add four minus two plus two plus zero plus one, which equals five; divide by five to get one percent.
[1010] Step two: find the population variance. Take those same five returns, four, minus two, two, zero, and one, subtract the one percent mean from each, square each difference, and divide the sum by five. Pause for a moment if you like.
[1045] The five deviations from one percent are plus three, minus three, plus one, minus one, and zero. Square them to get nine, nine, one, one, and zero; they add to twenty, and twenty divided by five gives a variance of four.
[1061] Step three: take the square root of variance to get daily volatility, the standard deviation. What is it?
[1072] Square root of four equals two percent daily volatility.
[1075] Step four: compute the one-day VaR on forty lakh rupees at two percent daily volatility and ninety-nine percent confidence, using zed equal to two point three three.
[1097] Two percent of forty lakh is eighty thousand rupees; multiply eighty thousand by two point three three, and one-day VaR is one lakh eighty-six thousand four hundred rupees.
[1108] Step five: scale that one-day VaR of one lakh eighty-six thousand four hundred to a twenty-five-day holding period, and state your answer in lakh rupees.
[1128] Square root of twenty-five is five; five times one lakh eighty-six thousand four hundred gives nine lakh thirty-two thousand rupees, or nine point three two lakh.
[1138] Notice how every single step feeds the next, and always check crore versus lakh before typing an option-less answer.
## Chapter 3 · Two positions with correlation
[1146] Before we put two trading books side by side, one last quick check on time scaling: to move one-day VaR to sixteen days, what number do you multiply by?
[1160] Four, the square root of sixteen. Now picture Kiran's floor holding two books side by side: bonds with a VaR of four crore, and equities with a VaR of three crore.
[1171] Most people immediately add four plus three to get seven crore, yet that undiversified sum holds only in one extreme case.
[1180] Simple addition works only when correlation rho is plus one, meaning both books move in perfect lockstep. Whenever correlation is below plus one, diversification cuts combined risk.
[1192] Here is the two-position portfolio VaR formula in words: take the square root of VaR one squared, plus VaR two squared, plus two times rho times VaR one times VaR two.
[1204] Try it with bond VaR four crore, equity VaR three crore, and correlation rho equal to plus zero point five zero. Work the three pieces inside the root, pause if you need a second, and take the square root.
[1234] Check each piece: four squared is sixteen, and three squared is nine.
[1239] Now the middle cross term: two times zero point five times four times three equals twelve.
[1245] Add sixteen plus nine plus twelve to get thirty-seven, then press square root once.
[1255] You get six point zero eight crore rupees. Compared with the seven crore undiversified sum, diversification saved zero point nine two crore.
[1264] Keep two quick boundary shortcuts handy. When correlation is zero, the cross term vanishes, leaving square root of sixteen plus nine, which is five crore.
[1273] When correlation is minus one, the two books move in exact opposite directions, so they offset directly: four minus three leaves just one crore of VaR.
[1284] Two quick checks on combining books. One: when correlation is plus one, what is the diversification benefit?
[1296] Zero, because combined VaR simply equals the plain sum of the two standalone VaRs.
[1302] Two: if correlation turns negative, is combined portfolio VaR above or below the zero-correlation figure?
[1314] Below, because the two-rho cross term turns negative and subtracts from the total inside the square root.
[1320] For two books: square root of VaR one squared plus VaR two squared plus two rho VaR one VaR two. Only correlation plus one adds straight; anything below plus one earns diversification savings.
## Chapter 4 · Back-testing and stress tests
[1335] Now that you can build VaR, let us ask how a bank proves its VaR model actually tells the truth.
[1346] How does a bank check yesterday's VaR forecast against what really happened in the market today?
[1356] Through back-testing, which is mandatory under RBI's twenty twenty-five Guidance Note. Every day you compare yesterday's one-day VaR against today's actual trading loss.
[1367] Every day the loss exceeds VaR counts as an exception, or outlier. Back-testing always uses one-day VaR, never ten-day VaR, because a trading desk changes its positions over ten days.
[1382] Under Basel rules, banks compare one-day VaR against both hypothetical clean profit and loss, meaning yesterday's static portfolio revalued with no intraday trades, and actual dirty profit and loss including intraday trading, excluding fees and commissions. The higher exception count governs.
[1403] Formal back-testing runs quarterly over the most recent twelve months, or two hundred and fifty trading days, at ninety-nine percent confidence, where an accurate model averages two point five exceptions.
[1416] Basel's traffic-light table sorts those two hundred and fifty days into three zones. Green is zero to four exceptions: plus factor zero, keeping the capital multiplier at three.
[1427] Yellow, or Amber, is five to nine exceptions, where the bank must prove its model is sound. The plus factor climbs with every exception: zero point four zero at five, zero point five zero at six, zero point six five at seven, zero point seven five at eight, and zero point eight five at nine.
[1448] Red is ten or more exceptions: an automatic plus one lifts the multiplier from three to four, the supervisor steps in, and a persistently red model can be disallowed.
[1459] Basel lists four causes of exceptions: broken basic integrity of the model, which is the most serious; poor model precision; bad luck or an unexpected market regime shift; and intraday trading losses.
[1472] Globally, because VaR ignores how deep losses go beyond the cut-off, Basel's Fundamental Review of the Trading Book, FRTB, replaced ninety-nine percent VaR with Expected Shortfall at ninety-seven point five percent, which averages all losses beyond that cut-off. The lower percentage is no relief: on a normal curve, that average comes out about the same as the old VaR.
[1497] Even a Green-zone VaR model can fail in a real crash when correlations suddenly jump to plus one. That is why RBI requires stress testing alongside VaR.
[1509] Stress testing is the forward-looking evaluation of a bank's position under severe but plausible events, complementing backward-looking VaR rather than replacing it.
[1520] Three core techniques lead: sensitivity analysis shocks one factor at a time; scenario analysis shocks several factors together using historical or hypothetical crises; and reverse stress testing starts from a survival-threatening failure and works backwards to see what could trigger it.
[1540] Keep both RBI frequencies straight: the twenty twenty-five Guidance Note expects stress tests preferably quarterly, while the twenty twenty-five Capital Adequacy Directions Annex Four require Internal Capital Adequacy Assessment Process, ICAAP, stress tests at least half-yearly with an annual framework review.
[1561] A useful stress test matches today's positions, covers the relevant market rates, tests regime shifts and illiquidity, links market risk with credit risk, and actually sparks management debate.
[1574] Its main limitation is clear: unlike VaR, stress tests attach no probabilities to outcomes, the one exception being a specialist tail-statistics method called Extreme Value Theory; shock choices also stay subjective, and pulling the data together demands heavy IT work.
[1592] Two quick checks on back-testing and stress tests. One: over two hundred and fifty trading days at ninety-nine percent confidence, seven exceptions put a model in which traffic-light zone?
[1608] Yellow zone, with a plus factor of zero point six five.
[1612] Two: why do banks run stress tests alongside VaR?
[1620] Because VaR relies on past normal data and misses extreme tail losses and sudden correlation breakdowns.
[1627] Keep this final check clear: back-testing checks one-day VaR over two hundred and fifty days into Green zero to four, Yellow five to nine, and Red ten plus; stress testing looks forward into extreme tails without probabilities.
[1644] Now an exam-style practice round with seven fresh questions. Question one, no-options numerical: two thousand shares at four hundred rupees each; daily volatility one point five percent; ninety-nine percent confidence with zed two point three three. Pause if needed and find the sixteen-day VaR in rupees.
[1682] One lakh eleven thousand eight hundred and forty rupees. Position is eight lakh; times one point five percent is twelve thousand; times two point three three is twenty-seven thousand nine hundred and sixty; times square root of sixteen, which is four, gives one lakh eleven thousand eight hundred and forty.
[1701] Question two, no-options numerical: a twenty-crore book has one percent daily volatility, and the question prints zed equal to two for ninety-five percent confidence. What is the nine-day VaR, in lakh rupees?
[1731] One hundred and twenty lakh. Follow the printed zed of two: twenty crore times one percent is zero point two crore; times two is zero point four; times square root of nine, which is three, gives one point two zero crore, or one hundred and twenty lakh.
[1749] Question three, short case: a bond trades at one hundred and two point five zero rupees with a one-standard-deviation daily move of forty paise. Find one-day VaR at ninety-five percent confidence using zed one point six five.
[1774] Zero point six six rupees, or sixty-six paise. Convert forty paise to zero point four zero rupees and multiply by one point six five; the one hundred and two point five zero price cancels out.
[1787] Question four: over the last two hundred and fifty trading days, a bank's VaR model recorded three exceptions. Which traffic-light zone, and what capital multiplier?
[1803] Green zone. Three sits inside zero to four, so the plus factor is zero and the multiplier stays at three.
[1811] Question five, three short statements; judge each true or false as I read. One: Basel's Market Risk Amendment uses ninety-nine percent one-tailed confidence, ten days, and at least one year of data. Two: back-testing uses ten-day VaR. Three: Indian banks use internal VaR for regulatory capital. Which statements are right?
[1846] Only statement one. Back-testing uses one-day VaR, and RBI mandates the standardised approach for regulatory capital rather than internal VaR.
[1855] Question six: which VaR method generates thousands of random price paths from a chosen model and revalues the portfolio on each: historical simulation, correlation method, Monte Carlo simulation, or sensitivity analysis?
[1876] Monte Carlo simulation. Remember that correlation method is another name for parametric variance-covariance VaR.
[1883] Question seven, no-options numerical: two desks have standalone VaRs of six crore and eight crore, with correlation minus one. Find the combined VaR in crore rupees.
[1902] Two crore. At correlation minus one the two books move exactly opposite each other, so their VaRs offset directly: eight minus six.
[1912] That closes the round, and four branches of tonight's map are still empty. Which four ideas belong there? Name them to yourself before I fill them in.
## Close
[1926] VaR is an exceedance cut-off rather than a worst-case ceiling, built via variance-covariance, historical simulation, or Monte Carlo, and kept internal in India. One position multiplies position, volatility, zed-score, and square root of days. Two books together earn diversification savings whenever correlation sits below plus one. And one-day back-testing checks accuracy through Green, Yellow, and Red zones, while stress testing looks at extreme crashes.
[1958] Hold those four ideas together and you can handle all four VaR sums on a basic calculator and keep VaR, back-testing, and stress testing cleanly apart.
[1968] And one sum to do alone: fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Work out both the one-day VaR and the four-day VaR.
[1980] Next class we step over to the credit desk, where we meet the three numbers that turn a corporate borrower's default risk into expected loss.
[1989] VaR has one job: to put a number on an ordinary bad day. Try that short fifty-crore sum tonight, and then we sit down at the credit desk.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
