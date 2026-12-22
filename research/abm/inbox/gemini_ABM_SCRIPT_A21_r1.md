# A21 · "Growth or the Festival? Seasonal Index, Irregular Shocks, and Forecasting" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (23 Dec 2026)** · Gemini 3 draft following ABM_SCRIPT_RULES.md + model_script_A02.md + A_status.md + gemini_ABM_PLAN_A_r1_part3.md §A21

- Plan: gemini_ABM_PLAN_A_r1_part3.md §A21 + A_status.md (wins over plan: teach quarterly quotas from seasonal indices using an opened textbook page; Ratio-to-Moving-Average steps on a card; teacher + learner sums for simple average seasonal index, deseasonalising, quarterly quotas, exponential smoothing, and MAD/MSE/MAPE on one small table) + bank.csv A5.4–A5.6 (and cross-tagged seasonal/forecasting rows). Course order: A20 → A21 → A22.

- Syllabus: A5.4 (Seasonal Variation — Seasonal Index by Simple Averages, Ratio-to-Moving-Average 5-step procedure, normalizing quarterly SIs to 400 and monthly SIs to 1,200, deseasonalising actuals by dividing by SI × 100, and setting quarterly quotas from annual targets using SI ÷ 100), A5.5 (Irregular Variation — unpredictable residual shocks such as floods, strikes, earthquakes, never projected forward; distinguishing seasonal vs cyclical vs irregular), A5.6 (Forecasting Techniques — Single Exponential Smoothing F_t = α·D_{t-1} + (1 − α)·F_{t-1}, low α = smooth vs high α = responsive, and forecast error metrics MAD, MSE, and MAPE).

- Facts & Proof: from_gemini_ABM_SCRIPT_A21_r1_part2.md, rows cited as [F1]–[F9]. Sums: all 10 numerical problems verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Seasonal Index, Irregular Variation & Forecasting (NIST/SEMATECH e-Handbook §6.4.3.1 · FGCU Quantitative Forecasting Module 2 · Wikipedia Seasonality & Mean Absolute Error · Statology MAPE Guide) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Gomti Bank, Lucknow branch (illustrative), continuing directly from A20's time-series trend work. Lucknow's third-quarter retail loan disbursements hit ₹124 crore against a first-quarter average of ₹84 crore — a 48% jump — and the sales team celebrates. Branch Manager Alka asks Credit Officer Dheeraj and Operations Officer Farooq to test whether that jump is genuine underlying growth or purely the festival season, build quarterly quotas for Regional Credit Head Kalpana's annual target, forecast next month's loan logins with Single Exponential Smoothing, and grade forecast accuracy with MAD, MSE, and MAPE. Practice case near the end uses fresh faces at Sone Commercial Bank's Ranchi branch: Manoj (Branch Manager), Shraddha (Analytics Officer), and Vikas (Operations Officer). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Multiplying instead of dividing when deseasonalising actual figures — strip seasonality by dividing Y ÷ SI × 100, build seasonality into quotas by multiplying (N019–N022, N036, N082–N084); (b) Leaving four quarterly seasonal indices summing to 392 or 405 un-normalized instead of adjusting to 400 (or 1,200 for twelve months) (N024–N025, N079–N081); (c) Thinking a higher α (such as 0.85 or 0.90) makes Exponential Smoothing smoother, when a smaller α (0.10–0.20) is the smooth one (N051–N053, N088–N090); (d) Labelling calendar-repeating events (summer heat-stroke visits, Diwali sales) as cyclical instead of seasonal, or confusing one-off strikes/floods with seasonal swings (N042–N045, N085–N087); (e) Ignoring how MSE penalises large forecast misses far more heavily than MAD (N064, N091–N093).

- Memory hooks (4, all original to this lesson): (1) "Four quarters total four hundred, twelve months total twelve hundred" (N025); (2) "Divide to strip the season out, multiply to build the quota in" (N036); (3) "Small alpha smooths the noise, big alpha chases the latest month" (N052); (4) "Absolute for MAD, squared for MSE, divided by actual for MAPE" (N066).

- Holds: single-item checks 5 s; two-part checks 7 s; 1–3 step sums 10 s; multi-step board sums 15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (ATM, CMA, MAD, MSE, MAPE, SI); every short form expanded on first spoken use. Numbers and years written in words in every spoken line (zero spoken digits).

- Not in this video: fitting straight-line least-squares trend and moving-average trend extraction (covered in A20), or linear programming (covered next class, A22).

- Length: ~4,024 spoken words, 100 lines, ~30 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A21_r1_part2.md) accompanies this script with the verified Facts table, full bank.csv coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

## Warm-up

N001 · Welcome back to Gomti Bank's Lucknow desk; today the sales team is already passing around sweets over a forty-eight percent quarterly jump, and we are about to test whether that jump is real growth or just the festival calendar.

