# Boards for the class video ABM_A13

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A13/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 268 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. At Gomti Bank's Lucknow branch, Dheeraj finishes checking the normal-curve homework from our last class before the shutters even go up.
2. For exam scores with a mean of sixty and a standard deviation of ten, a score of seventy-five sits one point five zero standard deviations above the mean: seventy-five minus sixty divided by ten equals plus one point five zero.
3. The band from fifty to seventy is one standard deviation on each side, which holds sixty-eight point two six per cent, roughly sixty-eight per cent, of all candidates.
4. Keep that bell curve right beside your notebook, because today probability leaves the classroom and sits down at three real banking desks.
5. Alka has three folders under her arm.
6. A corporate term loan from Dheeraj's credit desk.
7. A risk sheet on government bonds from Farooq's treasury desk.
8. And an option quote for a foreign exchange client, sent by Kalpana.
9. Every single folder asks the same practical question in a different dress: how much money could this bank lose, or how should it price the risk before signing?
10. Three folders, three sums.
11. The expected loss on a loan.
12. The Value at Risk for a day, for ten days, and from a month down to a day.
13. And the price of an option with Put-Call Parity.
14. Alka stops first at Dheeraj's credit desk.
15. Regional Credit Head Kalpana has asked for one clean rupee figure before approving a forty-crore-rupee corporate term loan: what is the Expected Loss on this loan over the coming year?
16. In plain banking words, Expected Loss, written EL, is the average rupee loss a bank anticipates on a loan over a given horizon, usually one year, taking together how likely the borrower is to default, how much money is exposed when default happens, and what share of that exposure is actually lost after collateral is sold.
17. Notice the three building blocks.
18. First is Probability of Default, written PD, the chance, as a decimal or percentage, that the borrower defaults within the year.
19. Second is Exposure at Default, written EAD, the total rupee amount outstanding when default strikes.
20. Third is Loss Given Default, written LGD, the fraction of that exposure the bank still loses after selling security and collecting recoveries.
21. Multiply all three together and you have the core credit-risk formula: Expected Loss equals Probability of Default times Loss Given Default times Exposure at Default.
22. Here is a common trap at the credit desk, and it has caught many candidates in past exams.
23. A question often gives you the Recovery Rate, say sixty-five per cent, instead of giving you Loss Given Default directly.
24. Some of us multiply by the recovery rate itself.
25. Think in plain rupees: if the bank recovers sixty-five paise out of every rupee from the mortgaged factory, how much did the bank lose?
26. Thirty-five paise, not sixty-five.
27. Hold this hook at the credit desk: recovery is what you save; Loss Given Default is what you lose.
28. So whenever a problem states a recovery rate, subtract it from one hundred per cent first to get Loss Given Default.
29. Let us also separate Expected Loss from Unexpected Loss, written UL, in one clean sentence, because banks fund them from two different pockets.
30. Expected Loss is a normal cost of doing lending business, so the bank covers it through loan interest pricing and provisions.
31. Unexpected Loss, the rare, severe spike in defaults during a slump, is absorbed by the bank's regulatory capital.
32. Let us work Dheeraj's corporate loan on the basic exam calculator.
33. Exposure at Default is forty crore rupees, Probability of Default is two point five per cent, which is zero point zero two five, and expected recovery from collateral is sixty-five per cent.
34. Step one: convert recovery into Loss Given Default.
35. Press one, minus, zero point six five, equals.
36. Your display shows zero point three five, or thirty-five per cent.
37. Step two: multiply Exposure at Default, Probability of Default, and Loss Given Default straight across.
38. Press forty times zero point zero two five equals.
39. Your display shows one.
40. Now press times zero point three five equals.
41. Your final display shows zero point three five crore rupees, which is thirty-five lakh rupees.
42. Let us verify that a second way by finding the Expected Loss percentage rate first.
43. Press zero point zero two five times zero point three five equals.
44. That gives zero point zero zero eight seven five, or zero point eight seven five per cent of the loan.
45. Multiply that by forty to get zero point three five crore rupees: the same figure.
46. That tells Alka that Dheeraj must build at least eighty-seven point five basis points, remember, one per cent is one hundred basis points, of expected credit cost into the loan's pricing and provisioning budget.
47. One more credit-desk detail before you try a sum: what if the customer has not drawn the full limit?
48. A borrower in trouble usually draws more before he fails.
49. So the bank counts the drawn amount plus a part of the undrawn amount.
50. That part is called the Credit Conversion Factor, or CCF.
51. Say twenty crore is drawn, ten crore is undrawn, and the factor is fifty per cent.
52. What is the Exposure at Default?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 53. ***
53. Twenty plus five, twenty-five crore.
54. And if the bank cancels the undrawn limit in time, there is nothing left to draw, so only the twenty crore counts.
55. Your turn on the basic calculator.
56. Dheeraj picks up a second file: a small-business loan with Exposure at Default of fifty lakh rupees, Probability of Default of zero point zero one, and expected collateral recovery of sixty per cent.
57. Find the Expected Loss in lakh rupees and in plain rupees.
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 58. ***
58. Check your display.
59. First subtract recovery from one: one minus zero point six zero equals zero point four zero for Loss Given Default.
60. Now press fifty, times, zero point zero one, equals, zero point five zero, then times, zero point four zero, equals zero point two zero lakh rupees, which is twenty thousand rupees.
61. Notice why Alka wants that twenty-thousand-rupee figure on the sanction note: if a loan officer ignores recovery and multiplies by sixty per cent instead of forty per cent, the branch overstates expected credit cost by half and may price out a good borrower.
62. Alka now crosses the hall to Operations Officer Farooq, who is reviewing Lucknow's share of the bank's government-bond trading portfolio.
63. Bonds do not wait a year to default: their market prices move every single day as interest rates shift.
64. To measure that market risk in one rupee number, banks use Value at Risk: written VaR.
65. In plain words, Value at Risk is the maximum expected loss a portfolio could suffer over a chosen holding period at a chosen confidence level under normal market conditions.
66. Suppose Farooq reports a one-day ninety-five per cent Value at Risk of ninety-eight point seven zero lakh rupees.
67. What does that mean for Alka?
68. It means on ninety-five out of one hundred normal trading days, the portfolio's one-day loss will not exceed ninety-eight point seven zero lakh rupees: and on the worst five days out of one hundred, the loss could cross that mark.
69. That picture explains the second trap.
70. Value at Risk only guards the left-hand loss tail: no banker loses sleep over an unexpectedly large profit on the right tail.
71. Because Value at Risk is strictly one-tailed, we never use the two-tailed normal cutoffs of one point nine six or two point five eight.
72. Instead, remember the exact one-tailed z values for VaR.
73. At ninety-five per cent confidence, past exams use either one point six four five or one point six five.
74. Always use whichever the question states; if neither is given, try one point six four five first and check against the choices.
75. At ninety-nine per cent confidence, the one-tailed cutoff is two point three three, rounded from two point three two six.
76. If the question says ninety per cent, the one-tailed value is one point two eight.
77. One point six four five belongs to ninety per cent only when both tails are counted, and that is the trap.
78. For a daily trading desk where the single-day average return is tiny and treated as zero, one-day parametric Value at Risk is simply three numbers multiplied together: Position value, times the one-tailed z value, times the daily volatility: that is, the daily standard deviation of returns.
79. Let us work Farooq's bond portfolio together.
80. The portfolio is worth fifty crore rupees, and its daily return volatility is one point two per cent, which is zero point zero one two.
81. First let us find one-day ninety-five per cent Value at Risk using z equal to one point six four five.
82. On your basic calculator, press fifty times one point six four five equals.
83. Your display shows eighty-two point two five.
84. Now press times zero point zero one two equals.
85. Your final display shows zero point nine eight seven crore rupees, or ninety-eight point seven zero lakh rupees.
86. Now let us find one-day ninety-nine per cent Value at Risk on the same fifty-crore portfolio using z equal to two point three three.
87. Press fifty, times, two point three three, equals, one hundred sixteen point five, then times, zero point zero one two, equals.
88. Your display shows one point three nine eight crore rupees, or one hundred thirty-nine point eight zero lakh rupees.
89. Higher confidence always demands a wider safety cushion.
90. Now Kalpana asks Farooq a regulator's question: the older Basel rule for market risk capital looks ten days ahead, so what is the ten-day Value at Risk on this same fifty-crore bond book?
91. Catch the third trap before touching a key: ten-day Value at Risk is not ten times one-day Value at Risk.
92. Because independent daily price swings partly offset one another, variance adds with time, which means standard deviation, and therefore Value at Risk, grows with the square root of the number of days.
93. Let us press the keys cleanly on the basic calculator, starting with the square root so there is no need for brackets.
94. For ninety-five per cent ten-day VaR, press ten, then press the square root key once: your display shows three point one six two two seven seven six.
95. Now press times, zero point nine eight seven, equals.
96. Your display shows three point one two one two crore rupees, or three hundred twelve point one two lakh rupees.
97. Do the same for ninety-nine per cent ten-day VaR: press ten and hit the square root key to get three point one six two two seven seven six.
98. Multiply by one point three nine eight equals four point four two zero nine crore rupees.
99. Let us check a second way by scaling daily volatility first: zero point zero one two times square root of ten is zero point zero three seven nine four seven three.
100. Multiply by two point three three and then by fifty to get four point four two zero nine crore rupees: the same figure.
101. Hold this hook: VaR guards one tail, and time grows by its square root.
102. Your turn on the basic calculator.
103. Farooq's desk holds a twenty-crore-rupee government-securities position with daily volatility of one per cent: zero point zero one.
104. Pause if you need your calculator, and find both the one day and the ten day ninety nine per cent Value at Risk using z equal to two point three three.
   *** PAUSE of 22 seconds: the student works. The answer may not be on the board before sentence 105. ***
