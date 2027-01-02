# Boards for the class video ABM_A15

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A15/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 195 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. At Gomti Bank's Lucknow branch, Dheeraj closes last class's notebook with a quick check on the homework: when a sample of twenty-five accounts gives a Standard Error of six lakh rupees, cutting that Standard Error down to two lakh means dividing it by three, so we multiply the sample size by three squared, which is nine.
2. Twenty-five times nine gives two hundred twenty-five accounts, and you can verify it in two seconds: population standard deviation was six times five, or thirty lakh, and thirty divided by the square root of two hundred twenty-five is thirty divided by fifteen, which lands cleanly back on two lakh.
3. Keep your pen and basic calculator beside Lucknow's credit ledger today.
4. Right as Dheeraj shuts that sheet, Branch Manager Alka spreads a printed histogram of the branch's personal-loan book across the table, and it looks nothing like a tidy bell curve.
5. Hundreds of small two-lakh and five-lakh loans crowd the left side, while a long, thin tail of big forty-lakh and sixty-lakh loans stretches far out to the right.
6. Yet Regional Credit Head Kalpana has just asked Alka to pull thirty-six random loans from the regional pool and use the standard normal table to judge whether the sample average looks unusually high.
7. Dheeraj frowns and asks the exact question that opens today's class: the loan book is visibly lopsided, so why may an officer still use the bell curve for the average of thirty-six files?
8. And right behind Dheeraj's question sits a second one from Operations Officer Farooq: what happens when you are not pulling from a huge regional pool at all, but inspecting a big slice of a small hundred-account desk without putting files back?
9. Those two questions are the entire heart of today's lesson: the Central Limit Theorem for sample averages, and the Finite Population Multiplier for small finite populations.
10. We will use six short symbols today.
11. Do not memorise them now.
12. Mu is the true population mean.
13. Sigma is the population standard deviation.
14. SE is the Standard Error.
15. We will meet the remaining three symbols as we go, and every time any symbol comes up, I will say its plain words beside it.
16. Now watch what happens inside Gomti Bank's lopsided personal-loan book when we look at individual loans versus averages of thirty-six loans.
17. Suppose across the whole regional pool of four thousand personal loans, the true average loan is eighteen lakh rupees, and the population standard deviation is twelve lakh rupees, even though the individual loans are heavily skewed to the right.
18. If you pick one single loan at random, that single loan still comes from the lopsided pile; pulling thirty-six loans does not magically smooth out the individual loan sizes sitting in the branch files.
19. What turns smooth is the average of each batch of thirty-six loans: one officer pulls thirty-six files and gets an average of nineteen lakh, another pulls thirty-six files and gets seventeen point five lakh, a third gets eighteen point two lakh, because each batch blends many small loans with an occasional big one.
20. Keep this first simple rule in mind: single loans stay lopsided; only their averages grow a bell.
21. That smoothing has a formal name in statistics: the Central Limit Theorem, or CLT for short.
22. The Central Limit Theorem says that regardless of the shape of the underlying population, right-skewed, left-skewed, flat, or jagged, as long as the sample size small n is large enough, the sampling distribution of the sample mean x-bar will be approximately normal.
23. Its centre is the exact population mean mu, and its spread is the Standard Error, which equals population standard deviation sigma divided by the square root of sample size n.
24. Now hold on, because here is where two famous exam traps sit side by side, and we want both of them crystal clear before you ever touch a question paper.
25. First, what if the population is already normal to begin with: say, standardized branch processing times that already follow a bell curve?
26. Then the sampling distribution of the sample mean x-bar is exact normal for any sample size n, even a tiny sample of five, nine, or twelve.
27. Second, what if the population is non-normal or skewed, like Gomti Bank's lopsided personal-loan book?
28. Then the standard rule for the Central Limit Theorem is a sample size of thirty or more.
29. So the second rule is: normal parent, any size; skewed parent, thirty or more.
30. Hold on to that number, thirty.
31. In past exams, a favourite trick question asks you to spot the incorrect statement about the Central Limit Theorem, and slips in a decoy claiming the normal approximation only starts at sample size fifty.
32. The textbook cut-off is thirty.
33. And watch one more subtle trap from past exams: the average of all possible sample means does equal the population mean mu, yes, but the standard deviation of the sample means does not equal the population standard deviation sigma.
34. The spread of sample means is the Standard Error, sigma divided by the square root of n, which is always smaller than sigma whenever n is greater than one, and shrinks further as sample size grows.
35. Let us do a quick five-second check before we calculate.
36. Suppose a skewed deposit portfolio has population standard deviation twelve lakh, and you take a sample of twenty-five accounts.
37. Does the thirty-or-more CLT rule guarantee an approximate normal distribution for the sample mean?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 38. ***
38. No, because the population is skewed and twenty-five is below thirty.
39. If the population were already normal, twenty-five would work with zero trouble; because it is skewed, you need thirty or more.
40. Now let us put the Central Limit Theorem to work on Dheeraj's actual numbers at Gomti Bank, using our basic exam calculator.
41. Gomti Bank's lopsided personal-loan book has population mean mu equal to eighteen lakh rupees and population standard deviation sigma equal to twelve lakh rupees, drawn from a regional pool of four thousand loans.
42. Dheeraj picks a random sample of thirty-six loans.
43. Notice two checks right away: thirty-six is at least thirty, so CLT lets us use the normal bell curve for the sample mean; and thirty-six out of four thousand is under one per cent, well below the five per cent small-population cut-off we will cover in a moment, so no adjustment is needed.
44. Kalpana asks: what is the probability that Dheeraj's sample average exceeds twenty-one lakh rupees?
45. Assume the exam paper gives you the centre-to-z table area between zero and one point five as zero point four three three two.
46. Step one is always to compute the Standard Error before you touch z.
47. Never divide by raw population standard deviation sigma when the question asks about a sample average.
48. On your basic calculator, press thirty-six and hit the square root key to get six.
49. Now press twelve divided by six equals, and you get two lakh rupees.
50. That is our Standard Error.
51. Step two is the z-score for the sample mean: sample mean x-bar minus population mean mu, divided by the Standard Error.
52. Press twenty-one minus eighteen equals three, then press divided by two equals one point five.
53. Our sample average of twenty-one lakh sits one point five Standard Errors above the mean.
54. Step three is reading the bell curve: the right half of the bell has total area zero point five, and the slice from the centre zero to one point five is zero point four three three two.
55. Since we want the tail strictly above twenty-one lakh, press zero point five minus zero point four three three two equals zero point zero six six eight: that is six point six eight per cent.
56. So even though the branch loan book is skewed, there is only about a six point six eight per cent chance that a random batch of thirty-six loans averages above twenty-one lakh rupees.
57. Your turn now.
58. Keep the same Gomti Bank loan book, mean eighteen lakh rupees, population standard deviation twelve lakh rupees, large regional pool, but now Alka pulls a bigger sample of sixty-four loans.
59. What is the probability that Alka's sample average falls below fifteen lakh rupees?
60. The exam paper gives you the centre-to-z table area from zero to two point zero as zero point four seven seven two.
61. Work out Standard Error, z-score, and the tail probability.
62. Stop the video if you need longer.
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 63. ***
63. Let us check your calculator line by line.
64. First, Standard Error: press sixty-four square root to get eight, then twelve divided by eight equals one point five lakh rupees.
65. Notice how raising the sample size from thirty-six to sixty-four shrank the Standard Error from two lakh down to one point five lakh.
66. Second, the z-score: fifteen minus eighteen equals minus three, divided by one point five equals minus two point zero.
67. That minus sign simply tells us fifteen lakh sits two Standard Errors to the left of the mean.
68. Third, the left tail below minus two point zero: press zero point five minus zero point four seven seven two equals zero point zero two two eight, or two point two eight per cent.
69. If you reached two point two eight per cent, you just nailed the full Central Limit Theorem calculation end to end.
70. One more shape of this question.
71. Not above, not below, but between.
72. Take the same thirty-six loans, with a mean of eighteen lakh and a Standard Error of two lakh.
73. What is the chance that the average falls between sixteen lakh and twenty-one lakh?
74. These two values sit on opposite sides of the mean of eighteen lakh.
75. So find each side alone.
76. Sixteen lakh is one Standard Error below the mean, which gives a table area of zero point three four one three.
77. Twenty-one lakh is one point five Standard Errors above the mean, which gives a table area of zero point four three three two.
78. Now, do we add them or subtract them?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 79. ***
79. Add, because the two slices lie side by side, with the centre between them.
80. Zero point seven seven four five, about seventy-seven per cent.
81. You subtract only when both marks are on the same side of the centre.
82. Now Farooq leans across the desk with his slim corporate folder and raises the second big question of the day.
83. Farooq says: that four-thousand-loan regional pool was practically endless, so pulling thirty-six files barely dented it.
84. But our corporate credit desk has only one hundred accounts in total, and I am pulling twenty-five files without putting any file back.
85. Surely my sample average is more accurate than if I were drawing from an infinite ocean?
86. Farooq's instinct is spot on.
87. When you draw a large chunk of a small finite population without replacement, every file you inspect shrinks the pool of unknown files left behind.
88. Less unknown left behind means your sample average wobbles less around the true branch mean, so the usual infinite-population Standard Error is too big and must be scaled down.
89. The scale-down factor is called the Finite Population Multiplier, or Finite Population Correction, written FPC for short.
90. Look closely at the formula on the board: capital N minus small n, divided by capital N minus one, and then, do not miss this, take the square root of the whole fraction.
91. Let me pause on that square root, because forgetting it is the single most common numerical blunder on exam day.
92. The bare ratio capital N minus small n divided by capital N minus one adjusts the variance; Standard Error is a standard deviation, so you must press the square root key to get the Finite Population Multiplier.
93. Our third rule: root the ratio, shrink the error.
94. Notice also that because small n is at least one, capital N minus small n can never exceed capital N minus one, so the multiplier is always less than or equal to one and always shrinks the Standard Error.
95. Think about the extreme edge case to prove why this makes complete sense: what if you inspect every single account in the branch: a full census where small n equals capital N?
96. Then capital N minus small n is zero, the multiplier becomes zero, and Standard Error becomes zero, because when you measure everyone, there is zero sampling error left.
97. Now here is the gatekeeper rule that saves you from overusing this formula.
98. You apply the Finite Population Multiplier only when two strict keys both turn together.
99. Key one: you must be sampling without replacement from a finite population.
100. If you sample with replacement, putting each file back before the next draw, the pool never shrinks, it behaves like an infinite population, and you do not use the multiplier at all.
101. Key two: your sampling fraction, small n divided by capital N, must be strictly greater than five per cent, or zero point zero five.
102. When you sample five per cent or less of a population, the multiplier sits so close to one, around zero point nine seven five or higher, that textbooks and exams skip it.
103. And the fourth rule: without replacement and over five per cent: both keys must turn.
104. Let us work Farooq's corporate desk sum step by step on a basic calculator, because this exact finite-population structure appears repeatedly in past exams.
105. Gomti Bank's corporate desk has capital N equal to one hundred accounts, with population standard deviation sigma equal to fifteen lakh rupees.
106. Farooq draws small n equal to twenty-five accounts without replacement.
107. Find the Finite Population Multiplier and the finite-population Standard Error.
108. First, turn the two keys: it is without replacement, and twenty-five divided by one hundred is twenty-five per cent, which is far above five per cent.
109. Both keys turn, so we must apply the multiplier.
110. Second, compute the Finite Population Multiplier on your basic calculator without needing any bracket keys.
111. Press one hundred minus twenty-five equals seventy-five.
112. Now press divided by ninety-nine equals, because capital N minus one is ninety-nine, and your screen shows zero point seven five seven five seven six.
113. Now press the square root key once.
114. Your display reads zero point eight seven zero four: about zero point eight seven.
115. Notice we rooted the ratio, and the multiplier is cleanly below one.
116. Third, compute the plain infinite-population Standard Error: population standard deviation fifteen divided by the square root of twenty-five, which is fifteen divided by five, giving three lakh rupees.
117. Finally, multiply that three lakh by zero point eight seven zero four: press three times zero point eight seven zero four equals two point six one one two: which rounds to two point six one lakh rupees.
118. See what happened?
119. Ignoring the small population would have overstated Standard Error at three lakh rupees; applying the Finite Population Multiplier pulled it cleanly down to two point six one lakh rupees.
120. Now your turn, with a branch-audit sum in the style of past exams.
121. Kalpana reviews a large city branch with two thousand two hundred personal-segment loan accounts and draws two hundred accounts without replacement.
122. First check the sampling fraction small n divided by capital N, and then compute the Finite Population Multiplier to two decimal places.
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 123. ***
123. Let us check your steps.
124. First, two hundred divided by two thousand two hundred equals zero point zero nine zero nine, or nine point zero nine per cent.
125. Since that is above five per cent and the draw is without replacement, we use the multiplier.
126. Second, on your calculator, press two thousand two hundred minus two hundred equals two thousand.
127. Press divided by two thousand one hundred ninety-nine equals zero point nine zero nine five.
128. Now press the square root key once: you get zero point nine five three seven, which rounds to zero point nine five.
129. Zero point nine five: clean, fast, and zero brackets needed on a basic exam calculator.
130. Before we step out of Lucknow into a brand-new branch for our five-question case study, keep these five short rules together.
131. Normal parent means any n; skewed parent means thirty or more; plain Standard Error is sigma over root n; when both finite keys turn, multiply by root of N minus n over N minus one; and always use Standard Error in the denominator of your z-score.
132. Let us leave Lucknow for a fresh branch desk: welcome to Palar Bank's Vellore branch, where Branch Manager Elango is preparing a quarterly review of his MSME working-capital portfolio.
133. Write down these four facts on your rough sheet.
134. Palar Bank's Vellore branch has exactly four hundred active MSME working-capital accounts, so capital N equals four hundred.
135. The individual loan balances are heavily right-skewed, with a true population mean mu of fifty lakh rupees and a population standard deviation sigma of twenty lakh rupees.
136. Elango asks Credit Analyst Malathi and Audit Officer Kannan to pull a random sample of one hundred accounts without replacement.
137. Five short questions follow, just like a five-mark exam caselet.
138. Question one: what is the sampling fraction small n divided by capital N in per cent, and should Malathi apply the Finite Population Multiplier?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 139. ***
139. One hundred divided by four hundred equals zero point two five, or twenty-five per cent.
140. Because twenty-five per cent is well above five per cent and the sample is drawn without replacement from a finite pool of four hundred accounts, yes: Malathi must apply the Finite Population Multiplier.
141. Question two: calculate the Finite Population Multiplier for Malathi's sample to four decimal places, and state it to two decimal places as well.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 142. ***
142. On your calculator: press four hundred minus one hundred equals three hundred.
143. Press divided by three hundred ninety-nine equals zero point seven five one eight eight.
144. Now press the square root key once: you get zero point eight six seven one, which rounds to zero point eight seven.
145. Question three: first find the plain infinite-population Standard Error, and then compute the finite-population Standard Error of the sample mean in lakh rupees.
   *** PAUSE of 22 seconds: the student works. The answer may not be on the board before sentence 146. ***
