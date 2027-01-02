# Boards for the class video ABM_A19

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A19/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 194 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. At Gomti Bank's Lucknow branch, Dheeraj closes his notebook on last class's correlation check: a correlation of minus zero point seven zero squares to plus zero point four nine.
2. So forty-nine per cent of the movement is explained and fifty-one per cent is not.
3. The square has no minus sign.
4. Step up beside Dheeraj's desk in Lucknow: keep your basic calculator close, and let us turn two moving columns into a forecast a branch manager can act on.
5. Regional Credit Head Kalpana has sent Alka a one-line question on the five Lucknow months we studied last time, where marketing spend in lakh rupees sat beside new deposits in crore rupees.
6. Across those five months, marketing spend climbs from two lakh up to ten lakh rupees, while fresh deposits climb from ten crore up to twenty-eight crore rupees.
7. Kalpana wants one plain number before she approves next month's budget: if Lucknow spends twelve lakh rupees on marketing, how many crore rupees of new deposits should Alka expect?
8. Two lines today, both on a basic calculator.
9. Then we get the correlation from their slopes, and we ask how far off a forecast usually is.
10. Last time, correlation only told Alka that marketing spend and fresh deposits move strongly together, without giving her a rupee forecast for twelve lakh.
11. To turn a relationship into a forecast, we fit the regression line of Y on X, where X is the known driver we control and Y is the outcome we want to predict.
12. In that equation, predicted Y equals the intercept plus the slope of Y on X times X, and textbooks write that slope of Y on X as b y x.
13. The intercept is where the line crosses the vertical axis when spend is zero, and the slope of Y on X tells Alka how many extra crore of deposits arrive for every extra one lakh spent.
14. Out of all the straight lines Dheeraj could draw through Lucknow's five dots, ordinary least squares picks the one line that makes the sum of squared vertical errors between actual deposits and predicted deposits as small as possible.
15. Why do we square every vertical miss before adding them up?
16. Because positive misses above the line and negative misses below the line would otherwise cancel each other out and make a terrible line look spotless.
17. Now the slope.
18. Exams give you the inputs in three ways, and one rule holds in all three: we predict Y from X, so X sits at the bottom.
19. Take the first way now, and the other two when a sheet needs them.
20. The first way starts from gaps.
21. For each month, how far is X from its average, and how far is Y from its average?
22. Multiply the two gaps and add up: that is the sum of cross products.
23. Divide it by the sum of the squared X gaps.
24. Once you know the slope, finding the intercept takes one step because every least squares line is guaranteed to pass straight through the point of averages, mean X and mean Y.
25. So the intercept equals mean Y minus the slope of Y on X times mean X.
26. Alka needs to reply to Kalpana's twelve-lakh budget note before lunch, so let us run Lucknow's numbers right now: mean marketing spend is six lakh, mean deposits is eighteen crore, the sum of squared X deviations is forty, and the sum of cross products is eighty-eight.
27. First find the slope of Y on X: divide the cross-product sum eighty-eight by the squared X deviations forty, and eighty-eight divided by forty gives two point two zero.
28. In plain branch terms, every extra one lakh rupees Lucknow spends on marketing brings in roughly two point two zero crore rupees of fresh deposits.
29. Next find the intercept: multiply the slope two point two zero by mean spend six to get thirteen point two zero, then subtract thirteen point two zero from mean deposits eighteen to get four point eight zero.
30. So Lucknow's regression line of Y on X is predicted deposits equals four point eight zero plus two point two zero times marketing spend.
31. Now plug in Kalpana's twelve lakh rupees: multiply two point two zero by twelve to get twenty-six point four zero, then add the intercept four point eight zero to get thirty-one point two zero crore rupees.
32. That gives Alka a grounded answer for Kalpana: a twelve-lakh marketing push points to about thirty-one point two zero crore in fresh deposits, and not a guess from last month.
33. Before the note goes out, Dheeraj has a doubt.
34. X is in lakh rupees and Y is in crore rupees.
35. Is that allowed in one line?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 36. ***
36. Yes.
37. X and Y never need the same unit, and past exams have asked this.
38. X can be square feet and Y can be rupees.
39. The slope only says how much Y changes for one unit of X.
40. Right then, Farooq places a second sheet on the desk from another cluster where the branch manager wants to forecast quarterly fee income Y when outreach spend X reaches fourteen lakh.
41. The sheet gives four figures: covariance of X and Y is one hundred eight, standard deviation of X is six, mean X is ten, and mean Y is forty-five.
42. No gaps this time, so here is the second way.
43. Divide the covariance by the variance of X.
44. X is still at the bottom.
45. Dheeraj starts to divide one hundred eight by six, and Alka taps his wrist.
46. Six is the standard deviation.
47. The variance is its square.
48. Your turn now: build the regression line of Y on X from those four numbers and forecast fee income when spend is fourteen, pausing the video if you want a little extra time on the keys.
   *** PAUSE of 30 seconds: the student works. The answer may not be on the board before sentence 49. ***