> 1 S: title card "Seasonal Index, Irregular Variation & Forecasting" · Gomti Bank, Lucknow branch · Opening note: "CAIIB Advanced Bank Management · Module A · Seasonal Index, Irregular Variation & Forecasting (NIST §6.4.3.1 · FGCU Forecasting Module 2 · Wikipedia Seasonality & MAE · Statology MAPE) · May / June 2027"

N002 · First, let us check the homework from last time on coding an even number of years for a trend line.

> 1 C: homework check "6-year time series (2021 to 2026, even n = 6) → Coded X values so ΣX = 0 without decimals?"

N003 · In a six-year time series from two thousand twenty-one to two thousand twenty-six — an even count of six years — what coded X values can you assign so that the sum of X equals zero without using any decimals? Take a moment.

> 1 N: "2021, 2022, 2023, 2024, 2025, 2026 → X = ? (ΣX = 0, no decimals)" · H: 5 s

N004 · Place the origin right between the two middle years, two thousand twenty-three and two thousand twenty-four, and step by two half-years at a time: minus five, minus three, minus one, plus one, plus three, plus five. They add neatly to zero, with not a single decimal in sight.

> 1 N: "X = −5, −3, −1, +1, +3, +5 · ΣX = 0"

N005 · Now look at the celebration unfolding in Lucknow's retail loan bay. Average third-quarter disbursements hit one hundred twenty-four crore rupees, compared with eighty-four crore rupees in the first quarter — almost forty-eight percent higher.

> 1 S: Lucknow branch — sales officers celebrating Q3 = ₹124 cr vs Q1 = ₹84 cr (+47.6%) while Alka and Dheeraj examine the 2-year ledger

N006 · Alka raises an eyebrow and asks Dheeraj, did our branch truly surge by forty-eight percent, or does every single October-to-December festival quarter naturally run that high?

> 1 C: Lucknow 2-year quarterly disbursements on board (₹ crore) — Year 1: Q1 80, Q2 100, Q3 120, Q4 100 · Year 2: Q1 88, Q2 108, Q3 128, Q4 116

N007 · By the end of this class, you will be able to build a seasonal index, strip seasonality out of raw figures, turn an annual target into quarterly quotas, spot irregular shocks, run single exponential smoothing, and grade any forecast using three standard error measures.

> 1 C: goal banner "Seasonal Index → Deseasonalise → Quarterly Quotas → Irregular Shocks → Exponential Smoothing → MAD, MSE & MAPE"

## Seasonal index by simple averages and taking the season out

N008 · Recall from last class that a multiplicative time series blends four pieces: trend, seasonal, cyclical, and irregular. Today we isolate the seasonal piece first.

> 1 C: heading "1 · Seasonal Index (SI) & Deseasonalising" · "Y = T × S × C × I"

N009 · A seasonal index — SI for short — compares each quarter or month against an ordinary average period set to one hundred. An index of one hundred eighteen means that quarter normally runs eighteen percent above the overall quarterly average; an index of eighty means it normally runs twenty percent below.

> 1 C: meaning of SI "SI = 100 (average) · SI = 118 (+18% peak) · SI = 80 (−20% trough)"

N010 · When there is no steep trend distorting the series, the cleanest way to compute seasonal indices is the method of simple averages. Let us run it on Lucknow's two-year table on the board.

> 1 C: Lucknow table — Y1: [80, 100, 120, 100] · Y2: [88, 108, 128, 116]

N011 · Step one: find the average of each quarter across the years. First quarter: eighty plus eighty-eight is one hundred sixty-eight, divided by two equals eighty-four. Second quarter: one hundred plus one hundred eight divided by two equals one hundred four.

> 1 N: "Q1 avg = (80 + 88) ÷ 2 = 84 · Q2 avg = (100 + 108) ÷ 2 = 104"

N012 · Third quarter: one hundred twenty plus one hundred twenty-eight divided by two equals one hundred twenty-four. Fourth quarter: one hundred plus one hundred sixteen divided by two equals one hundred eight.

> 1 N: "Q3 avg = (120 + 128) ÷ 2 = 124 · Q4 avg = (100 + 116) ÷ 2 = 108"

N013 · Step two: find the grand average of those four quarterly averages. Add eighty-four, one hundred four, one hundred twenty-four, and one hundred eight — they sum to four hundred twenty. Divide four hundred twenty by four, and the grand average is one hundred five crore rupees.

> 1 N: "Sum = 84 + 104 + 124 + 108 = 420 · Grand Avg = 420 ÷ 4 = 105"

N014 · Step three: divide each quarter's average by the grand average and multiply by one hundred. That gives each quarter's seasonal index.

> 1 C: formula "SI = (Quarter Average ÷ Grand Average) × 100"

N015 · On your basic eight-function calculator, one step per line. First quarter: eighty-four divided by one hundred five equals zero point eight zero; times one hundred equals eighty point zero zero.

> 1 N: "Q1 SI: 84 ÷ 105 = 0.80 → × 100 = 80.00"

