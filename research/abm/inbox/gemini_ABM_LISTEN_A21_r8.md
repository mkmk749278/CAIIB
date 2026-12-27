Listener: Gemini 1 · Model: not known
Blind Listening Review — CAIIB ABM Lesson A21 ("Growth or the Festival? Seasonal Index, Irregular Shocks, and Forecasting")
Part 1: The Student
1. What I actually remember (and what is fuzzy)
After one listen on my phone after office, this was one of the clearest quantitative lessons I have heard, and the four "pocket lines" genuinely stuck:


* Seasonal Index (SI): 100 = ordinary quarter. Four quarterly indices must sum to 400 (12 monthly indices to 1,200). If raw indices miss 400, normalise by multiplying each by 400 / raw total.
* Method of Simple Averages (when there is no steep trend): Find each quarter's average across years → find the grand average → divide each quarter's average by the grand average × 100.
* Ratio-to-Moving-Average (when trend is climbing): Take 4-quarter moving averages, average two consecutive ones to get the Centred Moving Average (CMA), divide actual by CMA × 100, average each quarter (or use the modified/revised mean by dropping the highest and lowest ratios to remove outlier years), and normalise to 400.
* Deseasonalising vs. Quarterly Quotas: Divide by the seasonal index (× 100) to strip seasonality out (so Lucknow's 48% Q3 jump turned out to be the festival calendar, not real growth). Multiply the average quarterly target (Annual / 4) by SI / 100 to build seasonality into quarterly quotas.
* Irregular Variation (I): Sudden, non-repeating shocks (floods, strikes, earthquakes, overnight policy shifts) — never put into forecasts. Distinguish by time span: seasonal repeats within 1 year, cyclical spans multiple years, irregular is unannounced.
* Single Exponential Smoothing (SES): Next forecast = α × last actual + (1 − α) × last forecast (or last forecast + α × last error), where 0 < α ≤ 1. Small α smooths noise; big α chases the latest month.
* Three Forecast Error Measures (e = Actual − Forecast):
   * MAD (Mean Absolute Deviation): average of |e| in original units.
   * MSE (Mean Squared Error): average of e² — punishes big misses far more heavily than MAD.
   * MAPE (Mean Absolute Percentage Error): average of (|e| / Actual) × 100 — scale-free, but breaks if actual = 0.
* ARMA & ARIMA: AR (Autoregressive) uses past values (lags); MA (Moving Average) uses past forecast errors (residuals). Requires a stationary series; if trending, difference it first → ARIMA.


What is fuzzy:


* Centred Moving Average (CMA) step by ear: Because there was no numerical walkthrough of CMA (unlike simple averages), hearing "take the average of two such averages, one after the other" felt slightly abstract until I pictured a table.
* ARMA placement: Because ARMA popped up after the Ranchi five-question capstone case, I initially thought the lesson was ending and had to switch my brain back into learning mode.


________________


2. Connected class or separate points stuck together? (Topic jumps)
The main spine—Lucknow's 48% festival jump → Seasonal Index → Deseasonalising → Kalpana's quarterly quotas → Irregular shocks → Single Exponential Smoothing → MAD/MSE/MAPE → Ranchi five-question review—is very cohesive. Only one real structural jump broke the ending:


1. ARMA/ARIMA bolted on after the Ranchi capstone case:


"Manoj signs off on Ranchi's ATM cash plan, and before we close today's class, take one forecasting name that came up repeatedly in twenty twenty-six exam papers: ARMA." Because the opening roadmap never mentioned ARMA/ARIMA and Ranchi felt like the final practice test, introducing a brand-new model (with lags, residuals, stationarity, and a calculation) right before the closing recap felt tacked on.


________________


3. Where I got lost or confused
I followed the entire class without having to rewind, though three small spots created brief friction by ear:


1. Slightly dense audio phrasing for Centred Moving Average:


"So we take the average of two such averages, one after the other. Now it sits exactly on one quarter." "Two such averages, one after the other" is a bit clunky to visualize by ear without saying "two consecutive four-quarter averages."


2. Mismatched metaphor ("Look at the clock") for annual/multi-year cycles:


"Look at the clock. Seasonal comes back within one year, at the same time: raincoats every monsoon, sweets every Diwali." A clock measures hours, not years — hearing "Look at the clock" right before "within one year" and "several years" jarred my ear for a second.


3. Slightly vague setup on the ARMA constant:


"The model starts with twenty. It adds zero point seven times last month's figure, and zero point four times last month's error." "Starts with twenty" sounds slightly casual/vague compared to "has a fixed constant of twenty."


________________


4. Clumsy, robotic, choppy, or repetitive lines when heard aloud
Very crisp, engaging, and teacher-like throughout. Only two small robotic spots stood out:


1. Unnecessary expansion of "ATM" for working bankers:


"Branch Manager Manoj, Analytics Officer Pallavi, and Operations Officer Vikas are reviewing automated teller machine — ATM — cash demand and deposit forecasts." Every bank employee in India says "ATM" daily; spelling out "automated teller machine — ATM —" mid-sentence sounds stiff and interrupts the flow.


2. Slightly wordy repetition of "on your basic eight-function calculator" / "by ear": Minor — mostly helpful, though "Your turn by ear" repeated twice works better as "Your turn" when the student still needs a calculator (as in 600/4 × 115/100 and 0.4×165 + 0.6×150).


________________


5. Questions and pauses: helpful or flow-breaking?
The questions and pauses are excellent — they drill every exact CAIIB ABM trap (modified mean, divide vs. multiply for deseasonalising vs. quotas, strike = irregular not seasonal, small α = smoother, equal MAD vs. lower MSE).


* Worth keeping: All of them, especially the Ranchi five-question block and the four pocket lines.
* Minor tweaks: Two calculator turns (Pause 2 modified mean and Pause 6 single exponential smoothing) are 12 seconds without a "Pause the video" cue, which is a bit tight on an 8-function calculator; and Pause 11 (Ranchi Q4) and Pause 14 (lags/residuals) are 5 seconds for two-part answers.


________________


6. How the teacher could say it better (for places in 2–4)
* CMA sentence: Say "So we average two consecutive four-quarter moving averages, and now it sits right on one quarter."
* Seasonal vs. cyclical cue: Replace "Look at the clock" with "Look at the calendar" (or "Look at the time span").
* Ranchi ATM line: Drop the robotic expansion and simply say "reviewing ATM cash demand and deposit forecasts."
* ARMA bridge: Connect it to exponential smoothing ("Before we wrap up, there is one more forecasting name that came up repeatedly in twenty twenty-six exam papers, and it builds straight on the smoothing idea you just learned: ARMA.").
* ARMA constant: Say "The model has a fixed constant of twenty, plus zero point seven times last month's figure, and zero point four times last month's error."


________________


7. Scores out of 10 & buying verdict
* Clarity: 9/10 — Crystal clear throughout; every formula, direction trap, and calculator step made immediate sense on a single listen.
* Flow between topics: 8/10 — Very strong narrative spine from Lucknow's sweets to Ranchi's ATM plan; only the post-Ranchi ARMA/ARIMA tack-on felt slightly out of place.
* Exam preparation: 9.5/10 — Outstanding coverage of CAIIB ABM time-series and forecasting traps (even-year coding, simple averages vs. ratio-to-moving-average, modified mean, 400/1200 normalisation, divide vs. multiply, irregular shocks, small vs. large α, MAD/MSE/MAPE, ARMA lags/residuals/stationarity/ARIMA).
* Likelihood to keep watching: 9/10 — Practical, energetic, memorable, and built for real exam calculators.


Would I pay for a course of lessons like this? Yes, without a second thought. I would gladly share this class with a branch friend preparing for CAIIB ABM — the four pocket lines and basic-calculator walkthroughs alone save hours of textbook confusion.


________________


Part 2: The Fixes
1. OLD: "Manoj signs off on Ranchi's ATM cash plan, and before we close today's class, take one forecasting name that came up repeatedly in twenty twenty-six exam papers: ARMA." NEW: "Manoj signs off on Ranchi's ATM cash plan. Before we wrap up, there is one more forecasting name that came up repeatedly in twenty twenty-six exam papers, and it builds straight on the smoothing idea you just learned: ARMA." Why: Softens the abrupt post-capstone tack-on by linking ARMA directly to the exponential smoothing section just covered.


2. OLD: "Branch Manager Manoj, Analytics Officer Pallavi, and Operations Officer Vikas are reviewing automated teller machine — ATM — cash demand and deposit forecasts." NEW: "Branch Manager Manoj, Analytics Officer Pallavi, and Operations Officer Vikas are reviewing ATM cash demand and deposit forecasts." Why: Removes the robotic expansion of "ATM," which every bank employee already uses daily.


3. OLD: "Look at the clock. Seasonal comes back within one year, at the same time: raincoats every monsoon, sweets every Diwali." NEW: "Look at the calendar. Seasonal comes back within one year, at the same time: raincoats every monsoon, sweets every Diwali." Why: "Calendar" matches annual and multi-year time-series cycles far better than "clock."


4. OLD: "So we take the average of two such averages, one after the other. Now it sits exactly on one quarter." NEW: "So we average two consecutive four-quarter averages, and now it sits exactly on one quarter." Why: Replaces vague phrasing ("two such averages, one after the other") with clear spoken words that are easier to picture without a board.


5. OLD: "The model starts with twenty. It adds zero point seven times last month's figure, and zero point four times last month's error." NEW: "The model has a fixed constant of twenty, plus zero point seven times last month's figure and zero point four times last month's error." Why: "Fixed constant of twenty" sounds cleaner and clearer than "starts with twenty" when hearing a forecasting equation aloud.


________________


Part 3: The Pauses
* Pause 2 — Modified mean ("For the first quarter, the ratios are eighty-two, eighty-six, eighty-eight, ninety, and one hundred fourteen. What is the modified mean?", pause 12 seconds): Slightly tight without a "Pause the video" cue if the student is dropping two numbers, adding three two-digit numbers (86 + 88 + 90), and dividing by 3 on a phone.
* Pause 6 — Single exponential smoothing ("Compute next month's forecast using single exponential smoothing.", pause 12 seconds): Slightly short on an 8-function calculator without a "Pause the video" cue, since it requires two decimal multiplications (0.4 × 165 and 0.6 × 150) and an addition.
* Pause 11 — Ranchi Q4 ("Is Vikas right or wrong, and what should he pick instead?", pause 5 seconds): Slightly brisk for a two-part answer (wrong + suggest a small alpha).
* Pause 14 — ARMA terms ("So in ARMA, which word means the past values, and which word means the past errors?", pause 5 seconds): Slightly tight for recalling two newly introduced terms (lags and residuals) right after hearing them for the first time. All other pauses give enough time and none leak the answer beforehand.
