Listener: Gemini 1 · Model: not known

### 1. My diary

**Class A18 (Two Columns Side by Side: Scatter Diagrams and Correlation)**
This was a crisp, well-structured class—plotting the dots before touching the calculator, the U-shaped curve trap (`r ≈ 0` despite a strong curved pattern), and keeping `r`, `r²`, `SE(r)`, and `PE` cleanly separated all stuck an hour later. All four calculation routes (deviation method, covariance shortcut, raw totals, and Spearman rank correlation with ties) plus the Amravati case study worked cleanly on a basic calculator. My attention dipped slightly at the textbook-style learning-objectives sentence in N010 and the four numbered "line for your notebook" prompts (N021, N029, N060, N081) that felt a bit scripted. Minor polish points: N098 expands "non-performing asset" in full instead of NPA, N035 reverts to "basic eight-function calculator", N107 skips to N109, and the closing mind map omits the patched `t = r / SE(r)` test from N079a/N084a–c.

### 2. Scores

```csv
class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps
A18,9,8,9,10,9,8
```

### 3. The AI and script test

```csv
class,line,words,what gives it away,better
A18,N010,"By the end of this class, you will be able to read a scatter diagram and compute correlation from raw pairs, totals, covariance, or ranks. You will also explain what the square of correlation really tells you and separate standard error from probable error.","MOOC syllabus-objectives copy that sounds read off a slide","Today we will read scatter diagrams, compute Pearson and Spearman correlation from raw pairs or summary totals, and keep r squared, standard error, and probable error apart."
A18,N035,"on your basic eight-function calculator","Drifts back to 'eight-function calculator' when N043 and N079 say 'basic calculator'","on your basic calculator"
A18,N060,"Carry this third line: share the rank, then add m cubed minus m over twelve.","Part of a mechanical four-part numbered slogan series (N021, N029, N060, N081)","Just remember the tie rule: share the average rank, then add m cubed minus m over twelve."
A18,N089,"The near miss is treating a correlation near zero as proof of zero relationship of any kind","Recycled rubric catchphrase repeated across Module A","The common trap is treating a correlation near zero as proof of no relationship at all"
A18,N098,"overdue non-performing asset percentage","Spelled-out NPA to working bank officers who say NPA every day","overdue NPA percentage"
A18,N111,"Keep squaring r before you speak in percentages, and next time we draw the best-fit line through Lucknow's five dots to forecast next month's deposits.","Familiar closing-mantra template repeated across Module A","Always square r before quoting a percentage explained; next class we draw the best-fit line through Lucknow's five months to forecast deposits."
```

### 4. The same again

- **MOOC learning-objectives opener**: `N010` (`"By the end of this class, you will be able to..."`) repeats the exact same scripted syllabus preview heard in `A17 N009`.
- **Recycled rubric phrase**: `"The near miss is..."` returns in `N089` (previously seen in `A02–A10`, `A12`, `A13`, `A15`).
- **Calculator phrasing drift**: `N035` says `"basic eight-function calculator"` while `N043` and `N079` say `"basic calculator"`.
- **Acronym over-expansion**: `N098` spells out `"non-performing asset"` in full instead of `NPA` (continuing `A03`, `A06`, `A09`, `A10`, `A14–A17`).
- **Late patches missing from the closing mind map**: Like `A07`, `A13`, `A14`, `A16`, and `A17`, the patched `t = r / SE(r)` significance test (`N079a`, `N084a–c`) and sample vs population covariance (`N049a–b`) do not appear in the closing mind map (`N107`).

### 5. Trust

