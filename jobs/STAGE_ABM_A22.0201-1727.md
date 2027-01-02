# Boards for the class video ABM_A22

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A22/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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

- `"table"`: whenever the voice reads a table, columns or rows of figures, or says "on the board" about them. "head": ["Month", "1", "2", "Total"], "rows": 2 to 8 pairs [sentence, ["X (₹ lakh)", "2", "4", "6"]], at most 8 short cells; a total spoken later: ["13", "30"] in place of the cell.
- `"scatter"`: dots on two axes. "x", "y": the names of the axes; "dots": up to 4 of {"at": sentence, "shape": "rising" | "falling" | "cloud" | "flat" | "u" | "outlier"} or {"at": sentence, "pts": [[0.1, 0.2], …]} (each from 0 to 1), one replaces the other; "rows": 1 to 4 pairs beside them, up to 40 letters.
- `"bell"`: the normal curve, for Z, tails, areas and intervals. "marks": [sentence, z, "label under the line"]; "shade": [sentence, from z, to z, "6.68%"]; "rows": 1 to 5 pairs beside it, up to 40 letters.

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
1. Every sentence from 1 to 236 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small. The question itself takes two lines at most; an answer in the map at most 32 letters.
6. Each line belongs to the sentence that says it: never two lines on one sentence when the voice says the second one later.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. First the smoothing homework, then Monday morning at the loan desk.
2. May actual branch deposits were two hundred crore rupees, May forecast was one hundred ninety crore rupees, and the smoothing constant alpha was zero point two zero.
3. Take the gap between actual and forecast: two hundred minus one hundred ninety equals ten crore.
4. Multiply ten by zero point two zero to get two crore, and add that to one hundred ninety.
5. Your June forecast is one hundred ninety two crore rupees.
6. Monday morning at Gomti Bank, Lucknow.
7. Kalpana has called Alka with one question: what is the best your branch can earn this week?
8. This week, credit officer Dheeraj and his team have exactly one hundred credit officer hours available, and operations officer Farooq's audit desk has exactly one hundred ten audit hours available.
9. Alka's branch can process two loan products.
10. Housing loans earn fifty thousand rupees per file after direct costs, which the papers call its contribution.
11. MSME loans earn forty thousand rupees per file.
12. Each housing loan needs two credit officer hours and one audit hour.
13. Each MSME loan needs one credit officer hour and two audit hours.
14. Alka asks Dheeraj: which mix of housing and MSME loans earns the highest total profit without breaking either hour limit?
15. Guessing mixes by trial and error wastes half the morning.
16. Linear programming gives Alka the exact highest profit mix in three minutes on a simple flat graph.
17. Every such problem is built from three pieces.
18. Piece one is what we decide: the decision variables.
19. Let X be the number of housing loans, and let Y be the number of MSME loans processed this week.
20. Notice one commonsense rule: a branch cannot sanction minus five loans.
21. So X must be zero or more, and Y must be zero or more.
22. We call this the non-negativity constraint, and it keeps our graph strictly inside the top right quadrant.
23. Piece two is what we want: the objective function.
24. Alka wants to maximise total net contribution Z, in thousand rupees, equal to fifty X plus forty Y.
25. Piece three is what limits us: the constraints.
26. These are straight line equations or inequalities caused by limited resources like hours, capital, or manpower.
27. For credit hours, two hours per housing loan plus one hour per MSME loan cannot exceed one hundred.
28. So two X plus Y is less than or equal to one hundred.
29. For audit hours, one hour per housing loan plus two hours per MSME loan cannot exceed one hundred ten.
30. So X plus two Y is less than or equal to one hundred ten.
31. One check that past papers have asked.
32. In a standard maximisation problem with resource caps, constraints use the less than or equal to sign.
33. And remember: a target like achieving two hundred lakh in sales is an objective, not a constraint.
34. Now how do we draw those two constraints on a graph?
35. Every straight line needs just two anchor points: where it cuts the horizontal X axis, and where it cuts the vertical Y axis.
36. A trap that many fall into.
37. To find where a line meets the X axis, put Y equal to zero, never X equal to zero.
38. Before we draw Alka's bigger Lucknow numbers, let us test that rule on a small line from a past paper: five X plus two Y greater than or equal to thirty.
39. Turn it into an equals line: five X plus two Y equals thirty.
40. To find the X intercept, put Y as zero.
41. That leaves five X equals thirty.
42. Divide thirty by five, and the X intercept is six.
43. To find the Y intercept, put X as zero.
44. That leaves two Y equals thirty.
45. Divide thirty by two, and the Y intercept is fifteen.
46. Try one quick intercept drill yourself.
47. For the line three X plus four Y equals thirty, find both the X intercept and the Y intercept.
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 48. ***
48. Put Y as zero: thirty divided by three equals ten, so the X intercept is ten.
49. Put X as zero: thirty divided by four equals seven point five, so the Y intercept is seven point five.
50. Now let us draw Alka's two Lucknow lines.
51. Line one is two X plus Y equals one hundred.
52. Put Y as zero: one hundred divided by two gives fifty, so it hits the X axis at fifty comma zero.
53. Put X as zero: Y equals one hundred, so it hits the Y axis at zero comma one hundred.
54. Line two is X plus two Y equals one hundred ten.
55. Put Y as zero: X equals one hundred ten, so it hits the X axis at one hundred ten comma zero.
56. Put X as zero: one hundred ten divided by two gives fifty five, so it hits the Y axis at zero comma fifty five.
57. Next, which side of each line do we shade?
58. Test the origin, zero comma zero.
59. For line one, zero plus zero is zero, which is less than one hundred.
60. That is true, so we shade toward the origin.
61. For line two, zero plus zero is zero, which is less than one hundred ten.
62. That is also true, so we shade toward the origin again.
63. The shaded overlap that obeys both hour limits and stays in the top right quadrant is called the feasible region.
64. Every point inside or on its border is a valid loan mix that Alka's team can actually deliver.
65. Now comes the biggest time saver in linear programming.
66. You do not need to test a single point strictly inside the shaded area.
67. Because both the profit formula and the walls are straight lines, the best mix always sits at a corner, also called an extreme point.
68. Alka's shaded area forms a four-sided shape, and three of its corners sit right on the axes: zero comma zero, fifty comma zero, and zero comma fifty five: because one hundred ten comma zero breaks the credit hour cap, and zero comma one hundred breaks the audit hour cap.
69. We only need the fourth corner, where line one and line two cross each other.
70. Let us solve two X plus Y equals one hundred and X plus two Y equals one hundred ten by taking one from the other.
71. Double every term of line one so the Y terms match: four X plus two Y equals two hundred.
72. Now subtract line two, X plus two Y equals one hundred ten, from it.
73. Four X minus one X leaves three X, the two Y terms cancel out, and two hundred minus one hundred ten leaves ninety.
74. Divide ninety by three on your calculator: X equals thirty housing loans.
75. Plug X equals thirty back into line one: two times thirty is sixty.
76. Subtract sixty from one hundred, and Y equals forty MSME loans.
77. Let us check line two as a double check: thirty plus two times forty is thirty plus eighty, which equals one hundred ten.
78. Now let us test Alka's profit formula, Z equals fifty X plus forty Y, at all four corners using a basic calculator.
79. Corner one, zero comma zero: zero profit.
80. Corner two, fifty comma zero: press fifty times fifty to get two thousand five hundred: and since Z is in thousand rupees, that is twenty five lakh rupees.
81. Corner three, zero comma fifty five: press forty times fifty five, equals two thousand two hundred.
82. We count in thousand rupees, so that is twenty two lakh rupees.
83. Corner four, thirty comma forty: press fifty times thirty, equals one thousand five hundred.
84. Note that down.
85. Next press forty times forty, equals one thousand six hundred.
86. Now add one thousand five hundred plus one thousand six hundred, equals three thousand one hundred thousand, or thirty one lakh rupees.
87. Both hour limits are used completely, and Alka reports to Kalpana that thirty housing loans and forty MSME loans earn the maximum thirty one lakh rupees.
88. Picture one extra term that past exams ask about: the isoprofit line.
89. An isoprofit line is simply a straight line connecting all loan mixes that earn the same profit.
90. As you slide that parallel line outward away from the origin, the very last corner it touches is thirty comma forty.
91. Your turn, from start to finish.
92. A branch earns thirty thousand rupees on each gold loan batch X, and twenty thousand rupees on each personal loan batch Y.
93. Appraisal hours limit two X plus Y to at most eighty, and documentation hours limit X plus Y to at most fifty.
94. Find the four corners and the maximum profit Z.
95. This one is long, so stop the video if you need to.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 96. ***
96. Let us check your work step by step.
97. First, the intercepts.
98. For two X plus Y equals eighty, putting Y as zero gives X equals forty, and putting X as zero gives Y equals eighty.
99. For X plus Y equals fifty, putting Y as zero gives X equals fifty, and putting X as zero gives Y equals fifty.
100. So the axis corners of the shaded overlap are zero comma zero, forty comma zero, and zero comma fifty.
101. Notice why fifty comma zero and zero comma eighty are left out: fifty comma zero breaks the appraisal cap of eighty hours, and zero comma eighty breaks the documentation cap of fifty hours.
102. The common slip is testing an outer intercept like fifty comma zero that violates the other constraint.
103. Now find the intersection of two X plus Y equals eighty and X plus Y equals fifty.
104. Subtract the second equation straight from the first: two X minus X gives X, Y minus Y cancels, and eighty minus fifty equals thirty.
105. Plug X equals thirty into X plus Y equals fifty, so Y equals twenty.
106. Double check in the first line: two times thirty is sixty, plus twenty equals eighty, so both limits hold.
107. Now test Z equals thirty X plus twenty Y at all four corners.
108. Zero comma zero gives zero.
109. Forty comma zero gives thirty times forty, which is one thousand two hundred.
110. Zero comma fifty gives twenty times fifty, which is one thousand.
111. At thirty comma twenty: press thirty times thirty to get nine hundred.
112. Press twenty times twenty to get four hundred.
113. Add nine hundred plus four hundred to get one thousand three hundred thousand, or thirteen lakh rupees.
114. That beats one thousand two hundred and one thousand.
115. So thirty gold loan batches and twenty personal loan batches earn the top thirteen lakh rupees.
116. Now let us flip the problem around.
117. Not every banking decision is about maximising profit.
118. Often, a branch manager has to meet minimum targets at the smallest possible cost.
119. Farooq needs to run a local deposit campaign using radio spots X, costing four thousand rupees each, and digital ads Y, costing five thousand rupees each.
120. He wants to minimise total cost C equals four X plus five Y, in thousand rupees.
121. Kalpana sets two strict minimum floors.
122. First, local reach: two X plus Y must be at least twenty, so greater than or equal to twenty.
123. Second, walk-in leads: X plus three Y must be at least twenty five, so greater than or equal to twenty five.
124. And both X and Y are zero or more.
125. Notice the sign change: minimum requirements use greater than or equal to.
126. Let us find the intercepts of both lines.
127. For two X plus Y equals twenty: put Y as zero to get X equals ten; put X as zero to get Y equals twenty.
128. For X plus three Y equals twenty five: put Y as zero to get X equals twenty five; put X as zero and divide twenty five by three to get eight point three three.
129. Now test the origin zero comma zero.
130. Zero is not greater than or equal to twenty, and zero is not greater than or equal to twenty five.
131. So we shade away from the origin, upward and to the right.
132. Follow the bottom edge of this open shaded region.
133. It has three corners: on the Y axis, zero comma twenty, because zero comma eight point three three fails the reach floor; on the X axis, twenty five comma zero, because ten comma zero fails the leads floor; and in the middle, where the two lines cross.
134. Let us solve the intersection of two X plus Y equals twenty and X plus three Y equals twenty five.
135. Multiply the second equation by two: two X plus six Y equals fifty.
136. Subtract line one, two X plus Y equals twenty, from two X plus six Y equals fifty.
137. Two X cancels, six Y minus Y leaves five Y, and fifty minus twenty leaves thirty.
138. Divide thirty by five: Y equals six digital ads.
139. Plug Y equals six into two X plus Y equals twenty: twenty minus six is fourteen; fourteen divided by two gives X equals seven radio spots.
140. Check line two: seven plus three times six is seven plus eighteen, which equals twenty five: right on the floor.
141. Now evaluate total cost C equals four X plus five Y at all three corners, looking for the smallest number.
142. At zero comma twenty: five times twenty equals one hundred thousand rupees.
143. At twenty five comma zero: four times twenty five also equals one hundred thousand rupees.
144. At seven comma six: press four times seven to get twenty eight.
145. Press five times six to get thirty.
146. Add twenty eight plus thirty, equals fifty eight thousand rupees.
147. Seven radio spots and six digital ads, saving Farooq forty two thousand rupees compared to using only radio or only digital ads.
148. The graph can also end in three other ways, and theory questions ask their names.
149. Result one: many answers, called multiple optimal solutions.
150. This happens when your same-profit or same-cost line runs parallel to a fully used limit wall, so two neighbouring corners tie for the best value, and every mix along the edge between them is equally optimal.
151. Result two: no answer, called an infeasible problem.
152. This happens when the shaded constraint regions do not overlap at all, leaving an empty feasible region because two rules contradict each other.
153. Result three: no limit, called an unbounded solution.
154. This happens when the feasible region opens outward forever in the direction of higher profit, so Z can grow without limit: which in real banking always signals a missing resource cap or a formulation mistake.
155. Keep two quick limits of the graph method in mind too.
156. First, a flat graph has only two axes, X and Y, so whenever a bank has three or more loan products, the graphical method cannot be used and you must switch to the simplex method, which we will learn in our very next class.
157. Second, before our practice case, past exams also ask about one special linear programming problem called the assignment problem: matching an equal number of officers to jobs, one officer per job, in a square cost table to keep total cost or time as low as possible, using the Hungarian method.
158. Let us do a small one.
159. Three officers and three jobs.
160. Alka's table shows the hours.
161. Officer one: nine, two, seven.
162. Officer two: six, four, three.
163. Officer three: five, eight, one.
164. Step one, go row by row.
165. In each row, find the smallest number and take it away from the whole row.
166. Row one drops by two.
167. Row two drops by three.
168. Row three drops by one.
169. Now every row has a zero.
170. Step two, do the same column by column.
171. Only the first column has no zero.
172. Its smallest number now is three.
173. Subtract three from each entry there, and four, zero and one are left.
174. Now see where the zeros stand.
175. Officer one has a zero at job two.
176. Officer two has zeros at jobs one and three.
177. Officer three has a zero at job three.
178. Step three, cover all the zeros with as few straight lines as you can.
179. If the number of lines equals the number of officers, you can assign.
180. Here it takes three lines for three officers.
181. So who gets which job?
182. Choose zeros, one in each row, and one in each column.
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 183. ***
183. Officer one takes job two, officer two takes job one, and officer three takes job three.
184. Now go back to the first table for the hours: two, six and one.
185. Nine hours in all.
186. And if the lines are fewer than the officers?
187. Take the smallest number that no line covers.
188. Subtract that smallest uncovered number from every uncovered cell, and add it wherever two lines cross.
189. Leave cells on a single line unchanged, and draw the lines again.
190. Three exam rules on this from past papers: first, the table must be square, so if the numbers are unequal, add a dummy row or column of zeros.
191. Each officer gets only one job.
192. And if the table shows profits, subtract every number from the largest one first, then do the same steps.
193. That wraps up our graphical method and the assignment problem: now let us test all of our linear programming steps at a new bank with five exam-style questions.
194. Welcome to Kshipra Bank in Ujjain.
195. Branch manager Devendra, credit officer Meenakshi, and audit officer Harsh are planning next week's mix of gold loan batches X, earning sixty thousand rupees per batch, and vehicle loan batches Y, earning forty five thousand rupees per batch.
196. Meenakshi has two strict weekly hour limits.
197. Valuation desk hours allow at most one hundred twenty hours: three hours per gold batch plus two hours per vehicle batch.
198. Legal desk hours allow at most eighty hours: one hour per gold batch plus two hours per vehicle batch.
199. Both X and Y must be zero or more.
200. Question one: write both constraint inequalities and find the X intercept and Y intercept of the valuation line three X plus two Y equals one hundred twenty.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 201. ***
201. Let us check question one.
202. The two constraints are three X plus two Y less than or equal to one hundred twenty, and X plus two Y less than or equal to eighty.
203. For the valuation line, put Y as zero: one hundred twenty divided by three gives X intercept forty.
204. Put X as zero: one hundred twenty divided by two gives Y intercept sixty.
205. Question two: find the corner point where the valuation line three X plus two Y equals one hundred twenty crosses the legal line X plus two Y equals eighty.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 206. ***
206. Subtract the legal line straight from the valuation line because both already have two Y.
207. Three X minus X leaves two X; one hundred twenty minus eighty leaves forty.
208. Divide forty by two: X equals twenty gold loan batches.
209. Plug X equals twenty into X plus two Y equals eighty: eighty minus twenty is sixty; sixty divided by two gives Y equals thirty vehicle loan batches.
210. Double check in the valuation line: three times twenty is sixty, plus two times thirty which is sixty, equals one hundred twenty.
211. Question three: compute total contribution Z equals sixty X plus forty five Y at all feasible corners, zero comma zero, forty comma zero, twenty comma thirty, and zero comma forty, and tell Devendra the highest earning mix.
   *** PAUSE of 35 seconds: the student works. The answer may not be on the board before sentence 212. ***
