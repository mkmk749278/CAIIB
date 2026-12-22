# A18 · "Two Columns Side by Side: Scatter Diagrams and Correlation" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (23 Dec 2026)** · Gemini 3 draft following ABM_SCRIPT_RULES.md + model_script_A02.md + A_status.md + gemini_ABM_PLAN_A_r1_part3.md §A18

- Plan: gemini_ABM_PLAN_A_r1_part3.md §A18 + A_status.md (wins over plan: teach Standard Error of r as √((1 − r²) ÷ (n − 2)) and keep Probable Error 0.6745 × (1 − r²) ÷ √n apart as a second, older measure on one card; include r straight from given totals and covariance/standard deviations) + bank.csv A4.1–A4.2 (and cross-tagged correlation rows). Course order: A17 → A18 → A19.

- Syllabus: A4.1 (Scatter Diagrams — plotting paired (x, y) observations to inspect direction, strength, straight-line versus curved pattern, horizontal no-link pattern, and outliers before calculating correlation), A4.2 (Correlation — Karl Pearson product-moment correlation r from deviations, raw totals, and covariance over standard deviations; strict bounds −1 ≤ r ≤ +1; scale/origin invariance and symmetry; correlation does not prove causation; Spearman rank correlation ρ without ties and with ties using average ranks plus (m³ − m)/12 tie adjustment; Coefficient of Determination r² and unexplained variation 1 − r²; Standard Error of r = √((1 − r²) ÷ (n − 2)) kept distinct from Probable Error PE = 0.6745 × (1 − r²) ÷ √n and the 6 × PE significance rule).

- Facts & Proof: from_gemini_ABM_SCRIPT_A18_r1_part2.md, rows cited as [F1]–[F9]. Sums: all 10 numerical problems verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · Scatter Diagrams & Correlation (OpenStax Introductory Statistics 2e §12.2 & §12.4 · OpenStax Introductory Statistics §12.3 · UVA Library StatLab Correlation Guide · Richland Statistics Ch. 11) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Gomti Bank, Lucknow branch (illustrative), picking up directly from the two-column question previewed at the end of A17. Regional Credit Head Kalpana sends five months of local marketing spend and new retail deposits to Branch Manager Alka, asking whether higher local marketing spend actually moves with higher deposits and how strongly. Credit Officer Dheeraj plots the scatter diagram and works through Pearson correlation, raw-totals shortcuts, covariance ratios, Spearman ranks, coefficient of determination, standard error, and probable error, while Field Officer Farooq brings branch service rankings and field context. Practice case near the end uses fresh faces at Wainganga Bank's Amravati branch: Rohini (Regional Analyst), Uday (Operations Lead), and Kishore (Credit Officer). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Reading r = 0.80 as 80% explained variation instead of squaring it to r² = 64%, leaving 36% unexplained (N069–N073); (b) Accepting an impossible correlation outside −1 to +1, such as r = 1.12 or r = 1.20 (N027, N047, N093–N095); (c) Thinking r = 0 means no relationship of any kind, when a curved U-shaped scatter pattern can have r near zero despite a strong link (N019–N020, N089–N091); (d) Skipping the (m³ − m)/12 tie adjustment in Spearman rank correlation when two or more items share an average rank (N057–N066); (e) Mixing up Standard Error of r = √((1 − r²) ÷ (n − 2)) with the older Probable Error PE = 0.6745 × (1 − r²) ÷ √n (N074–N084).

- Memory hooks (4, all original to this lesson): (1) "Plot the dots before you press a key — a tight U still scores near zero" (N021); (2) "Correlation stays inside minus one and plus one, and correlation never proves cause" (N029); (3) "Share the rank, then add m cubed minus m over twelve" (N060); (4) "Square r for the share explained; divide by n minus two under the root for standard error, and by root n with zero point six seven four five for probable error" (N081).

- Holds: single-item checks 5 s; two-part checks 7 s; 1–3 step sums 10 s; multi-step board sums 15 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (ABM, NPA, SE, PE); every short form expanded on first spoken use. Numbers and years written in words in every spoken line (zero spoken digits).

- Not in this video: fitting the least-squares regression line y = a + bx, regression slopes b_yx and b_xy, and standard error of estimate (taught next class, A19).

- Length: ~4,730 spoken words, 111 lines, ~34 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_A18_r1_part2.md) accompanies this script with the verified Facts table, full bank.csv coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

## Warm-up

N001 · Settle in beside Alka's desk at Lucknow; today two columns sit side by side on the ledger, and we find out whether they truly move together.

> 1 S: title card "Scatter Diagrams and Correlation" · Gomti Bank, Lucknow branch · Opening note: "CAIIB Advanced Bank Management · Module A · Scatter Diagrams & Correlation (OpenStax Introductory Statistics 2e §12.2 & §12.4 · §12.3 · UVA StatLab · Richland Ch. 11) · May / June 2027"

N002 · Before we open today's sheet, let us clear the homework from last time on confidence intervals.

> 1 C: homework check "95% CI for average branch deposit = [₹38 lakh, ₹46 lakh] → Find x̄ and E"

