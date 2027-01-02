# Boards for the class video ABM_A22b

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A22b/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 211 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Last time we left some hours lying idle on a legal desk in Ujjain.
2. Let us count them.
3. Ten gold batches take ten hours, thirty vehicle batches take sixty.
4. Seventy used out of eighty, so ten legal hours stay unused.
5. Those ten idle hours now get a name: slack.
6. Add the slack to the hours used, and at most eighty becomes exactly eighty.
7. On that one small step the whole simplex method stands.
8. And unlike our flat graph, it works for four products as well as for two.
9. A recent paper gave a whole five mark case on it: the slack, the column that enters, the row that leaves, the final profit.
10. We take the table calmly, one row and one column at a time.
11. And we take it on numbers you know.
12. Branch manager Alka, credit officer Dheeraj, and operations officer Farooq are solving the same Lucknow loan mix from our last class, so you can watch each table hop cleanly from one corner of the graph to the next.
13. Remember the numbers: housing loans X earn fifty thousand rupees each, MSME loans Y earn forty thousand rupees each, credit officer hours are capped at one hundred, and audit hours are capped at one hundred ten.
14. Step one is standard form: turn every less than or equal to constraint into an exact equation by adding a slack variable.
15. For credit hours, write two X plus Y plus S one equals one hundred.
16. Here S one is simply the unused credit officer hours sitting idle.
17. For audit hours, write X plus two Y plus S two equals one hundred ten.
18. Here S two is the unused audit hours sitting idle.
19. One question here: how much profit does a slack variable earn in the objective function Z?
20. Zero rupees.
21. Idle hours earn nothing, so Z equals fifty X plus forty Y plus zero S one plus zero S two.
22. One quick contrast for theory questions.
23. Less than or equal to adds a slack variable, for unused hours.
24. Greater than or equal to does two things.
25. It subtracts a surplus variable, for the extra above a floor, and it adds an artificial variable, a placeholder.
26. And an exact equals only adds an artificial variable.
27. That artificial variable is only a helper.
28. It must not stay in the answer.
29. So in a profit problem we give it a huge loss, minus M, and in a cost problem a huge cost, plus M.
30. The table then pushes it out by itself.
31. This is called the Big M method.
32. Step two is setting up the first table.
33. Where does simplex always start?
34. Right at the origin corner, where Alka sanctions zero housing loans and zero MSME loans.
35. When X is zero and Y is zero, all one hundred credit hours sit in S one, all one hundred ten audit hours sit in S two, and total profit Z is zero.
36. So S one and S two are our starting basic variables, the ones active in the plan now, which we call the basis.
37. Now look at the bottom net evaluation row.
38. Before we pick which loan enters the mix, let us clear up the two sign habits that confuse officers across different textbooks and exam papers.
39. Habit one is Z minus C: here, a negative number means profit still has room to rise, so you pick the most negative column to enter, and you stop when every entry is zero or positive.
40. Habit two is C minus Z: here, the signs are simply flipped, so you pick the largest positive column to enter, and you stop when every entry is zero or negative.
41. Check the sign of the bottom row in your exam table to spot which habit the paper uses.
42. In our Lucknow table, we will use Z minus C.
43. Here C is what one unit of a column earns.
44. Z is what we give up to bring that unit in.
45. At the start only idle hours are in the plan, and they earn nothing, so Z is zero everywhere.
46. Z minus C is then minus fifty under X, minus forty under Y, zero under S one, and zero under S two.
47. Step three: which column enters the basis?
48. Under Z minus C, look for the most negative number.
49. Minus fifty beats minus forty, so X, housing loans, enters the basis.
50. We call the X column the pivot column.
51. Step four: which row leaves the basis?
52. We run the minimum positive ratio test, dividing each row's right hand side by its positive entry in the pivot column.
53. For row S one, divide one hundred by two on your calculator: that gives fifty.
54. For row S two, divide one hundred ten by one: that gives one hundred ten.
55. Why do we pick the smaller ratio, fifty?
56. Because credit hours run out at fifty housing loans, long before audit hours run out at one hundred ten.
57. So S one leaves the basis, and the number two sitting at the crossing of column X and row S one is our pivot element.
58. One warning: in the minimum ratio test, never divide by zero and never divide by a negative number.
59. Ignore any row whose pivot column entry is zero or negative.
60. And if every single entry in the entering column is zero or negative, the solution is unbounded.
61. Your turn for a quick ratio test.
62. Suppose an entering column has three rows: row S one has entry four and right hand side eighty; row S two has entry minus two and right hand side sixty; row S three has entry three and right hand side ninety.
63. Which row leaves, and what is the minimum ratio?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 64. ***
64. Let us check together.
65. First, skip row S two completely because minus two is negative.
66. The trap is dividing sixty by minus two and picking a negative ratio as the smallest.
67. Now test the two positive rows.
68. Row S one: eighty divided by four equals twenty.
69. Row S three: ninety divided by three equals thirty.
70. The smaller positive ratio is twenty, so row S one leaves the basis.
71. Now back to Alka's Lucknow table for step five: building the new pivot row and clearing the other row.
72. Never stare at the whole table: work one row at a time.
73. First, replace row S one with our new X row by dividing every single number in old row S one by the pivot element two.
74. Under X, two divided by two is one.
75. Under Y, one divided by two is zero point five.
76. Under S one, zero point five again.
77. Under S two, zero stays zero.
78. And on the right hand side, one hundred divided by two is fifty.
79. Next, update row S two so its entry in the X column becomes zero.
80. The rule is simple: new row equals old row minus its pivot column number times the new pivot row.
81. Old row S two has one in the X column, so we simply subtract one times our new X row from old row S two, cell by cell.
82. One minus one is zero.
83. Two minus zero point five is one point five.
84. Zero minus zero point five is minus zero point five.
85. One minus zero is one.
86. And right hand side one hundred ten minus fifty equals sixty.
87. Pause and see where we just landed.
88. We are at X equals fifty, Y equals zero, and profit Z equals fifty times fifty, which is two thousand five hundred: and since Z is in thousand rupees, that is twenty five lakh rupees, the exact second corner of our graphical lesson.
89. Now let us recompute the bottom Z minus C row for Table one.
90. Our basic profit coefficients are now fifty for X and zero for S two.
91. Check the Y column: fifty times zero point five equals twenty five, plus zero times one point five equals zero, so Z for Y is twenty five.
92. Subtract C for Y, which is forty: twenty five minus forty equals minus fifteen.
93. Check the S one column: fifty times zero point five equals twenty five, minus zero equals plus twenty five.
94. Under X it is zero, and under S two it is zero.
95. Can we stop?
96. No, because column Y still shows minus fifteen.
97. That means every MSME loan we bring in still adds fifteen thousand rupees of net extra profit after freeing up credit hours.
98. So Y enters.
99. Run the ratio test on column Y and the right hand side.
100. Row X: fifty divided by zero point five equals one hundred.
101. Row S two: sixty divided by one point five equals forty.
102. Forty is smaller than one hundred, so row S two leaves the basis, and one point five is our new pivot element.
103. Build the new Y row by dividing every entry of row S two by one point five.
104. Under X, zero stays zero.
105. Under Y, one point five becomes one.
106. Under S one, minus zero point five becomes minus one third.
107. Under S two, one becomes two thirds.
108. And on the right hand side, sixty becomes forty.
109. Now update row X: subtract zero point five times the new Y row from old row X.
110. The right hand side: fifty minus half of forty, thirty.
111. Under S one, the new Y row has minus one third, and subtracting a minus means adding.
112. Zero point five is one half.
113. Half of one third is one sixth.
114. And one half plus one sixth is two thirds.
115. Under S two: zero minus half of two thirds, which is minus one third.
116. Now check the final bottom row Z minus C with basic profits fifty for X and forty for Y.
117. Under X and Y we get zero and zero.
118. Under S one, multiply each row's profit by its fraction and add: fifty times two thirds is one hundred thirds, and forty times minus one third is minus forty thirds; together that leaves sixty thirds, which simplifies cleanly to plus twenty.
119. Under S two: fifty times minus one third is minus fifty thirds, plus forty times two thirds is eighty thirds, giving thirty thirds, which equals plus ten.
120. Look at the entire bottom row: zero, zero, plus twenty, plus ten.
121. Not a single negative number remains.
122. That is the end test: we have reached the optimal table.
123. Read Alka's final answer straight off the right hand side: X equals thirty housing loans, Y equals forty MSME loans, and both S one and S two are zero.
124. Now the total profit Z.
125. Fifty times thirty is one thousand five hundred.
126. Forty times forty is one thousand six hundred.
127. Together that is three thousand one hundred.
128. We count in thousand rupees, so that is thirty one lakh, matching our graph to the exact rupee.
129. And that last row tells Alka one thing more.
130. Look at plus twenty under S one and plus ten under S two.
131. Those two numbers are the shadow prices.
132. What does a shadow price of twenty under S one tell Alka?
133. If she arranges one extra credit officer hour next week, branch profit jumps by twenty thousand rupees.
134. And one extra audit hour is worth ten thousand rupees.
135. Check it on your calculator: twenty times one hundred credit hours is two thousand, ten times one hundred ten audit hours is one thousand one hundred, and two thousand plus one thousand one hundred equals exactly three thousand one hundred.
136. Every rupee of profit is accounted for by the value of the hours.
137. This cross-check has a name, duality.
138. Every problem has a partner problem, called the dual.
139. If the first one looks for the most profit, the partner looks for the least cost.
140. Each of our hour limits gets a shadow-price variable in the partner problem, and our profit figures become its limits.
141. And both give the same final figure.
142. Now your turn to practice the two remaining table skills: first, computing one new row, and second, reading a finished table.
143. Jot down these two rows carefully as I read them.
144. The columns are X one and X two, then S one and S two, then the right hand side.
145. Our new pivot row for X one reads one and zero point five.
146. Then zero point two five and zero.
147. And at the end twenty.
148. The old row S two reads three and five.
149. Then zero and one.
150. And at the end ninety.
151. Compute the new S two row, and pause the video if you want a little extra time.
   *** PAUSE of 32 seconds: the student works. The answer may not be on the board before sentence 152. ***
