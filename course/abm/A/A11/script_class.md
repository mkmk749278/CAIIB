# A11 · "Ten Loans in a Row, or Three Outages a Day? Binomial and Poisson Distributions" · CLASS EDITION (r2, with cue sheet)

- Status: **LOCKED (23 Dec 2026, night)** · past-question check: zero misses · full mind map · fresh blind listeners: first r6, then r7, every point fixed · before that: c1.2 locked first 23 Dec 2026 · from Gemini r1 (`research/abm/inbox/gemini_ABM_SCRIPT_A11_r1.md`), corrected by Claude; every sum checked · blind listening r1: 7 / 8 / 9 / 8.5, fixed; r2: 9 / 8.5 / 9 / 8.5 · second listen before recording, 27 Dec 2026, r9: 7 / 8 / 9.5 / 8.5, mended, heard again · 27 Dec 2026, r10: 8 / 8 / 9 / 9, mended
- Syllabus: A6.6 and A6.7. Facts with opened sources: `gemini_ABM_SCRIPT_A11_r1_part2.md`.
- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module A · May / June 2027".
- Story: Gomti Bank, Lucknow (illustrative), as in A01 and A02; case: Mahakoshal Bank, Jabalpur: Sudhakar, Nidhi, Arjun.
- Greeting / goodbye: see greetings.md.

---

## Warm-up & The Two Counting Worlds

N001 · Keep your basic calculator beside your notebook, and let us count what repeats.

> 1 S: "Gomti Bank, Lucknow morning desk"
> 2 C: "Opening card: CAIIB Advanced Bank Management · Module A · Binomial & Poisson Distributions (OpenStax §4.3 & §4.6 · NIST) · May / June 2027"

N002 · Last class ended with one yes-or-no trial: one borrower pays the EMI, or does not. We found that its variance is simply p times q, the chance of yes times the chance of no. Keep that p and q; today they carry the whole class.

> 1 B: "Single yes/no trial recap: p = 0.05, q = 0.95 → E(X) = 0.05, Var = 0.0475, SD = 0.2179"

N003 · Now Branch Manager Alka puts the exact follow-up question on the conference table: what happens when Gomti Bank repeats that same yes-or-no check across ten independent loans in a row?

> 1 S: "Alka, Dheeraj, and Farooq at Lucknow conference table" · H: 4 s

N004 · Right beside Alka's loan batch sits a second counting problem from Operations Officer Farooq: unexpected breakdowns at the lobby ATM, averaging three breakdowns a day, with no fixed upper limit on how many could strike.

> 1 C: "Two Counting Worlds: Left — Fixed batch of 10 loans (Binomial) | Right — Rare ATM breakdowns per day (Poisson)"

N005 · Those two branch problems introduce the two most tested discrete probability distributions in banking: the Binomial distribution for a fixed number of yes-or-no trials, and the Poisson distribution for rare independent events arriving over a fixed window of time or space.

> 1 M: "Lesson roadmap: Binomial (BINS, PMF, Mean/Var/SD, Reverse, Mode) → Poisson (PMF, Scaling, Approximation) → Shape Card → Jabalpur Case → Exam Round"

## Part 1 · The Binomial Distribution: Conditions and Probability Formula

N006 · Let us start with Alka's fixed loan batch and set out the four conditions a Binomial setting must satisfy, remembered cleanly by the letters B, I, N, S.

> 1 C: "BINS Card: Binary · Independent · Number fixed (n) · Same probability (p)"

N007 · B stands for Binary: every single trial has exactly two mutually exclusive outcomes—either success or failure, such as rejected or approved, default or paid on time.

> 1 B: "B = Binary (exactly 2 outcomes: success p, failure q = 1 − p)"

N008 · I stands for Independent: the outcome of one loan file never changes the probability of the next loan file.

> 1 B: "I = Independent trials"

N009 · N stands for Number fixed: you know the exact count of trials n in advance—say five loans or ten loans—before you begin counting.

> 1 B: "N = Fixed number of trials n"

N010 · S stands for Same probability: the probability of success p stays constant on every single trial, and the probability of failure q is always one minus p.

> 1 B: "S = Same probability p on every trial (q = 1 − p)"

N011 · Whenever all four BINS conditions hold, the probability of getting exactly r successes out of n trials equals n C r, multiplied by p raised to the power r, multiplied by q raised to the power n minus r.

> 1 C: "Binomial PMF: P(X = r) = nCr × p to the power r × q to the power n−r"

