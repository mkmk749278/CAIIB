window.CAPTIONS = [
  {
    "t0": 0.5,
    "t1": 4.12,
    "text": "First your homework, the table whose last bracket reads"
  },
  {
    "t0": 4.12,
    "t1": 8.02,
    "text": "above sixty days. The range breaks, because there's no"
  },
  {
    "t0": 8.02,
    "t1": 11.72,
    "text": "highest figure. Quartile deviation still works, because it"
  },
  {
    "t0": 11.72,
    "t1": 14.08,
    "text": "only needs the middle fifty per cent."
  },
  {
    "t0": 14.08,
    "t1": 17.9,
    "text": "Now Kalpana lays two collection reports side by side on"
  },
  {
    "t0": 17.9,
    "t1": 22.04,
    "text": "Alka's desk. Lucknow averages forty lakh with a wobble of"
  },
  {
    "t0": 22.04,
    "t1": 25.96,
    "text": "six lakh. Kanpur averages eighty lakh with a wobble of"
  },
  {
    "t0": 25.96,
    "t1": 28.28,
    "text": "eight. Which branch is steadier?"
  },
  {
    "t0": 28.28,
    "t1": 31.9,
    "text": "Today you will learn to measure spread with variance and"
  },
  {
    "t0": 31.9,
    "t1": 35.5,
    "text": "standard deviation on a basic calculator, for a short list"
  },
  {
    "t0": 35.5,
    "t1": 39.32,
    "text": "of figures and for a grouped table. Then we will see what"
  },
  {
    "t0": 39.32,
    "t1": 42.48,
    "text": "happens to the spread when every figure is shifted or"
  },
  {
    "t0": 42.48,
    "t1": 46.02,
    "text": "scaled, when two groups are merged into one, and when we"
  },
  {
    "t0": 46.02,
    "t1": 49.98,
    "text": "only have a sample. And at the end the coefficient of"
  },
  {
    "t0": 49.98,
    "t1": 52.86,
    "text": "variation will settle Kalpana's two-branch contest."
  },
  {
    "t0": 52.86,
    "t1": 56.48,
    "text": "Stay with Kalpana's question first, because it explains"
  },
  {
    "t0": 56.48,
    "t1": 60.48,
    "text": "why every banker cares about spread. Knowing a branch"
  },
  {
    "t0": 60.48,
    "t1": 64.12,
    "text": "averages forty lakh tells you the centre, not the risk."
  },
  {
    "t0": 64.66,
    "t1": 67.28,
    "text": "One branch might collect thirty-eight to forty-two lakh"
  },
  {
    "t0": 67.28,
    "t1": 71.04,
    "text": "like clockwork, while another swings wildly from ten lakh"
  },
  {
    "t0": 71.04,
    "t1": 74.24,
    "text": "to seventy lakh and still averages forty lakh."
  },
  {
    "t0": 74.84,
    "t1": 78.28,
    "text": "In our previous class, we saw that Range looks only at the"
  },
  {
    "t0": 78.28,
    "t1": 81.78,
    "text": "highest and lowest figures, and Mean Deviation ignores"
  },
  {
    "t0": 81.78,
    "t1": 85.34,
    "text": "plus and minus signs by taking absolute values: which"
  },
  {
    "t0": 85.34,
    "t1": 89.16,
    "text": "blocks deeper algebra. Statisticians needed a spread"
  },
  {
    "t0": 89.16,
    "t1": 93.12,
    "text": "measure that uses every single observation, handles signs"
  },
  {
    "t0": 93.12,
    "t1": 96.46,
    "text": "cleanly through algebra, and works in further analysis."
  },
  {
    "t0": 97.04,
    "t1": 100.44,
    "text": "That measure is Variance and its square root, Standard"
  },
  {
    "t0": 100.44,
    "t1": 101.02,
    "text": "Deviation."
  },
  {
    "t0": 101.68,
    "t1": 104.94,
    "text": "Here is the logic in plain words. First find the"
  },
  {
    "t0": 104.94,
    "t1": 109.04,
    "text": "arithmetic mean. Next measure how far each figure sits"
  },
  {
    "t0": 109.04,
    "t1": 113.12,
    "text": "from that mean: those gaps are called deviations. If you"
  },
  {
    "t0": 113.12,
    "t1": 116.46,
    "text": "simply added the gaps, pluses and minuses would cancel to"
  },
  {
    "t0": 116.46,
    "t1": 120.04,
    "text": "zero. So you square every gap to make every number"
  },
  {
    "t0": 120.04,
    "t1": 123.88,
    "text": "positive, average those squared gaps to get Variance, and"
  },
  {
    "t0": 123.88,
    "t1": 127.5,
    "text": "then take the square root to return to original rupee or"
  },
  {
    "t0": 127.5,
    "t1": 131.0,
    "text": "unit terms. That square root is Standard Deviation."
  },
  {
    "t0": 131.64,
    "t1": 134.74,
    "text": "Because Variance is in squared units, rupees squared,"
  },
  {
    "t0": 135.08,
    "t1": 138.68,
    "text": "which no branch manager can read on a dashboard, we always"
  },
  {
    "t0": 138.68,
    "t1": 142.04,
    "text": "take the square root to get Standard Deviation back in"
  },
  {
    "t0": 142.04,
    "t1": 145.9,
    "text": "plain rupees, hours, or alerts. And notice right away:"
  },
  {
    "t0": 146.28,
    "t1": 150.26,
    "text": "since every squared gap is zero or positive, Variance and"
  },
  {
    "t0": 150.26,
    "t1": 152.52,
    "text": "Standard Deviation can never be negative."
  },
  {
    "t0": 153.14,
    "t1": 156.46,
    "text": "Let us work a full ungrouped sum together on your exam"
  },
  {
    "t0": 156.46,
    "t1": 160.28,
    "text": "calculator: remember, no brackets and no x-squared button,"
  },
  {
    "t0": 160.62,
    "t1": 164.06,
    "text": "so whenever we square a number, we press multiply and type"
  },
  {
    "t0": 164.06,
    "t1": 165.64,
    "text": "that exact number again."
  },
  {
    "t0": 166.06,
    "t1": 169.42,
    "text": "Farooq reads out five days of ATM cash-out alerts at"
  },
  {
    "t0": 169.42,
    "t1": 174.1,
    "text": "Lucknow: fourteen, eighteen, twenty-two, twenty-six, and"
  },
  {
    "t0": 174.1,
    "t1": 177.4,
    "text": "thirty. Find the variance and standard deviation."
  },
  {
    "t0": 178.26,
    "t1": 182.12,
    "text": "Step one: find the arithmetic mean. Add fourteen plus"
  },
  {
    "t0": 182.12,
    "t1": 186.04,
    "text": "eighteen plus twenty-two plus twenty-six plus thirty on"
  },
  {
    "t0": 186.04,
    "t1": 190.38,
    "text": "your calculator: you get one hundred ten. Press divide by"
  },
  {
    "t0": 190.38,
    "t1": 194.04,
    "text": "five equals: the mean is twenty-two alerts."
  },
  {
    "t0": 194.94,
    "t1": 198.3,
    "text": "Step two: subtract the mean of twenty-two from each of the"
  },
  {
    "t0": 198.3,
    "t1": 201.56,
    "text": "five figures to get the five gaps. Fourteen minus"
  },
  {
    "t0": 201.56,
    "t1": 205.32,
    "text": "twenty-two is minus eight. Eighteen minus twenty-two is"
  },
  {
    "t0": 205.32,
    "t1": 208.76,
    "text": "minus four. Twenty-two minus twenty-two is zero."
  },
  {
    "t0": 208.76,
    "t1": 212.8,
    "text": "Twenty-six minus twenty-two is plus four. Thirty minus"
  },
  {
    "t0": 212.8,
    "t1": 217.06,
    "text": "twenty-two is plus eight. Quick check: minus eight minus"
  },
  {
    "t0": 217.06,
    "t1": 222.0,
    "text": "four plus zero plus four plus eight equals zero: your mean"
  },
  {
    "t0": 222.0,
    "t1": 222.68,
    "text": "is right."
  },
  {
    "t0": 223.5,
    "t1": 227.46,
    "text": "Step three: square each gap by multiplying it by itself on"
  },
  {
    "t0": 227.46,
    "t1": 231.0,
    "text": "your basic calculator: ignore the minus sign when squaring"
  },
  {
    "t0": 231.0,
    "t1": 234.3,
    "text": "because a negative times a negative is always positive."
  },
  {
    "t0": 234.94,
    "t1": 238.9,
    "text": "Press eight times eight equals sixty-four. Four times four"
  },
  {
    "t0": 238.9,
    "t1": 242.92,
    "text": "equals sixteen. Zero times zero equals zero. Four times"
  },
  {
    "t0": 242.92,
    "t1": 246.72,
    "text": "four equals sixteen. Eight times eight equals sixty-four."
  },
  {
    "t0": 247.44,
    "t1": 251.42,
    "text": "Step four: add those five squares. Sixty-four plus sixteen"
  },
  {
    "t0": 251.42,
    "t1": 255.08,
    "text": "is eighty, plus zero is eighty, plus sixteen is"
  },
  {
    "t0": 255.08,
    "t1": 258.44,
    "text": "ninety-six, plus sixty-four equals one hundred sixty."
  },
  {
    "t0": 259.14,
    "t1": 262.56,
    "text": "Write that running total down: sum of squared deviations"
  },
  {
    "t0": 262.56,
    "t1": 264.08,
    "text": "equals one hundred sixty."
  },
  {
    "t0": 264.84,
    "t1": 267.82,
    "text": "Now pause right at the division step, because this is"
  },
  {
    "t0": 267.82,
    "t1": 271.42,
    "text": "where a classic exam trap lives. What do we divide one"
  },
  {
    "t0": 271.42,
    "t1": 274.1,
    "text": "hundred sixty by: five, or four?"
  },
  {
    "t0": 274.6,
    "t1": 277.52,
    "text": "If those five days are the entire population we care"
  },
  {
    "t0": 277.52,
    "t1": 281.16,
    "text": "about, say all five working days of that audit week, we"
  },
  {
    "t0": 281.16,
    "t1": 285.26,
    "text": "divide by N, which is five. One hundred sixty divided by"
  },
  {
    "t0": 285.26,
    "t1": 289.16,
    "text": "five equals thirty-two. That is the population variance,"
  },
  {
    "t0": 289.16,
    "t1": 292.58,
    "text": "written sigma squared. Press the square-root key on"
  },
  {
    "t0": 292.58,
    "t1": 296.15,
    "text": "thirty-two: your calculator display shows five point six"
  },
  {
    "t0": 296.15,
    "t1": 300.02,
    "text": "six alerts: the population standard deviation, sigma."
  },
  {
    "t0": 300.18,
    "t1": 303.62,
    "text": "If instead those five days are a sample taken to estimate"
  },
  {
    "t0": 303.62,
    "t1": 307.1,
    "text": "a whole year's ATM behaviour, we divide by n minus one:"
  },
  {
    "t0": 307.1,
    "t1": 311.98,
    "text": "five minus one equals four. One hundred sixty divided by"
  },
  {
    "t0": 311.98,
    "t1": 316.08,
    "text": "four equals forty. That is the sample variance, written s"
  },
  {
    "t0": 316.08,
    "t1": 319.32,
    "text": "squared. Press the square-root key on forty: your"
  },
  {
    "t0": 319.32,
    "t1": 322.88,
    "text": "calculator shows six point three two alerts: the sample"
  },
  {
    "t0": 322.88,
    "t1": 324.48,
    "text": "standard deviation, s."
  },
  {
    "t0": 324.9,
    "t1": 328.56,
    "text": "Why do we divide a sample by n minus one instead of n?"
  },
  {
    "t0": 328.72,
    "t1": 331.88,
    "text": "Because sample figures sit slightly closer to their own"
  },
  {
    "t0": 331.88,
    "t1": 335.36,
    "text": "sample mean than to the true population mean, so dividing"
  },
  {
    "t0": 335.36,
    "t1": 338.46,
    "text": "by n would make the spread look a little too small."
  },
  {
    "t0": 338.92,
    "t1": 341.42,
    "text": "Dividing by n minus one puts that right."
  },
  {
    "t0": 341.88,
    "t1": 345.2,
    "text": "Let us check our sum of squares of one hundred sixty by a"
  },
  {
    "t0": 345.2,
    "t1": 349.46,
    "text": "second, independent method: the shortcut formula: sum of x"
  },
  {
    "t0": 349.46,
    "t1": 353.48,
    "text": "squared, minus n times mean squared. This shortcut is a"
  },
  {
    "t0": 353.48,
    "t1": 357.22,
    "text": "lifesaver whenever the mean comes out as a messy decimal."
  },
  {
    "t0": 357.74,
    "t1": 361.02,
    "text": "Square the five raw figures, not the gaps. Fourteen"
  },
  {
    "t0": 361.02,
    "t1": 364.6,
    "text": "squared is one hundred ninety-six. Eighteen squared, three"
  },
  {
    "t0": 364.6,
    "t1": 367.95,
    "text": "hundred twenty-four. Twenty-two squared, four hundred"
  },
  {
    "t0": 367.95,
    "t1": 371.56,
    "text": "eighty-four. Twenty-six squared, six hundred seventy-six."
  },
  {
    "t0": 372.16,
    "t1": 375.5,
    "text": "And thirty squared, nine hundred. Add the five, and the"
  },
  {
    "t0": 375.5,
    "t1": 377.92,
    "text": "total is two thousand five hundred eighty."
  },
  {
    "t0": 378.3,
    "t1": 381.9,
    "text": "Now compute n times mean times mean on your calculator:"
  },
  {
    "t0": 382.46,
    "t1": 385.54,
    "text": "five times twenty-two equals one hundred ten, times"
  },
  {
    "t0": 385.54,
    "t1": 388.7,
    "text": "twenty-two equals two thousand four hundred twenty."
  },
  {
    "t0": 389.22,
    "t1": 392.25,
    "text": "Subtract: two thousand five hundred eighty minus two"
  },
  {
    "t0": 392.25,
    "t1": 395.46,
    "text": "thousand four hundred twenty equals one hundred sixty:"
  },
  {
    "t0": 396.26,
    "t1": 397.76,
    "text": "matching our deviation table."
  },
  {
    "t0": 398.24,
    "t1": 400.94,
    "text": "What does a standard deviation of five point six six"
  },
  {
    "t0": 400.94,
    "t1": 404.6,
    "text": "alerts mean to Alka? Around an average of twenty-two"
  },
  {
    "t0": 404.6,
    "t1": 407.98,
    "text": "alerts a day, normal daily traffic typically swings"
  },
  {
    "t0": 407.98,
    "t1": 412.44,
    "text": "roughly five to six alerts above or below twenty-two: so a"
  },
  {
    "t0": 412.44,
    "t1": 415.82,
    "text": "day with twenty-seven alerts is routine, while a day with"
  },
  {
    "t0": 415.82,
    "t1": 419.22,
    "text": "forty-five alerts signals a genuine hardware or"
  },
  {
    "t0": 419.22,
    "t1": 420.42,
    "text": "cash-loading breakdown."
  },
  {
    "t0": 420.84,
    "t1": 424.42,
    "text": "One quick exam-hall habit: check whether the question says"
  },
  {
    "t0": 424.42,
    "t1": 428.92,
    "text": "population, census, or all items, divide by N, or says"
  },
  {
    "t0": 428.92,
    "t1": 433.26,
    "text": "sample, divide by n minus one. If an Indian banking exam"
  },
  {
    "t0": 433.26,
    "t1": 436.88,
    "text": "question gives raw numbers silently without saying sample"
  },
  {
    "t0": 436.88,
    "t1": 441.38,
    "text": "or population, check N first and keep n minus one ready to"
  },
  {
    "t0": 441.38,
    "t1": 442.76,
    "text": "match the closest option."
  },
  {
    "t0": 443.08,
    "t1": 446.44,
    "text": "Also watch a fast one-tap question that has appeared in a"
  },
  {
    "t0": 446.44,
    "t1": 449.72,
    "text": "past exam: if the question already hands you the variance,"
  },
  {
    "t0": 450.1,
    "t1": 453.44,
    "text": "say population variance equals sixty-four, do not"
  },
  {
    "t0": 453.44,
    "t1": 457.06,
    "text": "re-square anything. Standard deviation is simply the"
  },
  {
    "t0": 457.06,
    "t1": 460.36,
    "text": "square root of variance, so press the square-root key once"
  },
  {
    "t0": 460.36,
    "t1": 462.38,
    "text": "on sixty-four, and you get eight."
  },
  {
    "t0": 462.38,
    "t1": 467.14,
    "text": "Remember it like this: a population divides by N, a sample"
  },
  {
    "t0": 467.14,
    "t1": 468.98,
    "text": "divides by n minus one."
  },
  {
    "t0": 469.38,
    "t1": 472.36,
    "text": "Your turn at the basic calculator. Five days of"
  },
  {
    "t0": 472.64,
    "t1": 476.1,
    "text": "cheque-clearing delays at a rural counter are six, eight,"
  },
  {
    "t0": 476.1,
    "t1": 480.08,
    "text": "ten, twelve, and fourteen minutes. Compute the arithmetic"
  },
  {
    "t0": 480.08,
    "t1": 483.44,
    "text": "mean, the population standard deviation, and the sample"
  },
  {
    "t0": 483.44,
    "t1": 486.64,
    "text": "standard deviation. Stop the video and take the time you"
  },
  {
    "t0": 486.64,
    "t1": 486.92,
    "text": "need."
  },
  {
    "t0": 522.46,
    "t1": 525.88,
    "text": "Let us check your steps. The five values add up to fifty."
  },
  {
    "t0": 526.14,
    "t1": 530.26,
    "text": "Divide by five, and the mean is ten. The gaps from ten are"
  },
  {
    "t0": 530.26,
    "t1": 534.64,
    "text": "four and two on each side, and one zero. Square them. That"
  },
  {
    "t0": 534.64,
    "t1": 538.38,
    "text": "gives sixteen twice and four twice. Forty in total."
  },
  {
    "t0": 538.7,
    "t1": 542.54,
    "text": "Population variance is forty divided by five, which is"
  },
  {
    "t0": 542.54,
    "t1": 545.72,
    "text": "eight, and its square root is two point eight three"
  },
  {
    "t0": 545.72,
    "t1": 550.04,
    "text": "minutes. Sample variance is forty divided by four, which"
  },
  {
    "t0": 550.04,
    "t1": 553.52,
    "text": "is ten, and its square root is three point one six"
  },
  {
    "t0": 553.52,
    "t1": 553.92,
    "text": "minutes."
  },
  {
    "t0": 554.56,
    "t1": 559.08,
    "text": "So the whole procedure is: mean first, gaps next, square"
  },
  {
    "t0": 559.08,
    "t1": 561.86,
    "text": "each gap, average, then square root."
  },
  {
    "t0": 562.5,
    "t1": 565.76,
    "text": "Now suppose Kalpana hands Dheeraj a frequency table"
  },
  {
    "t0": 565.76,
    "t1": 569.3,
    "text": "instead of five raw numbers: a grouped standard deviation"
  },
  {
    "t0": 569.3,
    "t1": 572.54,
    "text": "problem that has turned up in a past exam. How does the"
  },
  {
    "t0": 572.54,
    "t1": 575.02,
    "text": "method change when values carry frequencies?"
  },
  {
    "t0": 575.76,
    "t1": 579.68,
    "text": "Almost nothing changes at all. Each class midpoint m"
  },
  {
    "t0": 579.68,
    "t1": 583.66,
    "text": "stands in for every item in that row, and its frequency f"
  },
  {
    "t0": 583.66,
    "t1": 587.2,
    "text": "simply tells you how many times that squared gap occurs."
  },
  {
    "t0": 587.88,
    "t1": 591.42,
    "text": "So after you square a row's gap, you multiply it by that"
  },
  {
    "t0": 591.42,
    "t1": 595.54,
    "text": "row's frequency f, add up the f-times-gap-squared column,"
  },
  {
    "t0": 595.86,
    "t1": 598.98,
    "text": "divide by total frequency N, and press square root."
  },
  {
    "t0": 599.44,
    "t1": 603.0,
    "text": "Let us work a four-row grouped table on the board. Lucknow"
  },
  {
    "t0": 603.0,
    "t1": 606.42,
    "text": "groups ten branch loan turnaround times into four classes:"
  },
  {
    "t0": 607.02,
    "t1": 611.16,
    "text": "midpoint ten with frequency two; twenty with three; thirty"
  },
  {
    "t0": 611.16,
    "t1": 614.7,
    "text": "with three; and forty with two. Find the population"
  },
  {
    "t0": 614.7,
    "t1": 615.84,
    "text": "standard deviation."
  },
  {
    "t0": 616.6,
    "t1": 620.78,
    "text": "Step one: find total frequency N and the grouped mean. Add"
  },
  {
    "t0": 620.78,
    "t1": 624.8,
    "text": "frequencies: two plus three plus three plus two equals"
  },
  {
    "t0": 624.8,
    "t1": 628.98,
    "text": "ten. Multiply each midpoint by its frequency: ten times"
  },
  {
    "t0": 628.98,
    "t1": 633.14,
    "text": "two is twenty; twenty times three is sixty; thirty times"
  },
  {
    "t0": 633.14,
    "t1": 637.18,
    "text": "three is ninety; forty times two is eighty. Add them:"
  },
  {
    "t0": 637.6,
    "t1": 641.02,
    "text": "twenty plus sixty plus ninety plus eighty equals two"
  },
  {
    "t0": 641.02,
    "t1": 644.64,
    "text": "hundred fifty. Divide two hundred fifty by ten: the"
  },
  {
    "t0": 644.64,
    "t1": 646.56,
    "text": "grouped mean is twenty-five hours."
  },
  {
    "t0": 647.04,
    "t1": 651.88,
    "text": "Step two: find each midpoint's gap from twenty-five. Row"
  },
  {
    "t0": 651.88,
    "t1": 656.56,
    "text": "one: ten minus twenty-five is minus fifteen. Row two:"
  },
  {
    "t0": 656.56,
    "t1": 661.42,
    "text": "twenty minus twenty-five is minus five. Row three: thirty"
  },
  {
    "t0": 661.42,
    "t1": 665.76,
    "text": "minus twenty-five is plus five. Row four: forty minus"
  },
  {
    "t0": 665.76,
    "t1": 667.8,
    "text": "twenty-five is plus fifteen."
  },
  {
    "t0": 668.34,
    "t1": 672.76,
    "text": "Step three: square each gap, then multiply by that row's"
  },
  {
    "t0": 672.76,
    "t1": 677.16,
    "text": "frequency f. Row one: fifteen times fifteen equals two"
  },
  {
    "t0": 677.16,
    "t1": 680.73,
    "text": "hundred twenty-five, times frequency two equals four"
  },
  {
    "t0": 680.73,
    "t1": 684.58,
    "text": "hundred fifty. Row two: five times five equals"
  },
  {
    "t0": 684.58,
    "t1": 688.22,
    "text": "twenty-five, times frequency three equals seventy-five."
  },
  {
    "t0": 688.8,
    "t1": 692.62,
    "text": "Row three: five times five equals twenty-five, times"
  },
  {
    "t0": 692.62,
    "t1": 696.82,
    "text": "frequency three equals seventy-five. Row four: fifteen"
  },
  {
    "t0": 696.82,
    "t1": 700.1,
    "text": "times fifteen equals two hundred twenty-five, times"
  },
  {
    "t0": 700.1,
    "t1": 702.48,
    "text": "frequency two equals four hundred fifty."
  },
  {
    "t0": 703.34,
    "t1": 706.69,
    "text": "Step four: add the four weighted squares: four hundred"
  },
  {
    "t0": 706.69,
    "t1": 710.5,
    "text": "fifty plus seventy-five is five hundred twenty-five, plus"
  },
  {
    "t0": 710.5,
    "t1": 713.62,
    "text": "seventy-five is six hundred, plus four hundred fifty"
  },
  {
    "t0": 713.62,
    "t1": 717.92,
    "text": "equals one thousand fifty. Divide one thousand fifty by"
  },
  {
    "t0": 717.92,
    "t1": 721.69,
    "text": "total frequency ten: population variance is one hundred"
  },
  {
    "t0": 721.69,
    "t1": 725.7,
    "text": "five. Press square root once on one hundred five: your"
  },
  {
    "t0": 725.7,
    "t1": 728.46,
    "text": "calculator shows ten point two five hours."
  },
  {
    "t0": 729.14,
    "t1": 732.04,
    "text": "Let us verify one thousand fifty using the grouped"
  },
  {
    "t0": 732.04,
    "t1": 736.84,
    "text": "shortcut: sum of f times m squared, minus N times mean"
  },
  {
    "t0": 736.84,
    "t1": 740.84,
    "text": "squared. Take the first row: ten times ten is one hundred,"
  },
  {
    "t0": 741.12,
    "t1": 745.34,
    "text": "times its frequency two is two hundred. Second row: twenty"
  },
  {
    "t0": 745.34,
    "t1": 748.77,
    "text": "times twenty is four hundred, times three is one thousand"
  },
  {
    "t0": 748.77,
    "t1": 752.71,
    "text": "two hundred. Third row: thirty times thirty is nine"
  },
  {
    "t0": 752.71,
    "t1": 756.56,
    "text": "hundred, times three is two thousand seven hundred. Fourth"
  },
  {
    "t0": 756.56,
    "t1": 760.58,
    "text": "row: forty times forty is one thousand six hundred, times"
  },
  {
    "t0": 760.58,
    "t1": 764.4,
    "text": "two is three thousand two hundred. Add the four rows, and"
  },
  {
    "t0": 764.4,
    "t1": 766.18,
    "text": "you have seven thousand three hundred."
  },
  {
    "t0": 766.86,
    "t1": 771.14,
    "text": "Subtract N times mean times mean: ten times twenty-five is"
  },
  {
    "t0": 771.14,
    "t1": 774.6,
    "text": "two hundred fifty, times twenty-five is six thousand two"
  },
  {
    "t0": 774.6,
    "t1": 777.76,
    "text": "hundred fifty. Seven thousand three hundred minus six"
  },
  {
    "t0": 777.76,
    "t1": 781.14,
    "text": "thousand two hundred fifty equals one thousand fifty."
  },
  {
    "t0": 781.68,
    "t1": 785.28,
    "text": "Watch out for one common slip on grouped tables: never"
  },
  {
    "t0": 785.28,
    "t1": 788.92,
    "text": "forget to multiply each squared gap by its frequency f"
  },
  {
    "t0": 788.92,
    "t1": 793.18,
    "text": "before summing, and always divide by total frequency N,"
  },
  {
    "t0": 793.4,
    "t1": 796.96,
    "text": "here ten, never by the number of rows, which is four."
  },
  {
    "t0": 797.32,
    "t1": 800.64,
    "text": "Your turn on a clean three-row grouped table on the board."
  },
  {
    "t0": 801.32,
    "t1": 804.78,
    "text": "Value ten has frequency two, value twenty has frequency"
  },
  {
    "t0": 804.78,
    "t1": 808.96,
    "text": "six, and value thirty has frequency two. Compute the"
  },
  {
    "t0": 808.96,
    "t1": 812.02,
    "text": "population standard deviation on your basic calculator."
  },
  {
    "t0": 812.58,
    "t1": 814.62,
    "text": "Stop the video and take the time you need."
  },
  {
    "t0": 850.06,
    "t1": 854.44,
    "text": "Let us check row by row. Total frequency N is ten. The"
  },
  {
    "t0": 854.44,
    "t1": 858.14,
    "text": "mean is two hundred divided by ten, which is twenty. The"
  },
  {
    "t0": 858.14,
    "t1": 863.06,
    "text": "gaps from twenty are minus ten, zero, and plus ten. Now"
  },
  {
    "t0": 863.06,
    "t1": 867.26,
    "text": "square each gap and multiply by its frequency. Row one:"
  },
  {
    "t0": 867.26,
    "t1": 872.52,
    "text": "one hundred times two is two hundred. Row two is zero. Row"
  },
  {
    "t0": 872.52,
    "t1": 875.98,
    "text": "three is two hundred again. The sum is four hundred."
  },
  {
    "t0": 876.94,
    "t1": 880.4,
    "text": "Divide by ten to get variance forty. Press square root,"
  },
  {
    "t0": 880.4,
    "t1": 883.83,
    "text": "and the population standard deviation is six point three"
  },
  {
    "t0": 883.83,
    "t1": 884.08,
    "text": "two."
  },
  {
    "t0": 884.84,
    "t1": 888.26,
    "text": "Before Alka returns to Kalpana's Lucknow-versus-Kanpur"
  },
  {
    "t0": 888.26,
    "t1": 891.92,
    "text": "puzzle, we have three quick spread tools to add, starting"
  },
  {
    "t0": 891.92,
    "t1": 895.74,
    "text": "with how spread reacts when a bank gives a flat bonus or"
  },
  {
    "t0": 895.74,
    "t1": 897.6,
    "text": "scales up every branch target."
  },
  {
    "t0": 898.3,
    "t1": 902.34,
    "text": "Property one takes one clean sentence: when every single"
  },
  {
    "t0": 902.34,
    "t1": 906.14,
    "text": "observation in a dataset is identical, say twenty-five,"
  },
  {
    "t0": 906.14,
    "t1": 910.32,
    "text": "twenty-five, twenty-five, twenty-five, every gap from the"
  },
  {
    "t0": 910.32,
    "t1": 914.64,
    "text": "mean is zero, so both variance and standard deviation are"
  },
  {
    "t0": 914.64,
    "t1": 915.82,
    "text": "exactly zero."
  },
  {
    "t0": 916.58,
    "t1": 920.42,
    "text": "Property two is change of origin: adding or subtracting"
  },
  {
    "t0": 920.42,
    "t1": 924.64,
    "text": "the same fixed amount to every observation. Suppose Gomti"
  },
  {
    "t0": 924.64,
    "t1": 928.22,
    "text": "Bank pays every officer in Lucknow a flat ten thousand"
  },
  {
    "t0": 928.22,
    "t1": 931.1,
    "text": "rupee festival allowance on top of their monthly salary."
  },
  {
    "t0": 931.64,
    "t1": 935.58,
    "text": "The average salary rises by ten thousand, but did the gap"
  },
  {
    "t0": 935.58,
    "t1": 937.36,
    "text": "between any two officers change?"
  },
  {
    "t0": 937.94,
    "t1": 942.38,
    "text": "Not by a single rupee. Every data point moves right by ten"
  },
  {
    "t0": 942.38,
    "t1": 945.78,
    "text": "thousand, and the mean also moves right by ten thousand,"
  },
  {
    "t0": 946.08,
    "t1": 950.04,
    "text": "so every distance from the mean stays frozen. Therefore,"
  },
  {
    "t0": 950.36,
    "t1": 953.88,
    "text": "adding or subtracting a constant leaves both standard"
  },
  {
    "t0": 953.88,
    "t1": 957.0,
    "text": "deviation and variance completely unchanged."
  },
  {
    "t0": 957.94,
    "t1": 961.42,
    "text": "Property three is change of scale: multiplying every"
  },
  {
    "t0": 961.42,
    "t1": 965.8,
    "text": "observation by a fixed constant k. Suppose every branch's"
  },
  {
    "t0": 965.8,
    "t1": 970.08,
    "text": "daily cash target is tripled: multiplied by three. Every"
  },
  {
    "t0": 970.08,
    "t1": 973.28,
    "text": "gap from the mean stretches to three times its old length,"
  },
  {
    "t0": 973.54,
    "t1": 977.26,
    "text": "so standard deviation multiplies by three: or by the"
  },
  {
    "t0": 977.26,
    "t1": 981.16,
    "text": "absolute value of k if k is negative, because spread is"
  },
  {
    "t0": 981.16,
    "t1": 981.92,
    "text": "never negative."
  },
  {
    "t0": 982.46,
    "t1": 985.64,
    "text": "Now watch what happens to Variance when you multiply every"
  },
  {
    "t0": 985.64,
    "t1": 989.4,
    "text": "value by three. Because Variance squares every gap,"
  },
  {
    "t0": 989.84,
    "t1": 993.44,
    "text": "multiplying every value by three multiplies Variance by"
  },
  {
    "t0": 993.44,
    "t1": 997.84,
    "text": "three squared: which is nine. That is why Variance of a"
  },
  {
    "t0": 997.84,
    "t1": 1002.82,
    "text": "times X plus b equals a squared times Variance of X: drop"
  },
  {
    "t0": 1002.82,
    "t1": 1006.66,
    "text": "the added constant b completely, and multiply old variance"
  },
  {
    "t0": 1006.66,
    "t1": 1008.0,
    "text": "by a times a."
  },
  {
    "t0": 1008.36,
    "t1": 1011.88,
    "text": "This exact scaling rule has been tested in a past exam."
  },
  {
    "t0": 1012.32,
    "t1": 1015.64,
    "text": "Let us check it with a quick teacher sum. Suppose a series"
  },
  {
    "t0": 1015.64,
    "t1": 1020.3,
    "text": "X has standard deviation five and variance twenty-five. We"
  },
  {
    "t0": 1020.3,
    "t1": 1024.34,
    "text": "transform every value using Y equals three X plus ten."
  },
  {
    "t0": 1024.88,
    "t1": 1027.74,
    "text": "Find the new standard deviation and new variance."
  },
  {
    "t0": 1027.74,
    "t1": 1032.1,
    "text": "First drop the plus ten completely: adding ten shifts the"
  },
  {
    "t0": 1032.1,
    "t1": 1036.0,
    "text": "whole set without changing spread. Next scale by three:"
  },
  {
    "t0": 1036.48,
    "t1": 1040.32,
    "text": "new standard deviation is three times five equals fifteen."
  },
  {
    "t0": 1040.88,
    "t1": 1044.76,
    "text": "For variance, multiply three by three to get nine, then"
  },
  {
    "t0": 1044.76,
    "t1": 1047.74,
    "text": "nine times twenty-five equals two hundred twenty-five."
  },
  {
    "t0": 1048.64,
    "t1": 1051.74,
    "text": "Check: fifteen times fifteen equals two hundred"
  },
  {
    "t0": 1051.74,
    "t1": 1052.36,
    "text": "twenty-five."
  },
  {
    "t0": 1052.88,
    "t1": 1056.66,
    "text": "In one line: add a constant and spread stands still;"
  },
  {
    "t0": 1057.28,
    "t1": 1062.14,
    "text": "multiply by k and SD scales by k, variance by k squared."
  },
  {
    "t0": 1062.8,
    "t1": 1066.84,
    "text": "Your turn on the scaling rule. A loan-yield series X has a"
  },
  {
    "t0": 1066.84,
    "t1": 1070.96,
    "text": "variance of seven. Every observation is transformed into Y"
  },
  {
    "t0": 1070.96,
    "t1": 1075.08,
    "text": "equals five X minus four. Find the new variance and the"
  },
  {
    "t0": 1075.08,
    "t1": 1077.68,
    "text": "new standard deviation on your basic calculator."
  },
  {
    "t0": 1093.18,
    "t1": 1096.46,
    "text": "Let us check. Drop the minus four completely because"
  },
  {
    "t0": 1096.46,
    "t1": 1100.06,
    "text": "subtracting a constant never changes spread. Square the"
  },
  {
    "t0": 1100.06,
    "t1": 1103.44,
    "text": "multiplier five: five times five equals twenty-five."
  },
  {
    "t0": 1104.14,
    "t1": 1107.61,
    "text": "Multiply twenty-five by seven: new variance is one hundred"
  },
  {
    "t0": 1107.61,
    "t1": 1110.84,
    "text": "seventy-five. Press the square-root key on one hundred"
  },
  {
    "t0": 1110.84,
    "t1": 1114.74,
    "text": "seventy-five: new standard deviation is thirteen point two"
  },
  {
    "t0": 1114.74,
    "t1": 1115.14,
    "text": "three."
  },
  {
    "t0": 1115.62,
    "t1": 1118.82,
    "text": "So a flat addition does nothing to the spread, and a"
  },
  {
    "t0": 1118.82,
    "t1": 1122.46,
    "text": "multiplier stretches it. Both of them change one group."
  },
  {
    "t0": 1122.86,
    "t1": 1126.52,
    "text": "But now the Regional Office merges two groups into one,"
  },
  {
    "t0": 1126.84,
    "t1": 1130.4,
    "text": "and the exam likes to ask what happens to the spread. It"
  },
  {
    "t0": 1130.4,
    "t1": 1134.34,
    "text": "has two parts then: the spread inside each group, and the"
  },
  {
    "t0": 1134.34,
    "t1": 1135.82,
    "text": "distance between the two groups."
  },
  {
    "t0": 1136.24,
    "t1": 1139.7,
    "text": "Let us work one together. Two teams have ten clerks each."
  },
  {
    "t0": 1140.36,
    "t1": 1143.8,
    "text": "Team one clears four files an hour on average, team two"
  },
  {
    "t0": 1143.8,
    "t1": 1147.4,
    "text": "clears eight, and both have a standard deviation of three."
  },
  {
    "t0": 1147.8,
    "t1": 1150.98,
    "text": "We want the standard deviation of all twenty clerks"
  },
  {
    "t0": 1150.98,
    "t1": 1151.5,
    "text": "together."
  },
  {
    "t0": 1151.98,
    "t1": 1155.4,
    "text": "The teams have the same size, so the combined mean lies in"
  },
  {
    "t0": 1155.4,
    "t1": 1159.12,
    "text": "the middle, at six. Start with the spread inside a team."
  },
  {
    "t0": 1159.54,
    "t1": 1163.44,
    "text": "Three squared is nine. Then comes the distance. Four and"
  },
  {
    "t0": 1163.44,
    "t1": 1167.52,
    "text": "eight are both two away from six, and two squared is four."
  },
  {
    "t0": 1167.52,
    "t1": 1171.06,
    "text": "Nine plus four is thirteen. That is the same for both"
  },
  {
    "t0": 1171.06,
    "t1": 1174.64,
    "text": "teams, so the average is thirteen as well. Press the"
  },
  {
    "t0": 1174.64,
    "t1": 1177.6,
    "text": "square root and the combined standard deviation is three"
  },
  {
    "t0": 1177.6,
    "t1": 1178.38,
    "text": "point six one."
  },
  {
    "t0": 1178.96,
    "t1": 1182.2,
    "text": "The common mistake is to answer three, because both teams"
  },
  {
    "t0": 1182.2,
    "t1": 1185.42,
    "text": "have three. The teams are different from each other, so"
  },
  {
    "t0": 1185.42,
    "t1": 1187.14,
    "text": "together the spread is bigger."
  },
  {
    "t0": 1187.56,
    "t1": 1190.86,
    "text": "If the two groups are not equal in size, the bigger one"
  },
  {
    "t0": 1190.86,
    "t1": 1194.56,
    "text": "counts for more. So we multiply each group's figure by its"
  },
  {
    "t0": 1194.56,
    "t1": 1198.16,
    "text": "count, add them up, and divide by the total count, before"
  },
  {
    "t0": 1198.16,
    "t1": 1201.72,
    "text": "we take the square root. Forty loans average ten lakh with"
  },
  {
    "t0": 1201.72,
    "t1": 1205.04,
    "text": "a standard deviation of three, and sixty loans average"
  },
  {
    "t0": 1205.04,
    "t1": 1208.86,
    "text": "fifteen lakh with a standard deviation of four. Go slowly"
  },
  {
    "t0": 1208.86,
    "t1": 1212.48,
    "text": "with me, and write each result down. First the combined"
  },
  {
    "t0": 1212.48,
    "t1": 1217.08,
    "text": "mean. Forty times ten is four hundred. Sixty times fifteen"
  },
  {
    "t0": 1217.08,
    "t1": 1221.36,
    "text": "is nine hundred. Their sum divided by one hundred is"
  },
  {
    "t0": 1221.36,
    "t1": 1221.8,
    "text": "thirteen."
  },
  {
    "t0": 1222.44,
    "t1": 1226.6,
    "text": "Now one figure for each group: its own variance, plus the"
  },
  {
    "t0": 1226.6,
    "t1": 1230.16,
    "text": "square of its distance from thirteen. Take the forty loans"
  },
  {
    "t0": 1230.16,
    "t1": 1234.84,
    "text": "first. Their variance is nine. Their mean of ten is three"
  },
  {
    "t0": 1234.84,
    "t1": 1238.72,
    "text": "away from thirteen, and three squared is nine again. That"
  },
  {
    "t0": 1238.72,
    "t1": 1242.38,
    "text": "makes eighteen. Write eighteen beside the forty loans."
  },
  {
    "t0": 1243.0,
    "t1": 1246.82,
    "text": "Then the sixty loans. Their variance is sixteen. Their"
  },
  {
    "t0": 1246.82,
    "t1": 1251.26,
    "text": "mean of fifteen is two away, and two squared is four. That"
  },
  {
    "t0": 1251.26,
    "t1": 1254.7,
    "text": "makes twenty. Write twenty beside the sixty loans."
  },
  {
    "t0": 1255.32,
    "t1": 1258.62,
    "text": "Now you have two lines on your paper: forty loans with"
  },
  {
    "t0": 1258.62,
    "t1": 1262.9,
    "text": "eighteen, and sixty loans with twenty. Multiply each line."
  },
  {
    "t0": 1263.46,
    "t1": 1267.14,
    "text": "Forty times eighteen is seven hundred twenty. Sixty times"
  },
  {
    "t0": 1267.14,
    "t1": 1271.0,
    "text": "twenty is one thousand two hundred. Add the two, and you"
  },
  {
    "t0": 1271.0,
    "t1": 1274.78,
    "text": "have one thousand nine hundred twenty. Divide by all one"
  },
  {
    "t0": 1274.78,
    "t1": 1278.82,
    "text": "hundred loans: nineteen point two. That is the combined"
  },
  {
    "t0": 1278.82,
    "t1": 1282.2,
    "text": "variance. Press the square root once, and the combined"
  },
  {
    "t0": 1282.2,
    "t1": 1284.78,
    "text": "standard deviation is four point three eight."
  },
  {
    "t0": 1285.62,
    "t1": 1289.34,
    "text": "The two parts have names, and one paper asked them. The"
  },
  {
    "t0": 1289.34,
    "t1": 1292.46,
    "text": "spread inside each group is the within-group variation."
  },
  {
    "t0": 1293.0,
    "t1": 1295.9,
    "text": "The distance between the group averages and the combined"
  },
  {
    "t0": 1295.9,
    "t1": 1298.26,
    "text": "average is the between-group variation."
  },
  {
    "t0": 1298.78,
    "t1": 1302.46,
    "text": "So far we asked how much the single figures wobble. But"
  },
  {
    "t0": 1302.46,
    "t1": 1305.66,
    "text": "take one sample of customers today and another one"
  },
  {
    "t0": 1305.66,
    "t1": 1309.4,
    "text": "tomorrow. Their averages will also differ a little. This"
  },
  {
    "t0": 1309.4,
    "t1": 1312.88,
    "text": "wobble of the average is called the standard error. Past"
  },
  {
    "t0": 1312.88,
    "t1": 1316.3,
    "text": "papers like to place it beside the standard deviation. The"
  },
  {
    "t0": 1316.3,
    "t1": 1319.86,
    "text": "formula is short: standard deviation divided by the square"
  },
  {
    "t0": 1319.86,
    "t1": 1323.26,
    "text": "root of the number of values. Say the standard deviation"
  },
  {
    "t0": 1323.26,
    "t1": 1326.7,
    "text": "is ten minutes and the sample has twenty-five customers."
  },
  {
    "t0": 1326.7,
    "t1": 1331.2,
    "text": "The root of twenty-five is five. Ten divided by five is"
  },
  {
    "t0": 1331.2,
    "t1": 1334.72,
    "text": "two. So the average wobbles by about two minutes only,"
  },
  {
    "t0": 1334.96,
    "t1": 1338.64,
    "text": "because the high and the low figures balance out. Now your"
  },
  {
    "t0": 1338.64,
    "t1": 1342.1,
    "text": "turn, and pause the video if you need more time. This time"
  },
  {
    "t0": 1342.1,
    "t1": 1345.54,
    "text": "you get the variance, and not the standard deviation. The"
  },
  {
    "t0": 1345.54,
    "t1": 1348.5,
    "text": "variance is one point zero six, and there are forty"
  },
  {
    "t0": 1348.5,
    "t1": 1351.62,
    "text": "values. What are the standard deviation and the standard"
  },
  {
    "t0": 1351.62,
    "t1": 1352.02,
    "text": "error?"
  },
  {
    "t0": 1377.66,
    "t1": 1380.82,
    "text": "The root of one point zero six is one point zero three."
  },
  {
    "t0": 1381.24,
    "t1": 1385.02,
    "text": "The root of forty is six point three two. Divide, and you"
  },
  {
    "t0": 1385.02,
    "t1": 1389.34,
    "text": "have zero point one six. Many divide by forty itself, and"
  },
  {
    "t0": 1389.34,
    "t1": 1390.8,
    "text": "that is the mistake to avoid."
  },
  {
    "t0": 1391.1,
    "t1": 1395.0,
    "text": "Now we have every tool to measure spread, and Alka can"
  },
  {
    "t0": 1395.0,
    "t1": 1397.78,
    "text": "turn back to Kalpana's opening question on the Lucknow"
  },
  {
    "t0": 1397.78,
    "t1": 1401.26,
    "text": "desk. Lucknow averages forty lakh with a standard"
  },
  {
    "t0": 1401.26,
    "t1": 1405.5,
    "text": "deviation of six lakh. Kanpur averages eighty lakh with a"
  },
  {
    "t0": 1405.5,
    "t1": 1409.08,
    "text": "standard deviation of eight lakh. At first glance, six"
  },
  {
    "t0": 1409.08,
    "t1": 1412.6,
    "text": "lakh is smaller than eight lakh: so is Lucknow steadier?"
  },
  {
    "t0": 1413.14,
    "t1": 1417.46,
    "text": "Not so fast. A six lakh swing on a forty lakh branch is a"
  },
  {
    "t0": 1417.46,
    "t1": 1420.84,
    "text": "much bigger proportional wobble than an eight lakh swing"
  },
  {
    "t0": 1420.84,
    "t1": 1424.1,
    "text": "on an eighty lakh branch. Just as you cannot compare"
  },
  {
    "t0": 1424.1,
    "t1": 1427.1,
    "text": "standard deviations measured in different units, like"
  },
  {
    "t0": 1427.1,
    "t1": 1431.26,
    "text": "centimetres versus kilograms, you also cannot compare raw"
  },
  {
    "t0": 1431.26,
    "t1": 1434.68,
    "text": "standard deviations fairly when two branches have very"
  },
  {
    "t0": 1434.68,
    "t1": 1435.76,
    "text": "different averages."
  },
  {
    "t0": 1436.38,
    "t1": 1439.92,
    "text": "To compare relative spread fairly, we use the Coefficient"
  },
  {
    "t0": 1439.92,
    "t1": 1444.1,
    "text": "of Variation, or CV: divide standard deviation by"
  },
  {
    "t0": 1444.1,
    "t1": 1447.82,
    "text": "arithmetic mean, and multiply by one hundred to express"
  },
  {
    "t0": 1447.82,
    "t1": 1450.24,
    "text": "spread as a pure percentage of the mean."
  },
  {
    "t0": 1450.8,
    "t1": 1454.12,
    "text": "Watch CV settle Kalpana's contest in two taps on your"
  },
  {
    "t0": 1454.12,
    "t1": 1458.76,
    "text": "basic calculator. For Lucknow: six divided by forty equals"
  },
  {
    "t0": 1458.76,
    "t1": 1463.32,
    "text": "zero point one five, times one hundred equals fifteen per"
  },
  {
    "t0": 1463.32,
    "t1": 1466.83,
    "text": "cent. For Kanpur: eight divided by eighty equals zero"
  },
  {
    "t0": 1466.83,
    "t1": 1470.92,
    "text": "point one zero, times one hundred equals ten per cent."
  },
  {
    "t0": 1470.92,
    "t1": 1474.84,
    "text": "Remember what CV measures: it measures variation, or"
  },
  {
    "t0": 1474.84,
    "t1": 1479.12,
    "text": "wobble. So a lower CV means less relative wobble: higher"
  },
  {
    "t0": 1479.12,
    "t1": 1483.6,
    "text": "consistency and greater steadiness. Kanpur's CV of ten per"
  },
  {
    "t0": 1483.6,
    "t1": 1486.86,
    "text": "cent beats Lucknow's fifteen per cent, proving Kanpur is"
  },
  {
    "t0": 1486.86,
    "t1": 1489.9,
    "text": "the steadier branch even though Kanpur's raw standard"
  },
  {
    "t0": 1489.9,
    "t1": 1492.7,
    "text": "deviation of eight lakh looked larger on paper."
  },
  {
    "t0": 1493.18,
    "t1": 1496.44,
    "text": "Watch one change of wording. Some papers ask for the"
  },
  {
    "t0": 1496.44,
    "t1": 1499.54,
    "text": "coefficient of standard deviation, and not the coefficient"
  },
  {
    "t0": 1499.54,
    "t1": 1502.92,
    "text": "of variation. It is the same division, just without"
  },
  {
    "t0": 1502.92,
    "t1": 1506.43,
    "text": "multiplying by one hundred. For Lucknow it is zero point"
  },
  {
    "t0": 1506.43,
    "t1": 1507.0,
    "text": "one five."
  },
  {
    "t0": 1507.5,
    "t1": 1510.96,
    "text": "Watch out for one quick catch with CV: because the mean"
  },
  {
    "t0": 1510.96,
    "t1": 1514.7,
    "text": "sits below the line, Coefficient of Variation only works"
  },
  {
    "t0": 1514.7,
    "t1": 1518.62,
    "text": "when the mean is clearly above zero. If the mean is zero,"
  },
  {
    "t0": 1518.98,
    "t1": 1522.56,
    "text": "dividing by zero is undefined, and if values cross from"
  },
  {
    "t0": 1522.56,
    "t1": 1526.56,
    "text": "negative to positive around a near-zero mean, CV explodes"
  },
  {
    "t0": 1526.56,
    "t1": 1527.82,
    "text": "and becomes meaningless."
  },
  {
    "t0": 1528.52,
    "t1": 1531.58,
    "text": "Now watch the question turned round, as past papers have"
  },
  {
    "t0": 1531.58,
    "t1": 1536.18,
    "text": "asked it: the examiner hands you SD and CV, and asks you"
  },
  {
    "t0": 1536.18,
    "t1": 1540.0,
    "text": "to back-solve the arithmetic mean. Rearranging CV equals"
  },
  {
    "t0": 1540.0,
    "t1": 1544.38,
    "text": "SD over Mean times one hundred gives Mean equals SD"
  },
  {
    "t0": 1544.38,
    "t1": 1546.54,
    "text": "divided by CV, times one hundred."
  },
  {
    "t0": 1546.98,
    "t1": 1549.76,
    "text": "Let us work one together so you never fall into the"
  },
  {
    "t0": 1549.76,
    "t1": 1553.3,
    "text": "dropped-hundred trap. Suppose a credit portfolio has a"
  },
  {
    "t0": 1553.3,
    "t1": 1556.6,
    "text": "standard deviation of twelve lakh and a coefficient of"
  },
  {
    "t0": 1556.6,
    "t1": 1560.32,
    "text": "variation of twenty-five per cent. Find the arithmetic"
  },
  {
    "t0": 1560.32,
    "t1": 1560.84,
    "text": "mean."
  },
  {
    "t0": 1561.38,
    "t1": 1565.04,
    "text": "Press twelve divided by twenty-five equals zero point four"
  },
  {
    "t0": 1565.04,
    "t1": 1569.61,
    "text": "eight. Do not stop there: multiply by one hundred. Zero"
  },
  {
    "t0": 1569.61,
    "t1": 1573.44,
    "text": "point four eight times one hundred equals forty-eight"
  },
  {
    "t0": 1573.44,
    "t1": 1577.45,
    "text": "lakh. Quick check: twelve divided by forty-eight is zero"
  },
  {
    "t0": 1577.45,
    "t1": 1581.78,
    "text": "point two five, times one hundred equals twenty-five per"
  },
  {
    "t0": 1581.78,
    "t1": 1582.28,
    "text": "cent."
  },
  {
    "t0": 1582.28,
    "t1": 1586.46,
    "text": "Notice the two traps we just dodged: first, never forget"
  },
  {
    "t0": 1586.46,
    "t1": 1590.74,
    "text": "the times one hundred when back-solving Mean; second, Mean"
  },
  {
    "t0": 1590.74,
    "t1": 1594.9,
    "text": "is always in the original data units, here lakh rupees,"
  },
  {
    "t0": 1595.5,
    "t1": 1596.86,
    "text": "never a per cent sign."
  },
  {
    "t0": 1597.36,
    "t1": 1603.2,
    "text": "So: CV is SD over Mean times one hundred: lower CV means"
  },
  {
    "t0": 1603.2,
    "t1": 1604.26,
    "text": "steadier performance."
  },
  {
    "t0": 1604.96,
    "t1": 1608.34,
    "text": "Your turn on back-solving the mean. A branch fee-income"
  },
  {
    "t0": 1608.34,
    "t1": 1611.7,
    "text": "stream has a standard deviation of nine lakh and a"
  },
  {
    "t0": 1611.7,
    "t1": 1615.12,
    "text": "coefficient of variation of fifteen per cent. Find the"
  },
  {
    "t0": 1615.12,
    "t1": 1617.18,
    "text": "arithmetic mean in lakh rupees."
  },
  {
    "t0": 1633.64,
    "t1": 1636.78,
    "text": "Let us check your calculator. Nine divided by fifteen"
  },
  {
    "t0": 1636.78,
    "t1": 1641.08,
    "text": "equals zero point six zero. Multiply by one hundred: the"
  },
  {
    "t0": 1641.08,
    "t1": 1645.18,
    "text": "arithmetic mean is sixty lakh rupees. Quick check: nine"
  },
  {
    "t0": 1645.18,
    "t1": 1649.12,
    "text": "divided by sixty is zero point one five, times one hundred"
  },
  {
    "t0": 1649.12,
    "t1": 1650.94,
    "text": "equals fifteen per cent."
  },
  {
    "t0": 1650.94,
    "t1": 1655.0,
    "text": "Now let us put every tool to work at another bank. At"
  },
  {
    "t0": 1655.0,
    "t1": 1658.62,
    "text": "Vedavati Bank's Kadapa branch, Branch Manager Prakash sits"
  },
  {
    "t0": 1658.62,
    "t1": 1662.76,
    "text": "down with his officers, Meenakshi, Arvind and Jyoti, for a"
  },
  {
    "t0": 1662.76,
    "t1": 1665.76,
    "text": "five-question quarterly risk and consistency review."
  },
  {
    "t0": 1666.22,
    "t1": 1669.18,
    "text": "Question one comes from Meenakshi's recovery comparison."
  },
  {
    "t0": 1670.7,
    "t1": 1673.12,
    "text": "Kadapa's North Wing averages fifty lakh rupees in monthly"
  },
  {
    "t0": 1673.12,
    "t1": 1676.7,
    "text": "recoveries with a standard deviation of nine lakh, while"
  },
  {
    "t0": 1676.7,
    "t1": 1679.94,
    "text": "the South Wing averages seventy-five lakh with a standard"
  },
  {
    "t0": 1679.94,
    "t1": 1683.56,
    "text": "deviation of twelve lakh. Compute both coefficients of"
  },
  {
    "t0": 1683.56,
    "t1": 1687.6,
    "text": "variation and name which wing is more consistent. Pause"
  },
  {
    "t0": 1687.6,
    "t1": 1689.26,
    "text": "the video if you need more time."
  },
  {
    "t0": 1719.64,
    "t1": 1723.29,
    "text": "For North Wing: nine divided by fifty equals zero point"
  },
  {
    "t0": 1723.29,
    "t1": 1727.22,
    "text": "one eight, times one hundred gives eighteen per cent. For"
  },
  {
    "t0": 1727.22,
    "t1": 1730.79,
    "text": "South Wing: twelve divided by seventy-five equals zero"
  },
  {
    "t0": 1730.79,
    "t1": 1734.8,
    "text": "point one six, times one hundred gives sixteen per cent."
  },
  {
    "t0": 1734.8,
    "t1": 1738.06,
    "text": "Because sixteen per cent is lower than eighteen per cent,"
  },
  {
    "t0": 1738.06,
    "t1": 1741.9,
    "text": "South Wing is more consistent. The common trap is picking"
  },
  {
    "t0": 1741.9,
    "t1": 1745.34,
    "text": "North Wing merely because its raw standard deviation of"
  },
  {
    "t0": 1745.34,
    "t1": 1747.68,
    "text": "nine lakh is smaller than twelve lakh."
  },
  {
    "t0": 1748.24,
    "t1": 1751.66,
    "text": "Question two moves to Jyoti's treasury audit. A full"
  },
  {
    "t0": 1751.66,
    "t1": 1755.02,
    "text": "census of Kadapa's short-term bond yields reports a"
  },
  {
    "t0": 1755.02,
    "t1": 1758.7,
    "text": "population variance of fifty-four point seven six. Find"
  },
  {
    "t0": 1758.7,
    "t1": 1761.34,
    "text": "the population standard deviation on your basic"
  },
  {
    "t0": 1761.34,
    "t1": 1762.04,
    "text": "calculator."
  },
  {
    "t0": 1772.62,
    "t1": 1775.78,
    "text": "Variance is already the square of standard deviation, so"
  },
  {
    "t0": 1775.78,
    "t1": 1779.26,
    "text": "press fifty-four point seven six and tap the square-root"
  },
  {
    "t0": 1779.26,
    "t1": 1783.17,
    "text": "key once: your calculator displays an exact seven point"
  },
  {
    "t0": 1783.17,
    "t1": 1786.86,
    "text": "four zero. Check it by multiplying seven point four times"
  },
  {
    "t0": 1786.86,
    "t1": 1789.92,
    "text": "seven point four: fifty-four point seven six."
  },
  {
    "t0": 1790.4,
    "t1": 1794.26,
    "text": "Question three comes from Arvind's teller desk. Over four"
  },
  {
    "t0": 1794.26,
    "t1": 1797.23,
    "text": "days, the teller queue counts were ten, fourteen,"
  },
  {
    "t0": 1797.23,
    "t1": 1801.24,
    "text": "eighteen, and twenty-two customers. Compute both the"
  },
  {
    "t0": 1801.24,
    "t1": 1804.2,
    "text": "population standard deviation and the sample standard"
  },
  {
    "t0": 1804.2,
    "t1": 1807.32,
    "text": "deviation. Stop the video and take the time you need."
  },
  {
    "t0": 1842.74,
    "t1": 1846.7,
    "text": "The four values add up to sixty-four. Divide by four, and"
  },
  {
    "t0": 1846.7,
    "t1": 1851.26,
    "text": "the mean is sixteen. The gaps from sixteen are six and two"
  },
  {
    "t0": 1851.26,
    "t1": 1855.68,
    "text": "on each side. Square them: thirty-six and four, then four"
  },
  {
    "t0": 1855.68,
    "t1": 1859.54,
    "text": "and thirty-six. That is eighty in total. Population"
  },
  {
    "t0": 1859.54,
    "t1": 1863.42,
    "text": "variance is eighty divided by four, which is twenty, and"
  },
  {
    "t0": 1863.42,
    "t1": 1867.02,
    "text": "its square root is four point four seven. Sample variance"
  },
  {
    "t0": 1867.02,
    "t1": 1870.6,
    "text": "is eighty divided by three, which is twenty-six point six"
  },
  {
    "t0": 1870.6,
    "t1": 1874.06,
    "text": "seven, and its square root is five point one six."
  },
  {
    "t0": 1874.7,
    "t1": 1878.62,
    "text": "Question four tests Kadapa's budget revision. South Wing's"
  },
  {
    "t0": 1878.62,
    "t1": 1881.78,
    "text": "monthly recoveries currently have a standard deviation of"
  },
  {
    "t0": 1881.78,
    "t1": 1885.84,
    "text": "twelve lakh and a variance of one hundred forty-four. Next"
  },
  {
    "t0": 1885.84,
    "t1": 1889.46,
    "text": "year, Prakash adds a flat five lakh to every month's"
  },
  {
    "t0": 1889.46,
    "t1": 1893.36,
    "text": "figure, and then doubles the total. The five also doubles,"
  },
  {
    "t0": 1893.36,
    "t1": 1898.38,
    "text": "to ten, so the formula is Y equals two X plus ten. What"
  },
  {
    "t0": 1898.38,
    "t1": 1901.12,
    "text": "are the new standard deviation and the new variance?"
  },
  {
    "t0": 1916.72,
    "t1": 1919.86,
    "text": "Drop the plus ten completely because adding a constant"
  },
  {
    "t0": 1919.86,
    "t1": 1923.74,
    "text": "leaves spread untouched. Multiply old standard deviation"
  },
  {
    "t0": 1923.74,
    "t1": 1927.84,
    "text": "by two: two times twelve equals twenty-four lakh. For"
  },
  {
    "t0": 1927.84,
    "t1": 1931.84,
    "text": "variance, square the multiplier two, two times two equals"
  },
  {
    "t0": 1931.84,
    "t1": 1935.86,
    "text": "four, and multiply by one hundred forty-four: four times"
  },
  {
    "t0": 1935.86,
    "t1": 1939.04,
    "text": "one hundred forty-four equals five hundred seventy-six."
  },
  {
    "t0": 1939.7,
    "t1": 1942.92,
    "text": "Check: twenty-four times twenty-four equals five hundred"
  },
  {
    "t0": 1942.92,
    "t1": 1943.64,
    "text": "seventy-six."
  },
  {
    "t0": 1944.4,
    "t1": 1948.44,
    "text": "Question five closes Prakash's review. Kadapa's fee-income"
  },
  {
    "t0": 1948.44,
    "t1": 1952.22,
    "text": "desk targets a mean of sixty lakh rupees and reports a"
  },
  {
    "t0": 1952.22,
    "t1": 1955.6,
    "text": "coefficient of variation of twelve point five per cent."
  },
  {
    "t0": 1955.6,
    "t1": 1958.52,
    "text": "This time the mean is given and the spread is missing."
  },
  {
    "t0": 1959.08,
    "t1": 1961.64,
    "text": "Find the standard deviation in lakh rupees."
  },
  {
    "t0": 1984.08,
    "t1": 1988.54,
    "text": "Here we turn the same formula the other way: SD equals CV"
  },
  {
    "t0": 1988.54,
    "t1": 1992.62,
    "text": "times Mean, divided by one hundred. Multiply twelve point"
  },
  {
    "t0": 1992.62,
    "t1": 1996.27,
    "text": "five by sixty to get seven hundred fifty, divide by one"
  },
  {
    "t0": 1996.27,
    "t1": 1999.51,
    "text": "hundred, and the standard deviation is seven point five"
  },
  {
    "t0": 1999.51,
    "t1": 2003.74,
    "text": "zero lakh rupees. Check: seven point five divided by sixty"
  },
  {
    "t0": 2003.74,
    "t1": 2007.44,
    "text": "is zero point one two five, times one hundred equals"
  },
  {
    "t0": 2007.44,
    "t1": 2009.28,
    "text": "twelve point five per cent."
  },
  {
    "t0": 2009.28,
    "t1": 2011.62,
    "text": "Two last questions, and no calculator."
  },
  {
    "t0": 2012.14,
    "t1": 2015.84,
    "text": "Question one: a branch records four consecutive daily"
  },
  {
    "t0": 2015.84,
    "t1": 2019.46,
    "text": "closing balances of forty lakh, forty lakh, forty lakh,"
  },
  {
    "t0": 2019.46,
    "t1": 2023.1,
    "text": "and forty lakh. Without touching your calculator, state"
  },
  {
    "t0": 2023.1,
    "t1": 2025.74,
    "text": "both the variance and the standard deviation."
  },
  {
    "t0": 2031.3,
    "t1": 2034.96,
    "text": "Both variance and standard deviation are exactly zero,"
  },
  {
    "t0": 2035.28,
    "t1": 2038.36,
    "text": "because every observation equals the mean of forty lakh,"
  },
  {
    "t0": 2038.74,
    "t1": 2040.7,
    "text": "leaving zero deviation everywhere."
  },
  {
    "t0": 2041.34,
    "t1": 2044.6,
    "text": "Question two: a new branch made a profit in some months"
  },
  {
    "t0": 2044.6,
    "t1": 2048.6,
    "text": "and a loss in others, and its average came to zero. Why"
  },
  {
    "t0": 2048.6,
    "t1": 2050.9,
    "text": "can nobody give its coefficient of variation?"
  },
  {
    "t0": 2058.32,
    "t1": 2061.62,
    "text": "Because the mean stands below the line, and nothing can be"
  },
  {
    "t0": 2061.62,
    "t1": 2065.22,
    "text": "divided by zero. For such a branch you report the standard"
  },
  {
    "t0": 2065.22,
    "t1": 2067.3,
    "text": "deviation itself, in rupees."
  },
  {
    "t0": 2067.78,
    "t1": 2070.62,
    "text": "Six things today. How many come back to you without the"
  },
  {
    "t0": 2070.62,
    "t1": 2070.84,
    "text": "notes?"
  },
  {
    "t0": 2085.48,
    "t1": 2089.28,
    "text": "First, ungrouped variance and standard deviation: dividing"
  },
  {
    "t0": 2089.28,
    "t1": 2093.24,
    "text": "by N for a population and by n minus one for a sample."
  },
  {
    "t0": 2093.9,
    "t1": 2097.52,
    "text": "Second, grouped table standard deviation weighting every"
  },
  {
    "t0": 2097.52,
    "t1": 2101.58,
    "text": "squared gap by its frequency f. Third, the rules for"
  },
  {
    "t0": 2101.58,
    "t1": 2104.92,
    "text": "shifting and scaling. Fourth, the combined standard"
  },
  {
    "t0": 2104.92,
    "t1": 2108.82,
    "text": "deviation of two groups. Fifth, the standard error of a"
  },
  {
    "t0": 2108.82,
    "t1": 2112.44,
    "text": "sample mean. And sixth, the Coefficient of Variation that"
  },
  {
    "t0": 2112.44,
    "t1": 2113.52,
    "text": "settled our contest."
  },
  {
    "t0": 2114.08,
    "t1": 2118.28,
    "text": "At home, turn the CV round. Two equity funds both show an"
  },
  {
    "t0": 2118.28,
    "t1": 2121.46,
    "text": "identical coefficient of variation of twenty-five per"
  },
  {
    "t0": 2121.46,
    "t1": 2124.88,
    "text": "cent, but Fund One averages twelve per cent return while"
  },
  {
    "t0": 2124.88,
    "t1": 2128.56,
    "text": "Fund Two averages sixteen per cent return. Work out the"
  },
  {
    "t0": 2128.56,
    "t1": 2131.78,
    "text": "standard deviation of each fund on your basic calculator."
  },
  {
    "t0": 2132.32,
    "t1": 2136.12,
    "text": "Kalpana closes both Lucknow and Kanpur folders, satisfied"
  },
  {
    "t0": 2136.12,
    "t1": 2140.0,
    "text": "that Kanpur is steadier at ten per cent CV. Then she"
  },
  {
    "t0": 2140.0,
    "t1": 2143.94,
    "text": "slides one last pair of sheets across to Alka: both tables"
  },
  {
    "t0": 2143.94,
    "t1": 2146.7,
    "text": "have the same arithmetic mean and the same standard"
  },
  {
    "t0": 2146.7,
    "t1": 2150.7,
    "text": "deviation: yet one branch leans heavily toward small loans"
  },
  {
    "t0": 2150.7,
    "t1": 2154.06,
    "text": "with a long tail of jumbo defaults, while the other is"
  },
  {
    "t0": 2154.06,
    "t1": 2157.68,
    "text": "perfectly balanced. Next time, we measure that shape."
  },
  {
    "t0": 2158.2,
    "t1": 2161.84,
    "text": "Never compare the spread alone, always hold it against the"
  },
  {
    "t0": 2161.84,
    "t1": 2165.14,
    "text": "mean. Next time, the shape behind the numbers."
  }
];
