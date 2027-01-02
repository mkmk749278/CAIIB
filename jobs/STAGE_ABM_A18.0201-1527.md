# Boards for the class video ABM_A18

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A18/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 299 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Settle in beside Alka's desk at Lucknow; today two columns sit side by side on the ledger, and we find out whether they truly move together.
2. Before we open today's sheet, let us clear the homework from last time on confidence intervals.
3. A ninety-five per cent confidence interval for average branch deposit ran from thirty-eight lakh rupees to forty-six lakh rupees.
4. What were the sample mean and the margin of error?
5. Take a moment and work out both numbers.
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 6. ***
6. The sample mean sits right in the middle of the interval: add thirty-eight and forty-six to get eighty-four, divide by two, and you get forty-two lakh rupees.
7. The margin of error is half the width: subtract thirty-eight from forty-six to get eight, divide by two, and you get four lakh rupees.
8. Forty-two plus or minus four gives you thirty-eight to forty-six.
9. Now turn to the fresh envelope on Alka's desk at Gomti Bank's Lucknow branch.
10. Regional Credit Head Kalpana has sent over five months of numbers from the branch.
11. One column shows what Lucknow spent each month on local marketing, in lakh rupees.
12. The second column shows new retail deposits brought in that same month, in crore rupees.
13. Dheeraj glances down the two columns and says, in the months when we spend more on local marketing, more deposits seem to come in: is that really true, and how strongly do the two move together?
14. Alka smiles and says, before we promise Kalpana a forecasting formula next week, we have to measure the link cleanly and make sure we are not fooling ourselves.
15. First we only look at the dots.
16. Then we compute the correlation, from raw pairs, from totals and from ranks.
17. And at the end you'll know what its square really says.
18. Before Dheeraj touches a single calculator key, Alka hands him a sheet of graph paper.
19. Always look at the dots first.
20. Put the first variable, called X, along the horizontal axis: here, monthly marketing spend.
21. Put the second variable, called Y, up the vertical axis: here, new retail deposits.
22. Every month becomes one single dot on the page, placed where its X value meets its Y value.
23. Five months give five dots.
24. That picture of paired dots is a scatter diagram.
25. A scatter diagram tells you four things at a glance, before you do any arithmetic at all.
26. First, direction.
27. When the dots climb from bottom left to top right, high X paired with high Y, low X paired with low Y, the link is positive.
28. When the dots fall from top left to bottom right, high X paired with low Y, the link is negative.
29. Second, strength.
30. If the dots hug a narrow imaginary straight line, the linear link is strong.
31. If the dots spread into a wide, loose cloud, the linear link is weak.
32. Watch one neat edge case here: if all the dots lie perfectly on a flat horizontal line, Y never changes at all as X moves, so that flat line actually shows no relationship.
33. Third, shape: straight line versus curve.
34. This is where rushing straight to a formula trips people up.
35. Picture a clean U-shaped curve of dots: Y starts high, drops smoothly to a bottom in the middle, and rises smoothly back up on the right.
36. There is a clear, strong pattern between X and Y, yet a straight-line correlation score comes out near zero because the left half falls while the right half climbs.
37. Fourth, outliers.
38. One stray dot sitting far away from the main cluster can drag a straight-line correlation score sharply up or down.
39. Spotting it on the scatter diagram warns you before you trust the number.
40. Keep this first line in your notebook: plot the dots before you press a key: a tight U still scores near zero.
41. Quick check before we bring in numbers.
42. Suppose Farooq plots customer wait time on the vertical axis against the number of open teller counters on the horizontal axis, and the dots fall in a tight narrow band from top left to bottom right.
43. What direction and what strength does that scatter diagram show?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 44. ***
44. Strong negative linear link.
45. As open counters go up, wait time drops steadily, and because the dots sit tightly along a straight downward band, the link is strong.
46. Lucknow's five dots climb in a tight upward band, so a straight line makes sense.
47. Now Dheeraj wants one number that captures both direction and strength.
48. That number is Pearson correlation, also called the product-moment correlation coefficient, written with a lowercase letter r.
49. First, four rules about r, because questions are built on them.
50. Rule one: r always stays between minus one and plus one, inclusive.
51. Plus one means every dot sits on a rising straight line.
52. Minus one means every dot sits on a falling straight line.
53. Zero means no straight-line correlation.
54. Any answer like plus one point two or minus one point zero five is mathematically impossible.
55. Rule two: r has no units and never changes when you shift or rescale the data.
56. Turn rupees into lakh rupees, or add a fixed bonus to every month: r stays identical.
57. Rule three: r is symmetric, so the correlation of X with Y is the same number as the correlation of Y with X, and it shares the same plus or minus sign as the slope of the best-fit line.
58. Rule four: correlation does not prove causation.
59. Even if marketing spend and deposits move together tightly, a third factor, like a festive season or a new residential township opening near the branch, could be pushing both up at the same time.
60. The second line for your notebook: correlation stays inside minus one and plus one, and correlation never proves cause.
61. Now let us compute r for Lucknow's five months using the deviation method, which is the cleanest way when the means are neat whole numbers.
62. The five pairs stand on the board.
63. First, find the two means from the five pairs on the board.
64. The five marketing spends, starting at two and stepping up to ten, add up to thirty; divide by five and the mean of X is six.
65. The five deposit figures, running from ten up to twenty-eight, add up to ninety; divide by five and the mean of Y is eighteen.
66. Second, subtract each mean from its column to get the deviations, called dx and dy, shown row by row on the board.
67. Subtracting six from X gives deviations from minus four up to plus four.
68. Subtracting eighteen from Y gives deviations from minus eight up to plus ten.
69. Third, build three totals: the sum of squared dx, the sum of squared dy, and the sum of dx times dy.
70. Square each dx on the board, from sixteen down to zero and back to sixteen, and they add up to forty.
71. Square each dy, from sixty-four up to one hundred, and they add up to one hundred and ninety-eight.
72. Multiply each pair of dx and dy row by row on the board, starting at thirty-two and ending at forty, and the five products add up to eighty-eight.
73. Now run those three totals on your basic calculator, one step per line.
74. Forty times one hundred and ninety-eight equals seven thousand nine hundred twenty.
75. Press the square root key once.
76. You get eighty-eight point nine nine four four.
77. Now divide the top total by that denominator: eighty-eight divided by eighty-eight point nine nine four four equals zero point nine eight eight eight.
78. Plus zero point nine eight eight eight.
79. Dheeraj tells Alka, Lucknow's five months show a very strong positive linear correlation between local marketing spend and new deposits.
80. Your turn on the board.
81. Five nearby branches track monthly staff training hours as X against monthly customer complaints as Y.
82. Training hours rise from one to five, one more at each branch.
83. Complaints in the same order are ten, nine and six.
84. Then four and one.
85. Work out Pearson r using the deviation method.
86. Because this takes more than three calculator steps, pause the video if you want extra time.
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 87. ***
87. Let us walk through it step by step.
88. The mean of X is fifteen divided by five, which is three.
89. The mean of Y is thirty divided by five, which is six.
90. Subtract the means on the board: dx runs from minus two up to plus two while dy runs in reverse from plus four down to minus five.
91. Notice how the signs point in opposite directions: expect a negative r.
92. Now total the three columns on the board.
93. The squared dx values add up to ten.
94. The squared dy values add up to fifty-four.
95. The five products of dx and dy, all zero or negative, add up to minus twenty-three.
96. On the basic calculator: ten times fifty-four equals five hundred forty.
97. Press the square root key to get twenty-three point two three seven nine.
98. Divide minus twenty-three by twenty-three point two three seven nine: you get minus zero point nine eight nine eight.
99. Very strong negative linear correlation: more training hours went hand in hand with fewer complaints.
100. In past exams, you will not always be handed raw pairs.
101. Very often the question gives you summary numbers straight away: either covariance and two standard deviations, or raw column totals.
102. Here are both shortcuts.
103. Shortcut one: when you are given covariance of X and Y, which simply measures how X and Y move together in raw units, along with the standard deviation of X and the standard deviation of Y, Pearson r is simply covariance divided by the product of the two standard deviations.
104. Watch how fast it runs.
105. Suppose a credit report gives covariance equal to eighteen, standard deviation of X equal to five, and standard deviation of Y equal to four point five.
106. Multiply five by four point five to get twenty-two point five.
107. Divide eighteen by twenty-two point five: you get plus zero point eight zero.
108. And remember our boundary check: if covariance ever came out larger than the product of the two standard deviations, say twenty-four over twenty giving one point two zero, something is wrong.
109. Check the figures again.
110. That number is impossible because r can never cross plus one or minus one.
111. Your turn by ear.
112. Covariance of X and Y is minus twelve point six, standard deviation of X is three point five, and standard deviation of Y is six.
113. Compute Pearson r.
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 114. ***
114. Multiply three point five by six to get twenty-one.
115. Divide minus twelve point six by twenty-one: you get minus zero point six zero.
116. Moderate-to-strong negative correlation, clean and exact.
117. Sometimes the paper wants the covariance itself.
118. We have already done most of the work.
119. Remember in Lucknow, when we multiplied each pair of deviations and added them up, the total was eighty-eight.
120. Divide by the five months: seventeen point six.
121. That is the covariance.
122. So covariance is the average of the products of the deviations.
123. If the question says the data are only a sample, divide by n minus one, that is four, and you get twenty-two.
124. And you can also work that first shortcut backwards when the exam gives you r and the two standard deviations.
125. The correlation is zero point six, and the two Standard Deviations are five and four.
126. What is the covariance?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 127. ***
127. Zero point six times five times four, twelve.
128. Now shortcut two: when the question gives you raw totals straight away: n, sum of X, sum of Y, sum of X squared, sum of Y squared, and sum of X times Y.
129. You do not need to find means or deviations at all.
130. Look at the six given numbers on the board: n equals five, sum of X is twenty, sum of Y is thirty, sum of X squared is ninety, sum of Y squared is two hundred, and sum of X times Y is one hundred thirty-four.
131. Work the top first: n times the sum of X times Y, minus the sum of X times the sum of Y: five times one hundred thirty-four is six hundred seventy.
132. Subtract twenty times thirty, which is six hundred.
133. Six hundred seventy minus six hundred gives seventy.
134. Now work the two pieces inside the square root.
135. First piece: five times ninety is four hundred fifty; subtract twenty squared, which is four hundred; you get fifty.
136. Second piece: five times two hundred is one thousand; subtract thirty squared, which is nine hundred; you get one hundred.
137. Multiply the two pieces: fifty times one hundred equals five thousand.
138. Press the square root key to get seventy point seven one zero seven.
139. Divide seventy by seventy point seven one zero seven: you get plus zero point nine eight nine nine.
140. Sometimes a bank does not have rupee figures: it only has rankings.
141. Farooq walks in from his field visit with a ranking of five sub-branches from first to fifth on customer service, and a second ranking of the same five sub-branches on deposit growth.
142. For ranked data, or for curved relationships that still move steadily in one direction, we use Spearman rank correlation, written with the Greek letter rho.
143. Like Pearson r, rho always stays between minus one and plus one.
144. Let us name the two symbols clearly before we calculate: n is the number of paired items, and d is the difference between the two ranks for each item, rank of X minus rank of Y.
145. As a quick sanity check, the sum of d always equals zero.
146. Look at the five sub-branches on the board: service ranks run from one to five, and deposit-growth ranks stay close behind them.
147. Subtracting rank of Y from rank of X gives five small rank differences, one zero, two minus ones, and two plus ones, and notice they add up to zero.
148. Square each d and add them up: zero plus one plus one plus one plus one equals four.
149. Now plug into the formula: six times four equals twenty-four.
150. On the bottom, n is five, and n squared minus one is twenty-five minus one, which is twenty-four; five times twenty-four equals one hundred twenty.
151. Divide twenty-four by one hundred twenty to get zero point two zero.
152. Subtract from one: one minus zero point two zero equals plus zero point eight zero.
153. Now a twist: what if two sub-branches get the same score and tie for second place?
154. Two rules apply together.
155. First, give both tied items the average of the ranks they share, second and third average to two point five, and the next item jumps to rank four.
156. Second, add a tie adjustment of m cubed minus m divided by twelve to the sum of d squared, where m is the number of tied items in that group.
157. Share the rank, then add m cubed minus m over twelve.
158. Memorise the two numbers you will meet most often: when two items tie, m is two, so two cubed minus two is six, divided by twelve gives zero point five.
159. When three items tie, m is three, so twenty-seven minus three is twenty-four, divided by twelve gives two.
160. Add one adjustment for every tied group across both columns.
161. Let us work one tie on the board.
162. Suppose our second and third sub-branches tie in service: both share rank two point five in column X, while column Y keeps its five distinct ranks from one to five.
163. Subtract rank of Y from rank of X on the board: the five differences range from minus one to plus one, with the tied pair giving plus zero point five and minus zero point five.
164. Square each difference and add them up: the sum of d squared is two point five.
165. Now add the tie adjustment for that one tied pair: zero point five.
166. Two point five plus zero point five equals three.
167. Multiply by six to get eighteen.
168. Divide eighteen by one hundred twenty to get zero point one five.
169. Subtract from one: rho equals plus zero point eight five.
170. Your turn on the board.
171. Five loan officers are ranked on audit quality and recovery speed, with one tied pair in the first column so m equals two.
172. In column X the ranks are one, and two point five twice.
173. Then four and five.
174. In column Y in the same order they are one, four and two.
175. Then five and three.
176. Compute Spearman rho with the tie adjustment.
177. Pause the video if you need a few extra moments.
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 178. ***
178. Let us check each line on the board.
179. Subtracting rank of Y from rank of X gives five differences running from minus one point five up to plus two.
180. Squaring each difference and adding them gives a sum of d squared equal to seven point five.
181. Add the tie adjustment of zero point five for the tied pair: seven point five plus zero point five equals eight.
182. Multiply six by eight to get forty-eight.
183. Divide forty-eight by one hundred twenty to get zero point four zero.
184. Subtract from one: Spearman rho equals plus zero point six zero.
185. Back at Alka's desk, Dheeraj looks at a study where r equals zero point eight zero and starts to write, marketing explains eighty per cent of deposit growth.
186. Alka catches his pen right away.
187. Never read r itself as a percentage explained.
188. To find how much of the variation in Y is linearly explained by X, you must square r.
189. That square, written as r squared, is the coefficient of determination.
190. When r equals zero point eight zero, square it: zero point eight zero times zero point eight zero equals zero point six four.
191. So sixty-four per cent of the variation in Y is linearly explained by X, and the remaining thirty-six per cent, one minus r squared, stays unexplained.
192. Notice one more neat fact: if r were minus zero point eight zero, squaring it still gives plus zero point six four.
193. The coefficient of determination is always between zero and one, never negative.
194. And for Lucknow's own five-month result of zero point nine eight eight eight, squaring it gives zero point nine seven seven eight: ninety-seven point seven eight per cent of the variation in new deposits is linearly explained by marketing spend, leaving two point two two per cent unexplained.
195. Now a pair of measures that past papers have asked, and that many officers mix up: the standard error of r, written as SE of r, and the probable error, written as PE.
196. Let us keep their formulas clearly apart.
197. First, the standard error of r.
198. Take one minus r squared, divide by n minus two, and take the square root of that whole fraction.
199. This is the standard error used when testing whether a sample correlation is significantly different from zero, using n minus two: called degrees of freedom, meaning the number of paired observations left free after estimating both variables.
200. Second, probable error, an older classical measure still asked in Indian banking exams.
201. Multiply zero point six seven four five by one minus r squared, and divide by the square root of n.
202. Notice two sharp differences: probable error uses zero point six seven four five, and only n sits inside the square root: one minus r squared stays outside the root.
203. Under the classic probable error rule, if the absolute value of r is greater than six times the probable error, the correlation is treated as significant; if it is less than the probable error, there is no real evidence of correlation.
204. Let us work both measures side by side on one clean example: Kalpana runs a study across fifty-two branches, so n equals fifty-two, and gets r equal to zero point eight zero.
205. First, find one minus r squared: zero point eight zero squared is zero point six four; one minus zero point six four equals zero point three six.
206. For the standard error of r: n minus two is fifty-two minus two, which equals fifty.
207. On the basic calculator, zero point three six divided by fifty equals zero point zero zero seven two.
208. Press the square root key: you get zero point zero eight four nine.
209. Is this correlation real, or only luck?
210. To test whether the true correlation is zero, divide r by its standard error to get a test score called t.
211. Zero point eight zero divided by zero point zero eight four nine gives nine point four two.
212. That is far above the usual ninety-five per cent cutoff of one point nine six for a large sample.
213. So the correlation is real.
214. Now for the probable error: first find the square root of fifty-two: press fifty-two and square root to get seven point two one one one.
215. Multiply zero point six seven four five by zero point three six to get zero point two four two eight.
216. Divide zero point two four two eight by seven point two one one one: probable error equals zero point zero three three seven.
217. Multiply by six to get zero point two zero two zero.
218. Since zero point eight zero is far above zero point two zero two zero, the correlation is highly significant.
219. Carry this fourth line with you: square r for the share explained; divide by n minus two under the root for standard error, and by root n with zero point six seven four five for probable error.
220. Your turn by ear.
221. Across thirty-eight branches, n equals thirty-eight, a regional analyst finds Pearson r equal to minus zero point six zero.
222. Work out the coefficient of determination r squared, and the standard error SE of r: feel free to pause the video while you tap through the keys.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 223. ***
223. First, r squared: minus zero point six zero times minus zero point six zero equals plus zero point three six, so thirty-six per cent of the variation is linearly explained, leaving zero point six four unexplained.
224. Second, the standard error: n minus two is thirty-eight minus two, which equals thirty-six.
225. Divide zero point six four by thirty-six to get zero point zero one seven eight.
226. Press the square root key: you get zero point one three three three.
227. Remember how we just used this Standard Error to test whether a correlation is real or came by chance: dividing r by its Standard Error gives a t value.
228. Try it: and pause the video if you need a few extra seconds on the calculator.
229. Eighteen branches, and r is zero point six.
230. What is t?
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 231. ***
231. One minus zero point three six is zero point six four.
232. Divide by sixteen, zero point zero four, and the root is zero point two.
233. Zero point six divided by zero point two is three.
234. Because eighteen is a smaller sample, we check the t-table at n minus two, sixteen degrees of freedom, where the ninety-five per cent cutoff is two point one two.
235. Three is bigger, so the correlation is real, not chance.
236. One last quick note before we move to our practice case: when a paper asks for a rough ninety-five per cent confidence interval around r, it simply takes r plus or minus one point nine six Standard Errors, just as you did for the mean.
237. Time to step out of Lucknow and test every piece on a fresh bank.
238. Travel south to Amravati, at Wainganga Bank's regional office.
239. Regional Analyst Rohini is reviewing five quarterly files with Operations Lead Uday and Credit Officer Kiran.
240. Five exam-style questions: let us take them one by one.
241. Question one.
242. Across forty working days, Rohini plots daily branch footfall against teller error rate.
243. The scatter diagram shows a tight U-shaped curve, errors are high when the hall is nearly empty, drop to their lowest at steady midday traffic, and rise again during peak rush, yet Pearson r comes out to plus zero point zero two.
244. Uday says, the numbers settle it, footfall and teller errors have no relationship at all.
245. Is Uday right or wrong, and why?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 246. ***
246. Uday is wrong.
247. There is a clear, strong curved relationship between footfall and teller errors; Pearson r is near zero only because r measures straight-line correlation, and the falling left half of the U cancels the rising right half.
248. Many read zero as no link at all.
249. But a curve can give zero, too, so look at the dots first.
250. Question two.
251. Kiran hands Rohini a credit summary showing covariance of X and Y equal to twenty-eight, standard deviation of X equal to five, and standard deviation of Y equal to five.
252. He divides twenty-eight by twenty-five and writes r equals plus one point one two.
253. What should Rohini tell him?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 254. ***
254. Rohini must reject the sheet immediately: Pearson r can never exceed plus one or fall below minus one, so plus one point one two is mathematically impossible and points to a data or calculation error in the summary inputs.
255. Many pick an answer like extra-strong positive correlation when they see a figure just above one; anything outside minus one to plus one is invalid on sight.
256. Question three stands on the board.
257. Across five quarters of Wainganga Bank's gold-loan desk, X is turnaround time in hours and Y is customer satisfaction score.
258. The six totals are n equal to five, sum of X equal to fifteen, sum of Y equal to fifty, sum of X squared equal to fifty-five, sum of Y squared equal to five hundred forty, and sum of X times Y equal to one hundred thirty-four.
259. Compute Pearson r from these totals.
260. Pause the video if you need a few extra moments.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 261. ***
261. Work the numerator first: five times one hundred thirty-four equals six hundred seventy; subtract fifteen times fifty, which is seven hundred fifty; six hundred seventy minus seven hundred fifty equals minus eighty.
262. Now the two pieces inside the square root.
263. First piece: five times fifty-five is two hundred seventy-five, minus fifteen squared, which is two hundred twenty-five, leaving fifty.
264. Second piece: five times five hundred forty is two thousand seven hundred, minus fifty squared, which is two thousand five hundred, leaving two hundred.
265. Multiply fifty by two hundred to get ten thousand.
266. Press the square root key: an exact one hundred.
267. Divide minus eighty by one hundred: Pearson r equals minus zero point eight zero.
268. Watch out for dropping the minus sign on the numerator and reporting plus zero point eight zero, or forgetting to multiply by n before subtracting the squared sums: both errors flip or break the answer.
269. Question four.
270. In Wainganga Bank's credit-monitoring review, the correlation between weekly borrower visits and overdue NPA percentage is minus zero point nine zero.
271. Kiran makes two claims: first, that ninety per cent of the variation in overdue percentage is explained by borrower visits; second, that sending officers on more visits automatically causes overdues to drop.
272. What is wrong with each claim, and what is the true explained percentage?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 273. ***
273. Both claims slip.
274. First, explained variation is r squared, not r: minus zero point nine zero squared is zero point eight one, so eighty-one per cent of the variation is linearly explained, leaving nineteen per cent unexplained.
275. Second, strong correlation never proves causation by itself: a third factor like stronger local crop prices or tighter initial loan screening could drive both higher visits and lower overdues.
276. Do not mix up r with r squared when a question asks for percentage of variation explained, and never treat a negative sign on r as a negative r squared: squaring always makes it positive.
277. Question five: final check at Amravati.
278. Across twenty-five branches of Wainganga Bank, n equals twenty-five, Rohini finds Pearson r equal to plus zero point six zero.
279. Compute the probable error PE, and state whether this correlation is significant under the six-times-PE rule: pause the video if you need a few extra moments on the calculator.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 280. ***
280. First find one minus r squared: zero point six zero squared is zero point three six, so one minus zero point three six equals zero point six four.
281. Next find the square root of twenty-five, which is five.
282. Now multiply zero point six seven four five by zero point six four to get zero point four three one seven.
283. Divide by five: probable error equals zero point zero eight six three.
284. Multiply zero point zero eight six three by six to get zero point five one eight zero.
285. Since plus zero point six zero is greater than zero point five one eight zero, yes, the correlation is significant under the six-times-PE rule.
286. The common slip here is dividing by twenty-five instead of the square root of twenty-five, or plugging n minus two under the root from the standard error formula: keep probable error on root n with zero point six seven four five.
287. Five clean answers at Amravati: Rohini signs off the quarterly note, and Uday and Kiran know exactly what r can and cannot promise.
288. How do you judge whether two columns move together?
289. You have four tools now.
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 290. ***
290. First is the scatter diagram: plot the dots first to spot direction, strength, curves, and outliers.
291. Second is Pearson correlation r, built from deviations or raw totals or covariance over the two standard deviations, always between minus one and plus one.
292. Third is Spearman rank correlation rho using rank differences and adding m cubed minus m over twelve whenever ranks tie.
293. Fourth is the coefficient of determination r squared for the share of variation explained, paired with standard error on n minus two under the root and probable error on zero point six seven four five over root n.
294. One short homework sum before our next class.
295. Pearson r is minus zero point seven zero.
296. What is the coefficient of determination, and what percentage of the variation in Y stays unexplained by X?
297. Back in Lucknow, Alka sends Kalpana the confirmed correlation of plus zero point nine eight eight eight: and Kalpana's reply lands right away: now that we know marketing spend and deposits move tightly together, give me the exact line to forecast next quarter's deposits.
298. Square r before you speak in per cent.
299. Next time we draw the line through Lucknow's five dots.