N012 · Remember from our probability class that n C r counts how many ways r successes can land inside n slots, while p to the power r times q to the power n minus r gives the chance of each specific sequence.

> 1 G: "nCr = ways to arrange r successes | p to the power r · q to the power n−r = chance of one sequence"

N013 · Let us work Credit Officer Dheeraj's first small batch right now on a basic eight-function calculator with no power key and no brackets.

> 1 S: "Teacher Sum 1: Lucknow small batch — n = 5 loans, p = 0.10 (default), q = 0.90"

N014 · Suppose Dheeraj checks a fixed batch of five independent retail loans, where each loan has a ten per cent—zero point one zero—chance of defaulting, so q is zero point nine zero.

> 1 B: "Given: n = 5, p = 0.10, q = 0.90"

N015 · Try the first one on your calculator, and pause the video if you need longer. What is the probability that exactly two loans out of five default?

> 1 B: "Find P(X = 2) = 5C2 × (0.10)² × (0.90)³" · H: 25 s

N016 · Step one: compute five C two—five times four divided by two equals ten. Jot down ten.

> 1 B: "5C2 = (5 × 4) ÷ 2 = 10"

N017 · Step two: compute zero point one zero squared—press zero point one, times, zero point one, equals zero point zero one. Multiply by ten: your display shows zero point one. Jot that down.

> 1 B: "10 × 0.01 = 0.10"

N018 · Step three: compute zero point nine zero cubed—press zero point nine, times, zero point nine, times, zero point nine, equals zero point seven two nine.

> 1 B: "(0.90)³ = 0.729"

N019 · Step four: multiply zero point one by zero point seven two nine—your display reads zero point zero seven two nine, or seven point two nine per cent.

> 1 G: "P(X = 2) = 0.10 × 0.729 = 0.0729 (7.29%)"

N020 · Now watch how fast the complement rule handles the follow-up question often paired with this: what is the probability that at least one loan defaults?

> 1 B: "Find P(X ≥ 1) = 1 − P(X = 0)" · H: 25 s

N021 · Instead of adding every positive default count from one up to five separately, compute zero defaults first: five C zero is one and zero point one to the zero is one, so P of zero is simply zero point nine to the fifth power.

> 1 B: "P(X = 0) = (0.90)^5"

N022 · On your basic calculator, multiply zero point nine by itself five times in a row, and the display reads zero point five nine zero four nine.

> 1 B: "Keys: 0.9 × 0.9 × 0.9 × 0.9 × 0.9 = 0.59049"

N023 · Subtract from one: press one, minus, zero point five nine zero four nine, equals zero point four zero nine five one—rounded to zero point four zero nine five.

> 1 G: "P(X ≥ 1) = 1 − 0.59049 = 0.4095 (40.95%)"

N024 · One more slice from the same five-loan batch: what is the probability of at most one default, meaning X less than or equal to one?

> 1 B: "Find P(X ≤ 1) = P(0) + P(1)" · H: 30 s

N025 · Never forget zero. At most one always means zero defaults plus one default.

> 1 G: "Trap watch: 'At most 1' ALWAYS includes X = 0!"

N026 · Compute P of one: five C one is five, times zero point one zero gives zero point five, times zero point nine to the fourth power—zero point six five six one—gives zero point three two eight zero five.

> 1 B: "P(X = 1) = 5 × 0.10 × 0.6561 = 0.32805"

N027 · Add P of zero and P of one: zero point five nine zero four nine plus zero point three two eight zero five equals zero point nine one eight five four—or zero point nine one eight five.

> 1 G: "P(X ≤ 1) = 0.59049 + 0.32805 = 0.9185"

N028 · Now pick up your basic calculator and try a four-loan batch yourself.

> 1 S: "Learner Practice 1: n = 4 loans, p = 0.20, q = 0.80"

N029 · Out of four independent loans, each has a zero point two zero chance of late payment and a zero point eight zero chance of timely payment. Pause the video for a minute and find four probabilities in order: zero late loans, at least one, exactly one, and at most one.

> 1 B: "Given: n = 4, p = 0.20, q = 0.80 | Find: P(0), P(≥1), P(1), P(≤1)" · H: 30 s

N030 · Check your display step by step: P of zero is zero point eight to the fourth power—zero point eight times zero point eight is zero point six four, times zero point six four gives zero point four zero nine six; so P of at least one is one minus zero point four zero nine six, equal to zero point five nine zero four.