N003 · A ninety-five percent confidence interval for average branch deposit ran from thirty-eight lakh rupees to forty-six lakh rupees. What were the sample mean and the margin of error? Take a moment and work out both numbers.

> 1 N: "38, 46 → x̄ = ? · E = ?" · H: 7 s

N004 · The sample mean sits right in the middle of the interval: add thirty-eight and forty-six to get eighty-four, divide by two, and you get forty-two lakh rupees.

> 1 N: "(38 + 46) ÷ 2 = 84 ÷ 2 = ₹42 lakh"

N005 · The margin of error is half the width: subtract thirty-eight from forty-six to get eight, divide by two, and you get four lakh rupees. Forty-two plus or minus four gives you thirty-eight to forty-six.

> 1 N: "(46 − 38) ÷ 2 = 8 ÷ 2 = ₹4 lakh · 42 ± 4 = [38, 46]"

N006 · Now turn to the fresh envelope on Alka's desk at Gomti Bank's Lucknow branch. Regional Credit Head Kalpana has sent over five months of numbers from the branch.

> 1 S: Lucknow branch desk — Alka opens Kalpana's two-column sheet beside Dheeraj and Farooq

N007 · One column shows what Lucknow spent each month on local marketing, in lakh rupees. The second column shows new retail deposits brought in that same month, in crore rupees.

> 1 C: 2-column Lucknow table "Month 1–5 · Marketing Spend X (₹ lakh): 2, 4, 6, 8, 10 · New Deposits Y (₹ crore): 10, 13, 18, 21, 28"

N008 · Dheeraj glances down the two columns and says, branches that spend more on local marketing seem to bring in more deposits — is that really true, and how strongly do the two move together?

> 1 S: Dheeraj pointing across the two columns "Strong link, or just coincidence?"

N009 · Alka smiles and says, before we promise Kalpana a forecasting formula next week, we have to measure the link cleanly and make sure we are not fooling ourselves.

> 1 C: today's goal "Read a scatter diagram · Compute Pearson r (pairs, totals, covariance) & Spearman ρ (with and without ties) · Interpret r² · Separate SE(r) from PE"

N010 · By the end of this class, you will be able to read a scatter diagram, compute correlation from raw pairs, totals, covariance, and ranks, explain what the square of correlation really tells you, and separate standard error from probable error.

> 1 C: hold goal banner

## Reading a scatter diagram

N011 · Before Dheeraj touches a single calculator key, Alka hands him a sheet of graph paper. Always look at the dots first.

> 1 C: heading "1 · Reading a Scatter Diagram"

N012 · Put the first variable, called X, along the horizontal axis — here, monthly marketing spend. Put the second variable, called Y, up the vertical axis — here, new retail deposits.

> 1 V: empty Cartesian axes — horizontal axis "Marketing Spend X (₹ lakh)", vertical axis "New Deposits Y (₹ crore)"

N013 · Every month becomes one single dot on the page, placed where its X value meets its Y value. Five months give five dots. That picture of paired dots is a scatter diagram.

> 1 V: plot Lucknow's 5 points (2,10), (4,13), (6,18), (8,21), (10,28) rising tightly from bottom left to top right

N014 · A scatter diagram tells you four things at a glance, before you do any arithmetic at all.

> 1 C: 4 checks "1. Direction · 2. Strength · 3. Shape (straight vs curved) · 4. Outliers"

N015 · First, direction. When the dots climb from bottom left to top right — high X paired with high Y, low X paired with low Y — the link is positive. When the dots fall from top left to bottom right — high X paired with low Y — the link is negative.

> 1 V: 2 mini panels side by side — upward band "Positive (+)" vs downward band "Negative (−)"

N016 · Second, strength. If the dots hug a narrow imaginary straight line, the linear link is strong. If the dots spread into a wide, loose cloud, the linear link is weak.

> 1 V: tight band "Strong" vs loose cloud "Weak"

N017 · Watch one neat edge case here: if all the dots lie perfectly on a flat horizontal line, Y never changes at all as X moves, so that flat line actually shows no relationship.

> 1 V: flat horizontal line of dots labelled "Horizontal line = no relationship"

N018 · Third, shape — straight line versus curve. This is where rushing straight to a formula trips people up.

> 1 V: 5-panel scatter strip — r = +1 straight line · r ≈ +0.85 tight upward band · r = 0 random cloud · r = 0 clean U-shaped curve · r = −0.95 tight downward band

N019 · Picture a clean U-shaped curve of dots: Y starts high, drops smoothly to a bottom in the middle, and rises smoothly back up on the right. There is a clear, strong pattern between X and Y, yet a straight-line correlation score comes out near zero because the left half falls while the right half climbs.

> 1 V: highlight the U-shaped panel "Strong curved link, yet straight-line r ≈ 0"

N020 · Fourth, outliers. One stray dot sitting far away from the main cluster can drag a straight-line correlation score sharply up or down. Spotting it on the scatter diagram warns you before you trust the number.

> 1 V: cluster with one distant red outlier dot highlighted

N021 · Keep this first line in your notebook: plot the dots before you press a key — a tight U still scores near zero.

> 1 C: memory hook 1 "Plot the dots before you press a key — a tight U still scores near zero"

