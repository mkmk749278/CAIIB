# A20 · "Four Forces in One Ledger: Time Series Components and Trend" · CLASS EDITION (c1, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, then r7, every point fixed · before that: c1.1 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A20_r1.md`), corrected by Claude; every sum checked · blind listening r1: 8 / 8 / 9 / 8.5
- Syllabus: A7.3. Facts with opened sources: `gemini_ABM_SCRIPT_A20_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Mahi Bank, Udaipur: Vikram, Shraddha, Narendar.
- Greeting / goodbye: see greetings.md.

---

## Warm-up

N001 · At Gomti Bank's Lucknow branch, Dheeraj finishes checking last class's regression homework before opening the deposit ledger: given two regression lines with positive slopes zero point eight and zero point five, the correlation coefficient r is the positive square root of zero point eight times zero point five.

> 1 S: Lucknow credit desk; Dheeraj closes A19 regression notebook · N: "A19 HW: b_yx = +0.8, b_xy = +0.5 ⇒ r = +√(0.8 × 0.5) = +√0.40 = +0.6325"

N002 · Zero point eight times zero point five equals zero point four zero, and pressing square root gives plus zero point six three two five — keeping the plus sign because both slopes are positive.

> 1 N: "Keys: 0.8 [×] 0.5 [=] 0.40 [√] → +0.6325"

N003 · Open a clean sheet beside your basic calculator and step into Lucknow's five-year deposit review with us.

> 1 C: "CAIIB Advanced Bank Management · Module A · Time Series Components & Trend · May / June 2027"

N004 · Branch Manager Alka pins a five-year chart of quarterly branch deposits on the wall, and Regional Credit Head Kalpana asks a sharp question: is this branch truly growing, or are we just staring at festival cash?

> 1 S: Alka pins a jagged 5-year quarterly deposit chart; Kalpana, Dheeraj, and Farooq look closely

N005 · Look at what that single deposit line is doing all at once: across five years the baseline climbs steadily upward, every festival quarter jumps sharply and drops back, a three-year industry slowdown drags the whole line lower before recovery, and one sudden city flood month punches a deep one-off dent.

> 1 M: Four-Force Deposit Waterfall splitting Actual Y into Trend (T), Seasonal (S), Cyclical (C), and Irregular (I)

N006 · Four completely different forces are stacked inside one line of numbers. If Alka mistakes a festival spike for permanent growth, or panics over one flood month, her branch budget will be wrong all year.

> 1 G: "Four different forces are at work: Trend (T), Seasonal (S), Cyclical (C), Irregular (I)"

N007 · Separating those four forces and measuring the true underlying trend is the heart of today's class on time series analysis.

> 1 C: "Today's Roadmap: 1. Four Components (TSCI) & Models · 2. Semi-Averages · 3. Moving Averages (Odd & Even) · 4. Least Squares (Odd & Even)"

## Pillar 1: The Four Components (TSCI) & Decomposition Models

N008 · Let us name our terms and letters aloud first, so every symbol is plain before we touch a single sum.

> 1 B: "Time Series: observations recorded at successive regular intervals of time · Y = actual value · X = coded time"

N009 · A time series is a sequence of observations recorded at regular time intervals such as monthly or quarterly. We call the observed figure capital Y, and the four forces inside it TSCI, standing for Trend, Seasonal, Cyclical and Irregular variation.

> 1 G: Highlight T, S, C, I on board

N010 · Force one is Secular Trend, written as capital T. It is the smooth long-term direction over many years — upward, downward or steady — like Gomti Bank's multi-year deposit growth or the long-run rise in the Consumer Price Index, CPI.

> 1 N: "T · Secular Trend: smooth long-term upward or downward drift over many years"

N011 · Force two is Seasonal Variation, capital S: regular, predictable ups and downs that repeat inside one calendar year — every quarter, every month, or every festival season.

> 1 N: "S · Seasonal Variation: regular calendar repeat WITHIN ≤ 1 year (festivals, summer, quarter-end)"

N012 · At Gomti Bank, festival-quarter deposit surges and sweet-shop sales are seasonal; in healthcare, a doctor expecting more heat-stroke patients every summer is seasonal too. Notice one useful fact: annual totals wipe out seasonal swings because the high and low quarters cancel inside each year.

> 1 N: "Annual data hides seasonal variation; quarterly/monthly data shows it"

N013 · Force three is Cyclical Variation, capital C: wave-like business swings around the trend line that stretch longer than one year — often three to seven years — without a fixed calendar date.

> 1 B: "C · Cyclical Variation (> 1 year): Prosperity → Recession → Depression → Recovery"

N014 · Every business cycle moves through four classic phases. First prosperity, then recession. After that depression, and then recovery. When a past exam lists these phases, the answer is always cyclical variation. And the standard way to isolate it, after removing trend and season, is the residual method, meaning what is left over.

> 1 N: "Cyclical measurement: Residual Method (remove T and S to leave C × I, then smooth I)"

N015 · Force four is Irregular Variation, capital I — also called random or erratic variation: unpredictable, one-off shocks with no repeating pattern, such as Lucknow's sudden flood month, a strike, or a natural disaster.

> 1 N: "I · Irregular / Random: unpredictable one-off shocks (floods, strikes, earthquakes)"

N016 · Here many officers get confused: both seasonal and cyclical variations go up and down, so how do you separate them in one second? Check the clock.

> 1 G: "Seasonal (≤ 1 year, fixed calendar) vs Cyclical (> 1 year, variable business wave)"

N017 · One line to keep: inside one year is seasonal; past one year is cyclical.

> 1 C: "Hook 1: Inside one year is seasonal; past one year is cyclical."

N018 · Quick check: a branch sees higher cash withdrawals every Diwali, while its industrial loans dip across a three-year economic downturn. Which is seasonal and which is cyclical?

> 1 N: "Quick check: Diwali cash spike vs 3-year industrial downturn — classify both." · H: 5 s

N019 · Diwali repeats inside one year on the calendar, so it is seasonal; the three-year downturn lasts longer than one year, so it is cyclical.

> 1 G: "Answer: Diwali = Seasonal (≤ 1 yr) · 3-year downturn = Cyclical (> 1 yr)"

N020 · Now how do those four forces combine to make the actual deposit number capital Y, and how do we break them back apart? Statistics uses two decomposition models: additive and multiplicative.

> 1 C: "Additive: Y = T + S + C + I | Multiplicative: Y = T × S × C × I"

N021 · In the additive model, capital Y equals T plus S plus C plus I. Here the seasonal, cyclical, and irregular pieces are fixed absolute rupee amounts — say, always plus ten crore every festival regardless of branch size — and the seasonal effects add up to zero across the year.

> 1 N: "Additive (Y = T + S + C + I): constant rupee swings · Σ seasonal effects = 0"

N022 · In the multiplicative model, capital Y equals T times S times C times I. This is the default model in banking and economics because swings usually grow in proportion to the trend — say, twenty per cent above trend rather than a flat rupee jump.

> 1 N: "Multiplicative (Y = T × S × C × I): proportional swings · quarterly SI sum = 400 (monthly = 1,200)"

N023 · Under the multiplicative model, seasonal indices — percentage scores where one hundred means normal — average one hundred, so four quarterly indices sum to four hundred, and twelve monthly indices sum to one thousand two hundred.

> 1 G: Highlight "Multiplicative = default in banking · Quarterly ΣSI = 400 · Monthly ΣSI = 1,200"

## Pillar 2: Measuring Trend — Freehand Curve & Semi-Averages

N024 · Now Kalpana asks Alka to strip away the noise and measure Gomti Bank's secular trend line. There are four classic ways to measure trend: freehand curve, semi-averages, moving averages, and least squares.

> 1 B: "4 Trend Methods: 1. Freehand · 2. Semi-Averages · 3. Moving Averages · 4. Least Squares"

N025 · Method one, the freehand curve, is simply plotting the points and sketching a smooth line by eye. It is quick for a rough look, but highly subjective — two officers draw two different lines — so banks rarely rely on it for formal forecasts.

> 1 N: "Freehand Curve: quick visual sketch, but subjective and not reproducible"

N026 · Method two is the Semi-Average Method: you split the chronologically ordered series into two equal halves, compute the arithmetic mean of each half, plot each mean at its half's midpoint, and join the two points with a straight line.

> 1 B: "Semi-Averages: Split into 2 equal halves → average each half → join midpoints"

N027 · And if you have an odd number of years — say five years or seven years? You never put the middle year into either half, and you never include it in both. You discard the middle year completely so both halves stay equal.

> 1 G: "Trap alert: When N is ODD, DISCARD the middle observation!"

N028 · Let us work Dheeraj's five-year deposit table by Semi-Averages right now. Gomti Bank's annual deposits in crore rupees for Year one through Year five are two hundred ten, two hundred thirty-five, two hundred fifty, two hundred seventy-five, and three hundred five.

> 1 B: "Gomti Bank Deposits (₹ cr): Yr 1 = 210 · Yr 2 = 235 · Yr 3 = 250 · Yr 4 = 275 · Yr 5 = 305"

N029 · Five is odd, so discard Year three's figure of two hundred fifty. First half is Year one and Year two: press two hundred ten plus two hundred thirty-five equals four hundred forty-five, divided by two equals two hundred twenty-two point five zero crore, centred at Year one point five.

> 1 B: "Half 1 (Yr 1–2): (210 + 235) ÷ 2 = 222.50 (at Yr 1.5)"

N030 · Second half is Year four and Year five: press two hundred seventy-five plus three hundred five equals five hundred eighty, divided by two equals two hundred ninety point zero zero crore, centred at Year four point five.

> 1 B: "Half 2 (Yr 4–5): (275 + 305) ÷ 2 = 290.00 (at Yr 4.5)"

N031 · Now find the annual trend rise: the gap between the two midpoints is four point five minus one point five, which is three years. Press two hundred ninety minus two hundred twenty-two point five equals sixty-seven point five, divided by three equals twenty-two point five zero crore rupees per year.

> 1 B: "Annual slope = (290.00 − 222.50) ÷ (4.5 − 1.5) = 67.50 ÷ 3 = ₹22.50 cr/yr"

N032 · For Alka, that gives a fast desk check: underlying deposits are climbing by roughly twenty-two point five crore rupees every year.

> 1 S: Alka jots ₹22.50 cr/yr on her rough pad

N033 · Your turn — pause the video if you need a moment. Gomti Bank's retail advances in crore rupees over five consecutive years are forty, forty-eight, fifty-five, sixty-two, and seventy. Find both semi-averages and the annual trend rise using the Semi-Average Method.

> 1 B: "Your turn (Semi-Averages, odd n = 5): 40, 48, 55, 62, 70 · Find Half 1 mean, Half 2 mean, and annual rise" · H: 20 s

N034 · Let us check your calculator. Five is odd, so discard the middle value fifty-five. First half: forty plus forty-eight equals eighty-eight, divided by two equals forty-four crore at Year one point five.

> 1 B: "Half 1: (40 + 48) ÷ 2 = 44.00 (at Yr 1.5)"

N035 · Second half: sixty-two plus seventy equals one hundred thirty-two, divided by two equals sixty-six crore at Year four point five. Gap is three years: press sixty-six minus forty-four equals twenty-two, divided by three equals seven point three three crore rupees per year.

> 1 B: "Half 2: (62 + 70) ÷ 2 = 66.00 (at Yr 4.5) · Rise = (66 − 44) ÷ 3 = ₹7.33 cr/yr" · G: Highlight ₹7.33 cr/yr

## Pillar 3: Moving Averages (Odd Period & Centred Even Period)

N036 · Method three is the Moving Average — MA for short — which smooths out short-term seasonal and random bumps by sliding a window of consecutive periods across the ledger, dropping the oldest figure and adding the next one each step.

> 1 M: Odd vs Centred-Even Moving Average Ladder

N037 · When the window length is an odd number — like three years or five years — every window has a clean middle period, so you place the average right beside that middle year.

> 1 N: "Odd period k (3, 5): MA sits cleanly on the middle period"

N038 · Watch a three-year moving average on Dheeraj's same five-year deposit table on the board, starting at two hundred ten and rising to three hundred five.

> 1 B: "3-Yr MA on [210, 235, 250, 275, 305]:"

N039 · First window — Years one, two, three: press two hundred ten plus two hundred thirty-five plus two hundred fifty equals six hundred ninety-five, divided by three equals two hundred thirty-one point six seven, placed squarely on Year two.

> 1 B: "Yr 2 MA = (210 + 235 + 250) ÷ 3 = 695 ÷ 3 = 231.67"

N040 · Slide one step — Years two, three, four: two hundred thirty-five plus two hundred fifty plus two hundred seventy-five equals seven hundred sixty, divided by three equals two hundred fifty-three point three three, placed on Year three.

> 1 B: "Yr 3 MA = (235 + 250 + 275) ÷ 3 = 760 ÷ 3 = 253.33"

N041 · Slide once more — Years three, four, five: two hundred fifty plus two hundred seventy-five plus three hundred five equals eight hundred thirty, divided by three equals two hundred seventy-six point six seven, placed on Year four. Notice you lose one year at the start and one year at the end.

> 1 B: "Yr 4 MA = (250 + 275 + 305) ÷ 3 = 830 ÷ 3 = 276.67 (Yr 1 & Yr 5 blank)"

N042 · Quarterly data brings a new problem: what if the window length is an even number, like a four-quarter moving average?

> 1 G: "Trap alert: Even-period MA (k = 4) lands BETWEEN periods — MUST centre!"

N043 · Average Quarters one, two, three, and four, and where is the middle? Halfway between Quarter two and Quarter three — at period two point five. It does not sit on any real calendar quarter.

> 1 N: "4-Quarter MA of Q1–Q4 falls at 2.5 (between Q2 and Q3)"

N044 · To bring an even moving average back onto actual quarters, we take a two-period average of each consecutive pair of moving averages — called the Centred Moving Average, or CMA.

> 1 B: "Centred MA (CMA) = average of 2 consecutive 4-Quarter MAs"

N045 · Let us work branch officer Farooq's six-quarter cash deposit table right now: Quarters one through six hold forty, fifty-two, sixty, forty-eight, forty-four, and fifty-six crore rupees.

> 1 B: "6 Quarters (₹ cr): Q1=40 · Q2=52 · Q3=60 · Q4=48 · Q5=44 · Q6=56"

N046 · Step one, compute the three uncentred four-quarter moving averages. First four: forty plus fifty-two plus sixty plus forty-eight equals two hundred, divided by four equals fifty point zero, sitting between Quarter two and Quarter three.

> 1 B: "4Q MA 1 (Q1–Q4): 200 ÷ 4 = 50.0 (at 2.5)"

N047 · Second four: fifty-two plus sixty plus forty-eight plus forty-four equals two hundred four, divided by four equals fifty-one point zero, sitting between Quarter three and Quarter four.

> 1 B: "4Q MA 2 (Q2–Q5): 204 ÷ 4 = 51.0 (at 3.5)"

N048 · Third four: sixty plus forty-eight plus forty-four plus fifty-six equals two hundred eight, divided by four equals fifty-two point zero, sitting between Quarter four and Quarter five.

> 1 B: "4Q MA 3 (Q3–Q6): 208 ÷ 4 = 52.0 (at 4.5)"

N049 · Step two, centre them in pairs. Average fifty point zero and fifty-one point zero: press fifty plus fifty-one equals one hundred one, divided by two equals fifty point five zero crore — now cleanly aligned on Quarter three.

> 1 B: "Q3 Centred MA = (50.0 + 51.0) ÷ 2 = 50.50"

N050 · Average fifty-one point zero and fifty-two point zero: press fifty-one plus fifty-two equals one hundred three, divided by two equals fifty-one point five zero crore — cleanly aligned on Quarter four.

> 1 B: "Q4 Centred MA = (51.0 + 52.0) ÷ 2 = 51.50" · G: Highlight 50.50 and 51.50

N051 · Now your turn — pause the video if you need a moment. Five consecutive quarters of branch card spend in crore rupees are twenty, twenty-eight, thirty-six, twenty-four, and twenty-eight. Find the first two four-quarter moving averages, and then the Centred Moving Average for Quarter three.

> 1 B: "Your turn (4Q Centred MA): [20, 28, 36, 24, 28] · Find 4Q MA 1, 4Q MA 2, and Q3 Centred MA" · H: 20 s

N052 · Check your calculator line by line. First four quarters: twenty plus twenty-eight plus thirty-six plus twenty-four equals one hundred eight, divided by four equals twenty-seven point zero.

> 1 B: "4Q MA 1 = (20 + 28 + 36 + 24) ÷ 4 = 108 ÷ 4 = 27.0"

N053 · Next four quarters: twenty-eight plus thirty-six plus twenty-four plus twenty-eight equals one hundred sixteen, divided by four equals twenty-nine point zero. Now centre them for Quarter three: twenty-seven plus twenty-nine equals fifty-six, divided by two equals twenty-eight point zero crore rupees.

> 1 B: "4Q MA 2 = 116 ÷ 4 = 29.0 · Q3 CMA = (27.0 + 29.0) ÷ 2 = ₹28.0 cr" · G: Highlight ₹28.0 cr

N054 · A second line to keep: odd semi-averages drop the middle; even moving averages centre in two.

> 1 C: "Hook 2: Odd semi-averages drop the middle; even moving averages centre in two."

## Pillar 4: Method of Least Squares (Odd N & Even N)

N055 · Moving averages smooth the past, yes, but they stop short at both ends of the table and cannot give you a clean formula to forecast two years ahead. For that, banks rely on Method four: the Method of Least Squares.

> 1 S: Dheeraj opens the Least Squares trend sheet for Kalpana's 2-year forecast

N056 · Least Squares fits the unique straight line Y-c equals a plus b times capital X that makes the sum of squared vertical gaps between actual Y and trend Y-c as small as mathematically possible.

> 1 B: "Linear Trend: Y_c = a + bX (minimises Σ(Y − Y_c)²)"

N057 · Here a is the trend value at the origin where capital X equals zero, and b is the slope — the change in trend for every one-unit step in capital X.

> 1 N: "a = intercept at X = 0 · b = slope per unit of X"

N058 · Now a shortcut that saves you half the work. Normally finding a and b requires solving two simultaneous normal equations — slow work under exam pressure.

> 1 N: "Full normal equations: ΣY = na + bΣX · ΣXY = aΣX + bΣX²"

N059 · But if we code the middle of the time periods as zero so that the sum of capital X equals zero, two whole terms vanish instantly, leaving two short formulas: a equals sum of Y divided by n, and b equals sum of X times Y divided by sum of X squared.

> 1 B: "When ΣX = 0: a = ΣY ÷ n | b = ΣXY ÷ ΣX²"

N060 · There is one condition: those two shortcut formulas work only when the coded X values add up to zero. If you code five years as one through five, their sum is fifteen, not zero, so the shortcuts give a wrong answer.

> 1 G: "Trap alert: Check ΣX = 0 BEFORE using a = ΣY ÷ n and b = ΣXY ÷ ΣX²!"

N061 · A third line: shortcuts work only when X sums to zero.

> 1 C: "Hook 3: Shortcuts work only when X sums to zero."

N062 · Let us fit the odd-year least-squares line first on Dheeraj's five-year Gomti Bank deposit table: two hundred ten, two hundred thirty-five, two hundred fifty, two hundred seventy-five, and three hundred five crore for Years one to five, and forecast Year seven.

> 1 B: "Odd n = 5 (origin Yr 3): X = −2, −1, 0, +1, +2 (ΣX = 0, ΣX² = 10)"

N063 · With five odd years, put zero on the middle Year three. Then X runs minus two, minus one, zero, plus one, plus two. Sum of X is zero. Square each X and add: four plus one plus zero plus one plus four gives sum of X squared equal to ten.

> 1 N: "X² = 4, 1, 0, 1, 4 → ΣX² = 10"

N064 · Now add all five deposits: two hundred ten plus two hundred thirty-five plus two hundred fifty plus two hundred seventy-five plus three hundred five equals one thousand two hundred seventy-five. Press one thousand two hundred seventy-five divided by five equals two hundred fifty-five. So a equals two hundred fifty-five crore.

> 1 B: "ΣY = 1,275 · a = 1,275 ÷ 5 = 255.00"

N065 · Next compute each X times Y: minus two times two hundred ten is minus four hundred twenty; minus one times two hundred thirty-five is minus two hundred thirty-five; zero times two hundred fifty is zero; plus one times two hundred seventy-five is plus two hundred seventy-five; plus two times three hundred five is plus six hundred ten.

> 1 B: "XY: −420, −235, 0, +275, +610 → ΣXY = +230"

N066 · Add the positive products first: two hundred seventy-five plus six hundred ten equals eight hundred eighty-five. Subtract the negative side from eight hundred eighty-five: eight hundred eighty-five minus four hundred twenty minus two hundred thirty-five equals plus two hundred thirty. Now divide two hundred thirty by ten: b equals twenty-three crore rupees per year.

> 1 B: "b = 230 ÷ 10 = 23.00 · Trend: Y_c = 255 + 23X"

N067 · To forecast Year seven: Year seven is four years past our origin Year three, so X equals plus four. On your basic calculator, multiply first: press twenty-three times four equals ninety-two, then plus two hundred fifty-five equals three hundred forty-seven crore rupees.

> 1 B: "Forecast Yr 7 (X = +4): 23 [×] 4 [=] 92 [+] 255 [=] ₹347.00 cr" · G: Highlight ₹347 cr

N068 · Now watch what happens when the number of years is even — say four years or six years — past papers like it, because there is no single middle year.

> 1 M: Odd & Even Least Squares Coding Strip: Odd (−2, −1, 0, +1, +2) vs Even (−3, −1, +1, +3)

N069 · If you have four years — Years one, two, three, four — the centre falls halfway between Year two and Year three. To avoid messy decimals like minus one point five and minus zero point five, we measure X in half-year steps.

> 1 N: "Even n = 4: origin between Yr 2 & Yr 3 · 1 unit of X = HALF a year"

N070 · So the four years take the odd steps minus three, minus one, plus one and plus three. Notice two things: they still sum cleanly to zero, and every consecutive year jumps by two units of X, so Year five will be plus five and not plus four.

> 1 G: "Each full year = +2 steps in X (Yr 4 is +3 ⇒ Yr 5 is +5!)"

N071 · The fourth line: even years step by twos — minus three, minus one, plus one, plus three.

> 1 C: "Hook 4: Even years step by twos: minus three, minus one, plus one, plus three."

N072 · Let us work Farooq's four-year fee-income table right now: Years one through four earned ten, fourteen, sixteen, and twenty crore rupees. Fit the even-year least-squares line and forecast Year five.

> 1 B: "Even n = 4 Fee Income (₹ cr): Yr 1=10 (X=−3), Yr 2=14 (X=−1), Yr 3=16 (X=+1), Yr 4=20 (X=+3)"

N073 · First, sum of X squared: nine plus one plus one plus nine equals twenty. Next, sum of Y: ten plus fourteen plus sixteen plus twenty equals sixty. Press sixty divided by four equals fifteen point zero — that is our intercept a.

> 1 B: "ΣX² = 20 · ΣY = 60 · a = 60 ÷ 4 = 15.00"

N074 · Now X times Y: minus three times ten is minus thirty; minus one times fourteen is minus fourteen; plus one times sixteen is plus sixteen; plus three times twenty is plus sixty. Positive side is seventy-six, minus forty-four gives sum of XY equal to thirty-two.

> 1 B: "ΣXY = −30 − 14 + 16 + 60 = +32 · b = 32 ÷ 20 = 1.60 (per half-year)"

N075 · Press thirty-two divided by twenty equals one point six zero crore per half-year — which means three point two zero crore per full year. Now forecast Year five: remember each year jumps by two, so after plus three comes X equal to plus five. Press one point six zero times five equals eight, plus fifteen equals twenty-three crore rupees.

> 1 B: "Forecast Yr 5 (X = +5): 1.60 [×] 5 [=] 8 [+] 15 [=] ₹23.00 cr"

N076 · Your turn — pause the video if you need extra time on your calculator. Look at Kalpana's four-year digital transactions in lakh on the board: twenty, twenty-four, thirty, and thirty-four, with the even-year X codes beside them. Find a and b, then forecast Year five at X equal to plus five.

> 1 B: "Your turn (Even n = 4): Y = [20, 24, 30, 34] · X = [−3, −1, +1, +3] · Find a, b, and Yr 5 (X = +5)" · H: 25 s

N077 · Sum of Y: twenty plus twenty-four plus thirty plus thirty-four equals one hundred eight; divided by four equals twenty-seven point zero. So a equals twenty-seven.

> 1 B: "ΣY = 108 · a = 108 ÷ 4 = 27.00"

N078 · Next, X times Y: minus three times twenty is minus sixty; minus one times twenty-four is minus twenty-four; plus one times thirty is plus thirty; plus three times thirty-four is plus one hundred two. Positive side is one hundred thirty-two minus eighty-four equals forty-eight. Divide forty-eight by twenty to get b equal to two point four zero.

> 1 B: "ΣXY = −60 − 24 + 30 + 102 = +48 · b = 48 ÷ 20 = 2.40"

N079 · Finally, Year five sits at X equal to plus five: press two point four zero times five equals twelve, plus twenty-seven equals thirty-nine lakh digital transactions.

> 1 B: "Forecast Yr 5 (X = +5): 2.40 [×] 5 [=] 12 [+] 27 [=] 39 lakh" · G: Highlight 39 lakh

N080 · Before our case study, keep two quick extra topics in your pocket, the second-degree parabola and trend percentages, both of which have appeared in past exams.

> 1 C: "Curved (Parabolic) Trend: Y_c = a + bX + cX² · When ΣX = 0 & ΣX³ = 0, middle slope is still b = ΣXY ÷ ΣX²"

N081 · First, when growth curves upward or bends instead of moving in a straight line, we fit a curve called a second-degree parabola: Y-c equals a plus b times X plus c times X squared. The one exam shortcut to remember is that whenever X is centred so sum of X and sum of X cubed are zero, the middle coefficient b is still simply sum of XY divided by sum of X squared.

> 1 C: "Percentage of Trend = (Actual Y ÷ Trend Y_c) × 100 · Example: (250 ÷ 200) × 100 = 125%"

N082 · Second, Percentage of Trend equals actual Y divided by trend value Y-c times one hundred — for instance, if actual deposits are two hundred fifty crore against a trend of two hundred crore, two hundred fifty divided by two hundred times one hundred gives one hundred twenty-five per cent, showing actual business stands twenty-five per cent above trend.

> 1 G: Highlight both pocket cards briefly

N082p · Watch out for a lookalike exam term that asks for a different calculation. A trend percentage against a base year has no trend line in it. Sales were two hundred crore in the base year, and now they are two hundred fifty. Fifty divided by two hundred, times one hundred: a rise of twenty-five per cent.

> 1 B: "Trend % against a base year = (current − base) ÷ base × 100 = (250 − 200) ÷ 200 × 100 = 25 %"

N082a · Returning to Percentage of Trend, there is one close cousin called the relative cyclical residual: take actual minus trend, divide by the trend, and multiply by one hundred.


> 1 C: "Relative cyclical residual = (Actual − Trend) ÷ Trend × 100"

N082b · Another branch has two hundred twenty-five crore, against a trend of two hundred fifty. What is its percentage of trend, and what is its relative cyclical residual?


> 1 C: "Actual 225 · Trend 250 · % of trend = ? · residual = ?" · H: 12 s

N082c · Ninety per cent of trend. And the residual is minus ten per cent, because the branch is ten per cent below its trend. The two always differ by one hundred.


> 1 B: "225 ÷ 250 = 90 % · 90 − 100 = −10 %"

N082d · These two figures also show you an outlier, a figure that lies far away from all the others. If most years are within five per cent of trend, and one year is forty per cent above, look at that year first.


> 1 S: small bars near a line, one bar far above, circled "outlier"

N082e · Now come back to the second-degree parabola for a moment. Its middle number, b, was easy. To find a and c, there are two equations. The sum of Y is n times a, plus c times the sum of X squared. And the sum of X squared Y is a times the sum of X squared, plus c times the sum of X to the power four. Keep both equations handy when a parabola sum appears.


> 1 C: "ΣY = n·a + c·ΣX² · ΣX²Y = a·ΣX² + c·ΣX⁴"

N082f · Five years: ten, thirteen, eighteen, twenty-five, thirty-four. The sum of Y is one hundred. The sum of X squared times Y is two hundred fourteen. With X coded from minus two to plus two, X squared adds to ten, and X to the power four adds to thirty-four.


> 1 B: table "X: −2 −1 0 1 2 · Y: 10 13 18 25 34 · ΣY 100 · ΣX²Y 214 · ΣX² 10 · ΣX⁴ 34"

N082g · So one hundred is five a plus ten c. And two hundred fourteen is ten a plus thirty-four c. Double the first one and take it away from the second. What is left?


> 1 C: "100 = 5a + 10c · 214 = 10a + 34c · c = ? · a = ?" · H: 15 s

N082h · Fourteen is fourteen c. So c is one. Put it back in the first equation: five a is ninety, and a is eighteen.


> 1 B: "214 − 200 = 14 · 34c − 20c = 14c · c = 1 · a = (100 − 10) ÷ 5 = 18"

N082i · And look at the table. Eighteen is exactly the middle year, where X is zero.


> 1 G: circle Y = 18 at X = 0

## Summary Board Before the Case Study

N083 · The four forces, the two models and the four ways to find a trend: that is the whole class.

> 1 B: Six-Row Summary Board: Row 1: TSCI · S ≤ 1 yr (calendar) · C > 1 yr (Prosperity→Recession→Depression→Recovery) Row 2: Additive Y = T+S+C+I (ΣS = 0) · Multiplicative Y = T×S×C×I (ΣSI = 400 / 1200) Row 3: Semi-Averages (odd N) → Discard middle year, join half means Row 4: Moving Average → Odd fits middle · Even MUST centre (2-period CMA) Row 5: Least Squares (ΣX = 0) → a = ΣY÷n, b = ΣXY÷ΣX² (Even X: −3, −1, +1, +3) Row 6: Parabolic Y = a+bX+cX² · % of Trend = (Y ÷ Y_c) × 100

N084 · Jot down those four forces, two models, and four trend methods in your notebook, and then come with me to a new branch.

> 1 G: Sweep highlight down rows 1 to 6 of the Summary Board

## Case Study: Mahi Bank, Udaipur (Five Exam-Style Questions)

N085 · Leave Lucknow behind and step into Mahi Bank's Udaipur branch, where Branch Manager Vikram is reviewing five consecutive years of annual gold-loan balances with Credit Officer Shraddha and Operations Officer Narendar.

> 1 S: Mahi Bank, Udaipur branch; Vikram, Shraddha, and Narendar around the review desk

N086 · Jot down Udaipur's five annual gold-loan figures in crore rupees from Year one to Year five: eighty, ninety-two, one hundred, one hundred twelve, and one hundred twenty-six.

> 1 B: "Mahi Bank, Udaipur · Gold Loans (₹ cr): Yr 1=80 · Yr 2=92 · Yr 3=100 · Yr 4=112 · Yr 5=126"

N087 · Five questions follow, in the style of the exam.

> 1 N: "5-Question Case Study · Mahi Bank, Udaipur"

N088 · Question one: assign coded X values with origin at Year three so that sum of X equals zero, and calculate the least-squares intercept a in crore rupees.

> 1 B: "Case Q1: Code X (origin Yr 3, ΣX = 0) and find intercept a = ΣY ÷ n" · H: 15 s

N089 · Because five is odd, X runs minus two, minus one, zero, plus one, plus two, summing to zero. Add all five figures: eighty plus ninety-two plus one hundred plus one hundred twelve plus one hundred twenty-six equals five hundred ten. Divide five hundred ten by five: intercept a equals one hundred two crore rupees.

> 1 B: "Q1 Answer: X = [−2, −1, 0, +1, +2] · ΣY = 510 · a = 510 ÷ 5 = ₹102.00 cr"

N090 · Question two: calculate sum of XY, sum of X squared, and the annual slope b of the least-squares linear trend line.

> 1 B: "Case Q2: Find ΣXY, ΣX², and slope b = ΣXY ÷ ΣX²" · H: 25 s

N091 · Let us check each product. Minus two times eighty is minus one hundred sixty; minus one times ninety-two is minus ninety-two; zero times one hundred is zero; plus one times one hundred twelve is plus one hundred twelve; plus two times one hundred twenty-six is plus two hundred fifty-two.

> 1 B: "XY: −160, −92, 0, +112, +252 → ΣXY = 364 − 252 = +112"

N092 · Positive side is three hundred sixty-four, minus two hundred fifty-two gives sum of XY equal to one hundred twelve. Sum of X squared is ten. Press one hundred twelve divided by ten equals eleven point two zero crore rupees per year — so Udaipur's trend line is Y-c equals one hundred two plus eleven point two zero X.

> 1 B: "Q2 Answer: ΣX² = 10 · b = 112 ÷ 10 = ₹11.20 cr/yr · Y_c = 102 + 11.20X"

N093 · Question three: using Udaipur's trend equation, forecast the gold-loan book for Year seven.

> 1 B: "Case Q3: Forecast Year 7 using Y_c = 102 + 11.20X (origin Yr 3)" · H: 12 s

N094 · Year seven is four years past Year three, so X equals plus four. Press eleven point two zero times four equals forty-four point eight zero, then plus one hundred two equals one hundred forty-six point eight zero crore rupees.

> 1 B: "Q3 Answer: X = +4 · 11.20 [×] 4 [=] 44.80 [+] 102 [=] ₹146.80 cr" · G: Highlight ₹146.80 cr

N095 · Now Question four: Shraddha calculates the three-year moving average for Year three — and Narendar remarks that taking a moving average eliminates the secular trend along with seasonal noise. First compute the Year three moving average, and second say whether Narendar is right.

> 1 B: "Case Q4: (a) Find 3-Yr MA for Yr 3 · (b) Does MA eliminate secular trend? Is Narendar right?" · H: 15 s

N096 · Part a: average Years two, three, and four — press ninety-two plus one hundred plus one hundred twelve equals three hundred four, divided by three equals one hundred one point three three crore rupees.

> 1 B: "Q4(a): 3-Yr MA (Yr 3) = (92 + 100 + 112) ÷ 3 = 304 ÷ 3 = ₹101.33 cr"

N097 · Part b — watch out for a near miss here: moving averages smooth out seasonal, cyclical, and irregular fluctuations, so Narendar is wrong — a moving average never eliminates the secular trend; in fact, its whole job here is to reveal the secular trend cleanly.

> 1 G: "Q4(b) Near miss cleared: Narendar is WRONG — MA reveals Secular Trend, never eliminates it!"

N098 · Now Question five — the closing twist at Udaipur. In Year five, actual gold loans were one hundred twenty-six crore against a least-squares trend value of one hundred twenty-four point four zero crore — check it: one hundred two plus eleven point two zero times two. First find the Percentage of Trend for Year five; second, if wedding demand lifts gold loans every autumn quarter inside the year, which time-series component is that?

> 1 B: "Case Q5: (a) % of Trend for Yr 5 (Actual 126, Trend 124.40) · (b) Recurring autumn wedding surge = which component?" · H: 15 s

N099 · Part a: press one hundred twenty-six divided by one hundred twenty-four point four zero equals one point zero one two eight six, times one hundred equals one hundred one point two nine per cent — actual gold loans sat about one point three per cent above trend.

> 1 B: "Q5(a): (126 ÷ 124.40) × 100 = 101.29%"

N100 · Part b: recurring autumn wedding demand repeats on the calendar inside one year, so it is Seasonal Variation. Five out of five at Mahi Bank, Udaipur.

> 1 S: Vikram, Shraddha, and Narendar sign off the Udaipur gold-loan trend forecast

## Closing Recall, Homework & Bridge to Next Class

N101 · Put your pen down and say all four memory hooks back to yourself: seasonal versus cyclical clock, odd semi-averages and even moving averages, the least-squares shortcut condition, and the even-year X steps.

> 1 C: "8-Second Active Recall: 1. S vs C clock · 2. Odd SA & Even MA · 3. LS shortcut gate · 4. Even-year X" · H: 12 s

N102 · Check all four hooks aloud. One: inside one year is seasonal; past one year is cyclical. Two: odd semi-averages drop the middle; even moving averages centre in two.

> 1 B: "1. Inside 1 yr = Seasonal; past 1 yr = Cyclical · 2. Odd SA drops middle; Even MA centres in 2"

N103 · Three: shortcuts work only when X sums to zero. Four: even years step by twos — minus three, minus one, plus one, plus three.

> 1 B: "3. Shortcuts work ONLY when ΣX = 0 · 4. Even years step by 2s: −3, −1, +1, +3"

N104 · Back in Lucknow, Alka now has a clean separation of all four forces inside Gomti Bank's deposit chart: the long-term secular climb measured by least squares, the recurring festival peaks, the multi-year business cycle, and that one-off flood dip.

> 1 S: Alka, Dheeraj, and Farooq file the decomposed 5-year Lucknow deposit report for Kalpana

> 1 M: centre "Time Series Analysis" · "Four Components TSCI: Secular Trend T long-term direction; Seasonal S repeats inside one year; Cyclical C past one year, four phases; Irregular I one-off shocks, residual isolates C" · "Decomposition Models: Additive Y = T+S+C+I; Multiplicative Y = T×S×C×I; Multiplicative default in banking; Quarterly indices sum 400, monthly 1200" · "Freehand and Semi-Averages: Freehand curve quick but subjective; Semi-averages split series into two halves; Odd years discard middle year completely; Annual rise = gap / midpoint difference" · "Moving Averages: Smooths seasonal, cyclical, irregular noise; Never eliminates secular trend (trap); Odd period sits on middle year; Even period centres in two-period pairs" · "Least Squares Trend: Yc = a+bX minimises squared gaps; Shortcuts require sum of X=0 (trap); a = sum(Y)/n, b = sum(XY)/sum(X²); Even years step by twos: -3,-1,+1,+3" · "Parabola and Trend Share: Curved trend uses second-degree parabola; Centred parabola keeps b = sum(XY)/sum(X²); Percentage of Trend = (Y/Yc)×100"

N105 · Here is your one-line homework to bring into next class — write it cleanly at the foot of your page.

> 1 C: "Homework for A21: In a 6-year time series (even n = 6), what coded X-values can you assign so that ΣX = 0 without using decimals?"

N106 · In a six-year time series with an even number of years, what coded X values can you assign so that the sum of X equals zero without using decimals?

> 1 N: "Solve before next class — we open A21 with the answer!"

N107 · Next class, we tackle the seasonal spikes directly: building seasonal indices by ratio to moving average, deseasonalising branch figures, and setting quarterly branch quotas.

> 1 N: "Next class (A21): Seasonal Indices, Deseasonalisation & Quarterly Quotas"

N108 · Keep those four time-series forces separated on every branch sheet you read, and I will meet you back at the desk when we measure the festival spikes themselves.

> 1 S: Lucknow credit desk fades out cleanly · C: "End of A20 · Time Series: The Four Parts & The Trend"
