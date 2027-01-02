# Boards for the class video ABM_A17

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A17/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

## The look
Dark background, one idea at a time, large and simple. The board builds up: a new line comes with the sentence that says it, and the earlier lines stay.
No people, rooms, decoration or captions. Never copy a sentence; write its key words or its figure. No filler ("Follow the board", "Listen", "Key point").
Every figure, date and name must be what the voice says at that sentence. Write ₹ 1.40 crore, not ₹1.40 Cr; "20 October", not "20 Oct".

## What to answer
One file with a short first line and then ONE ```json block: a list of scenes in the order of the sentences. Each scene has "kind" and "heading" (up to 44 letters).
Every line on a board is a pair [sentence number, text]. If a line belongs to a word in the middle of a sentence write ["12:word", text].

- `"cards"`: 1 to 3 cards side by side, for things to compare or a small story. Each card: "big" (up to 16 letters), "tone", "facts": 1 to 3 pairs, each up to 42 letters. Optional "foot": one pair.
- `"list"`: 2 to 4 rows, for steps, conditions, names. "rows": pairs, up to 50 letters.
- `"sum"`: a worked sum without a pause. "given": one pair with the figures; "steps": 1 to 4 pairs, each one step with its result, up to 40 letters, like "40 × 2% = 0.80 crore".
- `"question"`: every time the student must answer, with or without a pause, sums included. "lines": 1 to 4 pairs, first the figures he needs, last the question itself (up to 60 letters each);
  "answer": 1 to 5 pairs that begin AFTER the pause, each one step or one fact, up to 46 letters.
- `"map"`: the closing mind map of the class. "center" (up to 12 letters), "branches": up to 4, each {"label": up to 18 letters, "ask": [sentence, "question"] if the voice asks first, "tell": [sentence, "the answer"]}.
- `"end"`: the homework or the last words of the story. "title", "lines": pairs. The OfficerOS card on the last sentence is added by us.

"tone" is "gold", "teal" or "coral" (coral for a danger, a trap or a wrong answer).

```json
[
 {"kind": "cards", "heading": "Two Borrowers, One Amount", "cards": [
   {"big": "Tukaram", "tone": "coral", "facts": [[6, "Loan to buy yarn"], [7, "Bought two flats in Pune"]]},
   {"big": "Sadanand", "tone": "teal", "facts": [[8, "A flood took his stock"]]}]},
 {"kind": "question", "heading": "Your Turn: Two Dates", "lines": [[91, "NPA: 15 May"], [92, "Notice: 18 July (31 days)"], [93, "Finish by? First reply until?"]],
   "answer": [[95, "Finish by 15 November"], [96, "13 days in July + 8 = 8 August"]]}
]
```

## Before you save, check
1. Every sentence from 1 to 163 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Pick up the single point estimate we left on the table last time, and let us build a safety lane around it.
2. First, let us check the homework from our last session on point estimates.
3. You had a branch sample of sixty-four SME loans with a sample mean of forty-five lakh rupees and a population standard deviation of sixteen lakh rupees, and I asked why reporting forty-five lakh rupees alone to the Credit Committee is risky.
4. Because a single point estimate has zero width and almost never lands on the exact true population mean; here the Standard Error is sixteen divided by the square root of sixty-four, which is sixteen divided by eight, giving two lakh rupees, so adding a plus or minus margin of error tells the committee both the estimate and its precision.
5. That brings us straight to today's question at Gomti Bank in Lucknow: how wide should our safety lane be?
6. Regional Credit Head Kalpana has just called Branch Manager Alka with two urgent requests before the quarterly review.
7. First, for those sixty-four SME loans averaging forty-five lakh rupees, she wants both a ninety-five per cent and a ninety-nine per cent Confidence Interval for the true average loan size.
8. Second, Operations Officer Farooq just audited two hundred savings accounts and found forty missing updated KYC records, so Kalpana wants a ninety-five per cent Confidence Interval for the branch's true mismatch rate, plus the exact sample size needed next quarter to hold the error within plus or minus four per cent.
9. We'll build the interval for an average and for a share, read one backwards, and find out how many files Farooq has to check.
10. There's a trap in the rounding.
11. Every Confidence Interval has the same two-part skeleton: you start at your point estimate in the middle, and you step out by one Margin of Error to the left and one Margin of Error to the right.
12. That Margin of Error is simply the critical Z value multiplied by the Standard Error.
13. Here is a question that trips up even experienced bankers: when we report a ninety-five per cent Confidence Interval, what does ninety-five per cent confident actually mean?
14. Imagine Dheeraj drew one hundred separate random samples of sixty-four loans from the same branch portfolio and built one hundred separate confidence intervals using the same formula.
15. Roughly ninety-five of those one hundred intervals would capture the fixed true population mean, while about five would miss it.
16. Notice what it does not mean: once you calculate one specific interval, the true population mean is a fixed number: it is not jumping around inside your interval with a ninety-five per cent probability.
17. Either your single calculated interval caught the fixed true mean or it missed it; ninety-five per cent is our confidence in the net-casting method, not a probability attached to a moving target.
18. Hold that picture of casting a net, because it instantly solves a favorite multiple-choice question on interval width.
19. Suppose Alka asks Dheeraj to raise the confidence level from ninety per cent to ninety-five per cent, and then to ninety-nine per cent, keeping the same sixty-four loans.
20. Think for a moment: as the confidence level goes up from ninety per cent to ninety-five per cent, does the interval become wider or narrower, and does the Standard Error change?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 21. ***
21. If you want to be ninety-nine per cent sure your net catches the true mean instead of ninety per cent sure, you must cast a wider net: so the interval gets wider, meaning more certainty but less precision.
22. Meanwhile, the Standard Error depends only on the standard deviation and the sample size, so raising the confidence level leaves the Standard Error completely unchanged.
23. Keep this rule in your pocket: higher confidence casts a wider net; a bigger sample tightens the net.
24. Why does a bigger sample tighten the net?
25. Because sample size sits under the square root in the denominator of Standard Error, so raising the sample size shrinks the Standard Error and makes the interval narrower.
26. Wait, notice one subtlety: because of the square root, to cut the Margin of Error in half, you cannot just double the sample size; you must multiply the sample size by four.
27. Let us check that quickly: if a sample of sixty-four gives a Standard Error of two, what sample size would cut the Standard Error in half to one?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 28. ***
28. Four times sixty-four, which is two hundred and fifty-six, because the square root of two hundred and fifty-six is sixteen, and sixteen divided by sixteen equals one.
29. In a past exam, officers were asked to build a ninety-five per cent Confidence Interval and the Z value was not printed in the question.
30. That is why you must carry three two-sided critical Z numbers in your head when you walk into the exam hall.
31. For ninety per cent confidence, five per cent sits in each tail and Z is one point six four five.
32. For ninety-five per cent confidence, two point five per cent sits in each tail and Z is one point nine six.
33. For ninety-nine per cent confidence, half a per cent sits in each tail and Z is two point five eight: two point five seven six in full.
34. Say the three once aloud: one point six four five for ninety, one point nine six for ninety-five, two point five eight for ninety-nine.
35. Now watch out for the classic confusion between today's lesson and our earlier lesson on Value at Risk.
36. In Value at Risk, we only cared about the bad loss tail on one side, so ninety-five per cent one-tailed used one point six four five; in a Confidence Interval, we guard both sides of the mean, so ninety-five per cent two-tailed always uses one point nine six.
37. Also keep three handy whole-number Standard Error benchmarks in mind from the normal curve, because one of them appeared directly in a past exam: plus or minus one Standard Error covers sixty-eight point three per cent, plus or minus two Standard Errors covers ninety-five point five percent, or ninety-five point four four per cent to two decimals, and plus or minus three Standard Errors covers ninety-nine point seven per cent.
38. Quick recall check before we touch the calculator: what confidence level corresponds to plus or minus two Standard Errors, and what Z value belongs to an exact ninety-five per cent two-sided Confidence Interval?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 39. ***
39. Plus or minus two Standard Errors corresponds to ninety-five point five per cent, while an exact ninety-five per cent two-sided Confidence Interval uses Z equal to one point nine six.
40. Now let us sit beside Dheeraj and solve Kalpana's first request for Gomti Bank's sixty-four SME loans.
41. The formula for a large-sample Confidence Interval for the population mean is the sample mean, plus or minus critical Z times population Standard Deviation divided by the square root of sample size.
42. Step one is always Standard Error: take sixteen, divide by the square root of sixty-four, which is eight, and you get two lakh rupees.
43. Step two for the ninety-five per cent interval: multiply Standard Error two by one point nine six, giving a Margin of Error of three point nine two lakh rupees.
44. Step three: subtract three point nine two from forty-five to get forty-one point zero eight lakh, and add three point nine two to forty-five to get forty-eight point nine two lakh: a total interval width of seven point eight four lakh.
45. Now compare that against ninety-nine per cent confidence on the same sixty-four loans: multiply Standard Error two by two point five eight to get a Margin of Error of five point one six lakh rupees, which stretches the interval out to thirty-nine point eight four lakh up to fifty point one six lakh: a wider span of ten point three two lakh.
46. Before you try one yourself, keep three strict guardrails in mind.
47. Guardrail one: never multiply Z by the raw Standard Deviation sixteen: always divide by the square root of sample size first to get Standard Error.
48. Guardrail two: if you are sampling without replacement from a finite branch portfolio and your sample exceeds five per cent of the population, multiply the Standard Error by the Finite Population Multiplier before multiplying by Z.
49. The multiplier is a square root: the population minus the sample, divided by the population minus one.
50. A quick example, so that it stays.
51. The population standard deviation is twelve, the sample is one hundred and forty-four, and the whole branch has only four hundred accounts.
52. What is the corrected Standard Error?
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 53. ***
53. First, twelve divided by the square root of one hundred and forty-four.
54. That is twelve divided by twelve, which is one.
55. Now the multiplier.
56. Four hundred minus one hundred and forty-four is two hundred and fifty-six.
57. Below stands four hundred minus one, three hundred and ninety-nine.
58. Divide them, and you get zero point six four one six.
59. Its square root is zero point eight zero.
60. So the Standard Error shrinks from one to zero point eight.
61. Guardrail three: and this is critical: when the sample size is large, meaning thirty or more, you may use Z even if you only have the sample Standard Deviation; when the sample size is small, meaning below thirty, Z is valid only if the population Standard Deviation is known from a normal population.
62. If the sample size is below thirty and the population Standard Deviation is unknown, you cannot use Z: you must switch to the t-distribution with degrees of freedom equal to sample size minus one.
63. Now pick up your basic exam calculator and try a mean Confidence Interval yourself.
64. Dheeraj samples one hundred gold loans and finds a sample mean of sixty thousand rupees, with a known population Standard Deviation of fifteen thousand rupees; calculate the Standard Error, the ninety-five per cent Margin of Error, and the ninety-five per cent Confidence Interval.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 65. ***
65. Let us check your calculator keys, working in thousands: press fifteen, divide by one hundred, then press the square root key, which turns the one hundred into ten.
66. Press equals, and you get one point five, a Standard Error of one thousand five hundred rupees.
67. Multiply one point five by one point nine six to get a Margin of Error of two point nine four thousand, which is two thousand nine hundred and forty rupees; subtracting from and adding to sixty thousand gives a ninety-five per cent Confidence Interval from fifty-seven thousand and sixty rupees to sixty-two thousand nine hundred and forty rupees.
68. Quick follow-up check: if Dheeraj had sampled only twenty-five gold loans and only knew the sample Standard Deviation of fifteen thousand rupees, not the population Standard Deviation, could he still use Z equal to one point nine six?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 69. ***
69. No, because sample size is below thirty and population Standard Deviation is unknown, he must use the t-distribution with twenty-four degrees of freedom instead of Z.
70. Let us do one with t.
71. The sample is twenty-five accounts, the mean is forty thousand rupees, and the sample Standard Deviation is ten thousand.
72. The paper gives you the t value for twenty-four degrees of freedom, two point zero six four.
73. What is the ninety-five per cent interval?
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 74. ***
74. Ten divided by five is two.
75. Two times two point zero six four is four point one two eight.
76. So the interval runs from thirty-five point eight seven two to forty-four point one two eight thousand rupees.
77. With one point nine six it would be a little narrower, and wrong.
78. Now Alka turns to Operations Officer Farooq for Kalpana's second request: the KYC compliance audit.
79. Farooq checked two hundred savings accounts and found forty accounts with incomplete KYC records, giving a sample proportion of forty divided by two hundred, which is zero point two zero, or twenty per cent.
80. The proportion Confidence Interval uses the same skeleton, point estimate plus or minus Z times Standard Error, except now the Standard Error of a proportion is the square root of sample proportion times one minus sample proportion, all divided by sample size.
81. Let us punch Farooq's numbers straight through a basic calculator with no brackets needed: press zero point two zero, times zero point eight zero, divided by two hundred, equals, you see zero point zero zero zero eight on screen.
82. Now press the square root key once, and you get a Standard Error of zero point zero two eight two eight, or roughly two point eight three per cent.
83. Multiply that straight on screen by one point nine six for ninety-five per cent confidence, and you get a Margin of Error of zero point zero five five four, or five point five four per cent.
84. Subtract five point five four per cent from twenty per cent to get fourteen point four six per cent, and add five point five four per cent to twenty per cent to get twenty-five point five four percent: so Farooq reports a ninety-five per cent Confidence Interval from fourteen point four six per cent to twenty-five point five four per cent.
85. Now it is your turn on the calculator with a clean set of numbers.
86. Farooq inspects four hundred debit cards and finds two hundred and fifty-six are active on digital channels; find the sample proportion, the Standard Error of the proportion, and the ninety-five per cent Confidence Interval.
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 87. ***
87. Let us verify together: two hundred and fifty-six divided by four hundred gives a sample proportion of zero point six four, so one minus the proportion is zero point three six.
88. Press zero point six four, times zero point three six, divided by four hundred, equals zero point zero zero zero five seven six, and press square root: it lands cleanly on zero point zero two four, or two point four per cent.
89. Multiply zero point zero two four by one point nine six to get a Margin of Error of zero point zero four seven zero, or four point seven zero percent; subtracting and adding around sixty-four per cent gives a ninety-five per cent Confidence Interval from fifty-nine point three zero per cent to sixty-eight point seven zero per cent.
90. One quick twist from an older exam paper used forty files where fifteen per cent were defective, and asked for both Standard Errors: one for the proportion and one for the count.
91. The Standard Error of the proportion, square root of zero point one five times zero point eight five divided by forty, is zero point zero five six five, while the Standard Error of the count of defective files is simply forty times that, about two point two six files.
92. Kalpana's final question is one that appears frequently in bank audits and in the exam: before we even draw next quarter's sample, how many files must we inspect to guarantee that our Margin of Error stays within a chosen cap?
93. Let us solve the mean version first: Kalpana wants a ninety-five per cent Confidence Interval for SME loans, where population Standard Deviation is sixteen lakh rupees, with a Margin of Error no larger than two point five zero lakh rupees.
94. Rearranging the Margin of Error formula gives sample size equal to the square of critical Z times Standard Deviation divided by target Margin of Error.
95. On a basic calculator without a squaring key, compute the inside first: press one point nine six, times sixteen, divided by two point five, equals twelve point five four four; then multiply twelve point five four four by itself to get one hundred and fifty-seven point three five.
96. Be careful here: do not round one hundred and fifty-seven point three five down to one hundred and fifty-seven.
97. If Dheeraj inspects only one hundred and fifty-seven loans, his Margin of Error will be slightly larger than two point five zero lakh rupees, violating Kalpana's cap: so required sample size must always be rounded up to the next whole integer, giving one hundred and fifty-eight loans.
98. Now look at the proportion version for Farooq's KYC audit: Kalpana wants a ninety-five per cent Confidence Interval within plus or minus four per cent, zero point zero four, and she tells Farooq to assume no prior estimate of the mismatch rate is available.
99. When no prior proportion is given, we plug in the conservative worst-case value of zero point five zero for both p and q, because zero point five times zero point five equals zero point two five: the largest possible spread; and remember our rule: any fraction in sample size climbs up to the next whole number.
100. Let us compute it on the basic calculator: since the square root of zero point two five is zero point five zero, press one point nine six, times zero point five, divided by zero point zero four, equals twenty-four point five; then multiply twenty-four point five by itself to get six hundred point two five: and round up to six hundred and one accounts.
101. If an earlier survey already gives you a prior proportion, plug that proportion and one minus that proportion into the formula instead of zero point five zero.
102. For example, with twenty per cent and a five per cent margin, one point nine six squared times zero point two zero times zero point eight zero, divided by zero point zero five squared, gives two hundred and forty-five point nine, which rounds up to two hundred and forty-six accounts.
103. One small check before you use Z for a proportion.
104. The expected number of yes answers, n times p, and of no answers, n times q, should both be at least five.
105. Here q is simply one minus p.
106. Now test your own hand with a quick sample-size problem for teller waiting time.
107. Suppose population Standard Deviation of daily teller waiting time is six minutes, and Alka wants a ninety-five per cent Confidence Interval with a Margin of Error no greater than one point five minutes; how many customers must she time?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 108. ***
108. Check your steps: press one point nine six, times six, divided by one point five, equals seven point eight four; multiply seven point eight four by itself to get sixty-one point four seven, and climb up to the next whole number: sixty-two customers.
109. Sometimes the exam flips the problem around: instead of giving you the mean and asking for the interval, it hands you the finished interval and asks for the point estimate and the Margin of Error.
110. Because every Confidence Interval is perfectly symmetric around the point estimate, the point estimate sits dead in the middle: the average of the lower limit and upper limit.
111. And the Margin of Error is simply half the total width: upper limit minus lower limit, divided by two.
112. Watch how fast this is: if a ninety-five per cent Confidence Interval for average housing loans is twenty-eight lakh rupees to thirty-six lakh rupees, the sample mean is twenty-eight plus thirty-six divided by two, which is thirty-two lakh rupees, and the Margin of Error is thirty-six minus twenty-eight divided by two, which is four lakh rupees.
113. Remember that pairing: half the sum finds the center; half the gap finds the margin.
114. Try one backwards check right now without even needing a long formula: if a ninety-five per cent Confidence Interval for a branch's digital-payment share is fifty-four per cent to sixty-six per cent, what were the sample proportion and the Margin of Error?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 115. ***
115. Fifty-four plus sixty-six is one hundred and twenty, divided by two gives a sample proportion of sixty percent; sixty-six minus fifty-four is twelve, divided by two gives a Margin of Error of six per cent.
116. Before we move to our five-question case study, notice how the tail risk outside a confidence interval connects directly to two hypothesis-testing error terms that showed up in a past exam.
117. A Type One error occurs when you reject a starting assumption, called a null hypothesis, that is actually true: a false alarm whose probability is alpha, matching the tail risk outside your confidence level.
118. A Type Two error occurs when you fail to reject a null hypothesis that is actually false: a missed defect whose probability is beta.
119. Quick check with a branch.
120. The starting assumption says, this branch is clean.
121. It really is clean, but the audit team calls it dirty.
122. Is that a Type One error or a Type Two error?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 123. ***
123. That is a Type One error: rejecting what is true is always Type One.
124. One name from past exams, before the case.
125. To compare the means of two groups, a t-test or a Z-test is enough.
126. But the average deposits of three branches, all at once?
127. Then it's Analysis of Variance, ANOVA.
128. It works with the F ratio, the variation between the groups, divided by the variation inside them.
129. An officer wants to compare the average waiting time in five branches in one test.
130. t-test or ANOVA?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 131. ***
131. ANOVA, because there are more than two averages.
132. Now let us step into a brand-new branch and test everything you just learned in an exam-style five-question case study.
133. At Godavari Commercial Bank in Rajahmundry, Branch Manager Bhaskar receives two audit summaries before the zonal inspection.
134. First, Credit Officer Anuradha sampled sixty-four working-capital accounts and found a sample mean balance of fifty lakh rupees, with a known population Standard Deviation of twelve lakh rupees.
135. Second, Audit Officer Madhukar surveyed four hundred savings customers and found two hundred and sixty actively use mobile banking.
136. Question one: compute the Standard Error of Anuradha's sample mean working-capital balance.
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 137. ***
137. Twelve divided by the square root of sixty-four is twelve divided by eight, giving a Standard Error of one point five zero lakh rupees.
138. Question two: using that Standard Error, calculate the ninety-five per cent Confidence Interval for the true mean working-capital balance; note that Z is not printed in the prompt.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 139. ***
139. Recall Z equal to one point nine six, multiply by one point five zero to get a Margin of Error of two point nine four lakh rupees, then subtract from and add to fifty lakh: giving forty-seven point zero six lakh to fifty-two point nine four lakh.
140. Question three: if Bhaskar asks Anuradha to raise confidence from ninety-five per cent to ninety-nine per cent on the same sixty-four accounts, what happens to the Standard Error and the interval width, and what is the new Margin of Error?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 141. ***
141. The Standard Error stays unchanged at one point five zero lakh rupees, the interval gets wider, and the new Margin of Error is two point five eight times one point five zero, which equals three point eight seven lakh rupees: stretching the interval to forty-six point one three lakh up to fifty-three point eight seven lakh.
142. Question four: turn to Madhukar's mobile-banking survey of four hundred customers where two hundred and sixty are active; compute the Standard Error of the sample proportion and the ninety-five per cent Confidence Interval.
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 143. ***
143. Sample proportion is two hundred and sixty divided by four hundred, which is zero point six five, so one minus the proportion is zero point three five.
144. Press zero point six five times zero point three five divided by four hundred equals zero point zero zero zero five six eight seven five.
145. Press the square root key and you get a Standard Error of zero point zero two three eight five.
146. Multiply that by one point nine six to get a Margin of Error of zero point zero four six seven, or four point six seven percent; subtracting from and adding to sixty-five per cent gives a ninety-five per cent Confidence Interval from sixty point three three per cent to sixty-nine point six seven per cent.
147. Question five: next quarter, Head Office wants a ninety-five per cent Confidence Interval for mobile-banking share with a Margin of Error within plus or minus two per cent, using the conservative worst-case proportion of zero point five zero; how many customers must Madhukar survey?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 148. ***
148. Press one point nine six, times zero point five, divided by zero point zero two, equals forty-nine; multiply forty-nine by forty-nine, and it lands on an exact whole number: two thousand four hundred and one customers.
149. That was a full five-mark case, and the basic calculator was enough.
150. Let us do a fast three-point closing recall while the board is still fresh in your mind.
151. First: name the three two-sided critical Z values for ninety per cent, ninety-five per cent, and ninety-nine per cent confidence, and state what happens to interval width as confidence rises.
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 152. ***
152. One point six four five for ninety per cent, one point nine six for ninety-five per cent, and two point five eight for ninety-nine percent: and as confidence rises, the interval gets wider while Standard Error stays unchanged.
153. Second: when sample size is below thirty and population Standard Deviation is unknown, which distribution replaces Z, and how do you round a calculated sample size of six hundred point two five?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 154. ***
154. Use the t-distribution with degrees of freedom equal to sample size minus one, and always round required sample size up to the next whole integer: six hundred and one.
155. Third: how do you recover the point estimate and Margin of Error from a finished interval, and which error rejects a true null hypothesis?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 156. ***
156. Half the sum of the two limits gives the point estimate, half the gap gives the Margin of Error, and rejecting a true null hypothesis is a Type One error.
157. Two slips cost marks here.
158. One is taking one point six four five for a ninety-five per cent Confidence Interval.
159. The other is rounding a sample size down, when it must always go up.
160. Here is your homework for our next class: if a ninety-five per cent Confidence Interval for average branch deposit is thirty-eight lakh rupees to forty-six lakh rupees, what were the sample mean and the Margin of Error?
161. One point nine six, and always round the sample up.
162. Next time, two columns side by side.
163. Do they move together?