> 1 G: "P(0) = 0.4096 | P(≥1) = 1 − 0.4096 = 0.5904"

N031 · For P of one, four times zero point two zero is zero point eight zero, times zero point eight cubed—zero point five one two—gives zero point four zero nine six; adding P of zero plus P of one gives zero point eight one nine two for at most one late loan.

> 1 G: "P(1) = 0.4096 | P(≤1) = 0.4096 + 0.4096 = 0.8192"

## Part 2 · Binomial Mean, Variance, Standard Deviation, Reverse Sums, and Mode

N032 · Now let us return to Alka's full batch of ten retail loan applications, where each application independently has a twenty per cent—zero point two zero—rejection probability, so q is zero point eight zero.

> 1 S: "Teacher Sum 2: n = 10 loans, p = 0.20, q = 0.80"

N033 · You never need a giant probability table to find the average and spread of a Binomial count: Mean equals n times p, Variance equals n times p times q, and Standard Deviation equals the square root of n times p times q.

> 1 C: "Binomial Moments: Mean = np | Variance = npq | SD = √(npq)"

N034 · On Alka's ten-loan batch, press ten, times, zero point two, equals two point zero zero for the Mean; multiply two by zero point eight to get one point six zero for the Variance; then press the square-root key on one point six zero to get a Standard Deviation of one point two six four nine.

> 1 B: "Keys: 10 × 0.2 = 2.00 | × 0.8 = 1.60 | √ → SD = 1.2649"

N035 · Here is the most asked rule of the Binomial distribution: because Variance equals Mean multiplied by q, and q is strictly less than one, in a Binomial distribution Variance is always strictly smaller than the Mean.

> 1 C: "Memory Hook 1: 'In Binomial, Variance is always smaller than Mean because you multiply by q.'"

N036 · If an exam option claims a Binomial distribution has a Mean of five and a Variance of six, cross it out instantly—that is mathematically impossible.

> 1 G: "Trap: Binomial Var > Mean → IMPOSSIBLE!"

N037 · That exact relationship—Variance equals Mean times q—unlocks a classic reverse exam problem: what if a question gives you only the Mean and the Variance, and asks you to recover q, p, and the sample size n?

> 1 S: "Teacher Sum 3: Reverse Binomial — Mean = 6, Variance = 4.2" · H: 4 s

N038 · Suppose Regional Credit Head Kalpana hands Dheeraj a Binomial summary showing a Mean of six and a Variance of four point two, and asks how many loans were in the batch.

> 1 B: "Given: np = 6, npq = 4.2 | Find: q, p, n"

N039 · Step one: divide Variance by Mean to isolate q—press four point two, divided by, six, equals zero point seven zero.

> 1 B: "q = Var ÷ Mean = 4.2 ÷ 6 = 0.70"

N040 · Step two: subtract q from one to find p—one minus zero point seven zero equals zero point three zero.

> 1 B: "p = 1 − 0.70 = 0.30"

N041 · Step three: divide Mean by p to recover n—press six, divided by, zero point three zero, equals twenty loans.

> 1 G: "n = Mean ÷ p = 6 ÷ 0.30 = 20 loans"

N042 · Check it forward: twenty times zero point three zero is six, and six times zero point seven zero is four point two.

> 1 B: "Verify: 20 × 0.30 = 6.0 | 6.0 × 0.70 = 4.2"

N043 · Your turn on the calculator: a Binomial distribution has a Mean of eight and a Variance of four point eight; find q, p, and n.

> 1 B: "Learner Sum 2: Mean = 8, Var = 4.8 | Find: q, p, n" · H: 15 s

N044 · Divide four point eight by eight to get q equal to zero point six zero; subtract from one to get p equal to zero point four zero; divide eight by zero point four zero to get n equal to twenty—verify: twenty times zero point four is eight, times zero point six is four point eight.

> 1 G: "q = 0.60 | p = 0.40 | n = 20"

N045 · Now a question that past exams like to ask: finding the Mode—the single most likely count of successes.

> 1 C: "Binomial Mode Card: Compute m = (n + 1) × p"

N046 · Compute the test number m equal to n plus one, multiplied by p.

> 1 B: "Two cases: (1) m NOT an integer → unique mode = integer part ⌊m⌋ | (2) m IS an integer → bimodal at m − 1 and m"

