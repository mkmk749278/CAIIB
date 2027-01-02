# Boards for the class video ABM_A16

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A16/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 193 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Bring your chair closer; Dheeraj has six files in his hand and one number to defend.
2. First, let us check the homework from our last class on the Finite Population Multiplier.
3. You were asked: if you sample fifty accounts without replacement from a branch of two thousand accounts, what is small n divided by capital N in per cent, and do you need the Finite Population Multiplier?
4. Press fifty, divide by two thousand, equals: zero point zero two five, which is two point five per cent.
5. Because two point five per cent is at or below five per cent, the Finite Population Multiplier is not needed.
6. Now step over to Credit Officer Dheeraj's desk at Gomti Bank in Lucknow.
7. Regional Credit Head Kalpana needs an immediate estimate of the average vehicle-loan ticket size across the entire branch before her noon review.
8. Dheeraj has time to pull six random vehicle-loan files and compute their average, which comes out to twenty-nine lakh rupees.
9. Notice something simple that trips up many candidates in the exam hall: the rule Dheeraj used to get that average, adding the files and dividing by six, and the actual number twenty-nine lakh rupees that came out have two different names.
10. Let us separate those two names cleanly right now.
11. An estimator is the statistical rule or formula you apply to a random sample: such as the sample mean formula, sum of x divided by small n.
12. Because different random samples give different numbers, an estimator is a random variable.
13. An estimate is the specific numerical value you actually get once you plug one real sample into that formula: here, twenty-nine lakh rupees.
14. Hold this plain anchor: Estimator is the recipe; Estimate is the dish on the plate.
15. Quick check before we move forward.
16. At the next desk, Alka's colleague Farooq adds up ten savings balances, divides by ten, and gets forty-two thousand rupees.
17. Which one is the estimator, and which one is the estimate?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 18. ***
18. Adding up and dividing by ten is the estimator.
19. The answer, forty-two thousand rupees, is the estimate.
20. Now Branch Manager Alka asks the next question: should we send Kalpana just the single number twenty-nine lakh rupees, or should we send a range around it?
21. That splits statistical estimation into two branches: Point Estimation and Interval Estimation.
22. A point estimate gives a single best-guess number, like twenty-nine lakh rupees, to stand in for the unknown population parameter mu.
23. It is quick and easy to quote, yet it carries no built-in signal of how far off it could be due to sampling error.
24. An interval estimate gives a lower limit and an upper limit, a range constructed around the point estimate by subtracting and adding a margin of error, paired with a stated confidence level such as ninety-five per cent.
25. We will build full confidence intervals in our next class.
26. Today we stay with point estimation and the four qualities that make one estimator better than another.
27. Keep this contrast in mind: Point gives one dot; Interval gives a safety lane.
28. Quick check: if a credit analyst reports that the branch's average loan size is between twenty-six lakh rupees and thirty-two lakh rupees at ninety-five per cent confidence, is that a point estimate or an interval estimate?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 29. ***
29. That is an interval estimate: it gives a range with a confidence level rather than a single number.
30. Now suppose Alka wants to estimate the true average deposit balance across Gomti Bank, and three officers suggest three different formulas.
31. How do statisticians, and past exam questions, decide which estimator is good?
32. Every standard textbook tests four qualities of a good estimator: Unbiasedness, Efficiency, Consistency, and Sufficiency.
33. Let us build each one directly from what happens at a bank desk, and pair each with one sharp question that separates it from its neighbour.
34. Quality one is Unbiasedness.
35. Imagine Dheeraj drawing six random loan files today, six different files tomorrow, and repeating that hundreds of times.
36. If the long-run average, the expected value, of his estimator equals the true population parameter, the estimator is unbiased.
37. If we use the Greek letter theta for any unknown population number and theta-hat for our estimator, then unbiased simply means the expected value of theta-hat equals theta.
38. For example, the sample mean x-bar is an unbiased estimator of the population mean mu, because on average it neither systematically overstates nor understates mu.
39. If an estimator's average consistently lands above the true value, it is positively biased; if it consistently lands below, like dividing sample variance by small n instead of n minus one, it is negatively biased.
40. Notice the neighbour trap right here: unbiasedness only asks whether the arrows center on the bullseye at a fixed sample size.
41. It does not guarantee the arrows are tightly grouped, nor does it guarantee they close in as the sample grows.
42. That leads straight to Quality two: Efficiency.
43. Suppose two different estimators are both unbiased for the average balance of a normal deposit portfolio: say, Dheeraj uses the sample mean x-bar, while Farooq uses the sample median.
44. Both formulas aim squarely at the true center mu, so both are unbiased.
45. Yet across repeated samples from a normal population, the sample mean's estimates cluster much more tightly around mu than the sample median's estimates do.
46. Because the sample mean has the smaller sampling variance, the sample mean is more efficient than the sample median.
47. Among all unbiased estimators, the one with the smallest possible variance is called the most efficient, or minimum variance unbiased, estimator.
48. Ask this question to separate Efficiency from Unbiasedness: if two estimators are both centered on the true parameter, which one wobbles less from sample to sample?
49. That is Efficiency.
50. One classic term from past papers belongs right here: an estimator that is a simple weighted sum of the sample values is called linear.
51. If it is linear, unbiased, and has the smallest variance of all such estimators, it is called the best linear unbiased estimator, BLUE.
52. The sample mean is one.
53. Now look at Quality three: Consistency.
54. What happens when Kalpana gives Dheeraj more time so his sample size small n grows larger: from six files to sixty, to six hundred, and conceptually toward infinity?
55. An estimator is consistent if, as sample size small n grows indefinitely large, the estimate closes in tightly on the true population parameter: meaning both its bias and its sampling variance shrink toward zero.
56. Now watch a classic exam trap: officers often think Unbiasedness and Consistency mean the same thing.
57. They do not.
58. Unbiasedness is a fixed-sample-size property: does the center hit the target right now at small n equals six?
59. Consistency is a large-sample property: does the estimator zero in on the true value as small n grows huge?
60. Here is proof they are distinct.
61. Suppose a clerk always reports only the very first loan file he pulls and ignores the other ninety-nine files.
62. That one-file rule is unbiased, its expected value is mu, yet it is not consistent, because even if you hand him ten thousand files, his variance never shrinks.
63. Going the other way, dividing sample variance by small n instead of n minus one is slightly biased when small n is small, yet as small n grows huge, n and n minus one become practically identical: so it I-S consistent even though it is biased for finite samples.
64. Now meet Quality four: Sufficiency.
65. Suppose Alka hands Dheeraj six loan files, and Dheeraj estimates the average by taking only the smallest file and the largest file, ignoring the four middle files completely.
66. That midrange shortcut throws away four files of real information.
67. An estimator is sufficient if it condenses the sample in such a way that it uses every drop of relevant information the sample holds about the unknown parameter: no other statistic from the same sample can add extra knowledge about that parameter.
68. Ask this question to separate Sufficiency from Efficiency: Efficiency asks which formula has the smallest variance; Sufficiency asks whether the formula used all the information inside the sample without throwing observations away.
69. One quick exam link to keep in mind: whenever an estimator with the smallest possible variance exists, it is always built from a sufficient statistic.
70. Put all four qualities on one clean line: Unbiased aims at the center, Efficient clusters tightest, Consistent closes in as the sample grows, Sufficient wastes no file.
71. Let us run a two-part conceptual check right now.
72. Part one: as Dheeraj increases his audit sample from twenty files to two thousand files, his sample mean closes in on the true branch mean: which property is that?
73. Part two: between two unbiased estimators of the same parameter, the one with smaller variance is preferred: which property is that?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 74. ***
74. Part one is Consistency: accuracy improving toward the true parameter as sample size grows large.
75. Part two is Efficiency: smallest variance among unbiased estimators.
76. Watch one trap that catches hurried readers in exam questions: do not pick Unbiased when a question says the estimate gets closer to the true value as sample size grows larger: that wording always points to Consistency.
77. Now let us put the calculator to work on Dheeraj's desk at Gomti Bank.
78. Here are Dheeraj's six random vehicle loans in lakh rupees: twenty, twenty-four, twenty-eight, thirty, thirty-four, and thirty-eight.
79. First, we compute the unbiased point estimate of the population mean mu, which is the sample mean x-bar: add all six values and divide by six.
80. On your basic calculator, add the six figures one by one: twenty plus twenty-four is forty-four; plus twenty-eight is seventy-two; plus thirty is one hundred two; plus thirty-four is one hundred thirty-six; plus thirty-eight equals one hundred seventy-four.
81. Now press divide by six, equals: you get twenty-nine.
82. So Dheeraj's unbiased point estimate of the branch's average vehicle-loan size is twenty-nine lakh rupees.
83. Next, Kalpana asks how widely vehicle-loan sizes vary around that average: she wants an unbiased point estimate of population variance sigma squared and population standard deviation, sigma.
84. Let us find each file's gap from twenty-nine, square each gap by multiplying it by itself on your basic calculator, and add the six squares.
85. Twenty minus twenty-nine is minus nine; nine times nine is eighty-one.
86. Twenty-four minus twenty-nine is minus five; five times five is twenty-five.
87. Twenty-eight minus twenty-nine is minus one; one times one is one.
88. Thirty minus twenty-nine is plus one; one times one is one.
89. Thirty-four minus twenty-nine is plus five; five times five is twenty-five.
90. Thirty-eight minus twenty-nine is plus nine; nine times nine is eighty-one.
91. Add those six squared gaps on your calculator: eighty-one plus twenty-five is one hundred six; plus one is one hundred seven; plus one is one hundred eight; plus twenty-five is one hundred thirty-three; plus eighty-one equals two hundred fourteen.
92. Here is the spot where candidates lose marks.
93. Do we divide two hundred fourteen by six, or by six minus one: which is five?
94. We must divide by five: that is n minus one.
95. Press two hundred fourteen, divide by five, equals: forty-two point eight.
96. That is our unbiased sample variance s squared.
97. Now press the square root key right away on forty-two point eight: you get six point five four two two: about six point five four lakh rupees.
98. That is the sample standard deviation small s.
99. If you want an optional shortcut check, adding the squares of the six loans gives five thousand two hundred sixty, and subtracting six times the mean squared, five thousand forty-six, also gives two hundred fourteen.
100. Why does dividing by six go wrong?
101. Check what two hundred fourteen divided by six gives: thirty-five point six seven: much smaller than forty-two point eight.
102. Because a sample's values always huddle slightly closer to their own sample mean than to the true population mean, dividing by small n makes the spread look artificially too small.
103. Remember: divide by n minus one so the spread does not come out too small.
104. For Alka at the branch, those two numbers tell a clear story: the typical vehicle loan sits around twenty-nine lakh rupees, with individual loans scattering by roughly six point five four lakh rupees around that center.
105. Now your turn on the calculator.
106. Here are five sampled gold loans in lakh rupees: ten, twelve, fourteen, sixteen, and eighteen.
107. Compute three point estimates: the sample mean x-bar, the unbiased sample variance s squared using n minus one, and the sample standard deviation small s.
108. Pause the video if you want more time on your calculator.
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 109. ***
109. Let us check your work step by step.
110. First, add the five loans: ten plus twelve plus fourteen plus sixteen plus eighteen equals seventy.
111. Divide seventy by five: fourteen lakh rupees is your point estimate of the population mean.
112. Second, take each gap from fourteen and square it.
113. Minus four and plus four each square to sixteen.
114. Minus two and plus two each square to four, and zero squares to zero.
115. Add those five squares: sixteen plus four plus zero plus four plus sixteen equals forty.
116. Third, divide forty by n minus one: five minus one is four.
117. Press forty, divide by four, equals: ten.
118. Notice how dividing by five would have given eight, understating the true variance.
119. Finally, press the square root key on ten: three point one six two three: about three point one six lakh rupees.
120. The same check works here: the five squares add to one thousand twenty, less five times fourteen squared, nine hundred eighty, and forty is left.
121. So variance ten, and standard deviation three point one six.
122. Not every banking question asks for a rupee average.
123. Often Head Office asks for a share or defect rate: like the proportion of KYC files with address mismatches, or the share of loans overdue beyond thirty days.
124. The unbiased point estimate of an unknown population proportion small p is the sample proportion p-hat: count how many files carry the trait, small x, and divide by the total sample size small n.
125. Watch Farooq's compliance check at Gomti Bank.
126. He inspects one hundred fifty randomly selected KYC files and finds eighteen files with minor address mismatches.
127. On your calculator, press eighteen, divide by one hundred fifty, equals: zero point one two, which is twelve per cent.
128. Quick reverse check: one hundred fifty times zero point one two equals eighteen.
129. What does twelve per cent tell Alka?
130. If the sample is representative, roughly twelve out of every hundred active accounts at the branch likely need a quick address update before the statutory audit arrives.
131. Your turn on the calculator.
132. Dheeraj checks two hundred fifty recent debit-card applications and finds thirty-five were issued later than five working days.
133. Compute the unbiased point estimate p-hat of the delayed-issue rate, both as a decimal and as a percentage.
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 134. ***
134. Check your screen: press thirty-five, divide by two hundred fifty, equals: zero point one four, or fourteen per cent.
135. Reverse check: two hundred fifty times zero point one four equals thirty-five.
136. Clean and exact.
137. Before we move to our case study, pause for one quick observation from past exam papers.
138. Many candidates expect long formulas here, and then freeze when the exam hands them five plain numbers and simply asks for the point estimate of the population mean.
139. Whenever an exam question gives you a small sample and asks for the best point estimate of the population mean, it is simply asking you to compute the sample mean x-bar: because x-bar is unbiased, consistent, efficient for normal data, and sufficient.
140. And whenever a question asks for the unbiased point estimate of population variance from a sample, remember to divide the sum of squared deviations by n minus one, never by small n.
141. Now let us travel south to Kaveri Grameen Bank in Thanjavur for a five-question exam-style case study.
142. Branch Manager Senthil, Credit Analyst Lavanya, and Inspection Officer Prabhakar are reviewing their farm-equipment loan portfolio.
143. Five random farm-equipment loans ranging from sixteen to thirty lakh rupees stand on the board.
144. In addition, out of two hundred loan files checked for collateral compliance, thirty-six lacked updated insurance policies.
145. Question one.
146. Here are the five loans: sixteen, eighteen, twenty-two, twenty-four and thirty.
147. What is the best single guess for the average farm-equipment loan of the whole branch?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 148. ***
148. Check your calculator: sixteen plus eighteen is thirty-four; plus twenty-two is fifty-six; plus twenty-four is eighty; plus thirty equals one hundred ten.
149. Press divide by five, equals: twenty-two lakh rupees.
150. Question two.
151. A clerk already has the five squared gaps from the mean: together they come to one hundred twenty.
152. He divides by five.
153. What variance does he report, what should it be, and which of the four qualities has he lost?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 154. ***
154. He reports twenty-four.
155. It should be one hundred twenty divided by four, five minus one: thirty.
156. And the quality he lost is unbiasedness.
157. Dividing by the full count comes out too small on average, so the loans look steadier than they are.
158. The sample standard deviation is the square root of thirty, about five point four eight lakh rupees.
159. Question three.
160. From Prabhakar's collateral check, thirty-six files lacking updated insurance out of two hundred files inspected, compute the unbiased point estimate p-hat of the non-compliance proportion, in decimal and percentage.
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 161. ***
161. Press thirty-six, divide by two hundred, equals: zero point one eight, or eighteen per cent.
162. Reverse check: two hundred times zero point one eight equals thirty-six.
163. Question four.
164. Lavanya tests two formulas for the average deposit, where the true average is fifty thousand rupees.
165. The first gives fifty thousand on average, even with small samples.
166. The second gives fifty-two thousand with small samples, and closes in on fifty thousand as the samples grow.
167. Which one is unbiased, and what do we call the second?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 168. ***
168. The first is unbiased: it is right on average at any sample size.
169. The second is biased in small samples, and still consistent, because it closes in on the truth as the sample grows.
170. So an estimator can have one quality without the other.
171. Question five.
172. Senthil writes in his note: the average farm-equipment loan of this branch is twenty-two lakh rupees.
173. The auditor asks, how sure are you, and how far off can it be?
174. What kind of estimate has Senthil given, and what kind does the auditor want?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 175. ***
175. Senthil gave a point estimate: one number, and nothing about its error.
176. The auditor wants an interval estimate: a range, with a confidence level.
177. Four short questions on what Dheeraj learned today.
178. Answer each one in your head during the pause.
179. First: in the pair formula x-bar and value twenty-nine lakh rupees, which one is the estimator and which one is the estimate?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 180. ***
180. The formula x-bar is the estimator, the recipe; twenty-nine lakh rupees is the estimate, the dish on the plate.
181. Second: an estimator is slightly biased when sample size is small, yet as sample size grows toward infinity, its bias and variance both shrink to zero.
182. Which property does it satisfy?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 183. ***
183. Consistency, closing in on the true parameter as sample size grows large.
184. Third: if a candidate divides the sum of squared deviations by small n instead of n minus one when estimating population variance from a sample, does the estimate tend to be too large or too small?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 185. ***
185. Too small: dividing by small n systematically underestimates the true population variance, which is why unbiasedness requires dividing by n minus one.
186. Fourth: what is the one glaring weakness of reporting a point estimate all by itself to a credit committee?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 187. ***
187. A point estimate gives only a single number with no built-in measure of precision or margin of error: so the committee cannot see how wide the sampling wobble around that number might be.
188. That brings us straight to your homework for our next class, where we will build confidence intervals step by step.
189. Here is your question: a branch's point estimate of average SMEs, or SME, loan size is forty-five lakh rupees from a sample of sixty-four loans, with population standard deviation sixteen lakh rupees.
190. Why is forty-five lakh rupees alone risky to report to the Credit Committee without a plus-or-minus margin of error?
191. Think through the Standard Error as well before our next session, and we will open with the answer.
192. One number, and nobody knows how far off it is.
193. Next time we put a safety lane around it.