152. Let us check each cell calmly.
153. Multiply the new pivot row by three first: three, one point five, zero point seven five, zero, and sixty.
154. Now subtract from old row S two: three minus three is zero; five minus one point five is three point five; zero minus zero point seven five is minus zero point seven five; one minus zero is one; and ninety minus sixty is thirty.
155. Let us verify the right hand side: three times twenty is sixty, ninety minus sixty is thirty.
156. Clean.
157. Now try reading a finished final table, and pause the video if you need a moment.
158. Basic variable X one equals twenty five earning forty thousand each, and X two equals fifteen earning thirty thousand each.
159. The bottom Z minus C row shows zero under X one and X two, plus fifteen under S one, and plus eight under S two.
160. Is this table optimal, what is total profit Z, and what is one extra hour of resource one worth?
   *** PAUSE of 30 seconds: the student works. The answer may not be on the board before sentence 161. ***
161. Let us check.
162. First, every Z minus C entry is zero or positive so the table is optimal.
163. Second, press forty times twenty five to get one thousand and thirty times fifteen to get four hundred fifty; add them to get one thousand four hundred fifty: in thousand rupees, that is fourteen point five lakh rupees.
164. Third, the shadow price under S one is fifteen: so one extra hour of resource one is worth fifteen thousand rupees.
165. Before we go to a full bank case, one more thing about a finished table.
166. It can carry a special message, and past exams test three of them.
167. One.
168. An artificial variable is still in the basis, with a value above zero.
169. Then the limits fight each other.
170. There is no feasible answer, and the problem is called infeasible.
171. Two.
172. A variable outside the basis shows zero in the last row.
173. Then another plan gives the same profit.
174. We have more than one best answer, or multiple optimal solutions.
175. Three.
176. A variable is in the basis, but its value is zero.
177. This is called degeneracy.
178. It comes when two rows tie in the ratio test.
179. That covers every simplex rule and special table message: now let us test them step by step at a new bank with five exam-style questions.
180. This is Nagavali Bank in Srikakulam.
181. Branch manager Srinivas, credit officer Kavitha, and audit officer Ramesh are allocating weekly hours between crop loan batches X one, earning sixty thousand rupees each, and farm equipment loan batches X two, earning forty four thousand rupees each.
182. Field inspection hours are capped at eighty: four X one plus two X two less than or equal to eighty.
183. Credit appraisal hours are capped at ninety: three X one plus five X two less than or equal to ninety.
184. Both X one and X two are zero or more.
185. Question one: write both constraints in standard simplex form using slack variables S one and S two, and state their coefficients in the objective function Z.
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 186. ***
186. Let us check question one.
187. Four X one plus two X two plus S one equals eighty, and three X one plus five X two plus S two equals ninety.
188. Both S one and S two carry coefficient zero in Z because unused hours earn nothing.
189. Question two: in the initial table at the origin, the Z minus C row shows minus sixty under X one, minus forty four under X two, zero under S one, and zero under S two.
190. Which variable enters the basis?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 191. ***
191. Minus sixty is the most negative entry in Z minus C, so X one, crop loan batches, enters the basis.
192. Question three: in the entering X one column, row S one has entry four with right hand side eighty, and row S two has entry three with right hand side ninety.
193. Compute both ratios, name the departing variable, and identify the pivot element.
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 194. ***
194. Divide eighty by four to get twenty for row S one.
195. Divide ninety by three to get thirty for row S two.
196. Since twenty is smaller than thirty, row S one departs the basis, and the pivot element is four.
197. Question four: pivoting on four, with old right hand sides eighty and ninety, entry three in row S two, and sixty thousand profit per crop batch, find the new right hand side of row X one, the new right hand side of row S two, and total profit Z after iteration one.
   *** PAUSE of 35 seconds: the student works. The answer may not be on the board before sentence 198. ***