105. Check your display.
106. For one-day VaR, press twenty times two point three three equals.
107. Your display shows forty-six point six.
108. Now press times zero point zero one equals to get zero point four six six zero crore rupees, or forty-six point six zero lakh rupees.
109. Now for ten-day VaR, press ten, square root, three point one six two two seven seven six, then times, zero point four six six, equals one point four seven three six crore rupees.
110. Notice how ten-day VaR is a little over three times one-day VaR, never ten times.
111. Now reverse the direction of time: a move that catches many officers off guard.
112. What if a treasury report hands you a monthly volatility, say five per cent over twenty-five trading days, and asks for a one-day Value at Risk?
113. Never plug monthly volatility straight into a daily VaR formula, and never divide by twenty-five.
114. Just as moving up from one day to twenty-five days multiplies by the square root of twenty-five, moving down from a month to a single day divides by the square root of the number of trading days in the month.
115. Let us work Farooq's monthly sheet on the basic calculator.
116. The bond desk holds forty crore rupees, monthly volatility is five per cent across twenty-five trading days, and the question asks for one-day ninety-five per cent Value at Risk using z equal to one point six five.
117. Step one: find daily volatility.
118. The square root of twenty-five is five, so press zero point zero five, divide, five, equals: your display shows zero point zero one, or one per cent daily volatility.
119. Step two: multiply Position, z, and daily volatility.
120. Press forty times one point six five equals sixty-six.
121. Now press times zero point zero one equals zero point six six crore rupees, or sixty-six lakh rupees.
122. Let us check a second way by computing monthly VaR first and dividing by five: forty times one point six five times zero point zero five equals three point three zero crore.
123. Divide by five and you get zero point six six crore: the same figure.
124. Hold this third hook whenever the horizon shrinks: month to day divides by root of trading days.
125. Your turn on the basic calculator.
126. A treasury book of twenty-five crore rupees has a monthly volatility of six per cent across twenty-five trading days.
127. Find its one-day ninety-five per cent Value at Risk using z equal to one point six four five.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 128. ***
128. Check your display.
129. First scale volatility down from month to day: the square root of twenty-five is five, so press zero point zero six divided by five equals zero point zero one two, or one point two per cent daily.
130. Now press twenty-five times one point six four five equals forty-one point one two five.
131. Multiply by zero point zero one two equals zero point four nine three five crore rupees, or forty-nine point three five lakh rupees.
132. There is one more Value at Risk variation that has appeared in past exams: when the holding period is longer, such as one full month, the question may also give you a positive expected average return, written mu.
133. That positive expected return acts as a cushion against loss, so we subtract it from z times sigma.
134. Let us work a classic past-exam pattern on the basic calculator.
135. A portfolio is valued at thirty thousand rupees, with a one-month average return of ten per cent and a one-month standard deviation of twelve per cent.
136. Calculate the one-month ninety-five per cent Value at Risk, given z equals one point six five.
137. Because a basic calculator has no brackets, compute z times sigma first, subtract the mean, and only then multiply by the portfolio value.
138. Press one point six five, times, zero point one two, equals: your display shows zero point one nine eight zero.
139. Now subtract the ten per cent expected return: press minus, zero point one zero, equals: your display shows zero point zero nine eight zero.
140. Finally multiply by the portfolio value: press times, thirty thousand, equals.
141. Your final display shows two thousand nine hundred forty rupees.
142. Let us verify that a second way by multiplying each piece by thirty thousand separately: thirty thousand times zero point one nine eight equals five thousand nine hundred forty, minus the expected gain of three thousand rupees, equals two thousand nine hundred forty rupees.
143. And notice how sensitive the last rupees are to the z value: if another exam paper stated z equal to one point six four five on these exact numbers, one point six four five times zero point one two minus zero point one zero equals zero point zero nine seven four, times thirty thousand gives two thousand nine hundred twenty-two rupees.
144. Always follow the exact z given in the question.
145. Your turn on the basic calculator.
146. A portfolio is worth fifty thousand rupees, with a one-month average return of eight per cent and a one-month standard deviation of fifteen per cent.
147. Find the one-month ninety-five per cent Value at Risk using z equal to one point six four five.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 148. ***
148. Check your display.
149. Step one: press one point six four five times zero point one five equals zero point two four six seven five.
150. Step two: press minus zero point zero eight equals zero point one six six seven five.
151. Step three: press times fifty thousand equals eight thousand three hundred thirty-seven rupees and fifty paise.
152. For Farooq, subtracting the expected return keeps the bank from locking up excess risk capital on a portfolio that earns a steady monthly return.
153. What we did till now is only one way to find Value at Risk.
154. It is called the parametric method, or variance-covariance, because it trusts the bell curve.
155. Some papers call it the correlation method.
156. Using a chosen holding period and confidence level, it plugs each asset's sensitivity, volatility, and correlations straight into a bell-curve formula, without generating random price paths.
157. The second way is historical simulation.
158. Take the last, say, five hundred days of real prices, line up the losses, and read the bad end.
159. No bell curve is needed.
160. The third is Monte Carlo simulation: the computer invents thousands of possible price paths and counts the bad ones.
161. So which method needs no bell curve and uses only what really happened?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 162. ***
162. Historical simulation.
163. Alka now walks to the third desk of the morning, where Kalpana has forwarded a client enquiry on options.
164. Let us recall in one plain line what an option is: imagine an Indian importer who must pay dollars three months from now and buys a call option to fix a ceiling exchange rate: the option gives the importer the right, but never the obligation, to buy at that agreed strike price while walking away if the market rate turns cheaper.
165. Two exercise styles matter on exam day.
166. A European option can be exercised only on its expiry date: the word European describes the exercise rule, not the continent.
167. An American option can be exercised on any day up to and including its expiry date.
168. At expiry, the payoff of a call or put can never drop below zero, because nobody exercises a losing right.
169. A European call pays the spot price at expiry minus the strike price, or zero if that difference is negative.
170. A European put pays the strike price minus the spot price at expiry, or zero if that difference is negative.
171. Before expiry, an option's market price has two parts: Intrinsic Value, what you would pocket if it expired today, plus Time Value, the extra premium traders pay for the chance of a favourable move before expiry.
172. Because wider price swings increase upside potential while the downside stays capped at zero, higher volatility raises both call prices and put prices.
173. Now comes the central equation at the options desk: Put-Call Parity.
174. Consider two portfolios built on the same non-dividend-paying asset, with the same strike price K and the same expiry date T.
175. On the left pan, hold one European call option plus cash equal to the Present Value, written PV, of the strike price.
176. To find that Present Value, simply multiply K by the discount factor e to the minus r T that the exam gives you as a decimal.
177. On the right pan, hold one European put option plus one unit of the underlying asset at today's spot price S.
178. At expiry, whether the market finishes above the strike or below the strike, both pans pay the same rupee amount.
179. Therefore, to prevent risk-free arbitrage profit, both pans must cost the same amount today: Call price plus Present Value of strike equals Put price plus Spot price.
180. Catch the fourth trap right here: Put-Call Parity holds as an exact equality for European options only.
181. If the options are American, the holder can exercise early, which breaks the clean balance between the two pans.
182. Hold this fourth hook: parity balances European options only.
183. Let us work Kalpana's option quote on the basic calculator.
184. A non-dividend stock trades today at a spot price of five hundred twenty rupees.
185. A European call with a strike price of five hundred rupees costs forty-two rupees, and the discount factor e to the minus r T is given as zero point nine six.
186. What is the fair price of the matching European put?
187. Step one: find the Present Value of the strike price.
188. Press five hundred, times, zero point nine six, equals: your display shows four hundred eighty rupees.
189. Step two: rearrange the balance scale to isolate the put price: Put equals Call plus Present Value of strike minus Spot.
190. Press four hundred eighty, plus, forty-two, equals, five hundred twenty-two, then minus, five hundred twenty, equals.
191. Your final display shows two rupees.
192. Let us check that a second way by weighing both pans of the scale: the left pan is forty-two plus four hundred eighty, which equals five hundred twenty-two rupees; the right pan is two plus five hundred twenty, which also equals five hundred twenty-two rupees.
193. Exact balance.
194. If a broker quoted that put at seven rupees instead of two, Farooq's desk would spot a five-rupee arbitrage mispricing immediately.
195. Your turn on the basic calculator.
196. A non-dividend stock trades at a spot price of three hundred ten rupees.
197. A European put with a strike price of three hundred rupees costs eight rupees, and the discount factor e to the minus r T is zero point nine five.
198. Find the fair price of the matching European call.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 199. ***
199. Check your display.
200. First compute the Present Value of the strike: press three hundred times zero point nine five equals two hundred eighty-five rupees.
201. Next isolate the call on the balance scale: Call equals Put plus Spot minus Present Value of strike.
202. Press eight plus three hundred ten equals three hundred eighteen.
203. Now press minus two hundred eighty-five equals thirty-three rupees.
204. Check both pans: thirty-three plus two hundred eighty-five is three hundred eighteen, and eight plus three hundred ten is three hundred eighteen.
205. Finally, before we leave the options desk, keep these exact five inputs of the classic European option pricing model handy: Spot price of the asset, Strike price, Time remaining until expiry, Risk-free interest rate, and Volatility of the asset's returns.
206. Notice what is not one of those five inputs: the expected future growth rate of the stock does not enter the classic formula at all, because the pricing relies on hedging the payoff rather than guessing which way the stock will grow.
207. Keep those exact five inputs clear for any quick objective question.
208. This five-input model has a famous name, Black-Scholes.
209. And there is a second model, the binomial model.
210. It goes step by step: at every step the price can only go up or go down, like a tree with two branches each time.
211. Traders also track how sensitive an option's price is to each input using the Greeks: Delta measures how much the price moves with the share price, Vega measures sensitivity to volatility, and Theta measures time decay as each day passes.
212. Nothing else changes, only one more day passes, and your option is worth a little less.
213. Which Greek is that?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 214. ***
214. Theta.
215. Let us now step out of Lucknow and visit a fresh desk at Hooghly Commercial Bank's Kolkata branch, where Branch Manager Subir sits down with Credit Officer Anindita and Treasury Officer Debashish for their weekly risk review.
216. Five questions wait there.
217. Here is the Kolkata branch's morning sheet.
218. First, Anindita manages a twenty-five-crore-rupee corporate loan with a two per cent Probability of Default and sixty per cent expected collateral recovery.
219. Second, Debashish manages a twenty-crore-rupee government-bond position with daily volatility of zero point eight per cent.
220. Third, the treasury desk tracks two European options on non-dividend stocks.
221. Question one: compute the Expected Loss on Anindita's twenty-five-crore corporate loan in crore rupees and in lakh rupees.
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 222. ***
222. Check your display.
223. Subtract sixty per cent recovery from one hundred per cent to get forty per cent, zero point four zero, for Loss Given Default.
224. Press twenty-five, times, zero point zero two, equals, zero point five zero, then times, zero point four zero, equals zero point two zero crore rupees, which is twenty lakh rupees.
225. Question two: compute the one-day ninety-nine per cent Value at Risk on Debashish's twenty-crore government-bond position, using z equal to two point three three.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 226. ***
226. Check your display.
227. Press twenty, times, two point three three, equals, forty-six point six, then times, zero point zero zero eight, equals zero point three seven two eight crore rupees, or thirty-seven point two eight lakh rupees.
228. Question three: using that one-day figure from question two, compute the nine-day ninety-nine per cent Value at Risk on Debashish's bond position, and tell Subir why the nine-day figure does not multiply by nine.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 229. ***
229. Check your display.
230. The square root of nine is exactly three.
231. Press zero point three seven two eight, times, three, equals one point one one eight four crore rupees.
232. It triples rather than multiplying by nine because under independent daily returns, risk scales with the square root of the holding period, never linearly with the number of days.
233. Question four: Debashish checks a European call option with a strike price of one hundred rupees that expires today when the spot price finishes at ninety-two rupees.
234. What is the call option's payoff at expiry?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 235. ***
235. The payoff is zero rupees, never minus eight rupees.
236. Some subtract one hundred from ninety-two and write minus eight, and forget that an option holder simply lets a losing right expire worthless.
237. Question five: a non-dividend stock trades at a spot price of four hundred ten rupees.
238. A European call with a strike price of four hundred rupees trades at thirty-six rupees, and the discount factor e to the minus r T is zero point nine five.
239. Using Put-Call Parity, find the fair price of the matching European put.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 240. ***
240. Check your display.
241. First compute the Present Value of the strike: press four hundred times zero point nine five equals three hundred eighty rupees.
242. Now press three hundred eighty plus thirty-six equals four hundred sixteen.
243. Then press minus four hundred ten equals six rupees.
244. Check both pans: thirty-six plus three hundred eighty equals four hundred sixteen, and six plus four hundred ten equals four hundred sixteen.
245. Five quick questions to finish.
246. Leave the calculator; these are about the ideas.
247. Question one: under bank credit-risk management, which loss is meant to be covered by loan interest pricing and provisions, and which loss is meant to be absorbed by regulatory capital?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 248. ***
248. Expected Loss is covered by loan pricing and provisions; Unexpected Loss is absorbed by regulatory capital.
249. Question two: a junior analyst uses a z-score of one point nine six to calculate a ninety-five per cent one-day Value at Risk.
250. What is wrong with that choice, and which z-value should be used instead?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 251. ***
251. One point nine six is a two-tailed cutoff that splits five per cent across both ends of the curve.
252. Value at Risk is strictly one-tailed on the loss side, so ninety-five per cent uses one point six four five: or one point six five if stated in the question.
253. Question three: a treasury risk report gives monthly return volatility over twenty-five trading days and asks for a one-day Value at Risk.
254. Should you divide the monthly volatility by twenty-five, or by the square root of twenty-five?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 255. ***
255. Divide by the square root of twenty-five, which is five, never by twenty-five.
256. Question four: does Put-Call Parity hold as an exact equality for both European and American options, or for European options only?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 257. ***
257. European options only: early exercise in an American option breaks the exact parity equation.
258. Question five: our last check, drawn from the classic five-input option pricing card: if the volatility of the underlying asset rises while all other inputs stay fixed, what happens to the value of a European call and the value of a European put?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 259. ***
259. Both rise: higher volatility increases the upside payoff potential for both calls and puts while their downside stays floored at zero.
260. Four short sentences carry the three folders.
261. Can you find them?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 262. ***
262. First: recovery is what you save; Loss Given Default is what you lose, so Expected Loss equals Probability of Default times one minus recovery times Exposure at Default.
263. Second: VaR guards one tail, and time grows by its square root.
264. Third: month to day divides by root of trading days.
265. Fourth: parity balances European options only.
266. Here is one short homework problem to bring to our next class: if a portfolio's one-day ninety-five per cent Value at Risk is forty lakh rupees, what is its four-day ninety-five per cent Value at Risk, assuming independent daily returns with zero mean?
267. Close the three folders.
268. Next time, how a bank picks a few files out of thousands, and can still trust the answer.