N022 · Quick check before we bring in numbers. Suppose Farooq plots customer wait time on the vertical axis against the number of open teller counters on the horizontal axis, and the dots fall in a tight narrow band from top left to bottom right. What direction and what strength does that scatter diagram show?

> 1 N: "Tight band falling top-left to bottom-right → Direction? Strength?" · H: 5 s

N023 · Strong negative linear link. As open counters go up, wait time drops steadily, and because the dots sit tightly along a straight downward band, the link is strong.

> 1 C: check answer "Strong negative linear relationship"

## Pearson correlation from five pairs

N024 · Lucknow's five dots climb in a tight upward band, so a straight line makes sense. Now Dheeraj wants one number that captures both direction and strength.

> 1 C: heading "2 · Pearson Correlation Coefficient (r)"

N025 · That number is Pearson correlation, also called the product-moment correlation coefficient, written with a lowercase letter r.

> 1 C: label "Pearson correlation coefficient = r"

N026 · Before we calculate r, anchor four ironclad rules that show up again and again in exam questions.

> 1 C: 4 properties of r "1. −1 ≤ r ≤ +1 · 2. Unitless & scale-invariant · 3. Symmetric (r_xy = r_yx) · 4. Does not prove causation"

N027 · Rule one: r always stays between minus one and plus one, inclusive. Plus one means every dot sits on a rising straight line. Minus one means every dot sits on a falling straight line. Zero means no straight-line correlation. Any answer like plus one point two or minus one point zero five is mathematically impossible.

> 1 V: thermometer bar from −1.0 (Perfect Negative) through 0 (No Linear Link) to +1.0 (Perfect Positive) · red X on "+1.20 IMPOSSIBLE"

N028 · Rule two: r has no units and never changes when you shift or rescale the data. Turn rupees into lakh rupees, or add a fixed bonus to every month — r stays identical. Rule three: r is symmetric, so the correlation of X with Y is the exact same number as the correlation of Y with X, and it shares the same plus or minus sign as the slope of the best-fit line.

> 1 C: "Unitless · Unchanged by +/−/×/÷ scale shifts · r_xy = r_yx · Same sign as slope b"

N029 · Rule four: correlation does not prove causation. Even if marketing spend and deposits move together tightly, a third factor — like a festive season or a new residential township opening near the branch — could be pushing both up at the same time. Carry this second line with you: correlation stays inside minus one and plus one, and correlation never proves cause.

> 1 C: memory hook 2 "Correlation stays inside minus one and plus one, and correlation never proves cause"

N030 · Now let us compute r for Lucknow's five months using the deviation method, which is the cleanest way when the means are neat whole numbers. The five pairs stand on the board.

> 1 C: Lucknow 5-pair table on board — X (Marketing ₹ lakh): 2, 4, 6, 8, 10 · Y (Deposits ₹ crore): 10, 13, 18, 21, 28

N031 · First, find the two means. The five marketing spends — two, four, six, eight, ten — add up to thirty; divide by five and the mean of X is six. The five deposit figures — ten, thirteen, eighteen, twenty-one, twenty-eight — add up to ninety; divide by five and the mean of Y is eighteen.

> 1 N: "x̄ = 30 ÷ 5 = 6 · ȳ = 90 ÷ 5 = 18"

N032 · Second, subtract each mean from its column to get the deviations, called dx and dy. Subtracting six from X gives minus four, minus two, zero, plus two, plus four. Subtracting eighteen from Y gives minus eight, minus five, zero, plus three, plus ten.

> 1 C: add columns dx = [−4, −2, 0, +2, +4] · dy = [−8, −5, 0, +3, +10]

N033 · Third, build three totals: the sum of squared dx, the sum of squared dy, and the sum of dx times dy.

> 1 C: formula "r = Σ(dx · dy) ÷ √(Σdx² × Σdy²)"

N034 · Square each dx: sixteen, four, zero, four, sixteen — they add up to forty. Square each dy: sixty-four, twenty-five, zero, nine, one hundred — they add up to one hundred ninety-eight. Multiply each pair of dx and dy: thirty-two, ten, zero, six, forty — they add up to eighty-eight.

> 1 N: "Σdx² = 40 · Σdy² = 198 · Σ(dx·dy) = 88"

N035 · Now run those three totals on your basic eight-function calculator, one step per line. Forty times one hundred ninety-eight equals seven thousand nine hundred twenty.

> 1 N: "40 × 198 = 7,920"

N036 · Press the square root key once. You get eighty-eight point nine nine four four.

> 1 N: "√ 7,920 = 88.9944"

N037 · Now divide the top total by that denominator: eighty-eight divided by eighty-eight point nine nine four four equals zero point nine eight eight eight.

> 1 N: "88 ÷ 88.9944 = +0.9888"

N038 · Plus zero point nine eight eight eight! Dheeraj tells Alka, Lucknow's five months show a very strong positive linear correlation between local marketing spend and new deposits.

> 1 C: result "Lucknow 5 months: r = +0.9888 (very strong positive linear correlation)"

N039 · Your turn on the board. Five nearby branches track monthly staff training hours, X, against monthly customer complaints, Y. The five pairs stand on the board: X is one, two, three, four, five; Y is ten, nine, six, four, one. Work out Pearson r using the deviation method. Because this takes more than three calculator steps, pause the video if you want extra time.

