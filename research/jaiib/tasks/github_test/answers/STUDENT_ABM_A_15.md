Listener: Gemini 1 · Model: not known

### 1. My diary

**Class A19 (Turning Two Columns into a Forecast: Linear Regression, the Two Lines, and Standard Error of Estimate)**
One of the best classes in Module A so far—building Y on X and X on Y on the exact same Lucknow numbers from A18 and watching `2.20 × 0.4444 = 0.9778 -> sqrt = 0.9888` reconcile to four decimals made the whole regression chapter click immediately. The rule "whoever you predict sits on top, the other sits at the bottom", the `n - 2` degrees-of-freedom explanation, and the Jagdalpur case study all felt like a live classroom, with zero "near miss" filler or calculator-name drift. Two things jarred me: in the Jagdalpur case study (N096–N107) "non-performing asset" is spelled out six times instead of saying NPA, and at N114 the heading and mind map promise "Six rapid exam checks" ("Units" and "OLS Target" listed on screen) while the teacher only asks four questions.

### 2. Scores

```csv
class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps
A19,9,9,9,10,9,7
```

### 3. The AI and script test

```csv
class,line,words,what gives it away,better
A19,N006,"By the end you will build both regression lines on a basic calculator, read correlation straight from two slopes, and say how far off a forecast usually is.","Compact MOOC learning-objectives opener repeated from A17 and A18","Today we will build both regression lines on a basic calculator, read correlation from the two slopes, and measure how far off a forecast can be."
A19,N096,"annual non-performing asset growth Y in per cent","Spells out 'non-performing asset' six times across N096–N107 to working bank officers who say NPA","annual NPA growth Y in per cent"
A19,N114,"Mukul has his answers. Four short checks now, on points where easy marks are lost.","Direct mismatch with the section title ('Six Quick Exam-Style Questions') and the on-screen mind map ('Six rapid exam checks' including Units and OLS Target, which were cut)","Mukul has his answers. Four short checks now, on points where easy marks are lost—and update the on-screen board to show the four checks actually covered."
A19,N131,"Keep Lucknow's two crossing lines in your notebook. Next time we follow one branch ledger through the calendar.","Recycled closing-prop formula from earlier Module A classes","Remember that both regression lines cross at the two means; next class we track one branch ledger across time in time series."
```

### 4. The same again

- **Acronym over-expansion strikes again**: After `A17` spelled out SME and KYC four times each and `A18` spelled out NPA once, `A19` spells out `"non-performing asset(s)"` six times across the Jagdalpur case study (N096, N097, N098, N100, N102, N107) without ever saying `NPA`.
- **Script edits leaving mind maps out of sync**: Just like `A07`, `A13`, `A14`, `A16`, and `A17`, late cuts and patches in `A19` were not synced to the visual maps—two rapid-check items (`Units`, `OLS Target`) remain on the N114 mind map after their lines (`N121–N122`, `N125–N126`) were cut, and two patched blocks (`N089a–c` 95% forecast band and `N095a–d` raw-totals slope formula) are missing from the closing mind map (`N128`).
- **Welcome improvements**: Unlike earlier classes, `A19` completely drops `"near miss"` and `"basic eight-function calculator"`, sticking cleanly to `"basic calculator"` throughout.

### 5. Trust

- **Every calculation verified and 100% accurate**:
  - Homework check (N001): `r = -0.70 -> r^2 = +0.49` (`49%` explained, `51%` unexplained).
  - Lucknow Y on X (N019–N024): `byx = 88/40 = 2.20`, `a = 18 - 2.20*6 = 4.80`, `Y(12) = 4.80 + 26.40 = 31.20`.
  - Practice Y on X (N027–N034): `byx = 108/6^2 = 3`, `a = 45 - 30 = 15`, `Y(14) = 15 + 42 = 57`.
  - Jumbled line & increments (N035–N041): `5Y - 20X - 100 = 0 -> Y = 20 + 4X`, `28/4 = 7`; `Y = 80 + 8X`, `20/8 = 2.5`.
  - Lucknow X on Y (N052–N055): `bxy = 88/198 = 0.4444`, `a = 6 - 8 = -2`.
  - Practice X on Y (N060–N066): `bxy = 20/25 = 0.80`, `a = 12 - 24 = -12`, `X(35) = -12 + 28 = 16`.
  - `r` from slopes (N069–N078): `sqrt(2.20 * 0.444444) = +0.9888` (exact match with A18!); `-sqrt(1.60 * 0.40) = -0.80`; `-sqrt(1.25 * 0.20) = -0.50`.
  - SE of estimate & 95% band (N085–N092): `SSE = 198 - 2.20*88 = 4.40`, `sqrt(4.40/3) = 1.2111`; `50 ± 1.96*3 = [44.12, 55.88]`; `sqrt(16/4) = 2.00`.
  - Raw-totals slope (N095b–d): `(5*140 - 15*40)/(5*55 - 225) = 100/50 = 2`, `a = 8 - 2*3 = 2`.
  - Jagdalpur Case Study (N096–N113): `byx = 60/25 = 2.40`, `a = 40 - 33.60 = 6.40`; `Y(18) = 49.60%`; `r = 60/(5*15) = +0.80`; `bxy = 60/225 = 0.2667`, `2.40 * 0.26667 = 0.64 = 0.80^2`; `SEE = sqrt(972/10) = 9.86%`.
  - Quick Checks (N115–N124): `2 * 0.3 = 0.60 <= 1`; intersection `X = 1 + 0.4(2 + 2X) -> x-bar = 9, y-bar = 20`.