N016 · Second quarter: one hundred four divided by one hundred five equals zero point nine nine zero five; times one hundred equals ninety-nine point zero five.

> 1 N: "Q2 SI: 104 ÷ 105 = 0.9905 → × 100 = 99.05"

N017 · Third quarter: one hundred twenty-four divided by one hundred five equals one point one eight one zero; times one hundred equals one hundred eighteen point one zero. Fourth quarter: one hundred eight divided by one hundred five equals one point zero two eight six; times one hundred equals one hundred two point eight six.

> 1 N: "Q3 SI = 118.10 · Q4 SI = 102.86"

N018 · Check the total: eighty plus ninety-nine point zero five plus one hundred eighteen point one zero plus one hundred two point eight six equals four hundred point zero zero. Exact!

> 1 N: "Sum check: 80.00 + 99.05 + 118.10 + 102.86 = 400.00"

N019 · Now Alka asks the real question: take the festival season out of that one hundred twenty-four crore third-quarter average. Removing the seasonal pull from an actual figure is called deseasonalising.

> 1 C: formula "Deseasonalised Y = (Actual Y ÷ SI) × 100"

N020 · Pause and watch the most common slip in seasonal indices: to take the season out, you always divide by the seasonal index, never multiply. Think why — third quarter is already inflated by the festival, with an index of one hundred eighteen point one zero. If you multiplied, you would blow it up even bigger! Dividing brings it back down to normal ground.

> 1 C: trap warning "Take season OUT → DIVIDE by SI (never multiply!)"

N021 · Run it on the basic calculator: one hundred twenty-four divided by one hundred eighteen point zero nine five two equals one point zero five; multiply by one hundred — you get one hundred five crore rupees.

> 1 N: "Q3 Deseasonalised: 124 ÷ 118.0952 × 100 = ₹105.00 cr"

N022 · Now check the first quarter too: eighty-four divided by eighty times one hundred equals one hundred five crore rupees. Once Dheeraj strips the festival calendar away, both quarters sit at the exact same underlying level of one hundred five crore. That forty-eight percent jump was the festival, not a sudden structural boom!

> 1 C: Lucknow verdict "Q1 deseasonalised = ₹105 cr · Q3 deseasonalised = ₹105 cr → Festival lift, not structural boom"

N023 · What when the series has a strong trend as well as seasonality? Then analysts use the ratio-to-moving-average method. The five steps stand on a single summary card: compute four-quarter moving averages, center them with a two-period moving average — called CMA — express each actual figure as a percentage of its CMA, average each quarter across years, and normalize so the four quarters sum to four hundred.

> 1 C: Ratio-to-Moving-Average 5-step card "1. 4-quarter MA → 2. 2-period Centered MA (CMA) → 3. (Actual Y ÷ CMA) × 100 → 4. Average per quarter → 5. Normalize to 400 (or 1,200 for months)"

N024 · That normalization rule applies to every seasonal-index method: four quarterly indices must sum to four hundred, and twelve monthly indices must sum to one thousand two hundred. If raw quarterly indices sum to something else, multiply each raw index by four hundred divided by their actual sum.

> 1 C: normalization rule "Adjusted SI = Raw SI × (400 ÷ Sum of Raw SIs) · Monthly: use 1,200"

N025 · Keep this first pocket line steady: four quarters total four hundred, twelve months total twelve hundred.

> 1 C: memory hook 1 "Four quarters total four hundred, twelve months total twelve hundred"

N026 · Your turn on the board. Two years of gold-loan disbursals stand on the board in crore rupees: year one is sixty, seventy-two, ninety-two, eighty; year two is sixty-eight, eighty, one hundred, eighty-eight. Compute the third-quarter seasonal index by simple averages, and then deseasonalise an actual third-quarter disbursal of one hundred forty-four crore rupees. Because this takes more than three calculator steps, pause the video if you need longer.

> 1 C: learner sum on board "Y1: 60, 72, 92, 80 · Y2: 68, 80, 100, 88 · Find Q3 SI & deseasonalise actual Q3 = ₹144 cr" · H: 15 s

N027 · Let us walk through each step. First, the four quarter averages: sixty plus sixty-eight divided by two is sixty-four; seventy-two plus eighty divided by two is seventy-six; ninety-two plus one hundred divided by two is ninety-six; eighty plus eighty-eight divided by two is eighty-four.

> 1 N: "Quarter avgs: Q1 = 64 · Q2 = 76 · Q3 = 96 · Q4 = 84"

N028 · Second, the grand average: add sixty-four, seventy-six, ninety-six, and eighty-four to get three hundred twenty; divide by four — the grand average is eighty.

> 1 N: "Sum = 320 · Grand Avg = 320 ÷ 4 = 80"

N029 · Third, the third-quarter seasonal index: ninety-six divided by eighty equals one point two zero; multiply by one hundred — the third-quarter seasonal index is one hundred twenty.