49. Let us work it out step by step: first square the standard deviation of X, so six times six equals thirty-six.
50. Now divide covariance one hundred eight by variance thirty-six, which gives a slope of Y on X equal to three.
51. Next find the intercept: multiply slope three by mean X ten to get thirty, and subtract thirty from mean Y forty-five to get fifteen, so the line is predicted Y equals fifteen plus three X.
52. Plug in fourteen: three times fourteen is forty-two, plus fifteen gives fifty-seven lakh rupees.
53. So fourteen lakh of outreach points to fifty-seven lakh of fee income.
54. If you forget to square the six, the slope comes out as eighteen, six times too steep.
55. The third way is for a question that gives the correlation.
56. Multiply it by the standard deviation of Y, and divide by the standard deviation of X.
57. Once more, X is at the bottom.
58. Once you have those three ways to build a slope from data, watch for another exam twist: sometimes the paper does not give you raw data at all.
59. It gives a finished line, but in a jumbled form.
60. Kalpana's analyst sends one just like that: five Y minus twenty X minus one hundred equals zero, and Alka wants to know how much extra spend X is needed to lift deposits Y by twenty-eight units.
61. Whenever an equation arrives jumbled like this, isolate Y alone on the left before reading the slope: move minus twenty X and minus one hundred to the right so they turn positive, giving five Y equals one hundred plus twenty X.
62. Now divide every single term by five, which leaves Y equals twenty plus four X, so the slope of Y on X is four.
63. Because every one-unit rise in X lifts Y by four units, divide the target rise twenty-eight by the slope four, and twenty-eight divided by four gives seven units.
64. The intercept, twenty, never entered this sum.
65. When the question asks only for a change, the fixed part drops out.
66. Try a quick increment check for a retail desk whose loan equation is Y equals eighty plus eight X: if the branch wants Y to rise by twenty units, how much must X increase?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 67. ***
67. Divide the target rise twenty by the slope eight, and twenty divided by eight gives two point five units, leaving the intercept eighty untouched.
68. Just before closing, Kalpana sends a reverse question: suppose head office fixes a deposit target Y first and asks how much marketing spend X a branch must budget to reach it.
69. Dheeraj grabs his pen to take Lucknow's line, Y equals four point eight zero plus two point two zero X, and algebraically flip it around to solve for X, and Alka stops him right away.
70. You cannot just flip Y on X backward to predict X from Y, because Y on X was built to shrink vertical errors, whereas predicting X from Y must shrink horizontal errors, which produces a genuinely different line unless correlation is perfect plus one or minus one.
71. That second line is the regression line of X on Y, where predicted X equals a new intercept plus the slope of X on Y times Y, and textbooks write that slope as b x y.
72. All three ways still work, with one change.
73. We now predict X, so Y goes to the bottom.
74. Divide the cross products by the squared Y gaps, or the covariance by the variance of Y.
75. And because this line also passes through the same point of averages, its intercept equals mean X minus the slope of X on Y times mean Y.
76. Alka needs this reverse line so she can budget marketing spend whenever Kalpana hands down a deposit target, so let us run Lucknow's numbers: cross-product sum is eighty-eight, sum of squared Y deviations is one hundred ninety-eight, mean X is six, and mean Y is eighteen.
77. Divide eighty-eight by one hundred ninety-eight on your calculator, and you get zero point four four four four as the slope of X on Y.
78. Now the intercept.
79. Zero point four four four four times mean deposits eighteen rounds to eight.
80. Mean spend six minus eight gives minus two.
81. So the line of X on Y is: spend equals minus two, plus zero point four four four four times deposits.
82. Each extra crore of target calls for about zero point four four lakh of extra marketing.
83. Put both Lucknow lines on the same graph and notice one striking geometric fact: both lines cross right at the point of averages, mean X six and mean Y eighteen.
84. That always holds, which means whenever a past exam gives you two regression equations without any data table and asks for the two means, you simply solve the two equations together and their crossing point gives you mean X and mean Y.
85. The angle between those two crossing lines also speaks for itself: when correlation is zero, the two lines stand perpendicular at ninety degrees, and as correlation grows stronger toward plus one or minus one, the scissors close until both lines merge into one single line.
86. Now Farooq brings a staffing puzzle from Lucknow's loan processing desk: he wants to estimate how many staff hours X to roster when thirty-five loan files Y arrive on a busy morning.
87. His past records give four numbers: mean hours X is twelve, mean files Y is thirty, covariance of X and Y is twenty, and standard deviation of Y is five.
88. Work out the regression line of X on Y and estimate the staffing hours needed for thirty-five files, pausing the video if you want extra time.
   *** PAUSE of 30 seconds: the student works. The answer may not be on the board before sentence 89. ***