> 1 C: learner sum on board "X (Training hrs): 1, 2, 3, 4, 5 · Y (Complaints): 10, 9, 6, 4, 1 · Find Pearson r" · H: 15 s

N040 · Let us walk through it step by step. The mean of X is fifteen divided by five, which is three. The mean of Y is thirty divided by five, which is six.

> 1 N: "x̄ = 15 ÷ 5 = 3 · ȳ = 30 ÷ 5 = 6"

N041 · Subtract the means: dx is minus two, minus one, zero, plus one, plus two; dy is plus four, plus three, zero, minus two, minus five. Notice how the signs point in opposite directions — expect a negative r.

> 1 C: "dx = [−2, −1, 0, +1, +2] · dy = [+4, +3, 0, −2, −5]"

N042 · Now total the three columns. Sum of squared dx is four plus one plus zero plus one plus four, which equals ten. Sum of squared dy is sixteen plus nine plus zero plus four plus twenty-five, which equals fifty-four. Sum of dx times dy is minus eight, minus three, zero, minus two, minus ten, which equals minus twenty-three.

> 1 N: "Σdx² = 10 · Σdy² = 54 · Σ(dx·dy) = −23"

N043 · On the basic calculator: ten times fifty-four equals five hundred forty. Press the square root key to get twenty-three point two three seven nine. Divide minus twenty-three by twenty-three point two three seven nine — you get minus zero point nine eight nine eight. Very strong negative linear correlation: more training hours went hand in hand with fewer complaints.

> 1 N: "10 × 54 = 540 → √ = 23.2379 → −23 ÷ 23.2379 = −0.9898"

## Correlation from given totals and covariance

N044 · In past exams, you will not always be handed raw pairs. Very often the question gives you summary numbers straight away — either covariance and two standard deviations, or raw column totals. Let us nail both shortcuts.

> 1 C: heading "3 · Correlation from Covariance & Given Totals"

N045 · Shortcut one: when you are given covariance of X and Y, standard deviation of X, and standard deviation of Y, Pearson r is simply covariance divided by the product of the two standard deviations.

> 1 C: formula "r = Cov(X, Y) ÷ (SD_X × SD_Y)"

N046 · Watch how fast it runs. Suppose a credit report gives covariance equal to eighteen, standard deviation of X equal to five, and standard deviation of Y equal to four point five. Multiply five by four point five to get twenty-two point five. Divide eighteen by twenty-two point five — you get plus zero point eight zero.

> 1 N: "5 × 4.5 = 22.5 · 18 ÷ 22.5 = +0.80"

N047 · And remember our boundary check: if covariance ever came out larger than the product of the two standard deviations — say twenty-four over twenty giving one point two zero — stop right there. That number is impossible because r can never cross plus one or minus one.

> 1 C: warning "If |Cov(X, Y)| > SD_X × SD_Y → impossible (|r| cannot exceed 1)"

N048 · Your turn by ear — just three numbers. Covariance of X and Y is minus twelve point six, standard deviation of X is three point five, and standard deviation of Y is six. Compute Pearson r.

> 1 N: "Cov = −12.6 · SD_X = 3.5 · SD_Y = 6 → r = ?" · H: 10 s

N049 · Multiply three point five by six to get twenty-one. Divide minus twelve point six by twenty-one — you get minus zero point six zero. Moderate-to-strong negative correlation, clean and exact.

> 1 N: "3.5 × 6 = 21 · −12.6 ÷ 21 = −0.60"

N050 · Now shortcut two: when the question gives you raw totals straight away — n, sum of X, sum of Y, sum of X squared, sum of Y squared, and sum of X times Y. You do not need to find means or deviations at all.

> 1 C: raw-totals formula "r = [ n·ΣXY − (ΣX)(ΣY) ] ÷ √( [ n·ΣX² − (ΣX)² ] × [ n·ΣY² − (ΣY)² ] )"

N051 · Look at the six given numbers on the board: n equals five, sum of X is twenty, sum of Y is thirty, sum of X squared is ninety, sum of Y squared is two hundred, and sum of X times Y is one hundred thirty-four.

> 1 C: totals sum on board "n = 5 · ΣX = 20 · ΣY = 30 · ΣX² = 90 · ΣY² = 200 · ΣXY = 134"

N052 · Work the top first: five times one hundred thirty-four is six hundred seventy. Subtract twenty times thirty, which is six hundred. Six hundred seventy minus six hundred gives seventy.

> 1 N: "Numerator = 5(134) − (20)(30) = 670 − 600 = 70"

N053 · Now work the two pieces inside the square root. First piece: five times ninety is four hundred fifty; subtract twenty squared, which is four hundred; you get fifty. Second piece: five times two hundred is one thousand; subtract thirty squared, which is nine hundred; you get one hundred.

> 1 N: "X-piece = 5(90) − 20² = 450 − 400 = 50 · Y-piece = 5(200) − 30² = 1,000 − 900 = 100"

N054 · Multiply the two pieces: fifty times one hundred equals five thousand. Press the square root key to get seventy point seven one zero seven. Divide seventy by seventy point seven one zero seven — you get plus zero point nine eight nine nine.

