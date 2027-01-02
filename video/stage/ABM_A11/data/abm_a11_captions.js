window.ABM_A11_CAPTIONS = [
  {
    "id": "N001",
    "start": 0.5,
    "end": 5.1,
    "text": "Keep your basic calculator beside your notebook, and let us count what repeats."
  },
  {
    "id": "N002",
    "start": 6.04,
    "end": 22.78,
    "text": "Last class ended with one yes-or-no trial: one borrower pays the EMI, or does not. We found that its variance is simply p times q, the chance of yes times the chance of no. Keep that p and q; today they carry the whole class."
  },
  {
    "id": "N003",
    "start": 23.6,
    "end": 34.98,
    "text": "Now Branch Manager Alka puts the exact follow-up question on the conference table: what happens when Gomti Bank repeats that same yes-or-no check across ten independent loans in a row?"
  },
  {
    "id": "N004",
    "start": 39.54,
    "end": 52.66,
    "text": "Right beside Alka's loan batch sits a second counting problem from Operations Officer Farooq: unexpected breakdowns at the lobby ATM, averaging three breakdowns a day, with no fixed upper limit on how many could strike."
  },
  {
    "id": "N005",
    "start": 53.3,
    "end": 69.56,
    "text": "Those two branch problems introduce the two most tested discrete probability distributions in banking: the Binomial distribution for a fixed number of yes-or-no trials, and the Poisson distribution for rare independent events arriving over a fixed window of time or space."
  },
  {
    "id": "N006",
    "start": 70.36,
    "end": 80.32,
    "text": "Let us start with Alka's fixed loan batch and set out the four conditions a Binomial setting must satisfy, remembered cleanly by the letters B, I, N, S."
  },
  {
    "id": "N007",
    "start": 81.1,
    "end": 93.6,
    "text": "B stands for Binary: every single trial has exactly two mutually exclusive outcomes: either success or failure, such as rejected or approved, default or paid on time."
  },
  {
    "id": "N008",
    "start": 94.32,
    "end": 101.0,
    "text": "I stands for Independent: the outcome of one loan file never changes the probability of the next loan file."
  },
  {
    "id": "N009",
    "start": 101.6,
    "end": 110.16,
    "text": "N stands for Number fixed: you know the exact count of trials n in advance, say five loans or ten loans, before you begin counting."
  },
  {
    "id": "N010",
    "start": 110.86,
    "end": 121.78,
    "text": "S stands for Same probability: the probability of success p stays constant on every single trial, and the probability of failure q is always one minus p."
  },
  {
    "id": "N011",
    "start": 122.5,
    "end": 136.24,
    "text": "Whenever all four BINS conditions hold, the probability of getting exactly r successes out of n trials equals n C r, multiplied by p raised to the power r, multiplied by q raised to the power n minus r."
  },
  {
    "id": "N012",
    "start": 136.84,
    "end": 150.06,
    "text": "Remember from our probability class that n C r counts how many ways r successes can land inside n slots, while p to the power r times q to the power n minus r gives the chance of each specific sequence."
  },
  {
    "id": "N013",
    "start": 150.8,
    "end": 157.08,
    "text": "Let us work Dheeraj's first small batch right now on a basic calculator with no power key and no brackets."
  },
  {
    "id": "N014",
    "start": 157.86,
    "end": 168.92,
    "text": "Suppose Dheeraj checks a fixed batch of five independent retail loans, where each loan has a ten per cent, zero point one zero, chance of defaulting, so q is zero point nine zero."
  },
  {
    "id": "N015",
    "start": 169.62,
    "end": 177.96,
    "text": "Try the first one on your calculator, and pause the video if you need longer. What is the probability that exactly two loans out of five default?"
  },
  {
    "id": "N016",
    "start": 203.66,
    "end": 211.0,
    "text": "Step one: compute five C two: five times four divided by two equals ten. Jot down ten."
  },
  {
    "id": "N017",
    "start": 211.46,
    "end": 226.22,
    "text": "Step two: compute zero point one zero squared: press zero point one, times, zero point one, equals zero point zero one. Multiply by ten: your display shows zero point one. Jot that down."
  },
  {
    "id": "N018",
    "start": 226.52,
    "end": 237.36,
    "text": "Step three: compute zero point nine zero cubed: press zero point nine, times, zero point nine, times, zero point nine, equals zero point seven two nine."
  },
  {
    "id": "N019",
    "start": 238.22,
    "end": 248.56,
    "text": "Step four: multiply zero point one by zero point seven two nine: your display reads zero point zero seven two nine, or seven point two nine per cent."
  },
  {
    "id": "N020",
    "start": 248.56,
    "end": 257.84,
    "text": "Now watch how fast the complement rule handles the follow-up question often paired with this: what is the probability that at least one loan defaults?"
  },
  {
    "id": "N021",
    "start": 283.36,
    "end": 298.98,
    "text": "Instead of adding every positive default count from one up to five separately, compute zero defaults first: five C zero is one and zero point one to the zero is one, so P of zero is simply zero point nine to the fifth power."
  },
  {
    "id": "N022",
    "start": 299.34,
    "end": 308.06,
    "text": "On your basic calculator, multiply zero point nine by itself five times in a row, and the display reads zero point five nine zero four nine."
  },
  {
    "id": "N023",
    "start": 308.38,
    "end": 320.337,
    "text": "Subtract from one: press one, minus, zero point five nine zero four nine, equals zero point four zero nine five one: rounded to zero point four zero nine five."
  },
  {
    "id": "N024",
    "start": 320.337,
    "end": 328.66,
    "text": "One more slice from the same five-loan batch: what is the probability of at most one default, meaning X less than or equal to one?"
  },
  {
    "id": "N025",
    "start": 359.22,
    "end": 364.96,
    "text": "Never forget zero. At most one always means zero defaults plus one default."
  },
  {
    "id": "N026",
    "start": 365.58,
    "end": 378.92,
    "text": "Compute P of one: five C one is five, times zero point one zero gives zero point five, times zero point nine to the fourth power, zero point six five six one, gives zero point three two eight zero five."
  },
  {
    "id": "N027",
    "start": 379.82,
    "end": 392.34,
    "text": "Add P of zero and P of one: zero point five nine zero four nine plus zero point three two eight zero five equals zero point nine one eight five four: or zero point nine one eight five."
  },
  {
    "id": "N028",
    "start": 393.1,
    "end": 396.6,
    "text": "Now pick up your basic calculator and try a four-loan batch yourself."
  },
  {
    "id": "N029",
    "start": 397.12,
    "end": 414.0,
    "text": "Out of four independent loans, each has a zero point two zero chance of late payment and a zero point eight zero chance of timely payment. Pause the video for a minute and find four probabilities in order: zero late loans, at least one, exactly one, and at most one."
  },
  {
    "id": "N030",
    "start": 444.4,
    "end": 469.18,
    "text": "Check your display step by step: P of zero is zero point eight to the fourth power: zero point eight times zero point eight is zero point six four, times zero point six four gives zero point four zero nine six; so P of at least one is one minus zero point four zero nine six, equal to zero point five nine zero four."
  },
  {
    "id": "N031",
    "start": 469.18,
    "end": 485.54,
    "text": "For P of one, four times zero point two zero is zero point eight zero, times zero point eight cubed, zero point five one two, gives zero point four zero nine six; adding P of zero plus P of one gives zero point eight one nine two for at most one late loan."
  },
  {
    "id": "N032",
    "start": 486.18,
    "end": 499.42,
    "text": "Now let us return to Alka's full batch of ten retail loan applications, where each application independently has a twenty per cent, zero point two zero, rejection probability, so q is zero point eight zero."
  },
  {
    "id": "N033",
    "start": 499.96,
    "end": 515.9,
    "text": "You never need a giant probability table to find the average and spread of a Binomial count: Mean equals n times p, Variance equals n times p times q, and Standard Deviation equals the square root of n times p times q."
  },
  {
    "id": "N034",
    "start": 516.28,
    "end": 535.7,
    "text": "On Alka's ten-loan batch, press ten, times, zero point two, equals two point zero zero for the Mean; multiply two by zero point eight to get one point six zero for the Variance; then press the square-root key on one point six zero to get a Standard Deviation of one point two six four nine."
  },
  {
    "id": "N035",
    "start": 536.42,
    "end": 550.72,
    "text": "Here is the most asked rule of the Binomial distribution: because Variance equals Mean multiplied by q, and q is strictly less than one, in a Binomial distribution Variance is always strictly smaller than the Mean."
  },
  {
    "id": "N036",
    "start": 551.12,
    "end": 560.46,
    "text": "If an exam option claims a Binomial distribution has a Mean of five and a Variance of six, cross it out instantly: that is mathematically impossible."
  },
  {
    "id": "N037",
    "start": 561.1,
    "end": 575.44,
    "text": "That exact relationship, Variance equals Mean times q, unlocks a classic reverse exam problem: what if a question gives you only the Mean and the Variance, and asks you to recover q, p, and the sample size n?"
  },
  {
    "id": "N038",
    "start": 580.04,
    "end": 590.06,
    "text": "Suppose Regional Credit Head Kalpana hands Dheeraj a Binomial summary showing a Mean of six and a Variance of four point two, and asks how many loans were in the batch."
  },
  {
    "id": "N039",
    "start": 590.7,
    "end": 599.14,
    "text": "Step one: divide Variance by Mean to isolate q: press four point two, divided by, six, equals zero point seven zero."
  },
  {
    "id": "N040",
    "start": 599.74,
    "end": 607.62,
    "text": "Step two: subtract q from one to find p: one minus zero point seven zero equals zero point three zero."
  },
  {
    "id": "N041",
    "start": 608.1,
    "end": 616.58,
    "text": "Step three: divide Mean by p to recover n: press six, divided by, zero point three zero, equals twenty loans."
  },
  {
    "id": "N042",
    "start": 617.1,
    "end": 624.42,
    "text": "Check it forward: twenty times zero point three zero is six, and six times zero point seven zero is four point two."
  },
  {
    "id": "N043",
    "start": 624.74,
    "end": 634.0,
    "text": "Your turn on the calculator: a Binomial distribution has a Mean of eight and a Variance of four point eight; find q, p, and n."
  },
  {
    "id": "N044",
    "start": 649.68,
    "end": 670.02,
    "text": "Divide four point eight by eight to get q equal to zero point six zero; subtract from one to get p equal to zero point four zero; divide eight by zero point four zero to get n equal to twenty: verify: twenty times zero point four is eight, times zero point six is four point eight."
  },
  {
    "id": "N045",
    "start": 670.02,
    "end": 677.3,
    "text": "Now a question that past exams like to ask: finding the Mode: the single most likely count of successes."
  },
  {
    "id": "N046",
    "start": 678.16,
    "end": 682.58,
    "text": "Compute the test number m equal to n plus one, multiplied by p."
  },
  {
    "id": "N047",
    "start": 682.92,
    "end": 700.08,
    "text": "Look at our first case, Alka's ten-loan batch with p equal to zero point two zero: ten plus one is eleven, times zero point two zero equals two point two: not an integer, so drop the decimal and keep only the whole number part: the unique mode is two."
  },
  {
    "id": "N048",
    "start": 700.6,
    "end": 721.02,
    "text": "Now take the famous past-exam trap: n equals eight and p equals zero point five zero. Eight plus one is nine, times zero point five zero equals four point five: never pick four point five as the mode. A discrete loan count cannot be four point five, so drop the decimal to get the unique mode of four."
  },
  {
    "id": "N049",
    "start": 721.4,
    "end": 735.56,
    "text": "Now take the second case, where m lands on an exact whole integer: suppose n equals eleven and p equals zero point two five. Eleven plus one is twelve, times zero point two five equals exactly three."
  },
  {
    "id": "N050",
    "start": 736.04,
    "end": 750.9,
    "text": "Whenever n plus one times p is an exact integer, the Binomial distribution is bimodal: two neighbouring counts tie for the peak, at m minus one and m, so here both two and three are modes with the same probability."
  },
  {
    "id": "N051",
    "start": 751.48,
    "end": 758.8,
    "text": "Keep that rule clear in one line: non-integer drops the decimal; exact integer keeps itself and one below."
  },
  {
    "id": "N052",
    "start": 759.24,
    "end": 767.92,
    "text": "Your turn right now: a Binomial batch has n equal to fourteen and p equal to zero point four zero; find its mode or modes."
  },
  {
    "id": "N053",
    "start": 778.46,
    "end": 789.32,
    "text": "Fourteen plus one is fifteen, times zero point four zero equals exactly six: an exact integer, so the distribution is bimodal with two modes, five and six."
  },
  {
    "id": "N054",
    "start": 789.757,
    "end": 800.157,
    "text": "Now turn from Alka's fixed loan batch to Operations Officer Farooq's lobby ATM log, where breakdowns arrive randomly through the day with no fixed cap n."
  },
  {
    "id": "N055",
    "start": 800.157,
    "end": 816.337,
    "text": "Whenever we count rare, independent events occurring at a constant average rate lambda inside a fixed interval of time or space, ATM breakdowns per day, helpdesk calls per hour, or printing errors per page, we use the Poisson distribution."
  },
  {
    "id": "N056",
    "start": 816.697,
    "end": 830.017,
    "text": "Notice the signature identity that separates Poisson from Binomial in one glance: in a Poisson distribution, Mean equals Variance equals lambda, and Standard Deviation equals the square root of lambda."
  },
  {
    "id": "N057",
    "start": 830.497,
    "end": 841.217,
    "text": "The Poisson probability formula for exactly x events is e raised to the power minus lambda, times lambda raised to the power x, all divided by x factorial."
  },
  {
    "id": "N058",
    "start": 841.217,
    "end": 857.497,
    "text": "And on a basic calculator, you do not even need factorials after P of zero: since P of zero equals e to the minus lambda, each new probability P of x equals the previous probability times lambda, divided by that new count x."
  },
  {
    "id": "N059",
    "start": 857.997,
    "end": 867.837,
    "text": "One quick warning about the letter e in this formula: e is not an error term: it is the mathematical constant approximately equal to two point seven one eight."
  },
  {
    "id": "N060",
    "start": 867.837,
    "end": 882.717,
    "text": "Usually the exam prints e to the minus lambda right inside the question. If it is ever missing and lambda is a whole number, multiply two point seven one eight by itself lambda times, jot that down, and divide one by that number."
  },
  {
    "id": "N061",
    "start": 883.257,
    "end": 900.217,
    "text": "Let us work Farooq's ATM log together: breakdowns average lambda equal to three per day, and we are given e to the minus three equal to zero point zero four nine eight; find the Standard Deviation, P of zero, P of two, and P of at most two breakdowns."
  },
  {
    "id": "N062",
    "start": 901.037,
    "end": 915.417,
    "text": "First, Standard Deviation is the square root of three: press three, press square root, and the display shows one point seven three two one. Next, P of zero is simply e to the minus three, which is zero point zero four nine eight."
  },
  {
    "id": "N063",
    "start": 916.177,
    "end": 928.657,
    "text": "Now use the recurrence shortcut on your calculator: with zero point zero four nine eight on display, press times three, equals zero point one four nine four: that is P of one. Jot it down."
  },
  {
    "id": "N064",
    "start": 929.137,
    "end": 938.897,
    "text": "With zero point one four nine four still on display, press times three, divided by two, equals zero point two two four one: that is P of two."
  },
  {
    "id": "N065",
    "start": 939.397,
    "end": 954.117,
    "text": "Finally, for at most two breakdowns, add all three counts: never forget zero. Zero point zero four nine eight plus zero point one four nine four plus zero point two two four one equals zero point four two three three."
  },
  {
    "id": "N066",
    "start": 954.697,
    "end": 971.097,
    "text": "As a quick check, factor out e to the minus three: add one, plus three, plus three squared over two, which is four point five, to get eight point five, and multiply by zero point zero four nine eight to reach zero point four two three three again."
  },
  {
    "id": "N067",
    "start": 971.597,
    "end": 987.157,
    "text": "Now your turn on the basic calculator: suppose helpdesk errors average lambda equal to two per shift, with e to the minus two given as zero point one three five three; find P of one error, and P of at least one error."
  },
  {
    "id": "N068",
    "start": 1002.537,
    "end": 1009.017,
    "text": "P of one equals zero point one three five three times two, which is zero point two seven zero six."
  },
  {
    "id": "N069",
    "start": 1009.497,
    "end": 1021.377,
    "text": "And P of at least one uses the complement rule: one minus P of zero: press one, minus, zero point one three five three, equals zero point eight six four seven."
  },
  {
    "id": "N070",
    "start": 1022.357,
    "end": 1032.657,
    "text": "Now watch a very common time-window twist in Poisson problems: what if the question gives an hourly rate, yet asks for a twenty-minute window or a six-hour shift?"
  },
  {
    "id": "N071",
    "start": 1037.137,
    "end": 1051.037,
    "text": "Suppose Farooq's call desk receives an average of six calls per hour, and Alka asks for the probability of receiving exactly two calls in a twenty-minute window, given e to the minus two equal to zero point one three five three."
  },
  {
    "id": "N072",
    "start": 1051.737,
    "end": 1057.897,
    "text": "Never compute an hourly probability and divide it by three: always scale lambda proportionally first."
  },
  {
    "id": "N073",
    "start": 1058.477,
    "end": 1068.497,
    "text": "Twenty minutes is one-third of sixty minutes, so press six, times twenty, divided by sixty, equals a new lambda of two calls per twenty minutes."
  },
  {
    "id": "N074",
    "start": 1068.857,
    "end": 1081.477,
    "text": "Now apply the Poisson formula with lambda equal to two: P of two equals zero point one three five three times two times two divided by two, which is zero point two seven zero six."
  },
  {
    "id": "N075",
    "start": 1081.797,
    "end": 1095.942,
    "text": "Try scaling lambda yourself: a branch server averages one glitch every two hours; find the probability of exactly one glitch during a six-hour banking day, given e to the minus three equal to zero point zero four nine eight."
  },
  {
    "id": "N076",
    "start": 1111.272,
    "end": 1120.497,
    "text": "Six hours is three blocks of two hours, so scale lambda first: one times six divided by two equals three glitches per six-hour day."
  },
  {
    "id": "N077",
    "start": 1120.937,
    "end": 1129.077,
    "text": "Now multiply e to the minus three by three: zero point zero four nine eight times three equals zero point one four nine four."
  },
  {
    "id": "N078",
    "start": 1129.717,
    "end": 1136.077,
    "text": "Remember this simple order: when the time window changes, scale lambda first, then compute the probability."
  },
  {
    "id": "N079",
    "start": 1136.077,
    "end": 1141.777,
    "text": "Finally, what connects our two worlds, Binomial and Poisson, into one bridge?"
  },
  {
    "id": "N080",
    "start": 1146.337,
    "end": 1165.277,
    "text": "Whenever a Binomial problem has a very large number of trials n and a very small success probability p, computing huge powers like zero point nine nine to the two hundredth power is painful on a basic calculator, so Poisson steps in cleanly by setting lambda equal to n times p."
  },
  {
    "id": "N081",
    "start": 1165.277,
    "end": 1178.637,
    "text": "Suppose Lucknow's clearing cell processes two hundred cheques with a one per cent, zero point zero one, bounce probability, and we are given e to the minus two equal to zero point one three five three."
  },
  {
    "id": "N082",
    "start": 1179.457,
    "end": 1196.877,
    "text": "Set lambda equal to two hundred times zero point zero one, which is two. Then P of zero bounces is zero point one three five three, and P of one bounce is zero point one three five three times two, which is zero point two seven zero six."
  },
  {
    "id": "N083",
    "start": 1197.937,
    "end": 1213.577,
    "text": "Adding P of zero and P of one gives zero point four zero five nine for at most one bounce, so the probability of two or more bounces is one minus zero point four zero five nine, equal to zero point five nine four one."
  },
  {
    "id": "N084",
    "start": 1214.497,
    "end": 1238.237,
    "text": "Check how close the two spreads are: exact Binomial Standard Deviation is the square root of two hundred times zero point zero one times zero point nine nine, square root of one point nine eight, equal to one point four zero seven one, while Poisson Standard Deviation is square root of two, equal to one point four one four two; almost identical."
  },
  {
    "id": "N085",
    "start": 1239.117,
    "end": 1255.697,
    "text": "Try one fast Poisson approximation yourself: five hundred new debit cards are issued with a defect rate of zero point zero zero two, and e to the minus one is given as zero point three six seven nine; find the probability that zero cards are defective."
  },
  {
    "id": "N086",
    "start": 1266.477,
    "end": 1271.657,
    "text": "Multiply five hundred by zero point zero zero two to get lambda equal to one."
  },
  {
    "id": "N087",
    "start": 1272.157,
    "end": 1279.437,
    "text": "With lambda equal to one, P of zero is simply e to the minus one, which is zero point three six seven nine."
  },
  {
    "id": "N087a",
    "start": 1279.957,
    "end": 1297.757,
    "text": "Before we wrap up Poisson, watch out for one unusual past-paper twist when lambda is very large: a restaurant gets one hundred visitors a day on average, and the question asks for the chance of getting exactly one hundred. Your calculator cannot work out the factorial of one hundred."
  },
  {
    "id": "N087b",
    "start": 1298.337,
    "end": 1308.817,
    "text": "When the count asked equals a large average lambda, the bell curve gives a quick exam shortcut: one divided by the square root of two times pi times lambda."
  },
  {
    "id": "N087c",
    "start": 1309.357,
    "end": 1323.557,
    "text": "Take pi as three point one four one six. Two times pi, times a hundred, is six hundred and twenty-eight point three two. Its square root is twenty-five point zero seven. One divided by that is about zero point zero four."
  },
  {
    "id": "N087d",
    "start": 1323.957,
    "end": 1331.997,
    "text": "So even the most likely number has only a four per cent chance. In the exam, pick the option closest to zero point zero four."
  },
  {
    "id": "N087e",
    "start": 1332.517,
    "end": 1361.517,
    "text": "And how far can the crowd swing on a normal day? For a large lambda, we can also estimate the spread with the bell curve, which we will study in full next class. The standard deviation is the square root of lambda, which is ten, and under the bell curve ninety-five per cent of days lie within roughly two standard deviations, one point nine six times ten, or about twenty visitors on either side, from around eighty to one hundred twenty visitors."
  },
  {
    "id": "N088",
    "start": 1362.097,
    "end": 1383.617,
    "text": "Past exams also ask how the Binomial and Poisson curves are shaped, starting with the fact that a Poisson curve sits highest near its average, lambda. Two measures tell us more: skewness, how far a curve leans, and kurtosis, how sharp its peak is. Each curve has one short formula for each."
  },
  {
    "id": "N089",
    "start": 1384.097,
    "end": 1407.017,
    "text": "For a Binomial distribution, skewness is q minus p divided by the square root of n p q: so whenever p equals zero point five, skewness is zero and the curve is perfectly symmetrical. Its kurtosis, written beta-two, is three plus a fraction: one minus six p q on top, and n p q at the bottom."
  },
  {
    "id": "N090",
    "start": 1407.677,
    "end": 1428.617,
    "text": "For a Poisson distribution, skewness is one divided by the square root of lambda. That number is always above zero, so Poisson always leans to the right. It is positively skewed, and it grows more symmetrical as lambda increases. Its kurtosis, beta-two, is simply three plus one divided by lambda."
  },
  {
    "id": "N091",
    "start": 1429.317,
    "end": 1445.417,
    "text": "Quick numbers check on lambda equal to four: square root of four is two, so Poisson skewness is one divided by two equal to zero point five zero, and kurtosis beta-two is three plus one divided by four, equal to three point two five."
  },
  {
    "id": "N092",
    "start": 1445.876,
    "end": 1458.436,
    "text": "Now let us test every tool together at another branch: Mahakoshal Bank in Jabalpur, where Branch Manager Sudhakar, Credit Officer Nidhi, and Risk Officer Arjun are reviewing two audit sheets."
  },
  {
    "id": "N093",
    "start": 1459.216,
    "end": 1475.856,
    "text": "Question one: Nidhi tracks one hundred independent microloans where forty per cent, zero point four zero, are repeat borrowers and sixty per cent, zero point six zero, are first-timers; calculate the Binomial Variance and Standard Deviation of repeat borrowers."
  },
  {
    "id": "N094",
    "start": 1496.596,
    "end": 1508.476,
    "text": "Variance is one hundred times zero point four zero times zero point six zero, equal to twenty-four; press square root on twenty-four, and the display shows four point eight nine nine zero."
  },
  {
    "id": "N095",
    "start": 1509.036,
    "end": 1522.796,
    "text": "Question two: Sudhakar checks a small batch of five independent loan files where each has an equal zero point five zero chance of needing collateral re-valuation; find the mode or modes of this Binomial count."
  },
  {
    "id": "N096",
    "start": 1533.356,
    "end": 1543.956,
    "text": "Five plus one is six, times zero point five zero equals exactly three: an exact integer, so the distribution is bimodal with modes two and three."
  },
  {
    "id": "N097",
    "start": 1544.476,
    "end": 1559.276,
    "text": "Question three: Arjun reviews lobby ATM cash-jam logs averaging lambda equal to two jams per day, with e to the minus two equal to zero point one three five three; find the probability of strictly fewer than two jams in a day."
  },
  {
    "id": "N098",
    "start": 1579.876,
    "end": 1596.636,
    "text": "Strictly fewer than two means zero jams plus one jam: P of zero is zero point one three five three, P of one is zero point one three five three times two equal to zero point two seven zero six, and adding them gives zero point four zero five nine."
  },
  {
    "id": "N099",
    "start": 1597.216,
    "end": 1608.156,
    "text": "Question four: on peak festival days, Arjun's ATM alert rate rises to a Poisson mean of lambda equal to four per day; state the Variance and compute the Standard Deviation."
  },
  {
    "id": "N100",
    "start": 1615.616,
    "end": 1624.296,
    "text": "In a Poisson distribution, Variance equals the Mean, so Variance is four, and Standard Deviation is the square root of four, which is exactly two."
  },
  {
    "id": "N101",
    "start": 1624.716,
    "end": 1632.936,
    "text": "Question five: if Arjun's daily Poisson rate climbs further from four to six, does the skewness of the distribution increase or decrease?"
  },
  {
    "id": "N102",
    "start": 1640.456,
    "end": 1654.176,
    "text": "It decreases: Poisson skewness is one divided by the square root of lambda, so it drops from zero point five zero at lambda four down to zero point four zero eight two at lambda six as the curve grows more symmetrical."
  },
  {
    "id": "N103",
    "start": 1654.696,
    "end": 1665.596,
    "text": "Let us finish with five fast exam-style questions. Question one: in which distribution is Variance strictly smaller than the Mean, and in which distribution does Variance equal the Mean?"
  },
  {
    "id": "N104",
    "start": 1674.036,
    "end": 1680.656,
    "text": "Variance is strictly smaller than Mean in the Binomial distribution, and Variance equals Mean in the Poisson distribution."
  },
  {
    "id": "N105",
    "start": 1681.256,
    "end": 1689.316,
    "text": "Question two: in the Poisson probability formula, what does the letter e represent, and what is its approximate numerical value?"
  },
  {
    "id": "N106",
    "start": 1697.716,
    "end": 1704.576,
    "text": "It is a mathematical constant approximately equal to two point seven one eight: never an error term."
  },
  {
    "id": "N107",
    "start": 1704.976,
    "end": 1721.476,
    "text": "Question three, in the style of a past paper: a call centre averages one hundred calls per day under a Poisson distribution; if the daily average rises from one hundred to one hundred and twenty calls, what happens to the probability of receiving exactly one hundred calls?"
  },
  {
    "id": "N108",
    "start": 1731.996,
    "end": 1738.936,
    "text": "That probability decreases, because the peak of the Poisson curve shifts rightward from one hundred toward one hundred and twenty."
  },
  {
    "id": "N109",
    "start": 1740.136,
    "end": 1751.416,
    "text": "Question four: if a branch averages two errors per hour, can you compute the hourly probability of one error and multiply that probability by three to get the three-hour probability?"
  },
  {
    "id": "N110",
    "start": 1756.796,
    "end": 1764.256,
    "text": "No, never multiply probabilities by time; scale lambda to six first, then compute the Poisson probability."
  },
  {
    "id": "N111",
    "start": 1764.816,
    "end": 1771.036,
    "text": "Question five: what is the formula for the skewness of a Binomial distribution, and when does it equal zero?"
  },
  {
    "id": "N112",
    "start": 1781.476,
    "end": 1790.516,
    "text": "Skewness equals q minus p divided by the square root of n p q, and it equals zero whenever p equals zero point five zero."
  },
  {
    "id": "N113",
    "start": 1791.116,
    "end": 1799.336,
    "text": "Before the homework, four things from memory. The conditions of the Binomial, its mode, the mean of the Poisson, and the bridge between the two."
  },
  {
    "id": "N114",
    "start": 1811.836,
    "end": 1836.076,
    "text": "Binomial needs fixed n independent yes-or-no trials with Variance smaller than Mean; Binomial mode drops decimals on non-integers and is bimodal on exact integers; Poisson has Mean equal to Variance equal to lambda and always scales lambda before computing; and large n with small p links Binomial to Poisson via lambda equal to n p."
  },
  {
    "id": "N115",
    "start": 1836.076,
    "end": 1847.536,
    "text": "Watch two common slips: picking four point five as the Binomial mode when n is eight and p is zero point five, and forgetting P of zero inside an at-most Poisson sum."
  },
  {
    "id": "N116",
    "start": 1847.976,
    "end": 1856.196,
    "text": "Here is your homework sum for our next class: if a Poisson random variable has a variance of sixteen, what are its mean and standard deviation?"
  },
  {
    "id": "N117",
    "start": 1859.856,
    "end": 1872.796,
    "text": "Today we counted discrete whole numbers; next class, Alka opens a file of continuous measurements, exact borrower wait times and asset returns, as we enter the Normal distribution and the Z-table."
  },
  {
    "id": "N118",
    "start": 1873.316,
    "end": 1880.236,
    "text": "A fixed number of trials, Binomial. A count without an upper limit, Poisson. Next time, a curve."
  }
];
