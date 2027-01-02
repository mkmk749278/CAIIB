# Boards for the class video ABM_A21

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A21/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 272 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Sweets are going round the Lucknow desk today.
2. Forty-eight per cent up in one quarter.
3. Is that growth, or is it only the festival?
4. First, let us check the homework from last time on coding an even number of years for a trend line.
5. In a six-year time series from two thousand twenty-one to two thousand twenty-six, an even count of six years, what coded X values can you assign so that the sum of X equals zero without using any decimals?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 6. ***
6. Place the origin right between the two middle years, two thousand twenty-three and two thousand twenty-four, and step by two half-years at a time in odd numbers from minus five up to plus five.
7. They add neatly to zero with no decimals in sight.
8. Now look at the celebration unfolding in Lucknow's retail loan bay.
9. Average third-quarter disbursements hit one hundred twenty-four crore rupees, compared with eighty-four crore rupees in the first quarter: almost forty-eight per cent higher.
10. Alka raises an eyebrow and asks Dheeraj, did our branch truly surge by forty-eight per cent, or does every single October-to-December festival quarter naturally run that high?
11. We'll measure the season and take it out, turn a yearly target into fair quarterly quotas, and make a forecast that learns from its last mistake.
12. Then we give marks to the forecast.
13. In the last class we split a time series into four pieces: trend, seasonal, cyclical and irregular.
14. Today we begin with the seasonal piece.
15. We measure it with a seasonal index, SI.
16. An ordinary quarter is one hundred.
17. If a quarter has an index of one hundred eighteen, it normally runs eighteen per cent above the average.
18. An index of eighty means twenty per cent below.
19. When the figures are not climbing steeply from year to year, there is a simple way to find it, called the method of simple averages.
20. Let us do it with Lucknow's two years on the board.
21. Step one: find the average of each quarter across the years.
22. First quarter: eighty plus eighty-eight is one hundred sixty-eight, divided by two equals eighty-four.
23. Second quarter: one hundred plus one hundred eight divided by two equals one hundred four.
24. Third quarter: one hundred twenty plus one hundred twenty-eight divided by two equals one hundred twenty-four.
25. Fourth quarter: one hundred plus one hundred sixteen divided by two equals one hundred eight.
26. Step two: find the grand average of those four quarterly averages.
27. Add eighty-four, one hundred four, one hundred twenty-four, and one hundred eight: they sum to four hundred twenty.
28. Divide four hundred twenty by four, and the grand average is one hundred five crore rupees.
29. Step three: divide each quarter's average by the grand average and multiply by one hundred.
30. That gives each quarter's seasonal index.
31. On your basic calculator, one step per line.
32. First quarter: eighty-four divided by one hundred five equals zero point eight zero; times one hundred equals eighty point zero zero.
33. Do the second quarter the same way: one hundred four divided by one hundred five, times one hundred.
34. You get ninety-nine point zero five.
35. And the other two come to one hundred eighteen point one zero for the third quarter, and one hundred two point eight six for the fourth.
36. Check the total: eighty plus ninety-nine point zero five plus one hundred eighteen point one zero plus one hundred two point eight six comes to four hundred point zero one; that last one is only our rounding.
37. The true total is four hundred.
38. Now Alka asks the real question: take the festival season out of that one hundred twenty-four crore third-quarter average.
39. Removing the seasonal pull from an actual figure is called deseasonalising.
40. This is where most people slip.
41. To take the season out, divide by the index.
42. Do not multiply.
43. The third quarter is already pushed up by the festival.
44. If you multiply, you push it up even more.
45. Dividing brings it back to an ordinary quarter.
46. Run it on the basic calculator: one hundred twenty-four divided by one hundred eighteen point one zero is one point zero five, rounded; multiply by one hundred: you get one hundred five crore rupees.
47. Now the first quarter: eighty-four divided by eighty, times one hundred.
48. Again one hundred five crore.
49. So without the festival, both quarters are at the same level.
50. That forty-eight per cent was the calendar, not growth.
51. But what if the sales are also climbing every year?
52. Then the simple method mixes growth with season, and we use another one, the ratio-to-moving-average method.
53. We go through it step by step.
54. First, take the average of every four quarters in a row.
55. This is the moving average.
56. It has all four seasons inside it, so the season goes out.
57. But four is an even number, so the middle of four quarters falls between two quarters.
58. So we average two consecutive four-quarter averages, and now it sits exactly on one quarter.
59. This is the centred moving average, CMA.
60. Then divide each real figure by its CMA, times one hundred.
61. Take the average for each quarter, and bring the total to four hundred.
62. That last step is needed in every method.
63. Four quarterly indices must add up to four hundred, and twelve monthly ones to one thousand two hundred.
64. If they do not, multiply each one by four hundred and divide by the total you have.
65. One small exam twist inside that averaging step: papers often ask for the modified mean, also called the revised mean.
66. When you have several ratios for the same quarter across different years, throw out the highest and the lowest before averaging, because one strange year can pull the average away.
67. For the first quarter, the ratios are eighty-two, eighty-six, eighty-eight, ninety, and one hundred fourteen.
68. What is the modified mean?
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 69. ***
69. Throw out eighty-two and one hundred fourteen.
70. The other three add up to two hundred sixty-four, and divided by three, that is eighty-eight.
71. The ordinary average would say ninety-two, only because of that one strange year.
72. Then you do the same last step as before: make the four quarters add up to four hundred.
73. Keep this first pocket line steady: four quarters total four hundred, twelve months total twelve hundred.
74. Your turn on the board, with two years of quarterly gold-loan disbursals in crore rupees: first quarter sixty and sixty-eight, second quarter seventy-two and eighty, third quarter ninety-two and one hundred, and fourth quarter eighty and eighty-eight.
75. Compute the third-quarter seasonal index by simple averages, and then deseasonalise an actual third-quarter disbursal of one hundred forty-four crore rupees.
76. Pause the video if you need longer.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 77. ***
77. Let us walk through each step.
78. First, the four quarter averages: sixty plus sixty-eight divided by two is sixty-four; seventy-two plus eighty divided by two is seventy-six; ninety-two plus one hundred divided by two is ninety-six; eighty plus eighty-eight divided by two is eighty-four.
79. Second, the grand average: add sixty-four, seventy-six, ninety-six, and eighty-four to get three hundred twenty; divide by four: the grand average is eighty.
80. Third, the third-quarter seasonal index: ninety-six divided by eighty equals one point two zero; multiply by one hundred: the third-quarter seasonal index is one hundred twenty.
81. Fourth, deseasonalise one hundred forty-four crore rupees by dividing: one hundred forty-four divided by one hundred twenty equals one point two zero; multiply by one hundred: the deseasonalised figure is one hundred twenty crore rupees.
82. Now Regional Credit Head Kalpana sends Alka an annual retail-loan target of four hundred eighty crore rupees for the coming year.
83. If Alka simply splits four hundred eighty equally into one hundred twenty crore every quarter, the team will miss in the quiet first quarter and coast effortlessly through the festival third quarter.
84. Seasonal indices solve that cleanly.
85. To turn an annual target into fair quarterly quotas, divide the annual target by four to get the average quarterly target, and then multiply by each quarter's seasonal index divided by one hundred.
86. To keep the sum easy, let us take new, round indices for the coming year: eighty, ninety-five, one hundred twenty and one hundred five.
87. First, four hundred eighty divided by four.
88. An average quarter is one hundred twenty crore rupees.
89. Now multiply one hundred twenty by each index divided by one hundred.
90. First quarter: one hundred twenty times eighty divided by one hundred equals ninety-six crore.
91. Second quarter: one hundred twenty times ninety-five divided by one hundred equals one hundred fourteen crore.
92. Third quarter: one hundred twenty times one hundred twenty divided by one hundred equals one hundred forty-four crore.
93. Fourth quarter: one hundred twenty times one hundred five divided by one hundred equals one hundred twenty-six crore.
94. Check the total: ninety-six plus one hundred fourteen plus one hundred forty-four plus one hundred twenty-six equals exactly four hundred eighty crore rupees.
95. Put the two directions side by side so you never reverse them: our second pocket line: divide to strip the season out, multiply to build the quota in.
96. Your turn by ear.
97. A zone gives a branch an annual deposit target of six hundred crore rupees, and the fourth-quarter seasonal index is one hundred fifteen.
98. What is the branch's fourth-quarter deposit quota?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 99. ***
99. Divide six hundred by four to get an average quarter of one hundred fifty crore rupees.
100. Multiply one hundred fifty by one hundred fifteen to get seventeen thousand two hundred fifty, then divide by one hundred: the fourth-quarter quota is one hundred seventy-two point five zero crore rupees.
101. Once you remove trend, seasonal swings, and multi-year business cycles from a time series, one piece still remains: irregular variation, written as capital I.
102. In an additive model, irregular variation is what is left after subtracting trend, seasonal, and cyclical pieces from the actual value.
103. In a multiplicative model, first multiply trend, seasonal and cyclical with each other.
104. Then divide the actual value by that product.
105. It is the sudden shock: a flood that closes the roads, a strike, an earthquake, a policy that changes overnight.
106. It follows no calendar.
107. So we never put it into a forecast.
108. Past papers give an example and ask you which kind it is.
109. Look at the calendar.
110. Seasonal comes back within one year, at the same time: raincoats every monsoon, sweets every Diwali.
111. Cyclical takes several years, when the economy goes up and then slows down.
112. Irregular comes without warning, and it need not come again.
113. Quick check by ear.
114. A hospital sees a sharp rise in heat-stroke patients every May, and a bank sees a sharp rise in retail gift-card purchases every October.
115. Which time-series component do both examples represent?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 116. ***
116. Seasonal variation: both repeat on a fixed annual calendar cycle of one year or less.
117. Never label them cyclical just because they go up and down.
118. Now a different need.
119. Alka wants a forecast for next month's loan logins only, and she does not want to keep ten years of figures for it.
120. A small formula does this.
121. It is called single exponential smoothing.
122. Single exponential smoothing builds next period's forecast by blending just two numbers: the latest actual figure, called D, and the latest forecast, called F, using a weight called alpha.
123. The formula: next forecast equals alpha times last actual, plus one minus alpha times last forecast.
124. Alpha is the smoothing constant, always greater than zero and at most one.
125. There is an equivalent error-correction way to read the same formula: start with last period's forecast, and add alpha times last period's forecast error: actual minus forecast.
126. Both forms give the same rupee number every time.
127. Why exponential?
128. Last month's figure gets the biggest share.
129. The month before gets a smaller share, the one before that still smaller.
130. Every step back, the share shrinks by the same proportion.
131. A question papers like: which value gives a smoother forecast: alpha equal to zero point one, or alpha equal to zero point nine?
132. A small alpha is the smooth one.
133. When alpha is zero point one, ninety per cent of the weight stays on the steady old forecast and only ten per cent reacts to last month's bump.
134. When alpha is zero point nine, ninety per cent chases the latest month's jump, noise and all.
135. Carry that third pocket line: small alpha smooths the noise, big alpha chases the latest month.
136. Let us work Lucknow's three-month loan-login table on the board with alpha equal to zero point three zero, so one minus alpha is zero point seven zero.
137. Starting forecast F one is one hundred logins; actual logins for months one, two, and three are one hundred ten, one hundred four, and one hundred sixteen.
138. Forecast for month two, F two: zero point three zero times one hundred ten equals thirty-three.
139. Zero point seven zero times one hundred equals seventy.
140. Add thirty-three and seventy: F two equals one hundred three point zero zero.
141. Forecast for month three, F three: zero point three zero times one hundred four equals thirty-one point two zero.
142. Zero point seven zero times one hundred three equals seventy-two point one zero.
143. Add them: F three equals one hundred three point three zero.
144. Forecast for month four, F four: zero point three zero times one hundred sixteen equals thirty-four point eight zero.
145. Zero point seven zero times one hundred three point three zero equals seventy-two point three one.
146. Add them: F four equals one hundred seven point one one logins.
147. Notice how cleanly the error-correction check confirms F four: month three error was one hundred sixteen minus one hundred three point three zero, which is twelve point seven zero; multiply by zero point three zero to get three point eight one; add to one hundred three point three zero: one hundred seven point one one.
148. Your turn by ear.
149. Alpha equals zero point four zero, last month's forecast was one hundred fifty accounts, and last month's actual figure came in at one hundred sixty-five accounts.
150. Compute next month's forecast using single exponential smoothing.
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 151. ***
151. Multiply zero point four zero by one hundred sixty-five to get sixty-six.
152. One minus zero point four zero is zero point six zero; multiply zero point six zero by one hundred fifty to get ninety.
153. Add sixty-six and ninety: next month's forecast is one hundred fifty-six accounts.
154. How does Alka know whether alpha equal to zero point three zero is accurate enough, or whether she should test another alpha?
155. She grades the forecast with three error measures on one small table.
156. First, define forecast error for each period, written as lowercase e: actual demand D minus forecast F.
157. Always take the size of each miss carefully so pluses and minuses do not cancel out and hide bad errors.
158. Measure one is MAD: Mean Absolute Deviation.
159. Drop the minus signs on every error, add up those absolute misses, and divide by the number of periods.
160. MAD tells you the average miss in the original units, such as logins or crore rupees.
161. Measure two is MSE: Mean Squared Error.
162. Square each error, add up the squared errors, and divide by the number of periods.
163. Because squaring blows up big numbers, MSE punishes large misses far more heavily than MAD: and software usually picks the alpha that gives the lowest MSE.
164. Measure three is MAPE: Mean Absolute Percentage Error.
165. For each period, divide the absolute error by that period's actual value, multiply by one hundred to make it a percentage, and average those percentages across the periods.
166. MAPE is scale-free, so Alka can compare a small branch against a metro branch fairly: though remember MAPE breaks if an actual value is zero.
167. Carry this fourth pocket line: absolute for MAD, squared for MSE, divided by actual for MAPE.
168. Let us compute all three measures on Lucknow's three-month smoothing table already on the board.
169. Month one: actual one hundred ten, forecast one hundred, error plus ten.
170. Month two: actual one hundred four, forecast one hundred three, error plus one.
171. Month three: actual one hundred sixteen, forecast one hundred three point three zero, error plus twelve point seven zero.
172. First, MAD.
173. Add the three absolute errors: ten plus one plus twelve point seven equals twenty-three point seven.
174. Divide twenty-three point seven by three: MAD equals seven point nine zero logins.
175. Second, MSE.
176. Square each error one by one: ten times ten equals one hundred; one times one equals one; twelve point seven times twelve point seven equals one hundred sixty-one point two nine.
177. Add them: one hundred plus one plus one hundred sixty-one point two nine equals two hundred sixty-two point two nine.
178. Divide by three: MSE equals eighty-seven point four three.
179. Third, MAPE.
180. Divide each absolute error by its own actual value.
181. Month one: ten divided by one hundred ten times one hundred equals nine point zero nine per cent.
182. Month two: one divided by one hundred four times one hundred equals zero point nine six per cent.
183. Month three: twelve point seven divided by one hundred sixteen times one hundred equals ten point nine five per cent.
184. Add the three percentages: nine point zero nine plus zero point nine six plus ten point nine five equals twenty-one point zero zero per cent.
185. Divide twenty-one by three: MAPE equals seven point zero zero per cent.
186. On average, Lucknow's forecast missed actual logins by seven per cent.
187. Your turn on the board: one small three-month table.
188. Actual deposits D are fifty, eighty, and one hundred crore rupees; forecasts F are forty-five, eighty-eight, and ninety-five crore rupees.
189. Work out MAD, MSE, and MAPE.
190. Pause the video if you want extra time.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 191. ***
191. Check the three errors first: fifty minus forty-five is plus five; eighty minus eighty-eight is minus eight; one hundred minus ninety-five is plus five.
192. First, MAD: drop the minus sign on eight, add five plus eight plus five to get eighteen, divide by three: MAD equals six point zero zero crore rupees.
193. Second, MSE: square each error, twenty-five, sixty-four, twenty-five, add them to get one hundred fourteen, divide by three, MSE equals thirty-eight point zero zero.
194. Third, MAPE: five divided by fifty is ten per cent; eight divided by eighty is ten per cent; five divided by one hundred is five per cent.
195. Add ten plus ten plus five to get twenty-five per cent, divide by three: MAPE equals eight point three three per cent.
196. Now a new branch.
197. Step east to Ranchi, at Sone Commercial Bank's regional hub.
198. Branch Manager Manoj, Analytics Officer Pallavi, and Operations Officer Vikas are reviewing ATM cash demand and deposit forecasts.
199. Five exam-style questions: let us work through them one by one.
200. Question one stands on the board.
201. Pallavi computes four raw quarterly seasonal indices for ATM cash outflow: first quarter eighty, second quarter ninety-six, third quarter one hundred twenty, fourth quarter ninety-six.
202. Their total is three hundred ninety-two.
203. Normalise the third-quarter seasonal index of one hundred twenty.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 204. ***
204. Four quarterly indices must sum to four hundred, so the adjustment factor is four hundred divided by three hundred ninety-two, which equals one point zero two zero four.
205. Multiply one hundred twenty by one point zero two zero four: the normalised third-quarter seasonal index is one hundred twenty-two point four five.
206. The trap is leaving one hundred twenty untouched because three hundred ninety-two looks close to four hundred, whenever quarterly indices miss four hundred, always scale them by four hundred over the raw sum.
207. Question two.
208. Using that normalised third-quarter seasonal index of one hundred twenty-two point four five, Pallavi looks at actual third-quarter ATM cash outflow of two hundred forty-five lakh rupees.
209. Strip out the seasonal effect to find the deseasonalised cash outflow.
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 210. ***
210. Divide actual outflow by the seasonal index and multiply by one hundred: two hundred forty-five divided by one hundred twenty-two point four five equals two point zero zero zero eight; multiply by one hundred: the deseasonalised outflow is two hundred point zero eight lakh rupees.
211. Many pick the trap of multiplying two hundred forty-five by one point two two four five and reporting three hundred lakh rupees: remember, multiplying adds seasonality in, while dividing takes seasonality out.
212. Question three.
213. During that same third quarter, a sudden three-day local transport strike cuts ATM cash withdrawals by thirty lakh rupees.
214. Vikas asks whether Pallavi should treat that thirty lakh drop as seasonal variation and build it into next year's third-quarter quota.
215. What should Pallavi tell him?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 216. ***
216. Pallavi should tell him no: an unannounced transport strike is irregular variation, a random, non-repeating shock, so it must never be projected into next year's seasonal quota.
217. Do not mix up a one-off strike or flood with seasonal variation just because it happened inside a peak quarter; only events that repeat on a fixed annual calendar belong in the seasonal index.
218. Question four.
219. Next, Vikas wants to forecast weekly branch footfall using single exponential smoothing.
220. Because weekly footfall bounces around with random noise, he wants a very smooth forecast line, so he sets alpha equal to zero point eight five.
221. Is Vikas right or wrong, and what should he pick instead?
   *** PAUSE of 9 seconds: the student works. The answer may not be on the board before sentence 222. ***