> 1 N: "Q3 SI = 96 ÷ 80 × 100 = 120"

N030 · Fourth, deseasonalise one hundred forty-four crore rupees by dividing: one hundred forty-four divided by one hundred twenty equals one point two zero; multiply by one hundred — the deseasonalised figure is one hundred twenty crore rupees.

> 1 N: "Deseasonalised Q3 = 144 ÷ 120 × 100 = ₹120 cr"

## Quarterly quotas from seasonal indices

N031 · Now Regional Credit Head Kalpana sends Alka an annual retail-loan target of four hundred eighty crore rupees for the coming year. If Alka simply splits four hundred eighty equally into one hundred twenty crore every quarter, the team will miss in the quiet first quarter and coast effortlessly through the festival third quarter.

> 1 C: heading "2 · Quarterly Quotas from Seasonal Indices"

N032 · Seasonal indices solve that cleanly. To turn an annual target into fair quarterly quotas, divide the annual target by four to get the average quarterly target, and then multiply by each quarter's seasonal index divided by one hundred.

> 1 C: formula "Quarterly Quota = (Annual Target ÷ 4) × (SI ÷ 100)"

N033 · Let us build all four quotas for Lucknow's four hundred eighty crore target using our clean seasonal indices of eighty, ninety-five, one hundred twenty, and one hundred five. First, divide four hundred eighty by four — the average quarter is one hundred twenty crore rupees.

> 1 N: "Average quarter = 480 ÷ 4 = ₹120 cr · SIs = [80, 95, 120, 105]"

N034 · Now multiply one hundred twenty by each index divided by one hundred. First quarter: one hundred twenty times eighty divided by one hundred equals ninety-six crore. Second quarter: one hundred twenty times ninety-five divided by one hundred equals one hundred fourteen crore.

> 1 N: "Q1 = 120 × 80 ÷ 100 = ₹96 cr · Q2 = 120 × 95 ÷ 100 = ₹114 cr"

N035 · Third quarter: one hundred twenty times one hundred twenty divided by one hundred equals one hundred forty-four crore. Fourth quarter: one hundred twenty times one hundred five divided by one hundred equals one hundred twenty-six crore. Check the total: ninety-six plus one hundred fourteen plus one hundred forty-four plus one hundred twenty-six equals exactly four hundred eighty crore rupees.

> 1 N: "Q3 = ₹144 cr · Q4 = ₹126 cr · Check: 96 + 114 + 144 + 126 = ₹480 cr"

N036 · Put the two directions side by side so you never reverse them in the exam hall — our second pocket line: divide to strip the season out, multiply to build the quota in.

> 1 C: memory hook 2 "Divide to strip the season out, multiply to build the quota in"

N037 · Your turn by ear — just two numbers. A zone gives a branch an annual deposit target of six hundred crore rupees, and the fourth-quarter seasonal index is one hundred fifteen. What is the branch's fourth-quarter deposit quota?

> 1 N: "Annual target = ₹600 cr · Q4 SI = 115 → Q4 quota = ?" · H: 10 s

N038 · Divide six hundred by four to get an average quarter of one hundred fifty crore rupees. Multiply one hundred fifty by one hundred fifteen to get seventeen thousand two hundred fifty, then divide by one hundred — the fourth-quarter quota is one hundred seventy-two point five zero crore rupees.

> 1 N: "600 ÷ 4 = 150 · 150 × 115 ÷ 100 = ₹172.50 cr"

## Irregular variation

N039 · Once you remove trend, seasonal swings, and multi-year business cycles from a time series, one piece still remains: irregular variation, written as capital I.

> 1 C: heading "3 · Irregular Variation (I)"

N040 · In an additive model, irregular variation is what is left after subtracting trend, seasonal, and cyclical pieces from the actual value. In a multiplicative model, it is the actual value divided by trend times seasonal times cyclical.

> 1 C: formulas "Additive: I = Y − (T + S + C) · Multiplicative: I = Y ÷ (T × S × C)"

N041 · Irregular variation captures sudden, unpredictable one-off shocks — a flash flood shutting branch roads, an unannounced strike, an earthquake, or an overnight policy shock. Because these shocks follow no calendar and no rhythm, you never project irregular variation into future forecasts.

> 1 C: irregular examples "Floods · Strikes · Earthquakes · Sudden policy shocks → Random, never extrapolated"

N042 · Past exams repeatedly test whether you can separate seasonal, cyclical, and irregular variations on sight. Keep the three clocks apart.

> 1 C: 3-way split "Seasonal: fixed calendar ≤ 1 year · Cyclical: multi-year boom/recession > 1 year · Irregular: sudden random one-off shock"

N043 · Seasonal variation repeats inside one calendar year on a fixed schedule — more heat-stroke visits at a hospital every summer, higher sweet sales every Diwali, or stronger gold-loan demand every harvest quarter. Cyclical variation stretches over several years in economic booms and slowdowns. Irregular variation hits without warning and does not repeat.