N047 · Look at our first case, Alka's ten-loan batch with p equal to zero point two zero: ten plus one is eleven, times zero point two zero equals two point two—not an integer, so drop the decimal and keep only the whole number part: the unique mode is two.

> 1 B: "Case 1: (10 + 1) × 0.20 = 2.2 → Unique mode = 2"

N048 · Now take the famous past-exam trap: n equals eight and p equals zero point five zero. Eight plus one is nine, times zero point five zero equals four point five—never pick four point five as the mode. A discrete loan count cannot be four point five, so drop the decimal to get the unique mode of four.

> 1 G: "Classic Trap: n = 8, p = 0.50 → (8 + 1) × 0.50 = 4.5 → Mode = 4 (NEVER 4.5!)"

N049 · Now take the second case, where m lands on an exact whole integer: suppose n equals eleven and p equals zero point two five. Eleven plus one is twelve, times zero point two five equals exactly three.

> 1 B: "Case 2: (11 + 1) × 0.25 = 3.0 (exact integer!)"

N050 · Whenever n plus one times p is an exact integer, the Binomial distribution is bimodal—two neighbouring counts tie for the peak, at m minus one and m, so here both two and three are modes with the same probability.

> 1 G: "Exact integer m = 3 → Bimodal: modes are 2 and 3"

N051 · Keep that rule clear in one line: non-integer drops the decimal; exact integer keeps itself and one below.

> 1 C: "Memory Hook 2: 'Non-integer drops the decimal; exact integer keeps itself and one below.'"

N052 · Your turn right now: a Binomial batch has n equal to fourteen and p equal to zero point four zero; find its mode or modes.

> 1 B: "Learner Sum 3: n = 14, p = 0.40 | Find: Mode(s)" · H: 10 s

N053 · Fourteen plus one is fifteen, times zero point four zero equals exactly six—an exact integer, so the distribution is bimodal with two modes, five and six.

> 1 G: "15 × 0.40 = 6 (integer) → Bimodal: 5 and 6"

## Part 3 · The Poisson Distribution: Rare Events, Scaling, and Approximation

N054 · Now turn from Alka's fixed loan batch to Operations Officer Farooq's lobby ATM log, where breakdowns arrive randomly through the day with no fixed cap n.

> 1 S: "Poisson World: Rare independent events per fixed time or space interval"

N055 · Whenever we count rare, independent events occurring at a constant average rate lambda inside a fixed interval of time or space—ATM breakdowns per day, helpdesk calls per hour, or printing errors per page—we use the Poisson distribution.

> 1 C: "Poisson Conditions: Rare · Independent · Constant rate λ per fixed interval · No fixed n"

N056 · Notice the signature identity that separates Poisson from Binomial in one glance: in a Poisson distribution, Mean equals Variance equals lambda, and Standard Deviation equals the square root of lambda.

> 1 C: "Memory Hook 3: 'In Poisson, Mean equals Variance equals lambda; SD is square root of lambda.'"

N057 · The Poisson probability formula for exactly x events is e raised to the power minus lambda, times lambda raised to the power x, all divided by x factorial.

> 1 C: "Poisson PMF: P(X = x) = [ e to the power −λ × λ^x ] ÷ x!"

N058 · And on a basic calculator, you do not even need factorials after P of zero: since P of zero equals e to the minus lambda, each new probability P of x equals the previous probability times lambda, divided by that new count x.

> 1 B: "Basic-calc recurrence: P(0) = e to the power −λ | P(x) = P(x−1) × (λ ÷ x)"

N059 · One quick warning about the letter e in this formula: e is not an error term—it is the mathematical constant approximately equal to two point seven one eight.

> 1 G: "e ≈ 2.718 (mathematical constant, NEVER 'error'!)"

N060 · Usually the exam prints e to the minus lambda right inside the question. If it is ever missing and lambda is a whole number, multiply two point seven one eight by itself lambda times, jot that down, and divide one by that number.

> 1 B: "If omitted: e to the power −λ = 1 ÷ (2.718 × 2.718 × ... λ times)"

N061 · Let us work Farooq's ATM log together: breakdowns average lambda equal to three per day, and we are given e to the minus three equal to zero point zero four nine eight; find the Standard Deviation, P of zero, P of two, and P of at most two breakdowns.

> 1 S: "Teacher Sum 5: λ = 3/day, e to the power −3 = 0.0498 | Find: SD, P(0), P(2), P(≤2)"

N062 · First, Standard Deviation is the square root of three—press three, press square root, and the display shows one point seven three two one. Next, P of zero is simply e to the minus three, which is zero point zero four nine eight.

