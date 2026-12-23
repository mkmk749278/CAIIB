# Blind Listening Review: ABM Lesson A21 (r6)

## Part 1: The Student

### 1. What I actually remember after one listen (and what is fuzzy)

What stuck clearly in my own words:

- **Seasonal Index (SI):** An ordinary quarter is 100 (118 = 18% above average; 80 = 20% below). Four quarterly indices must sum to 400 (twelve monthly indices to 1,200); if they do not, scale every index by 400 divided by the raw sum.
- **Simple Averages vs. Ratio-to-Moving-Average:** Simple averages work when sales are not climbing steeply; when there is a trend, use Ratio-to-Moving-Average with a Centred Moving Average (CMA) so the midpoint lands on an exact quarter. The **modified (revised) mean** drops the highest and lowest ratios before averaging so one strange year does not pull the average away.
- **Deseasonalising vs. Quarterly Quotas:** "Divide to strip the season out, multiply to build the quota in." Dividing actual figures by the seasonal index (times 100) removes the festival effect; multiplying the average quarterly target by SI / 100 builds realistic quarterly quotas.
- **Irregular variation (I):** Random, one-off shocks like floods, strikes, or overnight policy changes — never build them into next year's forecast. Seasonal repeats within one year; cyclical spans several years.
- **Single Exponential Smoothing:** Next forecast = α × last actual + (1 - α) × last forecast (or last forecast + α × last error). Small α (like 0.1) smooths noise; big α (like 0.9) chases the latest month's jump.
- **Three forecast error measures:** MAD (average of absolute errors, in original units), MSE (average of squared errors — punishes one big miss heavily), and MAPE (average of |error| / actual × 100, scale-free, breaks if actual = 0).
- **ARMA & ARIMA:** AR (autoregressive) uses past values called **lags**; MA (moving average) uses past forecast errors called **residuals**. ARMA requires a **stationary** series; if the series climbs or falls, differencing turns it into **ARIMA**.

What felt fuzzy on a single phone listen:

- The gold-loan "Your turn on the board" exercise could not be solved by ear at all because none of the eight quarterly disbursal numbers were spoken aloud before the pause.

### 2. Does it feel like one connected class, or separate points stuck together?

Almost the entire class flows very naturally — from Lucknow's festival sweets through seasonal index, deseasonalising, quotas, irregular shocks, exponential smoothing, forecast errors, and the Ranchi case study. Only one late add-in at the end feels slightly bolted on:

1. **ARMA / ARIMA dropped inside Ranchi's closing before "Manoj signs the plan":**

   > "Before we close Ranchi's file, one name that came again and again in twenty twenty-six: ARMA. ... Lags are the past values. Residuals are the past errors. Manoj signs the plan for the ATM cash." Putting a brand-new conceptual topic (ARMA, lags, residuals, stationarity, ARIMA) right between Ranchi Question Five and "Manoj signs the plan for the ATM cash" makes the return to Manoj feel abrupt. Signing off Ranchi first and introducing ARMA as a brief closing exam note fixes the seam cleanly.

### 3. Where would I get lost or confused?

1. **Unspoken table figures in the gold-loan "Your turn" (I would stop here on a phone):**

   > "Your turn on the board. Two years of quarterly gold-loan disbursals in crore rupees are shown on the card. Compute the third-quarter seasonal index by simple averages, and then deseasonalise an actual third-quarter disbursal of one hundred forty-four crore rupees. Pause the video if you need longer." None of the eight quarterly disbursal numbers (60, 68; 72, 80; 92, 100; 80, 88) are spoken before the pause, so a listener on a phone cannot attempt the problem until the teacher reads the answer.

### 4. Where does it feel clumsy, robotic, choppy, or repetitive aloud?

- Almost everywhere the Indian English and pacing sound natural and warm. Only two small spots sound slightly abrupt:

  > "Before we close Ranchi's file, one name that came again and again in twenty twenty-six: ARMA." ("in twenty twenty-six exam papers" is clearer than "in twenty twenty-six".) "Manoj signs the plan for the ATM cash. Now without your notes." (Snapping back to Manoj right after ARMA feels jarring.)