> 1 C: examples "Summer heat-stroke / Diwali sweets = Seasonal · Multi-year recession = Cyclical · Sudden flood/strike = Irregular"

N044 · Quick check by ear. A hospital sees a sharp rise in heat-stroke patients every May, and a bank sees a sharp rise in retail gift-card purchases every October. Which time-series component do both examples represent?

> 1 N: "May heat-stroke rise & October gift-card rise → Trend, Seasonal, Cyclical, or Irregular?" · H: 5 s

N045 · Seasonal variation — both repeat on a fixed annual calendar cycle of one year or less. Never label them cyclical just because they go up and down.

> 1 C: check answer "Seasonal variation (repeats within 1 year on a fixed calendar)"

## Single exponential smoothing

N046 · Now Alka wants a short-term forecast for next month's retail loan logins without keeping ten years of ledgers open on the desk. That is the job of single exponential smoothing.

> 1 C: heading "4 · Single Exponential Smoothing"

N047 · Single exponential smoothing builds next period's forecast by blending just two numbers: the latest actual figure, called D, and the latest forecast, called F, using a weight called alpha.

> 1 C: formula "F_t = α · D_{t−1} + (1 − α) · F_{t−1} (0 < α ≤ 1)"

N048 · Read the formula aloud cleanly: next forecast equals alpha times last actual, plus one minus alpha times last forecast. Alpha is the smoothing constant, always greater than zero and at most one.

> 1 C: equivalent error-correction form "F_t = F_{t−1} + α · (D_{t−1} − F_{t−1})"

N049 · There is an equivalent error-correction way to read the exact same formula: start with last period's forecast, and add alpha times last period's forecast error — actual minus forecast. Both forms give the exact same rupee number every time.

> 1 C: "Why 'exponential'? Older observations get weights α(1−α), α(1−α)², α(1−α)³... fading geometrically"

N050 · Why is it called exponential smoothing? Because each older period gets multiplied again by one minus alpha, so past observations lose weight geometrically — fast when alpha is large, slowly when alpha is small.

> 1 V: balance beam — α weight on Latest Actual D_{t−1}, (1 − α) weight on Old Forecast F_{t−1}

N051 · Here is the classic exam trap on alpha: which value gives a smoother forecast — alpha equal to zero point one, or alpha equal to zero point nine?

> 1 C: trap check "α = 0.1 (90% old forecast → SMOOTH) vs α = 0.9 (90% latest actual → REACTIVE / NOISY)"

N052 · A small alpha is the smooth one! When alpha is zero point one, ninety percent of the weight stays on the steady old forecast and only ten percent reacts to last month's bump. When alpha is zero point nine, ninety percent chases the latest month's jump, noise and all.

> 1 C: memory hook 3 "Small alpha smooths the noise, big alpha chases the latest month"

N053 · Carry that third pocket line: small alpha smooths the noise, big alpha chases the latest month.

> 1 C: hold hook 3

N054 · Let us work Lucknow's three-month loan-login table on the board with alpha equal to zero point three zero, so one minus alpha is zero point seven zero. Starting forecast F one is one hundred logins; actual logins for months one, two, and three are one hundred ten, one hundred four, and one hundred sixteen.

> 1 C: Lucknow login table on board "α = 0.30 (1−α = 0.70) · F1 = 100 · Actuals D1 = 110, D2 = 104, D3 = 116"

N055 · Forecast for month two, F two: zero point three zero times one hundred ten equals thirty-three. Zero point seven zero times one hundred equals seventy. Add thirty-three and seventy — F two equals one hundred three point zero zero.

> 1 N: "F2 = 0.30(110) + 0.70(100) = 33 + 70 = 103.00"

N056 · Forecast for month three, F three: zero point three zero times one hundred four equals thirty-one point two zero. Zero point seven zero times one hundred three equals seventy-two point one zero. Add them — F three equals one hundred three point three zero.

> 1 N: "F3 = 0.30(104) + 0.70(103.00) = 31.20 + 72.10 = 103.30"

N057 · Forecast for month four, F four: zero point three zero times one hundred sixteen equals thirty-four point eight zero. Zero point seven zero times one hundred three point three zero equals seventy-two point three one. Add them — F four equals one hundred seven point one one logins.

> 1 N: "F4 = 0.30(116) + 0.70(103.30) = 34.80 + 72.31 = 107.11"

N058 · Notice how cleanly the error-correction check confirms F four: month three error was one hundred sixteen minus one hundred three point three zero, which is twelve point seven zero; multiply by zero point three zero to get three point eight one; add to one hundred three point three zero — one hundred seven point one one!

> 1 N: "Check: 103.30 + 0.30 × (116 − 103.30) = 103.30 + 3.81 = 107.11"

N059 · Your turn by ear — just three numbers. Alpha equals zero point four zero, last month's forecast was one hundred fifty accounts, and last month's actual figure came in at one hundred sixty-five accounts. Compute next month's forecast using single exponential smoothing.