> 1 B: "SD = √3 = 1.7321 | P(0) = 0.0498"

N063 · Now use the recurrence shortcut on your calculator: with zero point zero four nine eight on display, press times three, equals zero point one four nine four—that is P of one. Jot it down.

> 1 B: "P(1) = 0.0498 × 3 = 0.1494"

N064 · With zero point one four nine four still on display, press times three, divided by two, equals zero point two two four one—that is P of two.

> 1 B: "P(2) = 0.1494 × 3 ÷ 2 = 0.2241"

N065 · Finally, for at most two breakdowns, add all three counts—never forget zero. Zero point zero four nine eight plus zero point one four nine four plus zero point two two four one equals zero point four two three three.

> 1 G: "P(X ≤ 2) = 0.0498 + 0.1494 + 0.2241 = 0.4233"

N066 · As a quick check, factor out e to the minus three: add one, plus three, plus three squared over two — which is four point five — to get eight point five, and multiply by zero point zero four nine eight to reach zero point four two three three again.

> 1 B: "Verify: 0.0498 × (1 + 3 + 4.5) = 0.0498 × 8.5 = 0.4233"

N067 · Now your turn on the basic calculator: suppose helpdesk errors average lambda equal to two per shift, with e to the minus two given as zero point one three five three; find P of one error, and P of at least one error.

> 1 B: "Learner Sum 4: λ = 2, e to the power −2 = 0.1353 | Find: P(1) and P(≥1)" · H: 15 s

N068 · P of one equals zero point one three five three times two, which is zero point two seven zero six.

> 1 G: "P(1) = 0.1353 × 2 = 0.2706"

N069 · And P of at least one uses the complement rule—one minus P of zero: press one, minus, zero point one three five three, equals zero point eight six four seven.

> 1 G: "P(≥1) = 1 − 0.1353 = 0.8647"

N070 · Now watch a very common time-window twist in Poisson problems: what if the question gives an hourly rate, yet asks for a twenty-minute window or a six-hour shift?

> 1 C: "Interval Scaling Rule: Scale λ FIRST, NEVER scale final probabilities!" · H: 4 s

N071 · Suppose Farooq's call desk receives an average of six calls per hour, and Alka asks for the probability of receiving exactly two calls in a twenty-minute window, given e to the minus two equal to zero point one three five three.

> 1 S: "Teacher Sum 6: 6 calls/hour → 20-minute window"

N072 · Never compute an hourly probability and divide it by three—always scale lambda proportionally first.

> 1 B: "λ_new = 6 × (20 ÷ 60) = 2 calls per 20 min"

N073 · Twenty minutes is one-third of sixty minutes, so press six, times twenty, divided by sixty, equals a new lambda of two calls per twenty minutes.

> 1 B: "Keys: 6 × 20 ÷ 60 = 2"

N074 · Now apply the Poisson formula with lambda equal to two: P of two equals zero point one three five three times two times two divided by two, which is zero point two seven zero six.

> 1 G: "P(2) = 0.1353 × 4 ÷ 2 = 0.2706"

N075 · Try scaling lambda yourself: a branch server averages one glitch every two hours; find the probability of exactly one glitch during a six-hour banking day, given e to the minus three equal to zero point zero four nine eight.

> 1 B: "Learner Sum 5: 1 glitch per 2 hr → 6 hr window, e to the power −3 = 0.0498 | Find: P(1)" · H: 15 s

N076 · Six hours is three blocks of two hours, so scale lambda first: one times six divided by two equals three glitches per six-hour day.

> 1 B: "λ_new = 1 × (6 ÷ 2) = 3"

N077 · Now multiply e to the minus three by three: zero point zero four nine eight times three equals zero point one four nine four.

> 1 G: "P(1) = 0.0498 × 3 = 0.1494"

N078 · Remember this simple order: when the time window changes, scale lambda first, then compute the probability.

> 1 C: "Memory Hook 4: 'Change the window, scale lambda first, then touch the formula.'"

N079 · Finally, what connects our two worlds—Binomial and Poisson—into one bridge?

> 1 C: "Bridge Card: Large n, Small p → Poisson approximates Binomial with λ = n × p" · H: 4 s

N080 · Whenever a Binomial problem has a very large number of trials n and a very small success probability p, computing huge powers like zero point nine nine to the two hundredth power is painful on a basic calculator, so Poisson steps in cleanly by setting lambda equal to n times p.