212. Let us check every corner.
213. Zero comma zero earns zero.
214. Forty comma zero earns sixty times forty, which is two thousand four hundred thousand, or twenty four lakh rupees.
215. Zero comma forty earns forty five times forty, which is one thousand eight hundred thousand, or eighteen lakh rupees.
216. At twenty comma thirty: press sixty times twenty to get one thousand two hundred.
217. Press forty five times thirty to get one thousand three hundred fifty.
218. Add one thousand two hundred plus one thousand three hundred fifty to get two thousand five hundred fifty: in thousand rupees, that is twenty five point five lakh rupees.
219. So twenty gold loan batches and thirty vehicle loan batches earn the maximum twenty five point five lakh rupees.
220. Question four: Harsh wants thirty gold batches and twenty vehicle batches: with valuation capped at three X plus two Y up to one hundred twenty and legal capped at X plus two Y up to eighty, is that mix inside the shaded region?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 221. ***
221. No.
222. The legal desk could do it: thirty plus forty is seventy hours.
223. But the valuation desk needs three times thirty, plus two times twenty: one hundred thirty hours, and it has one hundred twenty.
224. A mix must pass every limit, not only one.
225. Question five, the final twist: suppose vehicle loan contribution drops from forty five thousand to forty thousand rupees, so the objective becomes Z equals sixty X plus forty Y.
226. Compute Z at forty comma zero and at twenty comma thirty, and name the special graphical result that appears.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 227. ***
227. At forty comma zero: sixty times forty equals two thousand four hundred.
228. At twenty comma thirty: sixty times twenty is one thousand two hundred, plus forty times thirty which is one thousand two hundred, also equals two thousand four hundred.
229. Because the objective line sixty X plus forty Y now has the same slope as the valuation wall, the one that is fully used, three X plus two Y equals one hundred twenty, both corners tie at twenty four lakh rupees.
230. That is multiple optimal solutions: every mix on the line segment between twenty comma thirty and forty comma zero earns the same twenty four lakh rupees.
231. Homework, for the simplex method.
232. Devendra makes ten gold batches and thirty vehicle batches.
233. His legal desk had eighty hours: one hour for a gold batch, two for a vehicle batch.
234. How many legal hours stay unused?
235. Keep the number: next time those unused hours get a name, and a column of their own.
236. Walk to the corners first, always.