89. First square the standard deviation of Y: five times five equals twenty-five.
90. Divide covariance twenty by variance twenty-five, and twenty divided by twenty-five gives zero point eight zero as the slope of X on Y.
91. Next find the intercept: multiply zero point eight zero by mean files thirty to get twenty-four, then subtract twenty-four from mean hours twelve to get minus twelve, giving predicted X equals minus twelve plus zero point eight zero Y.
92. Now plug in thirty-five files: zero point eight zero times thirty-five is twenty-eight, and minus twelve plus twenty-eight equals sixteen hours.
93. Sixteen staff hours for thirty-five files.
94. Farooq writes it on the roster.
95. Dheeraj looks at Lucknow's two slopes side by side and notices something neat: one slope has the standard deviation of Y divided by the standard deviation of X, and the other has the standard deviation of X divided by the standard deviation of Y, so multiplying them cancels both standard deviations completely and leaves correlation squared.
96. Therefore, correlation r equals the square root of the product of the two slopes, and it always takes the same sign as the two slopes.
97. Let us check Lucknow's two slopes right now as a real cross-check: multiply two point two zero by zero point four four four four to get zero point nine seven seven eight, press square root, and you get plus zero point nine eight eight eight: matching our correlation class to four decimal places.
98. Three checks follow straight from this link.
99. First, both slopes and correlation always carry the same sign: if both slopes are negative, correlation must be negative, so never forget the minus sign after pressing the square root key.
100. Second, because correlation squared can never exceed one, the product of the two slopes can never exceed one: if one slope is bigger than one, the other must be smaller than one to keep their product at or below one.
101. Third, if a question hands you two unlabeled equations and asks which is Y on X and which is X on Y, test one pairing: if the product of the two slopes turns out larger than one, that pairing is impossible, so flip them.
102. Farooq pulls out a service-quality sheet where branch queue wait time pushes customer satisfaction down, giving a slope of Y on X equal to minus one point six zero and a slope of X on Y equal to minus zero point four zero, and Alka wants to know how strong that negative pull really is.
103. Multiply one point six zero by zero point four zero to get zero point six four, press square root to get zero point eight zero, and then attach the common minus sign of both slopes so correlation equals minus zero point eight zero.
104. So long queues and unhappy customers go together strongly.
105. Alka asks for a second teller at peak hours.
106. Now check a recovery sheet yourself: comparing overdue days against recovery rate gives a slope of Y on X equal to minus one point two five and a slope of X on Y equal to minus zero point two zero: what is the correlation coefficient r?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 107. ***
107. Multiply one point two five by zero point two zero to get zero point two five, press square root to get zero point five zero, and attach the common minus sign to get minus zero point five zero.
108. A moderate negative link: the longer an account is overdue, the less of it comes back.
109. Kalpana replies to Alka's thirty-one point two zero crore deposit forecast with one sharp risk question: how wide is the typical miss around your regression line?
110. The tool that answers Kalpana is the standard error of estimate, which is simply the standard deviation of the prediction errors around the regression line: the smaller it is, the tighter the actual dots hug the line, and if every dot sits dead on the line, it equals zero.
111. For simple linear regression, the standard error of estimate equals the square root of the sum of squared errors divided by n minus two.
112. Look at the bottom: n minus two, never n and never n minus one.
113. The line has already used the data twice, once to fix the intercept and once to fix the slope.
114. Textbooks call this losing two degrees of freedom.
115. There is a quick way to the sum of squared errors.
116. Start with all the movement in Y: the sum of its squared gaps.
117. Take away the part the line explains: the slope times the sum of cross products.
118. What is left over is the error.
119. Alka wants to send Kalpana that exact error band for Lucknow's five months, where the sum of squared Y deviations is one hundred ninety-eight, the slope of Y on X is two point two zero, and the cross-product sum is eighty-eight.
120. Multiply slope two point two zero by eighty-eight to get one hundred ninety-three point six zero, then subtract that from one hundred ninety-eight to leave four point four zero as the sum of squared errors.
121. Dheeraj starts to divide four point four zero by five, and Alka points to the denominator: five minus two is three, so divide four point four zero by three to get one point four six six seven.
122. Press the square root key on one point four six six seven, and the standard error of estimate equals one point two one one one crore rupees.
123. So Alka tells Kalpana that the forecast of thirty-one point two zero crore is usually off by about one point two one crore, up or down.
124. Kalpana wants more than usually.
125. She wants a band that is right nineteen times out of twenty.
126. With many branches in the data, we take one point nine six standard errors on each side.
127. So if a forecast is fifty crore and the standard error is three crore, pause the video if you need a moment and find the ninety-five per cent band.
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 128. ***
128. Multiply one point nine six by three, and you get five point eight eight on each side.
129. From forty-four point one two to fifty-five point eight eight crore.
130. Now try a standard error of estimate sum yourself: a branch analyst fits a simple linear regression across six branches and gets a sum of squared errors equal to sixteen, so what is the standard error of estimate?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 131. ***
131. Subtract two from six to get four, divide sixteen by four to get four, and take the square root of four to get two point zero zero.
132. Dividing by six would have given one point six three and dividing by five would have given one point seven nine, both understating the real forecast error that the branch must plan for.
133. Before we step out of Lucknow, Farooq jokes that if twelve lakh brings thirty-one crore, then spending fifty lakh on marketing must bring over one hundred fourteen crore.
134. Alka shuts that idea down right away: Lucknow's line was built only on spends between two lakh and ten lakh rupees, so forecasting at twelve lakh sits right beside the observed edge and is reasonable with caution.
135. Plugging in fifty lakh is dangerous extrapolation far outside the observed data, because once spend climbs that high, the local market saturates and the straight-line pattern bends or breaks down completely.
136. One last slope shortcut shows up in past papers when a question does not give you the gaps from the mean, only plain totals.
137. Put n times the sum of XY minus sum of X times sum of Y on top, and below it put n times the sum of X squared minus the square of the sum of X.
138. Pause the video and try it on five branches where the sum of X is fifteen, the sum of Y is forty, the sum of XY is one hundred forty, and the sum of X squared is fifty-five: what is the slope?
   *** PAUSE of 30 seconds: the student works. The answer may not be on the board before sentence 139. ***