> 1 N: "50 × 100 = 5,000 → √ = 70.7107 → 70 ÷ 70.7107 = +0.9899"

## Spearman rank correlation

N055 · Sometimes a bank does not have rupee figures — it only has rankings. Farooq walks in from his field visit with a ranking of five sub-branches from first to fifth on customer service, and a second ranking of the same five sub-branches on deposit growth.

> 1 C: heading "4 · Spearman Rank Correlation (ρ)"

N056 · For ranked data — or for curved relationships that still move steadily in one direction — we use Spearman rank correlation, written with the Greek letter rho. Like Pearson r, rho always stays between minus one and plus one.

> 1 C: formula (no ties) "ρ = 1 − [ 6 · Σd² ÷ (n · (n² − 1)) ] · where d = R_x − R_y"

N057 · Let us name the two symbols clearly before we calculate: n is the number of paired items, and d is the difference between the two ranks for each item, rank of X minus rank of Y. As a quick sanity check, the sum of d always equals zero.

> 1 C: Lucknow 5 sub-branches on board "R_x (Service): 1, 2, 3, 4, 5 · R_y (Deposits): 1, 3, 2, 5, 4"

N058 · Look at the five sub-branches on the board: service ranks are one, two, three, four, five; deposit-growth ranks are one, three, two, five, four. Subtracting rank of Y from rank of X gives d equal to zero, minus one, plus one, minus one, plus one. Notice they add up to zero.

> 1 N: "d = [0, −1, +1, −1, +1] · Σd = 0 · d² = [0, 1, 1, 1, 1] → Σd² = 4"

N059 · Square each d and add them up: zero plus one plus one plus one plus one equals four. Now plug into the formula: six times four equals twenty-four. On the bottom, n is five, and n squared minus one is twenty-five minus one, which is twenty-four; five times twenty-four equals one hundred twenty. Divide twenty-four by one hundred twenty to get zero point two zero. Subtract from one: one minus zero point two zero equals plus zero point eight zero.

> 1 N: "6 × 4 = 24 · 5 × (25 − 1) = 120 · 24 ÷ 120 = 0.20 · ρ = 1 − 0.20 = +0.80"

N060 · Now comes the exam twist: what if two sub-branches get the exact same score and tie for second place? Two rules fire together. First, give both tied items the average of the ranks they share — second and third average to two point five, and the next item jumps to rank four. Second, add a tie adjustment of m cubed minus m divided by twelve to the sum of d squared, where m is the number of tied items in that group. Carry this third line: share the rank, then add m cubed minus m over twelve.

> 1 C: memory hook 3 "Share the rank, then add (m³ − m) ÷ 12 · For m = 2 → 0.5 · For m = 3 → 2"

N061 · Memorise the two numbers you will meet most often: when two items tie, m is two, so two cubed minus two is six, divided by twelve gives zero point five. When three items tie, m is three, so twenty-seven minus three is twenty-four, divided by twelve gives two. Add one adjustment for every tied group across both columns.

> 1 C: tied-rank formula "ρ = 1 − [ 6 · (Σd² + Σ(m³ − m)/12) ÷ (n · (n² − 1)) ]"

N062 · Let us work one tie on the board. Suppose our second and third sub-branches tie in service, so rank of X is one, two point five, two point five, four, five, while rank of Y stays one, two, three, five, four.

> 1 C: tied example on board "R_x: 1, 2.5, 2.5, 4, 5 · R_y: 1, 2, 3, 5, 4 · m = 2 (one pair tied)"

N063 · Subtract rank of Y from rank of X: d is zero, plus zero point five, minus zero point five, minus one, plus one. Square each d: zero, zero point two five, zero point two five, one, one — the sum of d squared is two point five.

> 1 N: "d = [0, +0.5, −0.5, −1, +1] → Σd² = 2.5"

N064 · Now add the tie adjustment for that one tied pair: zero point five. Two point five plus zero point five equals three. Multiply by six to get eighteen. Divide eighteen by one hundred twenty to get zero point one five. Subtract from one — rho equals plus zero point eight five.

> 1 N: "2.5 + 0.5 = 3 · 6 × 3 = 18 · 18 ÷ 120 = 0.15 · ρ = 1 − 0.15 = +0.85"

N065 · Your turn on the board. Five loan officers are ranked on audit quality and recovery speed, with one tied pair in the first column, so m equals two. The five rank pairs stand on the board: rank of X is one, two point five, two point five, four, five; rank of Y is one, four, two, five, three. Compute Spearman rho with the tie adjustment. Pause the video if you need a few extra moments.

> 1 C: learner sum on board "n = 5 · R_x: 1, 2.5, 2.5, 4, 5 · R_y: 1, 4, 2, 5, 3 · Find Spearman ρ (with tie)" · H: 15 s

N066 · Let us check each line. Subtracting rank of Y from rank of X gives d equal to zero, minus one point five, plus zero point five, minus one, plus two. Squaring each gives zero, two point two five, zero point two five, one, four — sum of d squared equals seven point five.

> 1 N: "d = [0, −1.5, +0.5, −1, +2] → Σd² = 7.5"