### 5. Do the questions and pauses help, or break the flow?

The questions and pauses are genuinely helpful — especially the modified mean check, the Ranchi 5-question case study, the ARMA calculation, and the 20-second closing recall. All of them are worth keeping once the gold-loan numbers are spoken aloud and three short calculation pauses are given 2–5 extra seconds.

### 6. How the teacher could say it better

See Part 2 below for exact spoken replacements in simple Indian English.

### 7. Scores out of 10 & Verdict

- **Clarity:** 7 / 10 (capped at 7 because the gold-loan "Your turn" omits all eight quarterly numbers by ear)
- **Flow between topics:** 8.5 / 10 (very smooth except the brief ARMA seam right before Manoj signs off)
- **Exam preparation:** 9.5 / 10 (covers seasonal indices, modified mean, quotas, smoothing, MAD/MSE/MAPE, and ARMA/ARIMA)
- **Likelihood to keep watching:** 9 / 10
- **Overall:** **7 / 10** (otherwise a 9/10 class, capped at 7 solely by the unspoken gold-loan table).
- **Would I pay for a course like this?** Definitely yes. Once the gold-loan figures are spoken aloud, this is one of the clearest and most exam-useful lessons in the module.

---

## Part 2: The Fixes

1. OLD: "Your turn on the board. Two years of quarterly gold-loan disbursals in crore rupees are shown on the card. Compute the third-quarter seasonal index by simple averages, and then deseasonalise an actual third-quarter disbursal of one hundred forty-four crore rupees. Pause the video if you need longer." NEW: "Your turn on the board, with two years of quarterly gold-loan disbursals in crore rupees: first quarter sixty and sixty-eight, second quarter seventy-two and eighty, third quarter ninety-two and one hundred, and fourth quarter eighty and eighty-eight. Compute the third-quarter seasonal index by simple averages, and then deseasonalise an actual third-quarter disbursal of one hundred forty-four crore rupees. Pause the video if you need longer." Why: Reads out all eight quarterly disbursals so a phone listener can actually work the exercise without staring at the screen.

2. OLD: "Before we close Ranchi's file, one name that came again and again in twenty twenty-six: ARMA." NEW: "Manoj signs off on Ranchi's ATM cash plan, and before we close today's class, take one forecasting name that came up repeatedly in twenty twenty-six exam papers: ARMA." Why: Closes the Ranchi case cleanly first, clarifies "exam papers", and introduces ARMA smoothly as a closing topic.

3. OLD: "Manoj signs the plan for the ATM cash. Now without your notes." NEW: "Now put your notes aside for a quick closing recall." Why: Removes the jarring snap back to Manoj after ARMA and transitions cleanly into the four-question recall.

Pause timing fixes:

- Modified mean check ("What is the modified mean?") — increase from 9 seconds to **12 seconds**.
- Single exponential smoothing "Your turn by ear" ("Compute next month's forecast using single exponential smoothing.") — increase from 10 seconds to **12 seconds**.
- Ranchi Question Two ("Strip out the seasonal effect to find the deseasonalised cash outflow.") — increase from 10 seconds to **12 seconds**.

---

## Part 3: The Pauses (Faults Only)

No pause has its answer leaked beforehand. The following pauses have faults:

1. **Modified mean check** (`pause 9 seconds`) — Dropping two numbers, summing three (`86 + 88 + 90 = 264`), and dividing by 3 on a phone takes slightly longer; needs **12 seconds**.
2. **Gold-loan "Your turn on the board"** (`pause 15 seconds`) — None of the eight quarterly numbers were spoken before the pause (fixed in Part 2).
3. **Single exponential smoothing "Your turn by ear"** (`pause 10 seconds`) — Two multiplications and an addition (`0.40 × 165 + 0.60 × 150`); needs **12 seconds**.
4. **Ranchi Question Two** (`pause 10 seconds`) — Dividing `245` by `122.45` and multiplying by `100` on a basic calculator; needs **12 seconds**.