- **Every calculation verified and 100% accurate**:
  - Homework check (N003–N005): `[38L, 46L] -> mean = 42L, ME = 4L`.
  - Worked Pearson (N031–N038): `sum dx^2 = 40, sum dy^2 = 198, sum dx*dy = 88`; `sqrt(7920) = 88.9944`, `r = 88/88.9944 = +0.9888`, `r^2 = 0.9778` (using unrounded `r`).
  - Practice Pearson (N039–N043): `X = 1..5, Y = 10, 9, 6, 4, 1`; `sum dx^2 = 10, sum dy^2 = 54, sum dx*dy = -23`; `sqrt(540) = 23.2379`, `r = -0.9898`.
  - Covariance shortcuts (N046–N049d): `18/(5*4.5) = +0.80`; `-12.6/(3.5*6) = -0.60`; population cov `88/5 = 17.6`, sample cov `88/4 = 22`; reverse `0.6*5*4 = 12`.
  - Raw totals (N051–N054): `(5*134 - 20*30) / sqrt((5*90 - 400)*(5*200 - 900)) = 70 / sqrt(5000) = 70/70.7107 = +0.9899`.
  - Spearman (N058–N067): untied `1 - 24/120 = +0.80`; worked tie `1 - 6*(2.5+0.5)/120 = +0.85`; practice tie `sum d^2 = 7.5`, `+0.5 = 8`, `1 - 48/120 = +0.60`.
  - `SE(r)`, `t`, and `PE` (N077–N084c): `n=52, r=0.80 -> SE = sqrt(0.36/50) = 0.0849, t = 9.42, PE = 0.6745*0.36/sqrt(52) = 0.0337, 6*PE = 0.2020`; `n=38, r=-0.60 -> r^2 = 0.36, SE = sqrt(0.64/36) = 0.1333`; `n=18, r=0.6 -> SE = 0.2, t = 3 > 2.12`.
  - Amravati Case Study (N087–N104): Q3 `(670 - 750) / sqrt(50*200) = -80/100 = -0.80`; Q4 `(-0.90)^2 = 0.81` (`81%` explained, `19%` unexplained); Q5 `n=25, r=0.60 -> PE = 0.6745*0.64/5 = 0.0863, 6*PE = 0.5180 < 0.60` (significant).
- **Good precision**: Qualifying `r ± 1.96 SE(r)` in `N084d` as a `"rough"` 95% confidence interval is honest and accurate.
- **Minor script hygiene note**: Line numbering skips `N108` (`N107` jumps to `N109`).

### 6. From class to class

- `A17 -> A18`: Seamless handoff—`A18` solves `A17`'s exact homework (`[38L, 46L] -> 42L, ME 4L`) before moving cleanly from single-variable intervals to two-variable correlation.
- `A18 -> A19`: Natural bridge—`N109` sets a quick `r^2` homework (`r = -0.70 -> 49%` explained, `51%` unexplained) and `N110` uses Kalpana's follow-up request to tee up linear regression on the exact same Lucknow dataset.

### 7. Fixes

A18 · N010
OLD: By the end of this class, you will be able to read a scatter diagram and compute correlation from raw pairs, totals, covariance, or ranks. You will also explain what the square of correlation really tells you and separate standard error from probable error.
NEW: Today we will read scatter diagrams, compute Pearson and Spearman correlation from raw pairs or summary totals, and keep r squared, standard error, and probable error cleanly apart.

A18 · N035
OLD: Now run those three totals on your basic eight-function calculator, one step per line. Forty times one hundred and ninety-eight equals seven thousand nine hundred twenty.
NEW: Now run those three totals on your basic calculator, one step per line. Forty times one hundred and ninety-eight equals seven thousand nine hundred twenty.

A18 · N060
OLD: Now a twist: what if two sub-branches get the same score and tie for second place? Two rules fire together. First, give both tied items the average of the ranks they share — second and third average to two point five, and the next item jumps to rank four. Second, add a tie adjustment of m cubed minus m divided by twelve to the sum of d squared, where m is the number of tied items in that group. Carry this third line: share the rank, then add m cubed minus m over twelve.
NEW: Now a twist: what if two sub-branches get the same score and tie for second place? Two rules apply together. First, give both tied items the average of the ranks they share — second and third average to two point five, and the next item jumps to rank four. Second, add a tie adjustment of m cubed minus m divided by twelve to the sum of d squared, where m is the number of tied items in that group. Share the rank, then add m cubed minus m over twelve.

A18 · N089
OLD: The near miss is treating a correlation near zero as proof of zero relationship of any kind — always check the scatter diagram for curvature before dismissing a link.
NEW: The trap here is treating a correlation near zero as proof of no relationship of any kind — always check the scatter diagram for curvature before dismissing a link.

A18 · N098
OLD: Question four. In Wainganga Bank's credit-monitoring review, the correlation between weekly borrower visits and overdue non-performing asset percentage is minus zero point nine zero. Kiran makes two claims: first, that ninety per cent of the variation in overdue percentage is explained by borrower visits; second, that sending officers on more visits automatically causes overdues to drop. What is wrong with each claim, and what is the true explained percentage?
NEW: Question four. In Wainganga Bank's credit-monitoring review, the correlation between weekly borrower visits and overdue NPA percentage is minus zero point nine zero. Kiran makes two claims: first, that ninety per cent of the variation in overdue percentage is explained by borrower visits; second, that sending officers on more visits automatically causes overdues to drop. What is wrong with each claim, and what is the true explained percentage?

A18 · N111
OLD: Keep squaring r before you speak in percentages, and next time we draw the best-fit line through Lucknow's five dots to forecast next month's deposits.
NEW: Always square r before quoting a percentage explained, and next class we draw the best-fit line through Lucknow's five months to forecast deposits.
