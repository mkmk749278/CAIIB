# Boards for the class video ABM_A12

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A12/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 187 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Dheeraj closes last class's Poisson homework.
2. With a variance of sixteen, the mean is also sixteen, because the two are equal, and the standard deviation is the square root of sixteen, which is four.
3. Just as he slides that register aside, a fresh message from Regional Credit Head Kalpana lands on Branch Manager Alka's desk.
4. Kalpana writes that personal loans across the region take eighteen days on average to clear, with a standard deviation of four days, following a smooth normal curve.
5. She wants two numbers from Alka before the afternoon review: what share of files pass the bank's twenty-four-day promise, and which day marks the slowest five per cent of loans?
6. One curve answers both of Kalpana's questions.
7. It looks like a bell.
8. We'll turn any figure into a z-score, read tails and slices from the table, and then walk backwards, from a percentage to the exact day.
9. Farooq pulls out last quarter's dispatch register and notices something right away: most personal loans cluster near eighteen days, fewer finish in twelve or twenty-four days, and almost none take under six or over thirty days.
10. When a measured quantity like loan processing time bunches around its average and tapers off smoothly and evenly on both sides, it forms the normal distribution: a smooth, symmetric, bell-shaped continuous curve.
11. This has come up in past exams as a straight recognition question: the normal curve is bell-shaped, and because turnaround time can take fractional days like eighteen point four days, it is a continuous probability distribution, never a discrete one.
12. Picture the peak right in the middle: because both halves are mirror images, the mean, the median, and the mode all sit at that one centre point of eighteen days.
13. The total area under the entire bell curve equals one, or one hundred per cent, split into zero point five zero on the left of the mean and zero point five zero on the right.
14. Both tails stretch out on either side getting closer and closer to the bottom line without ever touching it, and two numbers alone fix the entire curve: the mean, written with the Greek letter mu, which sets the centre, and the standard deviation, written with sigma, which sets the width.
15. Before opening any table, Dheeraj tells Alka there is a quick mental ruler built right into every normal bell, known as the empirical rule, built around one, two, and three steps of standard deviation from the centre.
16. Take one standard deviation on each side of the mean: for Lucknow, eighteen minus four is fourteen days, and eighteen plus four is twenty-two days.
17. Inside that plus-or-minus one standard deviation band sit sixty-eight point two six per cent of all observations: roughly sixty-eight per cent.
18. Now step out two standard deviations on each side: two times four is eight, so eighteen minus eight is ten days, and eighteen plus eight is twenty-six days.
19. Inside plus-or-minus two standard deviations sit ninety-five point four four per cent of all files: roughly ninety-five per cent, and on exam day often rounded to ninety-five point five per cent.
20. Step out three standard deviations on each side: three times four is twelve, so eighteen minus twelve is six days, and eighteen plus twelve is thirty days, holding ninety-nine point seven three per cent: almost every file the branch touches.
21. Right here is a subtle number that catches many officers off guard: plus-or-minus two standard deviations holds ninety-five point four four per cent, not ninety-five point zero zero per cent.
22. If a question asks for the exact middle ninety-five per cent, you step out one point nine six standard deviations on each side, not two, and for an exact ninety-nine per cent, you step out two point five eight standard deviations.
23. And for the exact middle ninety per cent, you step out one point six four five standard deviations on each side.
24. Keep all three exact pairs together: ninety per cent uses one point six four five, ninety-five per cent uses one point nine six, and ninety-nine per cent uses two point five eight.
25. Now let us find that middle ninety-five per cent band on Lucknow's desk.
26. Press one point nine six times four to get seven point eight four; then eighteen minus seven point eight four is ten point one six days, and eighteen plus seven point eight four is twenty-five point eight four days.
27. Remember the three bands, sixty-eight, ninety-five, and ninety-nine point seven, and use one point nine six for an exact ninety-five.
28. Your turn for a quick check on the bands: suppose a branch's account-opening time follows a normal curve with a mean of twenty minutes and a standard deviation of three minutes.
29. Between which two minute marks do ninety-five point four four per cent of accounts fall?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 30. ***
30. Ninety-five point four four per cent is the plus-or-minus two standard deviation band: two times three is six, so twenty minus six is fourteen minutes, and twenty plus six is twenty-six minutes.
31. Notice why a branch manager cares: Alka now knows at a glance that nearly all regular files clear between six and thirty days, so any file sitting past thirty days is a genuine red flag, not normal daily noise.
32. Now Alka points back to Kalpana's twenty-four-day promise: twenty-four is not one, two, or three whole steps of four days above eighteen: it lands halfway between one and two steps.
33. Because every bank metric has its own unit, days, rupees, or marks, we cannot print a separate table for every branch.
34. Instead, we convert any raw value x into a universal ruler called the z-score, also called the standard normal variate.
35. A z-score simply counts how many standard deviations a value sits above or below the mean, turning any bell into the standard normal curve with mean zero and standard deviation one.
36. The formula is two short operations: take your raw value x, subtract the mean mu, and divide that gap by the standard deviation sigma.
37. Let us press the keys on a basic exam calculator for Alka's twenty-four-day promise, where x is twenty-four, the mean is eighteen, and the standard deviation is four.
38. Press twenty-four, minus, eighteen, equals: the screen shows six.
39. Now press divide, four, equals: the screen shows one point five.
40. That equals key after the subtraction is a good habit.
41. On a phone or scientific calculator, typing it in one line makes eighteen divided by four run first and spoil the answer, so always finish the top line, hit equals, and then divide.
42. What if Farooq picks up a speedy file that cleared in twelve days?
43. Press twelve, minus, eighteen, equals: you get minus six.
44. Press divide, four, equals: you get minus one point five.
45. Do not flinch at that minus sign: minus z means left of average, never below zero chance.
46. A z of minus one point five simply says twelve days sits one and a half standard deviations faster than the eighteen-day average.
47. Your turn with the calculator: suppose a slow file at the same Lucknow desk, mean eighteen days, standard deviation four days, takes twenty-eight days to clear.
48. What is its z-score?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 49. ***
49. Press twenty-eight minus eighteen equals ten, then divide by four equals two point five.
50. That file sits two and a half standard deviations slower than the branch average.
51. For a branch head, a z-score lets Alka compare apples with oranges: a loan at z plus two point five is far more overdue relative to its desk than a cheque-clearing batch at z plus one, even though one is measured in days and the other in hours.
52. With z equals one point five in hand for the twenty-four-day promise, Dheeraj opens the standard normal table.
53. In Indian banking exams, you do not carry a full book of tables: the question itself prints the exact table value you need.
54. Almost every exam table in this paper gives the area from the centre, z equals zero, up to your positive z value.
55. I will read out each exact table value you need for Lucknow's work today, just as the exam prints it.
56. Read the row for z equals one point five zero: the table gives zero point four three three two.
57. One caution about the table itself.
58. Some papers print another kind, which starts from the far left.
59. How do you know which one you have?
60. Look at the row for z equals zero.
61. If it says zero, the table starts from the centre, like ours.
62. If it says zero point five, it starts from the far left.
63. In that second table, one point five zero shows zero point nine three three two.
64. It has already added the left half.
65. So for the upper tail, take it from one, not from half.
66. We stay with our own table, the one from the centre.
67. Now pause before pressing a single key on our centre-to-z table.
68. This is the commonest slip in the whole lesson, and past papers test it again and again.
69. Many officers see zero point four three three two next to one point five zero and write down forty-three point three two per cent as the share of loans breaching twenty-four days.
70. That answer is wrong.
71. Always draw a rough bell curve before any subtraction.
72. Mark eighteen in the middle as z equals zero, and mark twenty-four to the right as z equals plus one point five.
73. The table value zero point four three three two is the middle slice sitting between eighteen days and twenty-four days.
74. Kalpana did not ask for files between eighteen and twenty-four days: she asked for files passing twenty-four days, which is the tiny upper tail to the right of twenty-four.
75. Because the entire right half of the bell from the centre onward equals zero point five zero zero zero, the upper tail is what remains after you take away that centre slice.
76. Press zero point five, minus, zero point four three three two, equals: the screen shows zero point zero six six eight.
77. Multiply by one hundred to read it as a percentage: six point six eight per cent of personal loans pass the twenty-four-day promise.
78. Out of one thousand files in a quarter, press one thousand times zero point zero six six eight equals sixty-six point eight: about sixty-seven files breach the promise.
79. Let us double-check that another way: the full cumulative area to the left of z equals one point five is the left half zero point five zero zero zero plus the centre slice zero point four three three two, which is zero point nine three three two; subtracting from one gives one minus zero point nine three three two equals zero point zero six six eight: the same answer.
80. Now Farooq asks about the lower tail: what share of Lucknow loans finish faster than twelve days, where we found z equals minus one point five?
81. Because the normal bell is a perfect mirror image, the slice from the centre down to minus one point five has the same area as the slice from the centre up to plus one point five: zero point four three three two.
82. And because the entire left half equals zero point five zero zero zero, the lower tail below twelve days is again zero point five minus zero point four three three two, which equals zero point zero six six eight: six point six eight per cent.
83. Notice again: a negative z-score never gives a negative probability.
84. You look up the positive magnitude in the table, sketch the left half, and subtract from zero point five zero zero zero.
85. Your turn to solve a lower-tail sum on your calculator: at the same Lucknow desk, where mean is eighteen days and standard deviation is four days, what share of files clear in fewer than thirteen days?
86. The question gives you the centre-to-z table value for one point two five as zero point three nine four four.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 87. ***
87. First find z: press thirteen minus eighteen equals minus five, divide by four equals minus one point two five.
88. Sketch the left tail below minus one point two five: press zero point five minus zero point three nine four four equals zero point one zero five six, or ten point five six per cent of files.
89. That tells Farooq roughly one in ten borrowers gets a super-fast sanction in under thirteen days: useful proof when a borrower asks how quick a clean digital file can move.
90. Next, Alka asks Dheeraj a practical staffing question: what share of loans finish between fourteen days and twenty-four days?
91. First turn both ends into z-scores.
92. For fourteen days, press fourteen minus eighteen equals minus four, divide by four equals minus one point zero zero; the table gives zero point three four one three.
93. For twenty-four days, we already know z equals plus one point five zero, and the table gives zero point four three three two.
94. Sketch the bell: fourteen sits to the left of the eighteen-day mean, and twenty-four sits to the right.
95. Because the two values straddle the centre on opposite sides of zero, you simply add their two centre slices together.
96. Press zero point three four one three, plus, zero point four three three two, equals zero point seven seven four five: seventy-seven point four five per cent of all loans land in that ten-day window.
97. Now watch what happens when both values sit on the same side of the mean.
98. Alka asks for the share of loans landing in the watch-list zone between twenty days and twenty-four days: both above eighteen.
99. For twenty days, press twenty minus eighteen equals two, divide by four equals plus zero point five zero; the table gives zero point one nine one five.
100. For twenty-four days, z is plus one point five zero with area zero point four three three two.
101. Sketch the bell: the slice from eighteen to twenty-four holds zero point four three three two, and the slice from eighteen to twenty sits inside it holding zero point one nine one five.
102. To leave only the strip between twenty and twenty-four, subtract the smaller area from the larger area.
103. Press zero point four three three two, minus, zero point one nine one five, equals zero point two four one seven: twenty-four point one seven per cent of files sit in that four-day watch-list strip.
104. Quick second check by adding the left half zero point five zero zero zero to each slice: zero point nine three three two minus zero point six nine one five still gives zero point two four one seven.
105. Hold all four area recipes in one line: sketch the bell first: half minus centre for a tail, add across zero, subtract on one side.
106. Your turn for a full two-end sum.
107. This takes more than three calculator presses, so feel free to pause the video if you want an extra moment.
108. At the Lucknow desk, mean eighteen days, standard deviation four days, what share of loans finish between thirteen days and twenty-two days?
109. The table gives zero point three nine four four for one point two five, and zero point three four one three for one point zero zero.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 110. ***
110. First, for thirteen days: thirteen minus eighteen equals minus five, divide by four equals minus one point two five, giving area zero point three nine four four.
111. Second, for twenty-two days: twenty-two minus eighteen equals four, divide by four equals plus one point zero zero, giving area zero point three four one three.
112. Because thirteen is below eighteen and twenty-two is above eighteen, they sit on opposite sides of the mean: so add them: press zero point three nine four four plus zero point three four one three equals zero point seven three five seven, or seventy-three point five seven per cent of files.
113. That tells Alka nearly three out of every four loans clear cleanly inside the thirteen-to-twenty-two-day band, which helps her plan weekly sanction-letter dispatches.
114. Now only Kalpana's second question remains: which exact day-mark separates the slowest five per cent of personal loans from the rest?
115. Notice the direction has flipped: earlier we knew the day and hunted for a percentage; now we know the percentage, five per cent in the upper tail, and we need the day cut-off x.
116. Draw the bell first.
117. The slowest five per cent sits in the upper right tail with area zero point zero five zero zero.
118. Since the whole right half is zero point five zero zero zero, the centre slice up to our cut-off is zero point five zero zero zero minus zero point zero five zero zero, which equals zero point four five zero zero.
119. Look up zero point four five zero zero in the table, or read the value printed in the exam question, and you get z equals plus one point six four five.
120. This has come up in past exams repeatedly, especially for top five per cent cut-offs and ninety-five per cent one-tailed risk limits.
121. Now reverse the z-score formula: since z counts how many standard deviations you are from the mean, your cut-off x equals the mean mu plus z times sigma.
122. Watch your basic calculator order here.
123. Never type eighteen plus one point six four five times four, because a simple left-to-right calculator will add eighteen and one point six four five first and spoil the sum.
124. Instead, multiply z by the standard deviation first and then add the mean: press one point six four five times four and hit equals to see six point five eight, then press plus eighteen and hit equals to get twenty-four point five eight days.
125. Let us verify by plugging twenty-four point five eight back into the forward z formula: twenty-four point five eight minus eighteen equals six point five eight, divided by four equals one point six four five: confirmed.
126. Keep the keystroke order simple: multiply z by spread first, then add to the mean.
127. Alka now has both numbers for Kalpana: six point six eight per cent of loans pass the twenty-four-day promise, and twenty-four point five eight days is the exact line where the slowest five per cent begin: so any file crossing day twenty-five gets automatic regional escalation.
128. Your turn to work backwards on your calculator: flip the question to the fastest five per cent of Lucknow loans: the bottom five per cent cut-off in the lower tail, where z is minus one point six four five.
129. With mean eighteen days and standard deviation four days, below which day-mark do the fastest five per cent finish?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 130. ***
130. Multiply first: press one point six four five times four equals six point five eight.
131. Because the cut-off is below the mean, subtract it from eighteen: press eighteen minus six point five eight equals eleven point four two days.
132. Any loan cleared under eleven point four two days sits in Lucknow's fastest five per cent: the best-practice files Farooq wants to study to speed up the rest of the desk.
133. Let us step away from Lucknow and test every piece on a fresh five-question case study: a five-mark block of the kind officers meet on exam day for the normal curve.
134. At Vamsadhara Bank's Visakhapatnam main ATM, daily cash withdrawals follow a normal distribution with a mean of twelve lakh rupees and a standard deviation of two point five lakh rupees.
135. Cash Officer Murali tracks two hundred operating days, Branch Head Aruna wants stockout risk controlled, and Operations Auditor Venkatesh checks the numbers.
136. The question prints three centre-to-z table values: zero point two eight eight one for z equals zero point eight zero, zero point three eight four nine for z equals one point two zero, and zero point four five zero zero for z equals one point six four five.
137. Question one: Murali loads fifteen lakh rupees into the ATM for the day.
138. With mean twelve lakh, standard deviation two point five lakh, and table value zero point three eight four nine for one point two zero, what is the probability that daily withdrawals exceed fifteen lakh rupees and the machine runs dry?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 139. ***
139. Press fifteen minus twelve equals three, divide by two point five equals plus one point two zero.
140. Sketch the upper tail above fifteen lakh: press zero point five minus zero point three eight four nine equals zero point one one five one, or eleven point five one per cent.
141. A common mistake is stopping at zero point three eight four nine, or thirty-eight point four nine per cent, that is the centre slice from twelve lakh to fifteen lakh, not the stockout tail above fifteen lakh.
142. Question two: over two hundred operating days, on about how many days do withdrawals sit between ten lakh rupees and the twelve-lakh average?
143. Use mean twelve lakh, standard deviation two point five lakh, and table value zero point two eight eight one for zero point eight zero.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 144. ***
144. Press ten minus twelve equals minus two, divide by two point five equals minus zero point eight zero.
145. Now picture the bell: the window asked is from ten lakh right up to the twelve-lakh mean: that window I-S the centre-to-z slice itself, zero point two eight eight one, with no subtraction from zero point five.
146. Press two hundred times zero point two eight eight one equals fifty-seven point six two: about fifty-eight days out of two hundred.
147. Many pick forty-two days by subtracting zero point two eight eight one from zero point five to get zero point two one one nine: that gives days below ten lakh, not days between ten lakh and twelve lakh.
148. Question three: what share of days see withdrawals between fourteen lakh rupees and fifteen lakh rupees?
149. Remember mean is twelve lakh, standard deviation is two point five lakh, table area for zero point eight zero is zero point two eight eight one, and for one point two zero is zero point three eight four nine.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 150. ***
150. For fourteen lakh, press fourteen minus twelve equals two, divide by two point five equals plus zero point eight zero, giving area zero point two eight eight one.
151. For fifteen lakh, we know z is plus one point two zero with area zero point three eight four nine.
152. Both lie above twelve lakh on the same side of the mean, so subtract: zero point three eight four nine minus zero point two eight eight one equals zero point zero nine six eight, or nine point six eight per cent.
153. Do not mix it up with adding the two areas to get sixty-seven point three zero per cent: adding works only when one value lies below the mean and the other lies above it.
154. Question four: Branch Head Aruna tells Murali to load enough cash so stockout risk stays at or below five per cent.
155. Using mean twelve lakh, standard deviation two point five lakh, and one-tailed five per cent z of one point six four five, how many lakh rupees must Murali load?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 156. ***
156. Multiply first: press one point six four five times two point five equals four point one one two five.
157. Then press plus twelve equals sixteen point one one two five lakh rupees: about sixteen lakh eleven thousand two hundred fifty rupees.
158. Watch out for using one point nine six here: that gives sixteen point nine zero lakh, which leaves only two point five per cent in the upper tail rather than five per cent, because one point nine six splits five per cent across both tails.
159. Question five: Auditor Venkatesh asks Murali for the exact probability that withdrawals tomorrow equal precisely fourteen point zero zero lakh rupees down to the last paisa.
160. What is the right answer?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 161. ***
161. Zero.
162. Because the normal distribution is continuous, a single exact point has zero width and therefore zero probability: only an interval between two points carries a positive area.
163. Another common slip is plugging fourteen into the z-table and answering zero point two eight eight one: that is the area across the entire interval from twelve lakh to fourteen lakh, never the probability of hitting fourteen lakh on the dot.
164. Before we close, six quick questions, in the style of past papers.
165. Question one: for the standard normal distribution, what are its exact mean and its exact standard deviation?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 166. ***
166. Mean zero and standard deviation one.
167. Question two: which pair of z-values captures exactly ninety-five per cent of the middle area, and which pair captures ninety-nine per cent?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 168. ***
168. Plus and minus one point nine six for ninety-five per cent, and plus and minus two point five eight for ninety-nine per cent.
169. Question three: a population mean is fifty, a sample mean is fifty-three, and the standard error, which works just like the standard deviation here, is two.
170. Using the same standardisation idea, what is the z-value?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 171. ***
171. Press fifty-three minus fifty equals three, divided by two equals one point five.
172. This has come up in past exams as a bridge straight into sampling and confidence intervals.
173. Question four: a clearing cell checks four hundred cheques where half are local, so the count of cheques, n, is four hundred and the local-cheque chance, p, is zero point five.
174. When you use a normal bell to approximate that binomial count, what mean and standard deviation do you feed into the curve using last class's binomial formulas?
   *** PAUSE of 22 seconds: the student works. The answer may not be on the board before sentence 175. ***
175. Mean is n times p: four hundred times zero point five equals two hundred.
176. From our binomial formula, variance is n times p times one minus p, so two hundred times zero point five equals one hundred, and pressing the square root key gives a standard deviation of ten.
177. Question five: if a borrower's score produces a z-value of minus two, can the probability of scoring below that mark ever be negative?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 178. ***
178. Never, probability always stays between zero and one.
179. Minus two simply tells you the value sits two standard deviations to the left of the mean.
180. Question six: why do the mean, the median, and the mode always coincide on a normal distribution?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 181. ***
181. Because the normal bell is perfectly symmetric around its single central peak, so half the area lies on each side and the highest point sits right at the mean.
182. Four ideas carried the day.
183. Try them yourself first.
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 184. ***
184. Here are those four core ideas together: the bell curve and its three bands; turning any figure into a z-score; sketching before you read a centre-to-z table; and working backwards by multiplying z by spread before adding the mean.
185. Try this small homework on your own desk before we meet again: if exam scores follow a normal distribution with a mean of sixty and a standard deviation of ten, what z-score corresponds to a score of seventy-five, and what percentage of candidates fall between fifty and seventy?
186. Sketch before you subtract.
187. Next time, this same bell tells a bank how much it can lose on a bad day.