139. On top, five times one hundred forty is seven hundred, minus fifteen times forty which is six hundred, leaving one hundred.
140. Below, two hundred seventy-five minus two hundred twenty-five is fifty.
141. The slope is two.
142. And the intercept, as always, is mean of Y minus slope times mean of X.
143. Here mean of Y is forty divided by five, which is eight, and mean of X is fifteen divided by five, which is three.
144. So eight minus two times three is two.
145. Now step into a fresh five-question branch case at Indravati Bank in Jagdalpur, where Branch Manager Mukul, Credit Officer Leela, and Audit Officer Tushar are reviewing twelve branches to see how annual credit growth X in per cent drives annual NPA growth Y in per cent.
146. Leela places their twelve-branch summary sheet on the table: mean credit growth is fourteen per cent, mean NPA growth is forty per cent, covariance of X and Y is sixty, standard deviation of X is five, standard deviation of Y is fifteen, and the sum of squared errors around the Y on X line is nine hundred seventy-two.
147. First, Mukul wants the working equation linking credit growth to NPA growth so he can stress-test next year's targets: using covariance sixty, standard deviation of X five, mean X fourteen, and mean Y forty, find the regression line of Y on X, pausing the video if you need longer.
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 148. ***
148. Square standard deviation five to get variance twenty-five, then divide covariance sixty by twenty-five to get a slope of Y on X equal to two point four zero.
149. Multiply two point four zero by mean credit growth fourteen to get thirty-three point six zero, and subtract that from mean NPA growth forty to get an intercept of six point four zero, so the line is predicted Y equals six point four zero plus two point four zero X.
150. If you got twelve, you divided by five and forgot to square it.
151. A slope of two point four means that one per cent more credit growth goes with two point four per cent more growth in bad loans.
152. Second, Mukul plans eighteen per cent credit growth next year while a zonal circular asks about fifty per cent growth: using the line six point four zero plus two point four zero X, forecast NPA growth at eighteen per cent and decide whether the line holds at fifty per cent.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 153. ***
153. Multiply two point four zero by eighteen to get forty-three point two zero, and add six point four zero to get forty-nine point six zero per cent.
154. Eighteen per cent sits close to Jagdalpur's fourteen per cent average, whereas fifty per cent lies far outside the branch data: plugging fifty into this line is risky extrapolation, so Mukul budgets provisions near forty-nine point six zero per cent and refuses to rely on the line at fifty per cent.
155. Third, Audit Officer Tushar wants to know how tightly credit growth and bad-loan growth move together before filing his regional audit note: using covariance sixty, standard deviation of X five, and standard deviation of Y fifteen, find the correlation r.
156. Remember, it is the covariance divided by the two standard deviations multiplied together.
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 157. ***
157. Multiply standard deviation five by standard deviation fifteen to get seventy-five, then divide covariance sixty by seventy-five to get plus zero point eight zero.
158. Many pick covariance divided by just one standard deviation and land above one, which is impossible for correlation; a clean plus zero point eight zero tells Tushar's audit note that faster lending and rising NPAs move closely together in Jagdalpur.
159. Fourth, Leela wants to work backward from a capped bad-loan figure to safe credit growth and verify that both lines agree: using covariance sixty and standard deviation of Y fifteen, find the slope of X on Y and check its product with two point four zero against correlation squared.
   *** PAUSE of 26 seconds: the student works. The answer may not be on the board before sentence 160. ***
