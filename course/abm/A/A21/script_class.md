# A21 · "Growth or the Festival? Seasonal Index, Irregular Shocks, and Forecasting" · CLASS EDITION (c1, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, then r7, every point fixed · before that: c1.2 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A21_r1.md`), corrected by Claude; every sum checked · blind listening r1: 7 / 8 / 9 / 8, fixed; r2: 8.5 / 8.5 / 9 / 8.5, fixed · second listen before recording, 27 Dec 2026, r8: 9 / 8 / 9.5 / 9, mended
- Syllabus: A7.4, A7.5, A7.6. Facts with opened sources: `gemini_ABM_SCRIPT_A21_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Sone Commercial Bank, Ranchi: Manoj, Pallavi, Vikas.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · Welcome back to Gomti Bank's Lucknow desk; today the sales team is already passing around sweets over a forty-eight per cent quarterly jump, and we are about to test whether that jump is real growth or just the festival calendar.

> 1 S: title card "Seasonal Index, Irregular Variation & Forecasting" · Gomti Bank, Lucknow branch · Opening note: "CAIIB Advanced Bank Management · Module A · Seasonal Index, Irregular Variation & Forecasting (NIST §6.4.3.1 · FGCU Forecasting Module 2 · Wikipedia Seasonality & MAE · Statology MAPE) · May / June 2027"

N002 · First, let us check the homework from last time on coding an even number of years for a trend line.

> 1 C: homework check "6-year time series (2021 to 2026, even n = 6) → Coded X values so ΣX = 0 without decimals?"

N003 · In a six-year time series from two thousand twenty-one to two thousand twenty-six — an even count of six years — what coded X values can you assign so that the sum of X equals zero without using any decimals?

> 1 N: "2021, 2022, 2023, 2024, 2025, 2026 → X = ? (ΣX = 0, no decimals)" · H: 8 s

N004 · Place the origin right between the two middle years, two thousand twenty-three and two thousand twenty-four, and step by two half-years at a time in odd numbers from minus five up to plus five. They add neatly to zero with no decimals in sight.

> 1 N: "X = −5, −3, −1, +1, +3, +5 · ΣX = 0"

N005 · Now look at the celebration unfolding in Lucknow's retail loan bay. Average third-quarter disbursements hit one hundred twenty-four crore rupees, compared with eighty-four crore rupees in the first quarter — almost forty-eight per cent higher.

> 1 S: Lucknow branch — sales officers celebrating Q3 = ₹124 cr vs Q1 = ₹84 cr (+47.6%) while Alka and Dheeraj examine the 2-year ledger

N006 · Alka raises an eyebrow and asks Dheeraj, did our branch truly surge by forty-eight per cent, or does every single October-to-December festival quarter naturally run that high?

> 1 C: Lucknow 2-year quarterly disbursements on board (₹ crore) — Year 1: Q1 80, Q2 100, Q3 120, Q4 100 · Year 2: Q1 88, Q2 108, Q3 128, Q4 116

N007 · By the end of this class, you will be able to build a seasonal index, strip seasonality out of raw figures, turn an annual target into quarterly quotas, spot irregular shocks, run single exponential smoothing, and grade any forecast using three standard error measures.

> 1 C: goal banner "Seasonal Index → Deseasonalise → Quarterly Quotas → Irregular Shocks → Exponential Smoothing → MAD, MSE & MAPE"

## Seasonal index by simple averages and taking the season out

N008 · In the last class we split a time series into four pieces: trend, seasonal, cyclical and irregular. Today we begin with the seasonal piece.

> 1 C: heading "1 · Seasonal Index (SI) & Deseasonalising" · "Y = T × S × C × I"

N009 · We measure it with a seasonal index, SI. An ordinary quarter is one hundred. If a quarter has an index of one hundred eighteen, it normally runs eighteen per cent above the average. An index of eighty means twenty per cent below.

> 1 C: meaning of SI "SI = 100 (average) · SI = 118 (+18% peak) · SI = 80 (−20% trough)"

N010 · When the figures are not climbing steeply from year to year, there is a simple way to find it, called the method of simple averages. Let us do it with Lucknow's two years on the board.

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

N016 · Do the second quarter the same way: one hundred four divided by one hundred five, times one hundred. You get ninety-nine point zero five.

> 1 N: "Q2 SI: 104 ÷ 105 = 0.9905 → × 100 = 99.05"

N017 · And the other two come to one hundred eighteen point one zero for the third quarter, and one hundred two point eight six for the fourth.

> 1 N: "Q3 SI = 118.10 · Q4 SI = 102.86"

N018 · Check the total: eighty plus ninety-nine point zero five plus one hundred eighteen point one zero plus one hundred two point eight six comes to four hundred point zero one; that last one is only our rounding. The true total is four hundred.

> 1 N: "Sum check: 80.00 + 99.05 + 118.10 + 102.86 = 400.00"

N019 · Now Alka asks the real question: take the festival season out of that one hundred twenty-four crore third-quarter average. Removing the seasonal pull from an actual figure is called deseasonalising.

> 1 C: formula "Deseasonalised Y = (Actual Y ÷ SI) × 100"

N020 · This is where most people slip. To take the season out, divide by the index. Do not multiply. The third quarter is already pushed up by the festival. If you multiply, you push it up even more. Dividing brings it back to an ordinary quarter.

> 1 C: trap warning "Take season OUT → DIVIDE by SI (never multiply!)"

N021 · Run it on the basic calculator: one hundred twenty-four divided by one hundred eighteen point one zero is one point zero five, rounded; multiply by one hundred — you get one hundred five crore rupees.

> 1 N: "Q3 Deseasonalised: 124 ÷ 118.0952 × 100 = ₹105.00 cr"

N022 · Now the first quarter: eighty-four divided by eighty, times one hundred. Again one hundred five crore. So without the festival, both quarters are at the same level. That forty-eight per cent was the calendar, not growth.

> 1 C: Lucknow verdict "Q1 deseasonalised = ₹105 cr · Q3 deseasonalised = ₹105 cr → Festival lift, not structural boom"

N023 · But what if the sales are also climbing every year? Then the simple method mixes growth with season, and we use another one, the ratio-to-moving-average method. We go through it step by step.

> 1 C: Ratio-to-Moving-Average 5-step card "1. 4-quarter MA → 2. 2-period Centered MA (CMA) → 3. (Actual Y ÷ CMA) × 100 → 4. Average per quarter → 5. Normalise to 400 (or 1,200 for months)"

N023a · First, take the average of every four quarters in a row. This is the moving average. It has all four seasons inside it, so the season goes out. But four is an even number, so the middle of four quarters falls between two quarters.
> 1 C: "Q1 Q2 | Q3 Q4 → the middle falls between Q2 and Q3"

N023b · So we average two consecutive four-quarter averages, and now it sits exactly on one quarter. This is the centred moving average, CMA. Then divide each real figure by its CMA, times one hundred. Take the average for each quarter, and bring the total to four hundred.
> 1 C: "Centred Moving Average (CMA) → actual ÷ CMA × 100 → average each quarter → total 400"

N024 · That last step is needed in every method. Four quarterly indices must add up to four hundred, and twelve monthly ones to one thousand two hundred. If they do not, multiply each one by four hundred and divide by the total you have.

> 1 C: normalization rule "Adjusted SI = Raw SI × (400 ÷ Sum of Raw SIs) · Monthly: use 1,200"

N024a · One small exam twist inside that averaging step: papers often ask for the modified mean, also called the revised mean. When you have several ratios for the same quarter across different years, throw out the highest and the lowest before averaging, because one strange year can pull the average away.


> 1 S: five ratios in a row, the smallest and the largest crossed out "modified (revised) mean"

N024b · For the first quarter, the ratios are eighty-two, eighty-six, eighty-eight, ninety, and one hundred fourteen. What is the modified mean?


> 1 C: "82 · 86 · 88 · 90 · 114 → modified mean = ?" · H: 18 s

N024c · Throw out eighty-two and one hundred fourteen. The other three add up to two hundred sixty-four, and divided by three, that is eighty-eight. The ordinary average would say ninety-two, only because of that one strange year.


> 1 B: "(86 + 88 + 90) ÷ 3 = 88 · ordinary mean 92"

N024d · Then you do the same last step as before: make the four quarters add up to four hundred.


> 1 C: "Modified means → adjust to total 400"

N025 · Keep this first pocket line steady: four quarters total four hundred, twelve months total twelve hundred.

> 1 C: memory hook 1 "Four quarters total four hundred, twelve months total twelve hundred"

N026 · Your turn on the board, with two years of quarterly gold-loan disbursals in crore rupees: first quarter sixty and sixty-eight, second quarter seventy-two and eighty, third quarter ninety-two and one hundred, and fourth quarter eighty and eighty-eight. Compute the third-quarter seasonal index by simple averages, and then deseasonalise an actual third-quarter disbursal of one hundred forty-four crore rupees. Pause the video if you need longer.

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

N033 · To keep the sum easy, let us take new, round indices for the coming year: eighty, ninety-five, one hundred twenty and one hundred five. First, four hundred eighty divided by four. An average quarter is one hundred twenty crore rupees.

> 1 N: "Average quarter = 480 ÷ 4 = ₹120 cr · new round indices = [80, 95, 120, 105]"

N034 · Now multiply one hundred twenty by each index divided by one hundred. First quarter: one hundred twenty times eighty divided by one hundred equals ninety-six crore. Second quarter: one hundred twenty times ninety-five divided by one hundred equals one hundred fourteen crore.

> 1 N: "Q1 = 120 × 80 ÷ 100 = ₹96 cr · Q2 = 120 × 95 ÷ 100 = ₹114 cr"

N035 · Third quarter: one hundred twenty times one hundred twenty divided by one hundred equals one hundred forty-four crore. Fourth quarter: one hundred twenty times one hundred five divided by one hundred equals one hundred twenty-six crore. Check the total: ninety-six plus one hundred fourteen plus one hundred forty-four plus one hundred twenty-six equals exactly four hundred eighty crore rupees.

> 1 N: "Q3 = ₹144 cr · Q4 = ₹126 cr · Check: 96 + 114 + 144 + 126 = ₹480 cr"

N036 · Put the two directions side by side so you never reverse them — our second pocket line: divide to strip the season out, multiply to build the quota in.

> 1 C: memory hook 2 "Divide to strip the season out, multiply to build the quota in"

N037 · Your turn by ear. A zone gives a branch an annual deposit target of six hundred crore rupees, and the fourth-quarter seasonal index is one hundred fifteen. What is the branch's fourth-quarter deposit quota?

> 1 N: "Annual target = ₹600 cr · Q4 SI = 115 → Q4 quota = ?" · H: 15 s

N038 · Divide six hundred by four to get an average quarter of one hundred fifty crore rupees. Multiply one hundred fifty by one hundred fifteen to get seventeen thousand two hundred fifty, then divide by one hundred — the fourth-quarter quota is one hundred seventy-two point five zero crore rupees.

> 1 N: "600 ÷ 4 = 150 · 150 × 115 ÷ 100 = ₹172.50 cr"

## Irregular variation

N039 · Once you remove trend, seasonal swings, and multi-year business cycles from a time series, one piece still remains: irregular variation, written as capital I.

> 1 C: heading "3 · Irregular Variation (I)"

N040 · In an additive model, irregular variation is what is left after subtracting trend, seasonal, and cyclical pieces from the actual value. In a multiplicative model, first multiply trend, seasonal and cyclical with each other. Then divide the actual value by that product.

> 1 C: formulas "Additive: I = Y − (T + S + C) · Multiplicative: I = Y ÷ (T × S × C)"

N041 · It is the sudden shock: a flood that closes the roads, a strike, an earthquake, a policy that changes overnight. It follows no calendar. So we never put it into a forecast.

> 1 C: irregular examples "Floods · Strikes · Earthquakes · Sudden policy shocks → Random, never extrapolated"

N042 · Past papers give an example and ask you which kind it is. Look at the calendar.

> 1 C: 3-way split "Seasonal: fixed calendar ≤ 1 year · Cyclical: multi-year boom/recession > 1 year · Irregular: sudden random one-off shock"

N043 · Seasonal comes back within one year, at the same time: raincoats every monsoon, sweets every Diwali. Cyclical takes several years, when the economy goes up and then slows down. Irregular comes without warning, and it need not come again.

> 1 C: examples "Monsoon raincoats / Diwali sweets = Seasonal · Multi-year recession = Cyclical · Sudden flood/strike = Irregular"

N044 · Quick check by ear. A hospital sees a sharp rise in heat-stroke patients every May, and a bank sees a sharp rise in retail gift-card purchases every October. Which time-series component do both examples represent?

> 1 N: "May heat-stroke rise & October gift-card rise → Trend, Seasonal, Cyclical, or Irregular?" · H: 5 s

N045 · Seasonal variation — both repeat on a fixed annual calendar cycle of one year or less. Never label them cyclical just because they go up and down.

> 1 C: check answer "Seasonal variation (repeats within 1 year on a fixed calendar)"

## Single exponential smoothing

N046 · Now a different need. Alka wants a forecast for next month's loan logins only, and she does not want to keep ten years of figures for it. A small formula does this. It is called single exponential smoothing.

> 1 C: heading "4 · Single Exponential Smoothing"

N047 · Single exponential smoothing builds next period's forecast by blending just two numbers: the latest actual figure, called D, and the latest forecast, called F, using a weight called alpha.

> 1 C: formula "F_t = α · D_{t−1} + (1 − α) · F_{t−1} (0 < α ≤ 1)"

N048 · The formula: next forecast equals alpha times last actual, plus one minus alpha times last forecast. Alpha is the smoothing constant, always greater than zero and at most one.

> 1 C: equivalent error-correction form "F_t = F_{t−1} + α · (D_{t−1} − F_{t−1})"

N049 · There is an equivalent error-correction way to read the same formula: start with last period's forecast, and add alpha times last period's forecast error — actual minus forecast. Both forms give the same rupee number every time.

> 1 C: "Why 'exponential'? Older observations get weights α(1−α), α(1−α)², α(1−α)³... fading geometrically"

N050 · Why exponential? Last month's figure gets the biggest share. The month before gets a smaller share, the one before that still smaller. Every step back, the share shrinks by the same proportion.

> 1 V: balance beam — α weight on Latest Actual D_{t−1}, (1 − α) weight on Old Forecast F_{t−1}

N051 · A question papers like: which value gives a smoother forecast — alpha equal to zero point one, or alpha equal to zero point nine?

> 1 C: trap check "α = 0.1 (90% old forecast → SMOOTH) vs α = 0.9 (90% latest actual → REACTIVE / NOISY)"

N052 · A small alpha is the smooth one. When alpha is zero point one, ninety per cent of the weight stays on the steady old forecast and only ten per cent reacts to last month's bump. When alpha is zero point nine, ninety per cent chases the latest month's jump, noise and all.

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

N058 · Notice how cleanly the error-correction check confirms F four: month three error was one hundred sixteen minus one hundred three point three zero, which is twelve point seven zero; multiply by zero point three zero to get three point eight one; add to one hundred three point three zero — one hundred seven point one one.

> 1 N: "Check: 103.30 + 0.30 × (116 − 103.30) = 103.30 + 3.81 = 107.11"

N059 · Your turn by ear. Alpha equals zero point four zero, last month's forecast was one hundred fifty accounts, and last month's actual figure came in at one hundred sixty-five accounts. Compute next month's forecast using single exponential smoothing.

> 1 N: "α = 0.40 · F_old = 150 · D_old = 165 → F_next = ?" · H: 18 s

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

N070 · Third, MAPE. Divide each absolute error by its own actual value. Month one: ten divided by one hundred ten times one hundred equals nine point zero nine per cent. Month two: one divided by one hundred four times one hundred equals zero point nine six per cent. Month three: twelve point seven divided by one hundred sixteen times one hundred equals ten point nine five per cent.

> 1 N: "APE: 10÷110 = 9.09% · 1÷104 = 0.96% · 12.7÷116 = 10.95%"

N071 · Add the three percentages: nine point zero nine plus zero point nine six plus ten point nine five equals twenty-one point zero zero per cent. Divide twenty-one by three — MAPE equals seven point zero zero per cent. On average, Lucknow's forecast missed actual logins by seven per cent.

> 1 N: "MAPE = (9.09 + 0.96 + 10.95) ÷ 3 = 21.00 ÷ 3 = 7.00%"

N072 · Your turn on the board — one small three-month table. Actual deposits D are fifty, eighty, and one hundred crore rupees; forecasts F are forty-five, eighty-eight, and ninety-five crore rupees. Work out MAD, MSE, and MAPE. Pause the video if you want extra time.

> 1 C: learner error table on board "M1: D=50, F=45 · M2: D=80, F=88 · M3: D=100, F=95 → Find MAD, MSE & MAPE" · H: 15 s

N073 · Check the three errors first: fifty minus forty-five is plus five; eighty minus eighty-eight is minus eight; one hundred minus ninety-five is plus five.

> 1 N: "e = [+5, −8, +5] · |e| = [5, 8, 5]"

N074 · First, MAD: drop the minus sign on eight, add five plus eight plus five to get eighteen, divide by three — MAD equals six point zero zero crore rupees.

> 1 N: "MAD = (5 + 8 + 5) ÷ 3 = 18 ÷ 3 = 6.00"

N075 · Second, MSE: square each error — twenty-five, sixty-four, twenty-five — add them to get one hundred fourteen, divide by three — MSE equals thirty-eight point zero zero.

> 1 N: "MSE = (25 + 64 + 25) ÷ 3 = 114 ÷ 3 = 38.00"

N076 · Third, MAPE: five divided by fifty is ten per cent; eight divided by eighty is ten per cent; five divided by one hundred is five per cent. Add ten plus ten plus five to get twenty-five per cent, divide by three — MAPE equals eight point three three per cent.

> 1 N: "MAPE = (10% + 10% + 5%) ÷ 3 = 25% ÷ 3 = 8.33%"

## Practice case

N077 · Now a new branch. Step east to Ranchi, at Sone Commercial Bank's regional hub.

> 1 S: Sone Commercial Bank, Ranchi — Manoj (Branch Manager), Pallavi (Analytics Officer), and Vikas (Operations Officer) reviewing ATM cash-demand sheets

N078 · Branch Manager Manoj, Analytics Officer Pallavi, and Operations Officer Vikas are reviewing ATM cash demand and deposit forecasts. Five exam-style questions — let us work through them one by one.

> 1 C: case header "Sone Commercial Bank, Ranchi · 5 Questions"

N079 · Question one stands on the board. Pallavi computes four raw quarterly seasonal indices for ATM cash outflow: first quarter eighty, second quarter ninety-six, third quarter one hundred twenty, fourth quarter ninety-six. Their total is three hundred ninety-two. Normalise the third-quarter seasonal index of one hundred twenty.

> 1 C: Q1 on board "Raw SIs: Q1=80, Q2=96, Q3=120, Q4=96 · Sum = 392 → Normalise Q3 SI (120)" · H: 15 s

N080 · Four quarterly indices must sum to four hundred, so the adjustment factor is four hundred divided by three hundred ninety-two, which equals one point zero two zero four. Multiply one hundred twenty by one point zero two zero four — the normalised third-quarter seasonal index is one hundred twenty-two point four five.

> 1 N: "400 ÷ 392 = 1.020408 · 120 × 1.020408 = 122.45"

N081 · The near miss is leaving one hundred twenty untouched because three hundred ninety-two looks close to four hundred — whenever quarterly indices miss four hundred, always scale them by four hundred over the raw sum.

> 1 C: near miss note "Raw sum ≠ 400 → always multiply by 400 ÷ sum"

N082 · Question two. Using that normalised third-quarter seasonal index of one hundred twenty-two point four five, Pallavi looks at actual third-quarter ATM cash outflow of two hundred forty-five lakh rupees. Strip out the seasonal effect to find the deseasonalised cash outflow.

> 1 N: "Q2 · Actual Q3 = ₹245 lakh · Adjusted Q3 SI = 122.45 → Deseasonalised outflow = ?" · H: 12 s

N083 · Divide actual outflow by the seasonal index and multiply by one hundred: two hundred forty-five divided by one hundred twenty-two point four five equals two point zero zero zero eight; multiply by one hundred — the deseasonalised outflow is two hundred point zero eight lakh rupees.

> 1 N: "245 ÷ 122.45 = 2.000817 → × 100 = ₹200.08 lakh"

N084 · Many pick the trap of multiplying two hundred forty-five by one point two two four five and reporting three hundred lakh rupees — remember, multiplying adds seasonality in, while dividing takes seasonality out.

> 1 C: trap note "Deseasonalise = DIVIDE by SI × 100 (never multiply)"

N085 · Question three. During that same third quarter, a sudden three-day local transport strike cuts ATM cash withdrawals by thirty lakh rupees. Vikas asks whether Pallavi should treat that thirty lakh drop as seasonal variation and build it into next year's third-quarter quota. What should Pallavi tell him?

> 1 C: Q3 "Sudden 3-day transport strike (−₹30 lakh) → Which component? Carry into next year's quota?" · H: 7 s

N086 · Pallavi should tell him no: an unannounced transport strike is irregular variation — a random, non-repeating shock — so it must never be projected into next year's seasonal quota.

> 1 C: Q3 answer "Irregular variation (random one-off shock) → Do NOT project into future quotas"

N087 · Do not mix up a one-off strike or flood with seasonal variation just because it happened inside a peak quarter; only events that repeat on a fixed annual calendar belong in the seasonal index.

> 1 C: trap note "Strike/flood = Irregular, even if it hits during a festival quarter"

N088 · Question four. Next, Vikas wants to forecast weekly branch footfall using single exponential smoothing. Because weekly footfall bounces around with random noise, he wants a very smooth forecast line, so he sets alpha equal to zero point eight five. Is Vikas right or wrong, and what should he pick instead?

> 1 C: Q4 "Noisy weekly footfall · Goal: smooth forecast · Vikas picks α = 0.85 → Right or wrong?" · H: 9 s

N089 · Vikas is wrong. Setting alpha to zero point eight five puts eighty-five per cent weight on last week's noisy jump and makes the forecast swing wildly; to smooth out random noise, he should pick a small alpha such as zero point one five or zero point two zero.

> 1 C: Q4 answer "Wrong — α = 0.85 chases noise; choose a SMALL α (e.g., 0.15–0.20) for smoothness"

N090 · Watch out for the wording trap that associates a big smoothing constant with more smoothing — in exponential smoothing, the smaller the alpha, the smoother the line.

> 1 C: trap note "Smaller α = smoother line · Larger α = faster reaction to latest actual"

N091 · Question five — final check at Ranchi. Manoj compares two deposit-forecast models over two months. Model A had forecast errors of plus four and minus four crore rupees. Model B had forecast errors of plus one and minus seven crore rupees. Both models have a MAD of four crore, so Vikas claims they are equally accurate. Compute MSE for both models and state which model wins on MSE.

> 1 N: "Q5 · Model A errors: +4, −4 · Model B errors: +1, −7 · Both MAD = 4 → Find MSE(A) and MSE(B)" · H: 20 s

N092 · For Model A: four squared is sixteen, minus four squared is sixteen; sixteen plus sixteen is thirty-two, divided by two gives an MSE of sixteen. For Model B: one squared is one, minus seven squared is forty-nine; one plus forty-nine is fifty, divided by two gives an MSE of twenty-five. Model A wins clearly on MSE — sixteen against twenty-five.

> 1 N: "MSE(A) = (16 + 16) ÷ 2 = 16 · MSE(B) = (1 + 49) ÷ 2 = 25 → Model A wins"

N093 · The common slip here is assuming equal MAD means equal MSE — squaring errors means one big miss of seven hurts Model B far more than two moderate misses of four hurt Model A.

> 1 C: Q5 trap note "MSE squares errors, penalising one large miss far more heavily than MAD"

N093a · Manoj signs off on Ranchi's ATM cash plan. Before we wrap up, there is one more forecasting name that came up repeatedly in twenty twenty-six exam papers, and it builds straight on the smoothing idea you just learned: ARMA. It sounds hard, but you already know both halves of it.


> 1 C: "ARMA = AR + MA"

N093b · AR is autoregressive. Today's figure is guessed from its own past figures. Those past figures are called lags. Last month is lag one, the month before is lag two.


> 1 S: a row of months, arrows from the past two months to today "lags = past values" · 2 C: "AR: autoregressive"

N093c · MA is moving average, but not the moving average that we drew before. Here it means the past mistakes of the forecast. What we missed last month helps us to correct this month. Those mistakes are called residuals.


> 1 S: small gaps between forecast and actual, arrows to today "residuals = past errors" · 2 C: "MA: moving average of past errors"

N093d · Let us use it once. The model has a fixed constant of twenty, plus zero point seven times last month's figure and zero point four times last month's error. Last month was one hundred crore, and the real figure was five crore above the forecast. What is this month's forecast?


> 1 C: "20 + 0.7 × last figure + 0.4 × last error · last figure 100 · last error +5 · forecast = ?" · H: 12 s

N093e · Twenty plus seventy plus two. Ninety-two crore.


> 1 B: "20 + 0.7 × 100 + 0.4 × 5 = 20 + 70 + 2 = 92"

N093f · ARMA works only when the series is steady, with no climb and no fall in the long run. The word for that is stationary. If the figures keep climbing, we first take the differences from month to month, and then the name gets one more letter: ARIMA.


> 1 C: "Stationary series: ARMA · climbing series: take differences first, ARIMA"

N093g · So in ARMA, which word means the past values, and which word means the past errors?


> 1 C: "Past values = ? · past errors = ?" · H: 8 s

N093h · Lags are the past values. Residuals are the past errors.


> 1 C: "Lags: past values · Residuals: past errors"

N094 · That is every forecasting tool for today.

> 1 S: Ranchi team closing the quarterly cash-planning ledger

## Closing

N095 · Now without your notes. What must the four quarterly indices add up to? To take the season out, do we divide or multiply? Which alpha gives a smooth line, a small one or a big one? And which error measure punishes one big miss the most?

> 1 C: "1. Total of four quarterly indices? · 2. Take the season out: ÷ or ×? · 3. Smooth line: small α or big α? · 4. One big miss hurts most in …?" · H: 20 s

N096 · Four hundred. We divide to take the season out, and multiply to build a quota. A small alpha is smooth. And MSE punishes the big miss, because it squares it.

> 1 C: reveal all 4 nodes "1. Seasonal Index (400 / 1,200)" · "2. Deseasonalise (÷) & Quotas (×)" · "3. Irregular & Exp. Smoothing" · "4. MAD, MSE & MAPE"

> 1 M: centre "Seasonality and Smoothing" · "Seasonal Index Rules: Simple averages vs ratio-to-moving-average CMA; 4 quarters sum to 400; 12 months sum to 1200; Scale by 400 / raw sum" · "Deseasonalise vs Quota: Deseasonalise = Actual / SI x 100; Multiplying instead of dividing (trap); Quarterly quota = Avg quarter x SI/100" · "Time-Series Components: Seasonal repeats within one calendar year; Cyclical swings span several years; Irregular = strike/flood, never project; Additive subtracts, multiplicative divides by TxSxC" · "Exponential Smoothing: Next F = alpha*D + (1-alpha)*F; Error form = F + alpha(D-F); Alpha lies in (0, 1]; Small alpha = smoother line (trap)" · "Forecast Error Measures: Forecast error e = Actual - Forecast; MAD = average of absolute errors; MSE = average of squared errors; MAPE = avg(|e|/Actual)%, breaks at zero"

N097 · And keep one last rule: a strike or a flood of this year never goes into next year's target.

> 1 C: 4-hook summary card

N098 · One short homework sum before our next class: if actual branch deposits in May were two hundred crore rupees and the May forecast was one hundred ninety crore rupees, what is the June forecast using single exponential smoothing with alpha equal to zero point two zero?

> 1 C: homework card "May Actual = ₹200 cr · May Forecast = ₹190 cr · α = 0.20 → Find June Forecast"

N099 · Back in Lucknow, Alka sends Kalpana the deseasonalised report and realistic quarterly quotas — and Kalpana comes back with a new puzzle: given limited staff hours and a fixed lending budget, how many housing loans and small-business loans should Lucknow sanction to earn the highest profit?

> 1 S: preview card "Next class: Linear Programming by Graph"

N100 · Strip the festival out before you pour the sweets, and next time we put two loan products on one graph to find the exact profit-maximising mix.

> 1 S: closing card with Lucknow Quarterly Seasonal Index Bar + Exponential Smoothing Balance Beam