198. First, new X one right hand side: eighty divided by pivot four equals twenty.
199. Second, new S two right hand side: old ninety minus three times twenty, which is ninety minus sixty, equals thirty.
200. Third, total profit Z: sixty times twenty equals one thousand two hundred: in thousand rupees, that is twelve lakh rupees.
201. Twelve lakh after one step, and the table can still improve.
202. Question five, the final step: suppose a later table reaches Z minus C equal to zero under X one, zero under X two, plus twelve under S one, and plus four under S two.
203. Is this table optimal, and what do plus twelve and plus four tell Srinivas about hiring extra staff hours?
   *** PAUSE of 16 seconds: the student works. The answer may not be on the board before sentence 204. ***
204. Every Z minus C value is zero or positive, so the table is optimal.
205. Plus twelve under S one means one extra field inspection hour adds twelve thousand rupees; plus four under S two means one extra appraisal hour adds four thousand.
206. So if Srinivas can add hours at only one desk, he adds them at inspection.
207. That closes our linear programming pair.
208. To wrap up today before simulation in our final Module A class, take this quick check home with you.
209. In a simplex maximisation table where the entering column has entries minus two with right hand side forty, and plus five with right hand side one hundred, which row leaves the basis and what is the minimum ratio?
210. Bring the answer along.
211. Next time the numbers stop standing still, and we let chance run the counter for a day.