160. Square fifteen to get variance two hundred twenty-five, divide sixty by two hundred twenty-five to get zero point two six six seven, and multiply two point four zero by zero point two six six seven to get zero point six four zero zero: which matches zero point eight zero squared.
161. Avoid dividing covariance by twenty-five instead of two hundred twenty-five, because predicting X from Y always puts Y's variance on the bottom; with both slopes reconciling to zero point six four, Leela has a verified reverse slope for her credit cap sheet.
162. Fifth, Tushar asks how wide the usual forecast miss is around Jagdalpur's line so Mukul can set his budget: with twelve branches and a sum of squared errors of nine hundred seventy-two, calculate the standard error of estimate.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 163. ***
163. Subtract two from twelve to get ten, divide nine hundred seventy-two by ten to get ninety-seven point two, and press the square root key to get nine point eight six per cent.
164. Do not fall for dividing by twelve to get nine point zero zero per cent, because a straight line always uses up two degrees of freedom; knowing the typical miss is about nine point eight six per cent either side tells Mukul to keep a clear provisioning buffer.
165. Mukul has his answers.
166. Four short checks now, on points where easy marks are lost.
167. Question one: an exam gives two unlabeled lines, Y equals four plus two X and X equals one plus zero point three Y: does keeping the first as Y on X and the second as X on Y pass the slope-product check, or must you swap them?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 168. ***
168. Keep them as written: multiplying slope two by slope zero point three gives zero point six zero, which stays at or below one, whereas swapping them would produce a slope product above one, which is impossible.
169. Question two: the line of Y on X is Y equals two plus two X, and the line of X on Y is X equals one plus zero point four Y.
170. What are the two means?
171. Stop the video and work it out.
   *** PAUSE of 40 seconds: the student works. The answer may not be on the board before sentence 172. ***
172. Both lines pass through the two means, so solve them together.
173. In the second line, put two plus two X in place of Y.
174. Zero point four times two is zero point eight, and zero point four times two X is zero point eight X.
175. Add the one that was already there.
176. So X equals one point eight plus zero point eight X.
177. Take zero point eight X to the left.
178. Zero point two X equals one point eight, so mean X is nine.
179. Now the first line: two plus twice nine is twenty.
180. Mean Y is twenty.
181. Question three: what is the angle between the two regression lines when correlation is zero, and what happens to them when correlation is plus one or minus one?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 182. ***
182. At zero correlation they cross at ninety degrees, perpendicular to each other, and at plus one or minus one they coincide into a single straight line.
183. Question four: a junior officer reports that the slope of Y on X is plus one point two and the slope of X on Y is minus zero point five: what is wrong with that sheet?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 184. ***
184. Both slopes must carry the same sign as correlation, so one positive slope and one negative slope is mathematically impossible and signals a calculation error.
185. Four things from memory.
186. Where do the two lines always cross?
187. Which sign does the correlation take?
188. What do we divide by in the standard error of estimate?
189. And why do we not forecast far beyond our data?
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 190. ***
190. Both lines cross at the point of averages, correlation takes the common sign of both slopes, the standard error divides by n minus two, and forecasting far beyond observed X is risky extrapolation.
191. One tiny habit before you put your pen down: jot on the top corner of your rough sheet that Y on X keeps X on the bottom and X on Y keeps Y on the bottom.
192. And carry one homework sum into our next class on time series: given two regression lines, Y equals ten plus zero point eight X and X equals five plus zero point five Y, work out the correlation coefficient r on your basic calculator.
193. Both lines cross where the averages meet.
194. Next time we follow one ledger through the calendar.