N067 · Add the tie adjustment of zero point five for the tied pair: seven point five plus zero point five equals eight. Multiply six by eight to get forty-eight. Divide forty-eight by one hundred twenty to get zero point four zero. Subtract from one: Spearman rho equals plus zero point six zero.

> 1 N: "7.5 + 0.5 = 8 · 6 × 8 = 48 · 48 ÷ 120 = 0.40 · ρ = 1 − 0.40 = +0.60"

## Coefficient of determination, standard error, and probable error

N068 · Back at Alka's desk, Dheeraj looks at a study where r equals zero point eight zero and starts to write, marketing explains eighty percent of deposit growth. Alka catches his pen right away.

> 1 C: heading "5 · Coefficient of Determination (r²), Standard Error & Probable Error"

N069 · Never read r itself as a percentage explained. To find how much of the variation in Y is linearly explained by X, you must square r. That square, written as r squared, is the coefficient of determination.

> 1 C: formula "Coefficient of Determination = r² (explained) · Unexplained = 1 − r²"

N070 · When r equals zero point eight zero, square it: zero point eight zero times zero point eight zero equals zero point six four. So sixty-four percent of the variation in Y is linearly explained by X, and the remaining thirty-six percent — one minus r squared — stays unexplained.

> 1 N: "r = 0.80 → r² = 0.64 (64% explained) · 1 − r² = 0.36 (36% unexplained)"

N071 · Notice one more neat fact: if r were minus zero point eight zero, squaring it still gives plus zero point six four. The coefficient of determination is always between zero and one, never negative.

> 1 C: "r = −0.80 → (−0.80)² = +0.64 (64% explained) · 0 ≤ r² ≤ 1"

N072 · And for Lucknow's own five-month result of zero point nine eight eight eight, squaring it gives zero point nine seven seven eight — ninety-seven point seven eight percent of the variation in new deposits is linearly explained by marketing spend, leaving two point two two percent unexplained.

> 1 N: "0.9888² = 0.9778 (97.78% explained · 2.22% unexplained)"

N073 · Now comes a pair of measures that past exams test closely — and that many candidates accidentally mix up: the standard error of r, written as SE of r, and the probable error, written as PE. Keep them firmly apart on two halves of one card.

> 1 C: split comparison card — Left: "Standard Error: SE(r) = √( (1 − r²) ÷ (n − 2) )" · Right: "Probable Error (older): PE = 0.6745 × (1 − r²) ÷ √n · Significant if |r| > 6 × PE"

N074 · On the left side: the standard error of r. Take one minus r squared, divide by n minus two, and take the square root of that whole fraction. This is the standard error used when testing whether a sample correlation is significantly different from zero with n minus two degrees of freedom.

> 1 C: highlight left half "SE(r) = √( (1 − r²) ÷ (n − 2) ) · df = n − 2"

N075 · On the right side: probable error, an older classical measure still asked in Indian banking exams. Multiply zero point six seven four five by one minus r squared, and divide by the square root of n. Notice two sharp differences: probable error uses zero point six seven four five, and only n sits inside the square root — one minus r squared stays outside the root.

> 1 C: highlight right half "PE = 0.6745 × (1 − r²) ÷ √n · Limits: r ± PE · Significant if |r| > 6 × PE"

N076 · Under the classic probable error rule, if the absolute value of r is greater than six times the probable error, the correlation is treated as significant; if it is less than the probable error, there is no real evidence of correlation.

> 1 C: rule check "|r| > 6 × PE → significant · |r| < PE → no evidence of correlation"

N077 · Let us work both measures side by side on one clean example: Kalpana runs a study across fifty-two branches, so n equals fifty-two, and gets r equal to zero point eight zero.

> 1 C: worked example "n = 52 · r = 0.80 → Find SE(r), PE, and 6 × PE"

N078 · First, find one minus r squared: zero point eight zero squared is zero point six four; one minus zero point six four equals zero point three six.

> 1 N: "1 − r² = 1 − 0.64 = 0.36"

N079 · For the standard error of r: n minus two is fifty-two minus two, which equals fifty. On the basic calculator, zero point three six divided by fifty equals zero point zero zero seven two. Press the square root key — you get zero point zero eight four nine.

> 1 N: "0.36 ÷ 50 = 0.0072 → √ = 0.0849 · SE(r) = 0.0849"

N080 · Now for the probable error: first find the square root of fifty-two — press fifty-two and square root to get seven point two one one one. Multiply zero point six seven four five by zero point three six to get zero point two four two eight. Divide zero point two four two eight by seven point two one one one — probable error equals zero point zero three three seven. Multiply by six to get zero point two zero two zero. Since zero point eight zero is far above zero point two zero two zero, the correlation is highly significant.

> 1 N: "√52 = 7.2111 · 0.6745 × 0.36 = 0.2428 · 0.2428 ÷ 7.2111 = 0.0337 · 6 × PE = 0.2020 < 0.80"

N081 · Carry this fourth line with you: square r for the share explained; divide by n minus two under the root for standard error, and by root n with zero point six seven four five for probable error.

> 1 C: memory hook 4 "Square r for explained share · √((1 − r²) ÷ (n − 2)) for SE(r) · 0.6745 × (1 − r²) ÷ √n for PE"