> 1 N: "α = 0.40 · F_old = 150 · D_old = 165 → F_next = ?" · H: 10 s

N060 · Multiply zero point four zero by one hundred sixty-five to get sixty-six. One minus zero point four zero is zero point six zero; multiply zero point six zero by one hundred fifty to get ninety. Add sixty-six and ninety — next month's forecast is one hundred fifty-six accounts.

> 1 N: "0.40 × 165 = 66 · 0.60 × 150 = 90 · 66 + 90 = 156"

## Forecast errors: MAD, MSE, and MAPE

N061 · How does Alka know whether alpha equal to zero point three zero is accurate enough, or whether she should test another alpha? She grades the forecast with three error measures on one small table.

> 1 C: heading "5 · Forecast Error Measures: MAD, MSE & MAPE"

N062 · First, define forecast error for each period, written as lowercase e: actual demand D minus forecast F. Always take the size of each miss carefully so pluses and minuses do not cancel out and hide bad errors.

> 1 C: "Forecast error: e = Actual (D) − Forecast (F)"

N063 · Measure one is MAD — Mean Absolute Deviation. Drop the minus signs on every error, add up those absolute misses, and divide by the number of periods. MAD tells you the average miss in the original units, such as logins or crore rupees.

> 1 C: "MAD = Σ|e| ÷ n (average miss in original units)"

N064 · Measure two is MSE — Mean Squared Error. Square each error, add up the squared errors, and divide by the number of periods. Because squaring blows up big numbers, MSE punishes large misses far more heavily than MAD — and software usually picks the alpha that gives the lowest MSE.

> 1 C: "MSE = Σe² ÷ n (penalises large misses heavily)"

N065 · Measure three is MAPE — Mean Absolute Percentage Error. For each period, divide the absolute error by that period's actual value, multiply by one hundred to make it a percentage, and average those percentages across the periods. MAPE is scale-free, so Alka can compare a small branch against a metro branch fairly — though remember MAPE breaks if an actual value is zero.

> 1 C: "MAPE = (1 ÷ n) × Σ(|e| ÷ Actual) × 100% (scale-free % error)"

N066 · Carry this fourth pocket line: absolute for MAD, squared for MSE, divided by actual for MAPE.

> 1 C: memory hook 4 "Absolute for MAD, squared for MSE, divided by actual for MAPE"

N067 · Let us compute all three measures on Lucknow's three-month smoothing table already on the board. Month one: actual one hundred ten, forecast one hundred, error plus ten. Month two: actual one hundred four, forecast one hundred three, error plus one. Month three: actual one hundred sixteen, forecast one hundred three point three zero, error plus twelve point seven zero.

> 1 C: 3-row Lucknow error table on board "M1: D=110, F=100, e=+10 · M2: D=104, F=103, e=+1 · M3: D=116, F=103.3, e=+12.7"

N068 · First, MAD. Add the three absolute errors: ten plus one plus twelve point seven equals twenty-three point seven. Divide twenty-three point seven by three — MAD equals seven point nine zero logins.

> 1 N: "MAD = (10 + 1 + 12.7) ÷ 3 = 23.7 ÷ 3 = 7.90"

N069 · Second, MSE. Square each error one by one: ten times ten equals one hundred; one times one equals one; twelve point seven times twelve point seven equals one hundred sixty-one point two nine. Add them: one hundred plus one plus one hundred sixty-one point two nine equals two hundred sixty-two point two nine. Divide by three — MSE equals eighty-seven point four three.

> 1 N: "e² = [100, 1, 161.29] → Sum = 262.29 → MSE = 262.29 ÷ 3 = 87.43"

N070 · Third, MAPE. Divide each absolute error by its own actual value. Month one: ten divided by one hundred ten times one hundred equals nine point zero nine percent. Month two: one divided by one hundred four times one hundred equals zero point nine six percent. Month three: twelve point seven divided by one hundred sixteen times one hundred equals ten point nine five percent.

> 1 N: "APE: 10÷110 = 9.09% · 1÷104 = 0.96% · 12.7÷116 = 10.95%"

N071 · Add the three percentages: nine point zero nine plus zero point nine six plus ten point nine five equals twenty-one point zero zero percent. Divide twenty-one by three — MAPE equals seven point zero zero percent. On average, Lucknow's forecast missed actual logins by seven percent.

> 1 N: "MAPE = (9.09 + 0.96 + 10.95) ÷ 3 = 21.00 ÷ 3 = 7.00%"

N072 · Your turn on the board — one small three-month table. Actual deposits D are fifty, eighty, and one hundred crore rupees; forecasts F are forty-five, eighty-eight, and ninety-five crore rupees. Work out MAD, MSE, and MAPE. Pause the video if you want extra time.