> 1 S: "Teacher Sum 7: Clearing Cell — n = 200 cheques, p = 0.01 bounce rate"

N081 · Suppose Lucknow's clearing cell processes two hundred cheques with a one per cent—zero point zero one—bounce probability, and we are given e to the minus two equal to zero point one three five three.

> 1 B: "λ = 200 × 0.01 = 2 | e to the power −2 = 0.1353"

N082 · Set lambda equal to two hundred times zero point zero one, which is two. Then P of zero bounces is zero point one three five three, and P of one bounce is zero point one three five three times two, which is zero point two seven zero six.

> 1 B: "P(0) = 0.1353 | P(1) = 0.2706"

N083 · Adding P of zero and P of one gives zero point four zero five nine for at most one bounce, so the probability of two or more bounces is one minus zero point four zero five nine, equal to zero point five nine four one.

> 1 G: "P(≤1) = 0.4059 | P(≥2) = 1 − 0.4059 = 0.5941"

N084 · Check how close the two spreads are: exact Binomial Standard Deviation is the square root of two hundred times zero point zero one times zero point nine nine—square root of one point nine eight, equal to one point four zero seven one—while Poisson Standard Deviation is square root of two, equal to one point four one four two; almost identical.

> 1 B: "Binomial SD = √1.98 = 1.4071 vs Poisson SD = √2 = 1.4142"

N085 · Try one fast Poisson approximation yourself: five hundred new debit cards are issued with a defect rate of zero point zero zero two, and e to the minus one is given as zero point three six seven nine; find the probability that zero cards are defective.

> 1 B: "Learner Sum 6: n = 500, p = 0.002, e to the power −1 = 0.3679 | Find: P(0)" · H: 10 s

N086 · Multiply five hundred by zero point zero zero two to get lambda equal to one.

> 1 B: "λ = 500 × 0.002 = 1"

N087 · With lambda equal to one, P of zero is simply e to the minus one, which is zero point three six seven nine.

> 1 G: "P(0) = e to the power −1 = 0.3679"

N087a · Before we wrap up Poisson, watch out for one unusual past-paper twist when lambda is very large: a restaurant gets one hundred visitors a day on average, and the question asks for the chance of getting exactly one hundred. Your calculator cannot work out the factorial of one hundred.


> 1 B: "λ = 100 · P(X = 100) = ?" · 2 N: "100! → calculator error"

N087b · When the count asked equals a large average lambda, the bell curve gives a quick exam shortcut: one divided by the square root of two times pi times lambda.


> 1 C: "large λ: P(X = λ) ≈ 1 ÷ √(2 × π × λ)"

N087c · Take pi as three point one four one six. Two times pi, times a hundred, is six hundred and twenty-eight point three two. Its square root is twenty-five point zero seven. One divided by that is about zero point zero four.


> 1 B: "2 × 3.1416 × 100 = 628.32 → √ = 25.07 → 1 ÷ 25.07 = 0.0399"

N087d · So even the most likely number has only a four per cent chance. In the exam, pick the option closest to zero point zero four.


> 1 N: "past option: 0.0398 · choose the nearest"

N087e · And how far can the crowd swing on a normal day? For a large lambda, we can also estimate the spread with the bell curve, which we will study in full next class. The standard deviation is the square root of lambda, which is ten, and under the bell curve ninety-five per cent of days lie within roughly two standard deviations — one point nine six times ten, or about twenty visitors on either side — from around eighty to one hundred twenty visitors.

> 1 B: "95 % range for large λ: λ ± 1.96 × √λ = 100 ± 19.6 → 80.4 to 119.6"

## Part 4 · Shape Card: Skewness and Kurtosis of Binomial and Poisson

N088 · Past exams also ask how the Binomial and Poisson curves are shaped, starting with the fact that a Poisson curve sits highest near its average, lambda. Two measures tell us more: skewness, how far a curve leans, and kurtosis, how sharp its peak is. Each curve has one short formula for each.

> 1 C: "Shape Card: Binomial vs Poisson Skewness & Kurtosis"

N089 · For a Binomial distribution, skewness is q minus p divided by the square root of n p q — so whenever p equals zero point five, skewness is zero and the curve is perfectly symmetrical. Its kurtosis, written beta-two, is three plus a fraction: one minus six p q on top, and n p q at the bottom.

