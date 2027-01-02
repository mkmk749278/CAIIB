# Boards for the class video ABM_A20

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A20/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 213 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. At Gomti Bank's Lucknow branch, Dheeraj finishes checking last class's regression homework before opening the deposit ledger: given two regression lines with positive slopes zero point eight and zero point five, the correlation coefficient r is the positive square root of zero point eight times zero point five.
2. Zero point eight times zero point five equals zero point four zero, and pressing square root gives plus zero point six three two five: keeping the plus sign because both slopes are positive.
3. Open a clean sheet beside your basic calculator and step into Lucknow's five-year deposit review with us.
4. Branch Manager Alka pins a five-year chart of quarterly branch deposits on the wall, and Regional Credit Head Kalpana asks a sharp question: is this branch truly growing, or are we just staring at festival cash?
5. Look at what that single deposit line is doing all at once: across five years the baseline climbs steadily upward, every festival quarter jumps sharply and drops back, a three-year industry slowdown drags the whole line lower before recovery, and one sudden city flood month punches a deep one-off dent.
6. Four completely different forces are stacked inside one line of numbers.
7. If Alka mistakes a festival spike for permanent growth, or panics over one flood month, her branch budget will be wrong all year.
8. Separating those four forces and measuring the true underlying trend is the heart of today's class on time series analysis.
9. Let us name our terms and letters aloud first, so every symbol is plain before we touch a single sum.
10. A time series is a sequence of observations recorded at regular time intervals such as monthly or quarterly.
11. We call the observed figure capital Y, and the four forces inside it TSCI, standing for Trend, Seasonal, Cyclical and Irregular variation.
12. Force one is Secular Trend, written as capital T.
13. It is the smooth long-term direction over many years, upward, downward or steady, like Gomti Bank's multi-year deposit growth or the long-run rise in the Consumer Price Index, CPI.
14. Force two is Seasonal Variation, capital S: regular, predictable ups and downs that repeat inside one calendar year: every quarter, every month, or every festival season.
15. At Gomti Bank, festival-quarter deposit surges and sweet-shop sales are seasonal; in healthcare, a doctor expecting more heat-stroke patients every summer is seasonal too.
16. Notice one useful fact: annual totals wipe out seasonal swings because the high and low quarters cancel inside each year.
17. Force three is Cyclical Variation, capital C: wave-like business swings around the trend line that stretch longer than one year, often three to seven years, without a fixed calendar date.
18. Every business cycle moves through four classic phases.
19. First prosperity, then recession.
20. After that depression, and then recovery.
21. When a past exam lists these phases, the answer is always cyclical variation.
22. And the standard way to isolate it, after removing trend and season, is the residual method, meaning what is left over.
23. Force four is Irregular Variation, capital I: also called random or erratic variation: unpredictable, one-off shocks with no repeating pattern, such as Lucknow's sudden flood month, a strike, or a natural disaster.
24. Here many officers get confused: both seasonal and cyclical variations go up and down, so how do you separate them in one second?
25. Check the clock.
26. One line to keep: inside one year is seasonal; past one year is cyclical.
27. Quick check: a branch sees higher cash withdrawals every Diwali, while its industrial loans dip across a three-year economic downturn.
28. Which is seasonal and which is cyclical?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 29. ***
29. Diwali repeats inside one year on the calendar, so it is seasonal; the three-year downturn lasts longer than one year, so it is cyclical.
30. Now how do those four forces combine to make the actual deposit number capital Y, and how do we break them back apart?
31. Statistics uses two decomposition models: additive and multiplicative.
32. In the additive model, capital Y equals T plus S plus C plus I.
33. Here the seasonal, cyclical, and irregular pieces are fixed absolute rupee amounts, say, always plus ten crore every festival regardless of branch size, and the seasonal effects add up to zero across the year.
34. In the multiplicative model, capital Y equals T times S times C times I.
35. This is the default model in banking and economics because swings usually grow in proportion to the trend: say, twenty per cent above trend rather than a flat rupee jump.
36. Under the multiplicative model, seasonal indices, percentage scores where one hundred means normal, average one hundred, so four quarterly indices sum to four hundred, and twelve monthly indices sum to one thousand two hundred.
37. Now Kalpana asks Alka to strip away the noise and measure Gomti Bank's secular trend line.
38. There are four classic ways to measure trend: freehand curve, semi-averages, moving averages, and least squares.
39. Method one, the freehand curve, is simply plotting the points and sketching a smooth line by eye.
40. It is quick for a rough look, but highly subjective, two officers draw two different lines, so banks rarely rely on it for formal forecasts.
41. Method two is the Semi-Average Method: you split the chronologically ordered series into two equal halves, compute the arithmetic mean of each half, plot each mean at its half's midpoint, and join the two points with a straight line.
42. And if you have an odd number of years: say five years or seven years?
43. You never put the middle year into either half, and you never include it in both.
44. You discard the middle year completely so both halves stay equal.
45. Let us work Dheeraj's five-year deposit table by Semi-Averages right now.
46. Gomti Bank's annual deposits in crore rupees for Year one through Year five are two hundred ten, two hundred thirty-five, two hundred fifty, two hundred seventy-five, and three hundred five.
47. Five is odd, so discard Year three's figure of two hundred fifty.
48. First half is Year one and Year two: press two hundred ten plus two hundred thirty-five equals four hundred forty-five, divided by two equals two hundred twenty-two point five zero crore, centred at Year one point five.
49. Second half is Year four and Year five: press two hundred seventy-five plus three hundred five equals five hundred eighty, divided by two equals two hundred ninety point zero zero crore, centred at Year four point five.
50. Now find the annual trend rise: the gap between the two midpoints is four point five minus one point five, which is three years.
51. Press two hundred ninety minus two hundred twenty-two point five equals sixty-seven point five, divided by three equals twenty-two point five zero crore rupees per year.
52. For Alka, that gives a fast desk check: underlying deposits are climbing by roughly twenty-two point five crore rupees every year.
53. Your turn: pause the video if you need a moment.
54. Gomti Bank's retail advances in crore rupees over five consecutive years are forty, forty-eight, fifty-five, sixty-two, and seventy.
55. Find both semi-averages and the annual trend rise using the Semi-Average Method.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 56. ***
56. Let us check your calculator.
57. Five is odd, so discard the middle value fifty-five.
58. First half: forty plus forty-eight equals eighty-eight, divided by two equals forty-four crore at Year one point five.
59. Second half: sixty-two plus seventy equals one hundred thirty-two, divided by two equals sixty-six crore at Year four point five.
60. Gap is three years: press sixty-six minus forty-four equals twenty-two, divided by three equals seven point three three crore rupees per year.
61. Method three is the Moving Average, MA for short, which smooths out short-term seasonal and random bumps by sliding a window of consecutive periods across the ledger, dropping the oldest figure and adding the next one each step.
62. When the window length is an odd number, like three years or five years, every window has a clean middle period, so you place the average right beside that middle year.
63. Watch a three-year moving average on Dheeraj's same five-year deposit table on the board, starting at two hundred ten and rising to three hundred five.
64. First window: Years one, two, three: press two hundred ten plus two hundred thirty-five plus two hundred fifty equals six hundred ninety-five, divided by three equals two hundred thirty-one point six seven, placed squarely on Year two.
65. Slide one step: Years two, three, four: two hundred thirty-five plus two hundred fifty plus two hundred seventy-five equals seven hundred sixty, divided by three equals two hundred fifty-three point three three, placed on Year three.
66. Slide once more: Years three, four, five: two hundred fifty plus two hundred seventy-five plus three hundred five equals eight hundred thirty, divided by three equals two hundred seventy-six point six seven, placed on Year four.
67. Notice you lose one year at the start and one year at the end.
68. Quarterly data brings a new problem: what if the window length is an even number, like a four-quarter moving average?
69. Average Quarters one, two, three, and four, and where is the middle?
70. Halfway between Quarter two and Quarter three: at period two point five.
71. It does not sit on any real calendar quarter.
72. To bring an even moving average back onto actual quarters, we take a two-period average of each consecutive pair of moving averages: called the Centred Moving Average, or CMA.
73. Let us work branch officer Farooq's six-quarter cash deposit table right now: Quarters one through six hold forty, fifty-two, sixty, forty-eight, forty-four, and fifty-six crore rupees.
74. Step one, compute the three uncentred four-quarter moving averages.
75. First four: forty plus fifty-two plus sixty plus forty-eight equals two hundred, divided by four equals fifty point zero, sitting between Quarter two and Quarter three.
76. Second four: fifty-two plus sixty plus forty-eight plus forty-four equals two hundred four, divided by four equals fifty-one point zero, sitting between Quarter three and Quarter four.
77. Third four: sixty plus forty-eight plus forty-four plus fifty-six equals two hundred eight, divided by four equals fifty-two point zero, sitting between Quarter four and Quarter five.
78. Step two, centre them in pairs.
79. Average fifty point zero and fifty-one point zero: press fifty plus fifty-one equals one hundred one, divided by two equals fifty point five zero crore: now cleanly aligned on Quarter three.
80. Average fifty-one point zero and fifty-two point zero: press fifty-one plus fifty-two equals one hundred three, divided by two equals fifty-one point five zero crore: cleanly aligned on Quarter four.
81. Now your turn: pause the video if you need a moment.
82. Five consecutive quarters of branch card spend in crore rupees are twenty, twenty-eight, thirty-six, twenty-four, and twenty-eight.
83. Find the first two four-quarter moving averages, and then the Centred Moving Average for Quarter three.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 84. ***
84. Check your calculator line by line.
85. First four quarters: twenty plus twenty-eight plus thirty-six plus twenty-four equals one hundred eight, divided by four equals twenty-seven point zero.
86. Next four quarters: twenty-eight plus thirty-six plus twenty-four plus twenty-eight equals one hundred sixteen, divided by four equals twenty-nine point zero.
87. Now centre them for Quarter three: twenty-seven plus twenty-nine equals fifty-six, divided by two equals twenty-eight point zero crore rupees.
88. A second line to keep: odd semi-averages drop the middle; even moving averages centre in two.
89. Moving averages smooth the past, yes, but they stop short at both ends of the table and cannot give you a clean formula to forecast two years ahead.
90. For that, banks rely on Method four: the Method of Least Squares.
91. Least Squares fits the unique straight line Y-c equals a plus b times capital X that makes the sum of squared vertical gaps between actual Y and trend Y-c as small as mathematically possible.
92. Here a is the trend value at the origin where capital X equals zero, and b is the slope: the change in trend for every one-unit step in capital X.
93. Now a shortcut that saves you half the work.
94. Normally finding a and b requires solving two simultaneous normal equations: slow work under exam pressure.
95. But if we code the middle of the time periods as zero so that the sum of capital X equals zero, two whole terms vanish instantly, leaving two short formulas: a equals sum of Y divided by n, and b equals sum of X times Y divided by sum of X squared.
96. There is one condition: those two shortcut formulas work only when the coded X values add up to zero.
97. If you code five years as one through five, their sum is fifteen, not zero, so the shortcuts give a wrong answer.
98. A third line: shortcuts work only when X sums to zero.
99. Let us fit the odd-year least-squares line first on Dheeraj's five-year Gomti Bank deposit table: two hundred ten, two hundred thirty-five, two hundred fifty, two hundred seventy-five, and three hundred five crore for Years one to five, and forecast Year seven.
100. With five odd years, put zero on the middle Year three.
101. Then X runs minus two, minus one, zero, plus one, plus two.
102. Sum of X is zero.
103. Square each X and add: four plus one plus zero plus one plus four gives sum of X squared equal to ten.
104. Now add all five deposits: two hundred ten plus two hundred thirty-five plus two hundred fifty plus two hundred seventy-five plus three hundred five equals one thousand two hundred seventy-five.
105. Press one thousand two hundred seventy-five divided by five equals two hundred fifty-five.
106. So a equals two hundred fifty-five crore.
107. Next compute each X times Y: minus two times two hundred ten is minus four hundred twenty; minus one times two hundred thirty-five is minus two hundred thirty-five; zero times two hundred fifty is zero; plus one times two hundred seventy-five is plus two hundred seventy-five; plus two times three hundred five is plus six hundred ten.
108. Add the positive products first: two hundred seventy-five plus six hundred ten equals eight hundred eighty-five.
109. Subtract the negative side from eight hundred eighty-five: eight hundred eighty-five minus four hundred twenty minus two hundred thirty-five equals plus two hundred thirty.
110. Now divide two hundred thirty by ten: b equals twenty-three crore rupees per year.
111. To forecast Year seven: Year seven is four years past our origin Year three, so X equals plus four.
112. On your basic calculator, multiply first: press twenty-three times four equals ninety-two, then plus two hundred fifty-five equals three hundred forty-seven crore rupees.
113. Now watch what happens when the number of years is even, say four years or six years, past papers like it, because there is no single middle year.
114. If you have four years, Years one, two, three, four, the centre falls halfway between Year two and Year three.
115. To avoid messy decimals like minus one point five and minus zero point five, we measure X in half-year steps.
116. So the four years take the odd steps minus three, minus one, plus one and plus three.
117. Notice two things: they still sum cleanly to zero, and every consecutive year jumps by two units of X, so Year five will be plus five and not plus four.
118. The fourth line: even years step by twos: minus three, minus one, plus one, plus three.
119. Let us work Farooq's four-year fee-income table right now: Years one through four earned ten, fourteen, sixteen, and twenty crore rupees.
120. Fit the even-year least-squares line and forecast Year five.
121. First, sum of X squared: nine plus one plus one plus nine equals twenty.
122. Next, sum of Y: ten plus fourteen plus sixteen plus twenty equals sixty.
123. Press sixty divided by four equals fifteen point zero: that is our intercept a.
124. Now X times Y: minus three times ten is minus thirty; minus one times fourteen is minus fourteen; plus one times sixteen is plus sixteen; plus three times twenty is plus sixty.
125. Positive side is seventy-six, minus forty-four gives sum of XY equal to thirty-two.
126. Press thirty-two divided by twenty equals one point six zero crore per half-year: which means three point two zero crore per full year.
127. Now forecast Year five: remember each year jumps by two, so after plus three comes X equal to plus five.
128. Press one point six zero times five equals eight, plus fifteen equals twenty-three crore rupees.
129. Your turn: pause the video if you need extra time on your calculator.
130. Look at Kalpana's four-year digital transactions in lakh on the board: twenty, twenty-four, thirty, and thirty-four, with the even-year X codes beside them.
131. Find a and b, then forecast Year five at X equal to plus five.
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 132. ***
132. Sum of Y: twenty plus twenty-four plus thirty plus thirty-four equals one hundred eight; divided by four equals twenty-seven point zero.
133. So a equals twenty-seven.
134. Next, X times Y: minus three times twenty is minus sixty; minus one times twenty-four is minus twenty-four; plus one times thirty is plus thirty; plus three times thirty-four is plus one hundred two.
135. Positive side is one hundred thirty-two minus eighty-four equals forty-eight.
136. Divide forty-eight by twenty to get b equal to two point four zero.
137. Finally, Year five sits at X equal to plus five: press two point four zero times five equals twelve, plus twenty-seven equals thirty-nine lakh digital transactions.
138. Before our case study, keep two quick extra topics in your pocket, the second-degree parabola and trend percentages, both of which have appeared in past exams.
139. First, when growth curves upward or bends instead of moving in a straight line, we fit a curve called a second-degree parabola: Y-c equals a plus b times X plus c times X squared.
140. The one exam shortcut to remember is that whenever X is centred so sum of X and sum of X cubed are zero, the middle coefficient b is still simply sum of XY divided by sum of X squared.
141. Second, Percentage of Trend equals actual Y divided by trend value Y-c times one hundred: for instance, if actual deposits are two hundred fifty crore against a trend of two hundred crore, two hundred fifty divided by two hundred times one hundred gives one hundred twenty-five per cent, showing actual business stands twenty-five per cent above trend.
142. Watch out for a lookalike exam term that asks for a different calculation.
143. A trend percentage against a base year has no trend line in it.
144. Sales were two hundred crore in the base year, and now they are two hundred fifty.
145. Fifty divided by two hundred, times one hundred: a rise of twenty-five per cent.
146. Returning to Percentage of Trend, there is one close cousin called the relative cyclical residual: take actual minus trend, divide by the trend, and multiply by one hundred.
147. Another branch has two hundred twenty-five crore, against a trend of two hundred fifty.
148. What is its percentage of trend, and what is its relative cyclical residual?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 149. ***
149. Ninety per cent of trend.
150. And the residual is minus ten per cent, because the branch is ten per cent below its trend.
151. The two always differ by one hundred.
152. These two figures also show you an outlier, a figure that lies far away from all the others.
153. If most years are within five per cent of trend, and one year is forty per cent above, look at that year first.
154. Now come back to the second-degree parabola for a moment.
155. Its middle number, b, was easy.
156. To find a and c, there are two equations.
157. The sum of Y is n times a, plus c times the sum of X squared.
158. And the sum of X squared Y is a times the sum of X squared, plus c times the sum of X to the power four.
159. Keep both equations handy when a parabola sum appears.
160. Five years: ten, thirteen, eighteen, twenty-five, thirty-four.
161. The sum of Y is one hundred.
162. The sum of X squared times Y is two hundred fourteen.
163. With X coded from minus two to plus two, X squared adds to ten, and X to the power four adds to thirty-four.
164. So one hundred is five a plus ten c.
165. And two hundred fourteen is ten a plus thirty-four c.
166. Double the first one and take it away from the second.
167. What is left?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 168. ***
168. Fourteen is fourteen c.
169. So c is one.
170. Put it back in the first equation: five a is ninety, and a is eighteen.
171. And look at the table.
172. Eighteen is exactly the middle year, where X is zero.
173. The four forces, the two models and the four ways to find a trend: that is the whole class.
174. Jot down those four forces, two models, and four trend methods in your notebook, and then come with me to a new branch.
175. Leave Lucknow behind and step into Mahi Bank's Udaipur branch, where Branch Manager Vikram is reviewing five consecutive years of annual gold-loan balances with Credit Officer Shraddha and Operations Officer Narendar.
176. Jot down Udaipur's five annual gold-loan figures in crore rupees from Year one to Year five: eighty, ninety-two, one hundred, one hundred twelve, and one hundred twenty-six.
177. Five questions follow, in the style of the exam.
178. Question one: assign coded X values with origin at Year three so that sum of X equals zero, and calculate the least-squares intercept a in crore rupees.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 179. ***
179. Because five is odd, X runs minus two, minus one, zero, plus one, plus two, summing to zero.
180. Add all five figures: eighty plus ninety-two plus one hundred plus one hundred twelve plus one hundred twenty-six equals five hundred ten.
181. Divide five hundred ten by five: intercept a equals one hundred two crore rupees.
182. Question two: calculate sum of XY, sum of X squared, and the annual slope b of the least-squares linear trend line.
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 183. ***
183. Let us check each product.
184. Minus two times eighty is minus one hundred sixty; minus one times ninety-two is minus ninety-two; zero times one hundred is zero; plus one times one hundred twelve is plus one hundred twelve; plus two times one hundred twenty-six is plus two hundred fifty-two.
185. Positive side is three hundred sixty-four, minus two hundred fifty-two gives sum of XY equal to one hundred twelve.
186. Sum of X squared is ten.
187. Press one hundred twelve divided by ten equals eleven point two zero crore rupees per year: so Udaipur's trend line is Y-c equals one hundred two plus eleven point two zero X.
188. Question three: using Udaipur's trend equation, forecast the gold-loan book for Year seven.
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 189. ***
189. Year seven is four years past Year three, so X equals plus four.
190. Press eleven point two zero times four equals forty-four point eight zero, then plus one hundred two equals one hundred forty-six point eight zero crore rupees.
191. Now Question four: Shraddha calculates the three-year moving average for Year three: and Narendar remarks that taking a moving average eliminates the secular trend along with seasonal noise.
192. First compute the Year three moving average, and second say whether Narendar is right.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 193. ***
193. Part a: average Years two, three, and four: press ninety-two plus one hundred plus one hundred twelve equals three hundred four, divided by three equals one hundred one point three three crore rupees.
194. Part b, and here is the trap.
195. Moving averages smooth out seasonal, cyclical, and irregular fluctuations, so Narendar is wrong, a moving average never eliminates the secular trend; in fact, its whole job here is to reveal the secular trend cleanly.
196. Now Question five: the closing twist at Udaipur.
197. In Year five, actual gold loans were one hundred twenty-six crore against a least-squares trend value of one hundred twenty-four point four zero crore: check it: one hundred two plus eleven point two zero times two.
198. First find the Percentage of Trend for Year five; second, if wedding demand lifts gold loans every autumn quarter inside the year, which time-series component is that?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 199. ***
199. Part a: press one hundred twenty-six divided by one hundred twenty-four point four zero equals one point zero one two eight six, times one hundred equals one hundred one point two nine per cent: actual gold loans sat about one point three per cent above trend.
200. Part b: recurring autumn wedding demand repeats on the calendar inside one year, so it is Seasonal Variation.
201. Five out of five at Mahi Bank, Udaipur.
202. Put your pen down and say all four memory hooks back to yourself: seasonal versus cyclical clock, odd semi-averages and even moving averages, the least-squares shortcut condition, and the even-year X steps.
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 203. ***
203. Check all four hooks aloud.
204. One: inside one year is seasonal; past one year is cyclical.
205. Two: odd semi-averages drop the middle; even moving averages centre in two.
206. Three: shortcuts work only when X sums to zero.
207. Four: even years step by twos: minus three, minus one, plus one, plus three.
208. Back in Lucknow, Alka now has a clean separation of all four forces inside Gomti Bank's deposit chart: the long-term secular climb measured by least squares, the recurring festival peaks, the multi-year business cycle, and that one-off flood dip.
209. Here is your one-line homework to bring into next class: write it cleanly at the foot of your page.
210. In a six-year time series with an even number of years, what coded X values can you assign so that the sum of X equals zero without using decimals?
211. Next class, we tackle the seasonal spikes directly: building seasonal indices by ratio to moving average, deseasonalising branch figures, and setting quarterly branch quotas.
212. Trend, season, cycle, and accident.
213. Next time we measure the festival itself.