- **Board/script mismatch to fix**: At `N114`, the on-screen mind map displays `"Six rapid exam checks"` (including `Units` and `OLS Target`), while the spoken audio only covers four checks (and line numbers skip `N121–N122` and `N125–N126`, as well as `N015–N016` and `N042–N045` earlier).

### 6. From class to class

- `A18 -> A19`: Textbook continuity—`A19` solves `A18`'s exact homework (`r = -0.70 -> 49%` explained) and reuses Lucknow's exact five-month dataset (`sum dx^2 = 40, sum dy^2 = 198, sum dx*dy = 88`) so the student sees correlation and regression reconcile numerically.
- `A19 -> A20`: Smooth bridge—`N130` sets a clean two-slope homework (`Y = 10 + 0.8X`, `X = 5 + 0.5Y -> r = +0.6325`) and `N131` leads directly into time series.

### 7. Fixes

A19 · N096
OLD: Now step into a fresh five-question branch case at Indravati Bank in Jagdalpur, where Branch Manager Mukul, Credit Officer Leela, and Audit Officer Tushar are reviewing twelve branches to see how annual credit growth X in per cent drives annual non-performing asset growth Y in per cent.
NEW: Now step into a fresh five-question branch case at Indravati Bank in Jagdalpur, where Branch Manager Mukul, Credit Officer Leela, and Audit Officer Tushar are reviewing twelve branches to see how annual credit growth X in per cent drives annual NPA growth Y in per cent.

A19 · N097
OLD: Leela places their twelve-branch summary sheet on the table: mean credit growth is fourteen per cent, mean non-performing asset growth is forty per cent, covariance of X and Y is sixty, standard deviation of X is five, standard deviation of Y is fifteen, and the sum of squared errors around the Y on X line is nine hundred seventy-two.
NEW: Leela places their twelve-branch summary sheet on the table: mean credit growth is fourteen per cent, mean NPA growth is forty per cent, covariance of X and Y is sixty, standard deviation of X is five, standard deviation of Y is fifteen, and the sum of squared errors around the Y on X line is nine hundred seventy-two.

A19 · N098
OLD: First, Mukul wants the working equation linking credit growth to non-performing asset growth so he can stress-test next year's targets: using covariance sixty, standard deviation of X five, mean X fourteen, and mean Y forty, find the regression line of Y on X, pausing the video if you need longer.
NEW: First, Mukul wants the working equation linking credit growth to NPA growth so he can stress-test next year's targets: using covariance sixty, standard deviation of X five, mean X fourteen, and mean Y forty, find the regression line of Y on X, pausing the video if you need longer.

A19 · N100
OLD: Multiply two point four zero by mean credit growth fourteen to get thirty-three point six zero, and subtract that from mean non-performing asset growth forty to get an intercept of six point four zero, so the line is predicted Y equals six point four zero plus two point four zero X.
NEW: Multiply two point four zero by mean credit growth fourteen to get thirty-three point six zero, and subtract that from mean NPA growth forty to get an intercept of six point four zero, so the line is predicted Y equals six point four zero plus two point four zero X.

A19 · N102
OLD: Second, Mukul plans eighteen per cent credit growth next year while a zonal circular asks about fifty per cent growth: using the line six point four zero plus two point four zero X, forecast non-performing asset growth at eighteen per cent and decide whether the line holds at fifty per cent.
NEW: Second, Mukul plans eighteen per cent credit growth next year while a zonal circular asks about fifty per cent growth: using the line six point four zero plus two point four zero X, forecast NPA growth at eighteen per cent and decide whether the line holds at fifty per cent.

A19 · N107
OLD: Many pick covariance divided by just one standard deviation and land above one, which is impossible for correlation; a clean plus zero point eight zero tells Tushar's audit note that faster lending and rising non-performing assets move closely together in Jagdalpur.
NEW: Many pick covariance divided by just one standard deviation and land above one, which is impossible for correlation; a clean plus zero point eight zero tells Tushar's audit note that faster lending and rising NPAs move closely together in Jagdalpur.

A19 · N131
OLD: Keep Lucknow's two crossing lines in your notebook. Next time we follow one branch ledger through the calendar.
NEW: Remember that both regression lines cross at the two means. Next class we follow one branch ledger across time in time series.
