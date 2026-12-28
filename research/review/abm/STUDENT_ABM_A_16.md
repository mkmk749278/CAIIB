Listener: Gemini 1 · Model: not known

### 1. My diary

**Class A20 (Four Forces in One Ledger: Time Series Components and Trend)**
Splitting one five-year deposit line into TSCI ("inside one year is seasonal; past one year is cyclical") and coding even-year least squares in half-year steps (`-3, -1, +1, +3` so Year 5 jumps to `+5`) stuck immediately. Every calculator run—semi-averages, 3-year MA, 4-quarter CMA, odd/even least squares, the second-degree parabola, and the Udaipur gold-loan case study—checked out cleanly. My attention dipped slightly only at the recycled `"watch out for a near miss here"` in N097 and the formulaic `"I will meet you back at the desk"` sign-off in N108. Also, the closing mind map (N104) leaves out the late additions on relative cyclical residual (N082a–c), base-year trend percentage (N082p), and the two parabola normal equations (N082e–i).

**Class A21 (Growth or the Festival? Seasonal Index, Irregular Shocks, and Forecasting)**
The opening hook—proving a 48% Q3 jump is pure festival calendar because both Q1 and Q3 deseasonalise to 105 crore—made seasonal indices and `"divide to strip out, multiply to build a quota"` effortless to remember. Single exponential smoothing (small alpha = smoother line), MAD/MSE/MAPE, the Ranchi ATM cash case study, and the plain-English ARMA/ARIMA explanation (lags vs residuals) all landed well. Minor friction: N007 opens with the same MOOC learning-objectives script, N015 drifts back to `"basic eight-function calculator"` while N021 says `"basic calculator"`, N081 repeats `"The near miss is..."`, and the closing mind map (N096) omits both Modified Mean (N024a–d) and ARMA/ARIMA (N093a–h).

### 2. Scores

```csv
class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps
A20,9,8,9,10,9,8
A21,9,8,9,10,9,7
```

### 3. The AI and script test

```csv
class,line,words,what gives it away,better
A20,N097,"Part b — watch out for a near miss here:","Recycled rubric catchphrase repeated across Module A","Part b — watch the exam trap here:"
A20,N108,"Keep those four time-series forces separated on every branch sheet you read, and I will meet you back at the desk when we measure the festival spikes themselves.","Formulaic desk-closer repeated across Module A","Keep those four time-series forces separate; next class we measure the festival spikes themselves with seasonal indices."
A21,N007,"By the end of this class, you will be able to build a seasonal index, strip seasonality out of raw figures, turn an annual target into quarterly quotas, spot irregular shocks, run single exponential smoothing, and grade any forecast using three standard error measures.","MOOC syllabus-objectives sentence repeated from A17–A19","Today we will build seasonal indices, deseasonalise branch figures, set quarterly quotas, run single exponential smoothing, and grade forecasts with MAD, MSE, and MAPE."
A21,N015,"On your basic eight-function calculator, one step per line.","Drifts back to 'basic eight-function calculator' when A19, A20, and A21 N021 say 'basic calculator'","On your basic calculator, one step per line."
A21,N081,"The near miss is leaving one hundred twenty untouched because three hundred ninety-two looks close to four hundred","Recycled rubric phrase repeated across Module A","The trap is leaving one hundred twenty untouched because three hundred ninety-two looks close to four hundred"
A21,N100,"Strip the festival out before you pour the sweets, and next time we put two loan products on one graph to find the exact profit-maximising mix.","Cute callback closer echoing A16 N103 ('Leave the dish on the plate')","Divide to strip the season out before judging branch growth; next class we put two loan products on one graph to find the profit-maximising mix."
```

### 4. The same again

- **Recycled `"near miss"` rubric tag**: Appears again in both `A20 N097` and `A21 N081` (previously in `A02–A10`, `A12`, `A13`, `A15`, `A18`).
- **Four numbered pocket/notebook lines**: `A20` (N017, N054, N061, N071) and `A21` (N025, N036, N053, N066) both follow the exact four-slogan cadence heard in `A18`.
- **Calculator phrasing drift returns**: `A20` sticks cleanly to `"basic calculator"`, then `A21 N015` slips back to `"basic eight-function calculator"` while `A21 N021` says `"basic calculator"`.
- **Late exam patches missing from closing mind maps**: Just like `A07`, `A13`, `A14`, `A16`, `A17`, `A18`, and `A19`, both `A20` (omitting Relative Cyclical Residual `N082a–c` and parabola normal equations `N082e–i`) and `A21` (omitting Modified Mean `N024a–d` and the entire ARMA/ARIMA block `N093a–h`) leave patched exam material off the closing map.

### 5. Trust