> 1 C: learner error table on board "M1: D=50, F=45 · M2: D=80, F=88 · M3: D=100, F=95 → Find MAD, MSE & MAPE" · H: 15 s

N073 · Check the three errors first: fifty minus forty-five is plus five; eighty minus eighty-eight is minus eight; one hundred minus ninety-five is plus five.

> 1 N: "e = [+5, −8, +5] · |e| = [5, 8, 5]"

N074 · First, MAD: drop the minus sign on eight, add five plus eight plus five to get eighteen, divide by three — MAD equals six point zero zero crore rupees.

> 1 N: "MAD = (5 + 8 + 5) ÷ 3 = 18 ÷ 3 = 6.00"

N075 · Second, MSE: square each error — twenty-five, sixty-four, twenty-five — add them to get one hundred fourteen, divide by three — MSE equals thirty-eight point zero zero.

> 1 N: "MSE = (25 + 64 + 25) ÷ 3 = 114 ÷ 3 = 38.00"

N076 · Third, MAPE: five divided by fifty is ten percent; eight divided by eighty is ten percent; five divided by one hundred is five percent. Add ten plus ten plus five to get twenty-five percent, divide by three — MAPE equals eight point three three percent.

> 1 N: "MAPE = (10% + 10% + 5%) ÷ 3 = 25% ÷ 3 = 8.33%"

## Practice case

N077 · Time to test every skill on a new branch. Step east to Ranchi, at Sone Commercial Bank's regional hub.

> 1 S: Sone Commercial Bank, Ranchi — Manoj (Branch Manager), Shraddha (Analytics Officer), and Vikas (Operations Officer) reviewing ATM cash-demand sheets

N078 · Branch Manager Manoj, Analytics Officer Shraddha, and Operations Officer Vikas are reviewing automated teller machine — ATM — cash demand and deposit forecasts. Five exam-style questions — let us work through them one by one.

> 1 C: case header "Sone Commercial Bank, Ranchi · 5 Questions"

N079 · Question one stands on the board. Shraddha computes four raw quarterly seasonal indices for ATM cash outflow: first quarter eighty, second quarter ninety-six, third quarter one hundred twenty, fourth quarter ninety-six. Their total is three hundred ninety-two. Normalize the third-quarter seasonal index of one hundred twenty.

> 1 C: Q1 on board "Raw SIs: Q1=80, Q2=96, Q3=120, Q4=96 · Sum = 392 → Normalize Q3 SI (120)" · H: 10 s

N080 · Four quarterly indices must sum to four hundred, so the adjustment factor is four hundred divided by three hundred ninety-two, which equals one point zero two zero four. Multiply one hundred twenty by one point zero two zero four — the normalized third-quarter seasonal index is one hundred twenty-two point four five.

> 1 N: "400 ÷ 392 = 1.020408 · 120 × 1.020408 = 122.45"

N081 · The near miss is leaving one hundred twenty untouched because three hundred ninety-two looks close to four hundred — whenever quarterly indices miss four hundred, always scale them by four hundred over the raw sum.

> 1 C: near miss note "Raw sum ≠ 400 → always multiply by 400 ÷ sum"

N082 · Question two. Using that normalized third-quarter seasonal index of one hundred twenty-two point four five, Shraddha looks at actual third-quarter ATM cash outflow of two hundred forty-five lakh rupees. Strip out the seasonal effect to find the deseasonalised cash outflow.

> 1 N: "Q2 · Actual Q3 = ₹245 lakh · Adjusted Q3 SI = 122.45 → Deseasonalised outflow = ?" · H: 10 s

N083 · Divide actual outflow by the seasonal index and multiply by one hundred: two hundred forty-five divided by one hundred twenty-two point four five equals two point zero zero zero eight; multiply by one hundred — the deseasonalised outflow is two hundred point zero eight lakh rupees.

> 1 N: "245 ÷ 122.45 = 2.000817 → × 100 = ₹200.08 lakh"

N084 · Many pick the trap of multiplying two hundred forty-five by one point two two four five and reporting three hundred lakh rupees — remember, multiplying adds seasonality in, while dividing takes seasonality out.

> 1 C: trap note "Deseasonalise = DIVIDE by SI × 100 (never multiply)"

N085 · Question three. During that same third quarter, a sudden three-day local transport strike cuts ATM cash withdrawals by thirty lakh rupees. Vikas asks whether Shraddha should treat that thirty lakh drop as seasonal variation and build it into next year's third-quarter quota. What should Shraddha tell him?

> 1 C: Q3 "Sudden 3-day transport strike (−₹30 lakh) → Which component? Carry into next year's quota?" · H: 7 s

N086 · Shraddha should tell him no: an unannounced transport strike is irregular variation — a random, non-repeating shock — so it must never be projected into next year's seasonal quota.

> 1 C: Q3 answer "Irregular variation (random one-off shock) → Do NOT project into future quotas"

N087 · Do not mix up a one-off strike or flood with seasonal variation just because it happened inside a peak quarter; only events that repeat on a fixed annual calendar belong in the seasonal index.