> 1 B: "Binomial: Skewness = (q − p) ÷ √(npq) | Kurtosis β₂ = 3 + (1 − 6pq) ÷ (npq)"

N090 · For a Poisson distribution, skewness is one divided by the square root of lambda. That number is always above zero, so Poisson always leans to the right. It is positively skewed, and it grows more symmetrical as lambda increases. Its kurtosis, beta-two, is simply three plus one divided by lambda.

> 1 B: "Poisson: Skewness = 1 ÷ √λ (always > 0) | Kurtosis β₂ = 3 + (1 ÷ λ)"

N091 · Quick numbers check on lambda equal to four: square root of four is two, so Poisson skewness is one divided by two equal to zero point five zero, and kurtosis beta-two is three plus one divided by four, equal to three point two five.

> 1 G: "Demo (λ = 4): Skewness = 0.50 | Kurtosis β₂ = 3.25"

## Part 5 · Five-Question Case Study: Mahakoshal Bank, Jabalpur

N092 · Now let us test every tool together at another branch: Mahakoshal Bank in Jabalpur, where Branch Manager Sudhakar, Credit Officer Nidhi, and Risk Officer Arjun are reviewing two audit sheets.

> 1 S: "Mahakoshal Bank, Jabalpur | Sudhakar (BM), Nidhi (Credit), Arjun (Risk)"

N093 · Question one: Nidhi tracks one hundred independent microloans where forty per cent—zero point four zero—are repeat borrowers and sixty per cent—zero point six zero—are first-timers; calculate the Binomial Variance and Standard Deviation of repeat borrowers.

> 1 B: "Case Q1: n = 100, p = 0.40, q = 0.60 | Find: Variance & SD" · H: 20 s

N094 · Variance is one hundred times zero point four zero times zero point six zero, equal to twenty-four; press square root on twenty-four, and the display shows four point eight nine nine zero.

> 1 G: "Q1 Answer: Var = 24 | SD = √24 = 4.8990"

N095 · Question two: Sudhakar checks a small batch of five independent loan files where each has an equal zero point five zero chance of needing collateral re-valuation; find the mode or modes of this Binomial count.

> 1 B: "Case Q2: n = 5, p = 0.50 | Find: Mode(s)" · H: 10 s

N096 · Five plus one is six, times zero point five zero equals exactly three—an exact integer, so the distribution is bimodal with modes two and three.

> 1 G: "Q2 Answer: (5 + 1) × 0.50 = 3 (integer) → Bimodal: 2 and 3"

N097 · Question three: Arjun reviews lobby ATM cash-jam logs averaging lambda equal to two jams per day, with e to the minus two equal to zero point one three five three; find the probability of strictly fewer than two jams in a day.

> 1 B: "Case Q3: λ = 2, e to the power −2 = 0.1353 | Find: P(X < 2)" · H: 20 s

N098 · Strictly fewer than two means zero jams plus one jam: P of zero is zero point one three five three, P of one is zero point one three five three times two equal to zero point two seven zero six, and adding them gives zero point four zero five nine.

> 1 G: "Q3 Answer: P(X < 2) = P(0) + P(1) = 0.1353 + 0.2706 = 0.4059"

N099 · Question four: on peak festival days, Arjun's ATM alert rate rises to a Poisson mean of lambda equal to four per day; state the Variance and compute the Standard Deviation.

> 1 B: "Case Q4: Poisson λ = 4 | Find: Variance & SD" · H: 7 s

N100 · In a Poisson distribution, Variance equals the Mean, so Variance is four, and Standard Deviation is the square root of four, which is exactly two.

> 1 G: "Q4 Answer: Var = 4 | SD = √4 = 2"

N101 · Question five: if Arjun's daily Poisson rate climbs further from four to six, does the skewness of the distribution increase or decrease?

> 1 B: "Case Q5: λ rises 4 → 6 | Effect on Poisson skewness?" · H: 7 s

N102 · It decreases: Poisson skewness is one divided by the square root of lambda, so it drops from zero point five zero at lambda four down to zero point four zero eight two at lambda six as the curve grows more symmetrical.

> 1 G: "Q5 Answer: Decreases (0.50 → 0.4082)"

## Part 6 · Five-Question Exam Round, Recall, and Homework

N103 · Let us finish with five fast exam-style questions. Question one: in which distribution is Variance strictly smaller than the Mean, and in which distribution does Variance equal the Mean?

> 1 B: "Exam Round Q1: Var < Mean vs Var = Mean" · H: 8 s