222. Vikas is wrong.
223. Setting alpha to zero point eight five puts eighty-five per cent weight on last week's noisy jump and makes the forecast swing wildly; to smooth out random noise, he should pick a small alpha such as zero point one five or zero point two zero.
224. Watch out for the wording trap that associates a big smoothing constant with more smoothing: in exponential smoothing, the smaller the alpha, the smoother the line.
225. Question five: final check at Ranchi.
226. Manoj compares two deposit-forecast models over two months.
227. Model A had forecast errors of plus four and minus four crore rupees.
228. Model B had forecast errors of plus one and minus seven crore rupees.
229. Both models have a MAD of four crore, so Vikas claims they are equally accurate.
230. Compute MSE for both models and state which model wins on MSE.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 231. ***
231. For Model A: four squared is sixteen, minus four squared is sixteen; sixteen plus sixteen is thirty-two, divided by two gives an MSE of sixteen.
232. For Model B: one squared is one, minus seven squared is forty-nine; one plus forty-nine is fifty, divided by two gives an MSE of twenty-five.
233. Model A wins clearly on MSE: sixteen against twenty-five.
234. The common slip here is assuming equal MAD means equal MSE: squaring errors means one big miss of seven hurts Model B far more than two moderate misses of four hurt Model A.
235. Manoj signs off on Ranchi's ATM cash plan.
236. Before we wrap up, there is one more forecasting name that came up repeatedly in twenty twenty-six exam papers, and it builds straight on the smoothing idea you just learned: ARMA.
237. It sounds hard, but you already know both halves of it.
238. AR is autoregressive.
239. Today's figure is guessed from its own past figures.
240. Those past figures are called lags.
241. Last month is lag one, the month before is lag two.
242. MA is moving average, but not the moving average that we drew before.
243. Here it means the past mistakes of the forecast.
244. What we missed last month helps us to correct this month.
245. Those mistakes are called residuals.
246. Let us use it once.
247. The model has a fixed constant of twenty, plus zero point seven times last month's figure and zero point four times last month's error.
248. Last month was one hundred crore, and the real figure was five crore above the forecast.
249. What is this month's forecast?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 250. ***
250. Twenty plus seventy plus two.
251. Ninety-two crore.
252. ARMA works only when the series is steady, with no climb and no fall in the long run.
253. The word for that is stationary.
254. If the figures keep climbing, we first take the differences from month to month, and then the name gets one more letter: ARIMA.
255. So in ARMA, which word means the past values, and which word means the past errors?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 256. ***
256. Lags are the past values.
257. Residuals are the past errors.
258. That is every forecasting tool for today.
259. Now without your notes.
260. What must the four quarterly indices add up to?
261. To take the season out, do we divide or multiply?
262. Which alpha gives a smooth line, a small one or a big one?
263. And which error measure punishes one big miss the most?
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 264. ***
264. Four hundred.
265. We divide to take the season out, and multiply to build a quota.
266. A small alpha is smooth.
267. And MSE punishes the big miss, because it squares it.
268. And keep one last rule: a strike or a flood of this year never goes into next year's target.
269. One short homework sum before our next class: if actual branch deposits in May were two hundred crore rupees and the May forecast was one hundred ninety crore rupees, what is the June forecast using single exponential smoothing with alpha equal to zero point two zero?
270. Back in Lucknow, Alka sends Kalpana the deseasonalised report and realistic quarterly quotas: and Kalpana comes back with a new puzzle: given limited staff hours and a fixed lending budget, how many housing loans and small-business loans should Lucknow sanction to earn the highest profit?
271. Take the festival out before you hand round the sweets.
272. Next time, two loan products on one graph, and the best mix of both.