N082 · Your turn by ear — just two numbers to plug in. Across thirty-eight branches, n equals thirty-eight, a regional analyst finds Pearson r equal to minus zero point six zero. Work out the coefficient of determination r squared, and the standard error SE of r.

> 1 N: "n = 38 · r = −0.60 → Find r² and SE(r)" · H: 10 s

N083 · First, r squared: minus zero point six zero times minus zero point six zero equals plus zero point three six, so thirty-six percent of the variation is linearly explained, leaving zero point six four unexplained.

> 1 N: "r² = (−0.60)² = 0.36 (36%) · 1 − r² = 0.64"

N084 · Second, the standard error: n minus two is thirty-eight minus two, which equals thirty-six. Divide zero point six four by thirty-six to get zero point zero one seven eight. Press the square root key — you get zero point one three three three.

> 1 N: "0.64 ÷ 36 = 0.017778 → √ = 0.1333 · SE(r) = 0.1333"

## Practice case

N085 · Time to step out of Lucknow and test every piece on a fresh bank. Travel south to Amravati, at Wainganga Bank's regional office.

> 1 S: Wainganga Bank, Amravati — Rohini (Regional Analyst), Uday (Operations Lead), and Kishore (Credit Officer) reviewing branch audit sheets

N086 · Regional Analyst Rohini is reviewing five quarterly files with Operations Lead Uday and Credit Officer Kishore. Five exam-style questions — let us take them one by one.

> 1 C: case header "Wainganga Bank, Amravati · 5 Questions"

N087 · Question one. Across forty working days, Rohini plots daily branch footfall against teller error rate. The scatter diagram shows a tight U-shaped curve — errors are high when the hall is nearly empty, drop to their lowest at steady midday traffic, and rise again during peak rush — yet Pearson r comes out to plus zero point zero two. Uday says, the numbers settle it, footfall and teller errors have no relationship at all. Is Uday right or wrong, and why?

> 1 C: Q1 "40 days · U-shaped scatter plot · r = +0.02 · Uday: 'No relationship at all' — Right or wrong?" · H: 7 s

N088 · Uday is wrong. There is a clear, strong curved relationship between footfall and teller errors; Pearson r is near zero only because r measures straight-line correlation, and the falling left half of the U cancels the rising right half.

> 1 C: Q1 answer "Wrong — r ≈ 0 means no LINEAR link only; a strong curved (U-shaped) link exists"

N089 · The near miss is treating a correlation near zero as proof of zero relationship of any kind — always check the scatter diagram for curvature before dismissing a link.

> 1 C: near miss note "r = 0 ⇒ no linear link ≠ no link at all"

N090 · Question two. Kishore hands Rohini a credit summary showing covariance of X and Y equal to twenty-eight, standard deviation of X equal to five, and standard deviation of Y equal to five. He divides twenty-eight by twenty-five and writes r equals plus one point one two. What should Rohini tell him?

> 1 N: "Q2 · Cov = 28 · SD_X = 5 · SD_Y = 5 · Kishore writes r = +1.12 → What is wrong?" · H: 5 s

N091 · Rohini must reject the sheet immediately: Pearson r can never exceed plus one or fall below minus one, so plus one point one two is mathematically impossible and points to a data or calculation error in the summary inputs.

> 1 C: Q2 answer "Impossible — r must satisfy −1 ≤ r ≤ +1; check source data or arithmetic"

N092 · Many pick an answer like extra-strong positive correlation when they see a figure just above one — do not fall for it; anything outside minus one to plus one is invalid on sight.

> 1 C: trap note "|r| > 1 is always an error, never 'extra-strong'"

N093 · Question three stands on the board. Across five quarters of Wainganga Bank's gold-loan desk, n equals five, sum of X is fifteen, sum of Y is fifty, sum of X squared is fifty-five, sum of Y squared is five hundred forty, and sum of X times Y is one hundred thirty-four, where X is turnaround time in hours and Y is customer satisfaction score. Compute Pearson r from these totals. Pause the video if you need a few extra moments.

> 1 C: Q3 on board "n = 5 · ΣX = 15 · ΣY = 50 · ΣX² = 55 · ΣY² = 540 · ΣXY = 134 → Find Pearson r" · H: 15 s

N094 · Work the numerator first: five times one hundred thirty-four equals six hundred seventy; subtract fifteen times fifty, which is seven hundred fifty; six hundred seventy minus seven hundred fifty equals minus eighty.

> 1 N: "Numerator = 5(134) − (15)(50) = 670 − 750 = −80"

N095 · Now the two pieces inside the square root. First piece: five times fifty-five is two hundred seventy-five, minus fifteen squared, which is two hundred twenty-five, leaving fifty. Second piece: five times five hundred forty is two thousand seven hundred, minus fifty squared, which is two thousand five hundred, leaving two hundred.

> 1 N: "X-piece = 275 − 225 = 50 · Y-piece = 2,700 − 2,500 = 200"

N096 · Multiply fifty by two hundred to get ten thousand. Press the square root key — an exact one hundred. Divide minus eighty by one hundred — Pearson r equals minus zero point eight zero.

> 1 N: "50 × 200 = 10,000 → √ = 100 · r = −80 ÷ 100 = −0.80"