N104 · Variance is strictly smaller than Mean in the Binomial distribution, and Variance equals Mean in the Poisson distribution.

> 1 G: "Binomial: Var < Mean | Poisson: Var = Mean"

N105 · Question two: in the Poisson probability formula, what does the letter e represent, and what is its approximate numerical value?

> 1 B: "Exam Round Q2: Meaning & value of e" · H: 8 s

N106 · It is a mathematical constant approximately equal to two point seven one eight—never an error term.

> 1 G: "e ≈ 2.718 (constant)"

N107 · Question three, in the style of a past paper: a call centre averages one hundred calls per day under a Poisson distribution; if the daily average rises from one hundred to one hundred and twenty calls, what happens to the probability of receiving exactly one hundred calls?

> 1 B: "Exam Round Q3: λ rises 100 → 120 | Effect on P(X = 100)?" · H: 10 s

N108 · That probability decreases, because the peak of the Poisson curve shifts rightward from one hundred toward one hundred and twenty.

> 1 G: "P(X = 100) decreases (peak shifts away from 100)"

N109 · Question four: if a branch averages two errors per hour, can you compute the hourly probability of one error and multiply that probability by three to get the three-hour probability?

> 1 B: "Exam Round Q4: Scaling trap" · H: 5 s

N110 · No—never multiply probabilities by time; scale lambda to six first, then compute the Poisson probability.

> 1 G: "Scale λ first (2 × 3 = 6), never scale probability"

N111 · Question five: what is the formula for the skewness of a Binomial distribution, and when does it equal zero?

> 1 B: "Exam Round Q5: Binomial skewness formula" · H: 10 s

N112 · Skewness equals q minus p divided by the square root of n p q, and it equals zero whenever p equals zero point five zero.

> 1 G: "Skewness = (q − p) ÷ √(npq); equals 0 when p = 0.50"

N113 · Before we close today's notebook, recall four things: the Binomial conditions and spread, the Binomial mode, the Poisson mean and its scaling, and the bridge from Binomial to Poisson.

> 1 C: "Closing recall: 4 core rules of A11" · H: 12 s

N114 · Binomial needs fixed n independent yes-or-no trials with Variance smaller than Mean; Binomial mode drops decimals on non-integers and is bimodal on exact integers; Poisson has Mean equal to Variance equal to lambda and always scales lambda before computing; and large n with small p links Binomial to Poisson via lambda equal to n p.

> 1 G: "4 core rules recapped"

> 1 M: centre "Binomial and Poisson" · "Binomial BINS Conditions: Binary two outcomes; Independent trials; Fixed count n; Same probability p, q=1-p" · "Binomial Probability: P(r) = nCr pʳ qⁿ⁻ʳ; At least one = 1 - P(0); At most one includes P(0) (trap)" · "Binomial Spread and Mode: Mean = np, Variance = npq; Variance always below mean; Reverse q = Variance / Mean; Mode m=(n+1)p, integer bimodal (trap)" · "Poisson Distribution: Rare events in fixed window; Mean = Variance = lambda; SD = root(lambda), e = 2.718; P(x) = e to the power -lambda lambdaˣ / x!" · "Poisson Scaling and Bridge: Scale lambda before computing probability; Large n, small p: lambda = np; Recurrence: P(x) = P(x-1) lambda/x" · "Skewness and Kurtosis: Binomial skew = (q-p)/root(npq); Binomial kurtosis = 3 + (1-6pq)/npq; Poisson skew = 1/root(lambda); Poisson kurtosis = 3 + 1/lambda"

N115 · Watch two common slips: picking four point five as the Binomial mode when n is eight and p is zero point five, and forgetting P of zero inside an at-most Poisson sum.

> 1 C: "Near-miss watch: Floor non-integer mode (4.5 → 4) | Always include P(0)"

N116 · Here is your homework sum for our next class: if a Poisson random variable has a variance of sixteen, what are its mean and standard deviation?

> 1 C: "Homework for A12: Poisson Variance = 16 → Find Mean & SD" · H: 3 s

N117 · Today we counted discrete whole numbers; next class, Alka opens a file of continuous measurements—exact borrower wait times and asset returns—as we enter the Normal distribution and the Z-table.

> 1 N: "Next class bridge: A12 Normal Distribution & Z-Table"

N118 · Keep that Binomial-versus-Poisson split clear in your head, and I will meet you in our next class.

> 1 S: "Closing slate · End of A11"