- **A20**: Every calculation verified and 100% accurate.
  - Homework check (N001–N002): `sqrt(0.8 * 0.5) = +0.6325`.
  - Semi-averages (N028–N035): `(210+235)/2 = 222.50`, `(275+305)/2 = 290.00`, `(290-222.5)/3 = 22.50`; practice `(40+48)/2 = 44`, `(62+70)/2 = 66`, `22/3 = 7.33`.
  - Moving averages (N038–N053): 3-yr MA `231.67, 253.33, 276.67`; 4-qtr CMA `50.0, 51.0, 52.0 -> 50.50 (Q3), 51.50 (Q4)`; practice `27.0, 29.0 -> 28.0 (Q3)`.
  - Least squares odd & even (N062–N079): odd `a = 1275/5 = 255, b = 230/10 = 23, Y(7) = 347`; even worked `a = 60/4 = 15, b = 32/20 = 1.60, Y(5) = 23`; even practice `a = 108/4 = 27, b = 48/20 = 2.40, Y(5) = 39`.
  - Parabola & residuals (N082–N082i): `250/200 = 125%`; `225/250 = 90%` (residual `-10%`); parabola `5a + 10c = 100, 10a + 34c = 214 -> c = 1, a = 18`.
  - Udaipur Case Study (N085–N100): `a = 510/5 = 102`, `b = 112/10 = 11.20`, `Y(7) = 146.80`; 3-yr MA for Y3 `304/3 = 101.33`; Y5 % of trend `126/124.40 * 100 = 101.29%`.
- **A21**: Every calculation verified and 100% accurate.
  - Simple averages SI & deseasonalising (N011–N030): grand avg `105`, SIs `80.00, 99.05, 118.10, 102.86`; deseasonalised Q3 and Q1 both `105`; modified mean `(86+88+90)/3 = 88`; practice grand avg `80`, Q3 SI `120`, deseasonalised `144/120*100 = 120`.
  - Quotas (N031–N038): `480/4 = 120 -> 96, 114, 144, 126` (sum `480`); practice `600/4 * 1.15 = 172.50`.
  - Exponential smoothing & errors (N054–N076): `F2 = 103.00, F3 = 103.30, F4 = 107.11`; practice `0.4(165) + 0.6(150) = 156`; `MAD = 7.90, MSE = 87.43, MAPE = 7.00%`; practice `MAD = 6.00, MSE = 38.00, MAPE = 8.33%`.
  - Ranchi Case Study & ARMA (N079–N093h): normalised Q3 SI `120 * 400/392 = 122.45`; deseasonalised `245/122.45 * 100 = 200.08`; Model A MSE `16` vs Model B `25`; ARMA `20 + 0.7(100) + 0.4(5) = 92`.

### 6. From class to class

- `A19 -> A20`: Smooth handoff—`A20` opens by solving `A19`'s two-slope homework (`+0.6325`) and shifts cleanly from cross-sectional regression to time series.
- `A20 -> A21`: Tight continuity—`A21` solves `A20`'s 6-year even coding homework (`-5, -3, -1, +1, +3, +5`) and picks up directly on seasonal indices and forecasting.
- `A21 -> A22`: Clean transition—`N098` sets a quick exponential smoothing homework (`D = 200, F = 190, alpha = 0.20 -> 192`) and `N099` introduces Lucknow's two-product lending-mix puzzle to open linear programming.

### 7. Fixes

A20 · N097
OLD: Part b — watch out for a near miss here: moving averages smooth out seasonal, cyclical, and irregular fluctuations, so Narendar is wrong — a moving average never eliminates the secular trend; in fact, its whole job here is to reveal the secular trend cleanly.
NEW: Part b — watch the exam trap here: moving averages smooth out seasonal, cyclical, and irregular fluctuations, so Narendar is wrong — a moving average never eliminates the secular trend; in fact, its whole job here is to reveal the secular trend cleanly.

A20 · N108
OLD: Keep those four time-series forces separated on every branch sheet you read, and I will meet you back at the desk when we measure the festival spikes themselves.
NEW: Keep those four time-series forces separate on every branch sheet you read; next class we measure the festival spikes themselves with seasonal indices.

A21 · N007
OLD: By the end of this class, you will be able to build a seasonal index, strip seasonality out of raw figures, turn an annual target into quarterly quotas, spot irregular shocks, run single exponential smoothing, and grade any forecast using three standard error measures.
NEW: Today we will build seasonal indices, strip seasonality out of raw figures, turn an annual target into quarterly quotas, spot irregular shocks, run single exponential smoothing, and grade any forecast using MAD, MSE, and MAPE.

A21 · N015
OLD: On your basic eight-function calculator, one step per line. First quarter: eighty-four divided by one hundred five equals zero point eight zero; times one hundred equals eighty point zero zero.
NEW: On your basic calculator, one step per line. First quarter: eighty-four divided by one hundred five equals zero point eight zero; times one hundred equals eighty point zero zero.

A21 · N081
OLD: The near miss is leaving one hundred twenty untouched because three hundred ninety-two looks close to four hundred — whenever quarterly indices miss four hundred, always scale them by four hundred over the raw sum.
NEW: The trap is leaving one hundred twenty untouched because three hundred ninety-two looks close to four hundred — whenever quarterly indices miss four hundred, always scale them by four hundred over the raw sum.

A21 · N100
OLD: Strip the festival out before you pour the sweets, and next time we put two loan products on one graph to find the exact profit-maximising mix.
NEW: Always divide to strip the season out before judging branch growth; next class we put two loan products on one graph to find the profit-maximising mix.