146. First, the plain Standard Error: twenty divided by the square root of one hundred is twenty divided by ten, which is exactly two lakh rupees.
147. Next, multiply two lakh by our multiplier zero point eight six seven one: two times zero point eight six seven one equals one point seven three four two lakh rupees, or one point seven three lakh rupees to two decimal places.
148. Now listen carefully to Question four: this is where a classic confusion pops up at the audit table.
149. Audit Officer Kannan objects: our MSME loans are heavily right-skewed, so Malathi cannot use the normal bell curve for the sample mean: and even if a large sample helped, it would mean the individual loans themselves have become normal.
150. Is Kannan right?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 151. ***
151. A tired candidate might agree with Kannan's first half, or might say yes, one hundred loans is big enough to make the individual loans normal.
152. Both halves of Kannan's claim are wrong.
153. Individual MSME loans stay right-skewed forever: sampling never reshapes a single borrower's balance.
154. What becomes approximately normal under the Central Limit Theorem is the sampling distribution of the sample mean x-bar, because our sample size of one hundred is well above thirty.
155. Now Question five: the what-if twist that tests whether you truly understand the two keys.
156. Suppose Elango changes the plan in two separate ways: first, what happens to the multiplier and Standard Error if he audits all four hundred accounts as a full census; and second, what happens to the Standard Error if Malathi samples one hundred accounts with replacement instead?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 157. ***
157. Part a: in a full census where small n equals four hundred, four hundred minus four hundred is zero, so the Finite Population Multiplier drops to zero and the Standard Error drops to zero: zero sampling error when every account is counted.
158. Part b: if Malathi samples one hundred accounts with replacement, the first key fails, the pool never shrinks, so we drop the Finite Population Multiplier completely and the Standard Error stays at the plain two lakh rupees.
159. See how one branch audit at Vellore needed every rule we learnt today.
160. Three quick questions to close, in the style of past papers.
161. Rapid question one: which of the following statements about the Central Limit Theorem is incorrect?
162. Statement A: the normal approximation for the sample mean applies when sample size is at least fifty.
163. Statement B: it allows inference about the population mean even when the population shape is unknown.
164. Statement C: the sampling distribution of the mean approaches normal as sample size increases.
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 165. ***
165. Statement A is incorrect.
166. The Central Limit Theorem threshold for a non-normal population is thirty or more, not fifty.
167. Statements B and C are both true.
168. Rapid question two: a regional portfolio has six thousand two hundred fifty accounts, and an audit team draws nine hundred accounts without replacement.
169. Calculate the Finite Population Multiplier to four decimal places.
170. Stop the video if you need longer.
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 171. ***
171. Let us verify the keys together.
172. First, nine hundred divided by six thousand two hundred fifty is fourteen point four per cent, well above five per cent, so the multiplier applies.
173. Now press six thousand two hundred fifty minus nine hundred equals five thousand three hundred fifty.
174. Press divided by six thousand two hundred forty-nine equals zero point eight five six one three seven.
175. Press the square root key once: you get zero point nine two five three: or zero point nine two five two if you truncated the fraction at four decimals before taking the root.
176. On your exam screen, pick the closest four-decimal option starting with zero point nine two five.
177. Rapid question three: a bank's gold-loan ticket sizes are already normally distributed with a mean of ten lakh rupees and a standard deviation of three lakh rupees.
178. A manager pulls a tiny sample of nine loans from a regional pool of five thousand loans.
179. Can she use the normal distribution for the sample mean, and what is the Standard Error?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 180. ***
180. Yes, she can.
181. Because the population is already normal, the sampling distribution of the sample mean is exact normal for any sample size: even nine, well below thirty.
182. And since nine out of five thousand is zero point one eight per cent, far below five per cent, no Finite Population Multiplier is needed.
183. Standard Error is simply three divided by the square root of nine, which is three divided by three, giving exactly one lakh rupees.
184. Now set your pen down and say all four rules back to yourself from memory: what happens to single loans versus averages, the size rule for normal versus skewed populations, how the Finite Population Multiplier works, and the two keys required to turn it on.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 185. ***
185. Let us check your four rules.
186. One: single loans stay lopsided; only their averages grow a bell.
187. Two: normal parent, any size; skewed parent, thirty or more.
188. Three: root the ratio, shrink the error: Finite Population Multiplier equals the square root of capital N minus small n over capital N minus one, always less than or equal to one.
189. Four: without replacement and over five per cent: both keys must turn.
190. Now let us circle right back to Dheeraj's opening puzzle at Gomti Bank, Lucknow: even though the personal-loan book is visibly right-skewed, Kalpana can safely use the bell curve on the average of thirty-six files because thirty-six clears the thirty-file Central Limit Theorem bar: and whenever Farooq moves to a small finite desk, he simply checks both keys and roots the ratio.
191. Here is your one-line homework to bring into next class: jot it down cleanly before you close your notebook.
192. If you sample fifty accounts without replacement from a branch of two thousand accounts, what is small n divided by capital N in per cent, and do you need the Finite Population Multiplier?
193. Next class, we step from knowing how sample averages behave into using a single sample to estimate an unknown population number: point estimates, unbiasedness, and the start of statistical estimation.
194. Thirty files for the bell, and over five per cent for the correction.
195. Next time, one sample has to speak for everybody.