> 1 C: trap note "Strike/flood = Irregular, even if it hits during a festival quarter"

N088 · Question four. Next, Vikas wants to forecast weekly branch footfall using single exponential smoothing. Because weekly footfall bounces around with random noise, he wants a very smooth forecast line, so he sets alpha equal to zero point eight five. Is Vikas right or wrong, and what should he pick instead?

> 1 C: Q4 "Noisy weekly footfall · Goal: smooth forecast · Vikas picks α = 0.85 → Right or wrong?" · H: 5 s

N089 · Vikas is wrong. Setting alpha to zero point eight five puts eighty-five percent weight on last week's noisy jump and makes the forecast swing wildly; to smooth out random noise, he should pick a small alpha such as zero point one five or zero point two zero.

> 1 C: Q4 answer "Wrong — α = 0.85 chases noise; choose a SMALL α (e.g., 0.15–0.20) for smoothness"

N090 · Watch out for the wording trap that associates a big smoothing constant with more smoothing — in exponential smoothing, the smaller the alpha, the smoother the line.

> 1 C: trap note "Smaller α = smoother line · Larger α = faster reaction to latest actual"

N091 · Question five — final check at Ranchi. Manoj compares two deposit-forecast models over two months. Model A had forecast errors of plus four and minus four crore rupees. Model B had forecast errors of plus one and minus seven crore rupees. Both models have a MAD of four crore, so Vikas claims they are equally accurate. Compute MSE for both models and state which model wins on MSE.

> 1 N: "Q5 · Model A errors: +4, −4 · Model B errors: +1, −7 · Both MAD = 4 → Find MSE(A) and MSE(B)" · H: 10 s

N092 · For Model A: four squared is sixteen, minus four squared is sixteen; sixteen plus sixteen is thirty-two, divided by two gives an MSE of sixteen. For Model B: one squared is one, minus seven squared is forty-nine; one plus forty-nine is fifty, divided by two gives an MSE of twenty-five. Model A wins clearly on MSE — sixteen against twenty-five.

> 1 N: "MSE(A) = (16 + 16) ÷ 2 = 16 · MSE(B) = (1 + 49) ÷ 2 = 25 → Model A wins"

N093 · The common slip here is assuming equal MAD means equal MSE — squaring errors means one big miss of seven hurts Model B far more than two moderate misses of four hurt Model A.

> 1 C: Q5 trap note "MSE squares errors, penalising one large miss far more heavily than MAD"

N094 · Five clean calls at Ranchi — Manoj signs off the ATM cash plan and deposit model with clear eyes.

> 1 S: Ranchi team closing the quarterly cash-planning ledger

## Closing

N095 · Before we close, try a quick recall without peeking at your notes. Name the four main ideas we worked through today to handle seasonality and short-term forecasting.

> 1 C: blank 4-slot recall card · H: 8 s

N096 · First, the seasonal index — built by simple averages or ratio-to-moving-average, always normalized to four hundred for quarters or one thousand two hundred for months. Second, deseasonalising and quarterly quotas — dividing by the seasonal index to strip the season out, and multiplying by it to build fair quotas in. Third, irregular variation and single exponential smoothing — leaving random one-off shocks out of forecasts, and using a small alpha when you want a smooth line. Fourth, the three forecast error measures — MAD in original units, MSE penalising big misses, and MAPE as a scale-free percentage.

> 1 C: reveal all 4 nodes "1. Seasonal Index (400 / 1,200)" · "2. Deseasonalise (÷) & Quotas (×)" · "3. Irregular & Exp. Smoothing" · "4. MAD, MSE & MAPE"

N097 · Tuck our four pocket lines into the front of your notebook. Four quarters total four hundred, twelve months total twelve hundred. Divide to strip the season out, multiply to build the quota in. Small alpha smooths the noise, big alpha chases the latest month. Absolute for MAD, squared for MSE, divided by actual for MAPE.

> 1 C: 4-hook summary card

N098 · One short homework sum before our next class: if actual branch deposits in May were two hundred crore rupees and the May forecast was one hundred ninety crore rupees, what is the June forecast using single exponential smoothing with alpha equal to zero point two zero?

> 1 C: homework card "May Actual = ₹200 cr · May Forecast = ₹190 cr · α = 0.20 → Find June Forecast"

N099 · Back in Lucknow, Alka sends Kalpana the deseasonalised report and realistic quarterly quotas — and Kalpana comes back with a new puzzle: given limited staff hours and a fixed lending budget, how many housing loans and small-business loans should Lucknow sanction to earn the highest profit?

> 1 S: preview card "Next class: Linear Programming by Graph"

N100 · Strip the festival out before you pour the sweets, and next time we put two loan products on one graph to find the exact profit-maximising mix.

> 1 S: closing card with Lucknow Quarterly Seasonal Index Bar + Exponential Smoothing Balance Beam