N097 · Watch out for dropping the minus sign on the numerator and reporting plus zero point eight zero, or forgetting to multiply by n before subtracting the squared sums — both errors flip or break the answer.

> 1 C: Q3 trap note "Keep the minus sign (−80) and multiply ΣX², ΣY², ΣXY by n first"

N098 · Question four. In Wainganga Bank's credit-monitoring review, the correlation between weekly borrower visits and overdue non-performing asset percentage is minus zero point nine zero. Kishore makes two claims: first, that ninety percent of the variation in overdue percentage is explained by borrower visits; second, that sending officers on more visits automatically causes overdues to drop. What is wrong with each claim, and what is the true explained percentage?

> 1 C: Q4 "r = −0.90 (visits vs NPA %) · Claim 1: '90% explained' · Claim 2: 'Visits cause lower NPA' → Correct both" · H: 7 s

N099 · Both claims slip. First, explained variation is r squared, not r: minus zero point nine zero squared is zero point eight one, so eighty-one percent of the variation is linearly explained, leaving nineteen percent unexplained. Second, strong correlation never proves causation by itself — a third factor like stronger local crop prices or tighter initial loan screening could drive both higher visits and lower overdues.

> 1 C: Q4 answer "Explained = r² = 81% (19% unexplained) · Correlation ≠ causation"

N100 · Do not mix up r with r squared when a question asks for percentage of variation explained, and never treat a negative sign on r as a negative r squared — squaring always makes it positive.

> 1 C: Q4 trap note "Never read |r| as % explained; always square r"

N101 · Question five — final check at Amravati. Across twenty-five branches of Wainganga Bank, n equals twenty-five, Rohini finds Pearson r equal to plus zero point six zero. Compute the probable error PE, and state whether this correlation is significant under the six-times-PE rule.

> 1 N: "Q5 · n = 25 · r = +0.60 → Find PE and test |r| > 6 × PE" · H: 10 s

N102 · First find one minus r squared: zero point six zero squared is zero point three six, so one minus zero point three six equals zero point six four. Next find the square root of twenty-five, which is five.

> 1 N: "1 − r² = 1 − 0.36 = 0.64 · √25 = 5"

N103 · Now multiply zero point six seven four five by zero point six four to get zero point four three one seven. Divide by five — probable error equals zero point zero eight six three. Multiply zero point zero eight six three by six to get zero point five one eight zero. Since plus zero point six zero is greater than zero point five one eight zero, yes, the correlation is significant under the six-times-PE rule.

> 1 N: "0.6745 × 0.64 = 0.4317 · 0.4317 ÷ 5 = 0.0863 · 6 × PE = 0.5180 < 0.60 → Significant"

N104 · The common slip here is dividing by twenty-five instead of the square root of twenty-five, or plugging n minus two under the root from the standard error formula — keep probable error on root n with zero point six seven four five.

> 1 C: Q5 trap note "PE divides by √n (= 5), not n (= 25), and stays distinct from SE(r)"

N105 · Five clean answers at Amravati — Rohini signs off the quarterly note, and Uday and Kishore know exactly what r can and cannot promise.

> 1 S: Amravati team closing their audit folder

## Closing

N106 · Before we wrap up, try a quick recall without looking back. Name the four main tools we used today to judge how two columns move together.

> 1 C: blank 4-slot recall card · H: 8 s

N107 · First, the scatter diagram — plot the dots first to spot direction, strength, curves, and outliers. Second, Pearson correlation r — from deviations, raw totals, or covariance over the two standard deviations, always between minus one and plus one. Third, Spearman rank correlation rho — using rank differences, and adding m cubed minus m over twelve whenever ranks tie. Fourth, the coefficient of determination r squared — the share of variation explained, paired with standard error on n minus two under the root and probable error on zero point six seven four five over root n.

> 1 C: reveal all 4 nodes "1. Scatter Diagram" · "2. Pearson r (−1 to +1)" · "3. Spearman ρ (+ tie term)" · "4. r², SE(r) & PE"

N108 · Carry our four pocket lines with you into the exam hall. Plot the dots before you press a key — a tight U still scores near zero. Correlation stays inside minus one and plus one, and correlation never proves cause. Share the rank, then add m cubed minus m over twelve. Square r for the share explained; divide by n minus two under the root for standard error, and by root n with zero point six seven four five for probable error.

> 1 C: 4-hook summary card

N109 · One short homework sum before our next class: if Pearson r equals minus zero point six zero, what is the coefficient of determination r squared, and what percentage of variation in Y remains unexplained by X?

> 1 C: homework card "Given r = −0.60 → Find r² and % unexplained variation in Y"

N110 · Back in Lucknow, Alka sends Kalpana the confirmed correlation of plus zero point nine eight eight eight — and Kalpana's reply lands right away: now that we know marketing spend and deposits move tightly together, give me the exact line to forecast next quarter's deposits.

> 1 S: preview card "Next class: Linear Regression and Standard Error of Estimate"

N111 · Keep squaring r before you speak in percentages, and next time we draw the best-fit line through Lucknow's five dots to forecast next month's deposits.

> 1 S: closing card with Lucknow 5-dot scatter plot + −1 to +1 bar
