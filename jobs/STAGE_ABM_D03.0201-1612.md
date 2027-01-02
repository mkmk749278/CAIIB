# Boards for the class video ABM_D03

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D03/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 240 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Zubin travels light.
2. One bag, one torch, and a red pen.
3. This morning he takes Tenzin along to the branches of Teesta Bank, and Tenzin has a question before the car has even started.
4. You check the branches, he says.
5. Compliance checks the branches too.
6. But who checks compliance?
7. You had this question at home.
8. What is your answer?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 9. ***
9. Zubin laughs.
10. I do.
11. Compliance, the loan department, the risk department, all of them.
12. Internal audit can look into every room of the bank.
13. Sounds like the same job, says Tenzin.
14. No.
15. Compliance takes a few cases and tests whether one rule is followed.
16. That is compliance testing, and it is the second line.
17. The audit then looks at everybody, compliance too.
18. That is the third line.
19. Today there are two branches.
20. One is in the middle of the city, large, always full, and its files are in a mess.
21. The other lies between tea gardens.
22. Small, quiet, everything in order.
23. In the old days both got the same visit, once a year, one after the other, like the milkman.
24. Zubin says that is a waste of time.
25. Where would you send your best people?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 26. ***
26. To the place where the most can go wrong.
27. This is the whole idea of Risk-Based Internal Audit, RBIA in short.
28. Be careful with the name, the exam plays with it.
29. Zubin does not come to manage the risk.
30. That is the work of the risk department.
31. He looks whether the bank manages its risks well, and tells the Board honestly.
32. To choose the branch he asks only two questions.
33. The first: how much can go wrong here at all, because of the business?
34. A big branch with foreign trade can lose more than a small one with savings accounts.
35. RBI calls this the inherent business risk.
36. The second: how good are the locks on the doors?
37. If nobody checks the files and the cash, the locks are bad.
38. RBI calls it control risk.
39. And what does he look at before he answers these two questions?
40. RBI names nine things.
41. Start with the past, the last audit reports, RBI's last inspection, the outside auditors.
42. Then ask, what has changed?
43. New business, new people at the top, something new in the whole industry.
44. And last, how long ago was the visit, how big and difficult is the business, and are the results strangely far from the budget?
45. Two questions, three answers each.
46. That gives nine boxes, with letters from A to I.
47. You need not learn nine boxes.
48. Look for one.
49. Much can go wrong, and the locks are bad.
50. It is box C, and its name is Extremely High Risk.
51. That is our city branch.
52. In box C Zubin does not take a sample.
53. He checks the transactions one hundred per cent.
54. And he comes at once.
55. Beside it are two boxes, B and F, with Very High Risk.
56. If things there are getting worse, they too are audited at once.
57. And there the bank may consider testing one hundred per cent.
58. A quiet branch can become a wild one.
59. So the bank does this whole exercise again at least once a year.
60. And the tea garden branch?
61. May Zubin forget it for ten years, because it is always in order?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 62. ***
62. No.
63. The policy must set a longest time, and after that even the quietest branch gets a visit.
64. Now you be Zubin.
65. A branch does only small savings accounts, but its locks are very bad.
66. Another does big loans, and its locks are also bad.
67. In which one do you test every single transaction?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 68. ***
68. In the second one.
69. There both answers are high.
70. The first is box I, high risk, but not extremely high.
71. At the city branch the manager is very friendly.
72. Tea, sweets, and a proposal.
73. This branch made so much profit this year, he says.
74. The bank should give the auditors a share of it.
75. Zubin leaves the sweets on the plate.
76. If my salary rises with your profit, how hard will I look for your mistakes?
77. So RBI forbids it.
78. For the same reason he may not do accounting or daily branch work.
79. Nobody finds his own mistakes.
80. Tenzin has a cheaper idea.
81. Why not give the whole audit department to an outside firm?
82. Not allowed.
83. The bank must do its own internal audit.
84. But suppose nobody here understands cyber security.
85. Then it may hire an expert on contract.
86. The expert helps, and the report still belongs to the bank's own auditors.
87. So who may touch the bank's papers from outside, and how?
88. With a proper contract.
89. The auditors of the bank stay in charge, the papers stay in the bank, and the expert keeps every detail strictly confidential.
90. The expert can also be somebody who has retired from the bank.
91. For at most three years.
92. Zubin's boss is the Head of Internal Audit.
93. She has no deposit target and no loan target.
94. She should stay for a long time, preferably three years at least.
95. And whom does she report to?
96. There are three choices: the Audit Committee of the Board, or the Managing Director, or a whole-time director.
97. With the second and the third there is a danger.
98. What if she finds something about the Managing Director himself, and he writes her yearly report?
99. So he may write it, but it goes up two more steps.
100. The Audit Committee reviews it.
101. And the Board accepts it.
102. And once in every quarter the Audit Committee meets her alone, without the Managing Director in the room.
103. You know this from the compliance head.
104. The same idea, the same quarter.
105. Say it back in the right order.
106. The Managing Director writes the report.
107. Who reviews it, and who accepts it?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 108. ***
108. The Audit Committee reviews, the Board accepts.
109. On the way to the tea gardens Tenzin does some counting.
110. If you come once a year, a clever cashier can steal for eleven months.
111. That is why there is a second kind of auditor.
112. He does not come after the year, he works beside the branch and looks at the business while it is still warm.
113. It is called concurrent audit.
114. No bank can pay for this everywhere.
115. So it goes to the risky places.
116. And to every Centralised Processing Centre, because there the files of many branches come together.
117. Who can do it?
118. The bank's own people, if they are senior and do not belong to that branch.
119. Or an outside audit firm.
120. Or a retired officer of the bank.
121. But no firm that has a partner sitting on the bank's Board.
122. Not even another partner of the same firm.
123. With time, auditor and branch become friends, and friends look away.
124. So there are limits.
125. At one branch three years.
126. In the whole bank an outside auditor gets five years.
127. And a retired officer may do it only up to the age of seventy.
128. What does he do when he finds something?
129. A small mistake is corrected on the spot.
130. A big one goes to the Head Office at once.
131. And fraud?
132. It goes to internal audit at the Head Office and to the Chief Vigilance Officer.
133. The branch manager is told too.
134. Except in one case.
135. Which one?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 136. ***
136. When the manager is part of it.
137. And when a serious lapse reaches RBI, the letter comes straight to the Head Office: this went wrong, show cause why we should not punish you.
138. Who writes the answer?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 139. ***
139. Not one person.
140. The department where it happened answers point by point, and its head signs.
141. Then Legal and Compliance read it.
142. Only then does it go to RBI, before the last date.
143. The last stop is not a branch.
144. In Siliguri a young officer sits in front of a screen and sends the bank's numbers to RBI.
145. Such reports are called supervisory returns.
146. It is done online.
147. A paper by post, or a file by email, counts as not sent.
148. Only if the portal is down may RBI ask for an email, and then you send it online again as soon as the portal works.
149. The portal has a name that you may meet in the paper, CIMS.
150. That is Centralised Information Management System.
151. How much time does she have?
152. The more often a return comes, the shorter the time.
153. For the weekly one the week ends on Friday, and by Wednesday it must be there.
154. For the fortnightly return, seven days.
155. For the monthly, fifteen.
156. And for everything longer, the quarter, the half year and the year, twenty-one days.
157. One monthly return you will meet again and again, with the name CRILC.
158. It is the list of the large borrowers, from five crore rupees upwards.
159. If the bank has none, it still sends a return, and writes nil.
160. Try it.
161. The month ends on the thirty-first of March.
162. By which date must the CRILC return be there?
163. And the quarterly return for the same day?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 164. ***
164. The fifteenth of April, and the twenty-first of April.
165. One more.
166. Some returns carry audited figures.
167. Here the clock starts when the auditor signs, and there are only five working days.
168. The auditor signs on a Wednesday.
169. In this office Saturday and Sunday are free.
170. What is the last day?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 171. ***
171. Thursday is one, Friday two.
172. Then Monday, Tuesday, Wednesday.
173. So the next Wednesday.
174. And why does RBI collect all these returns?
175. It wants to see how healthy each bank is.
176. In its old system it gave marks, and the marks had a name, CAMELS.
177. The letters stand for capital adequacy, asset quality, management, earnings, liquidity.
178. The last letter is a trap.
179. In the international version it means sensitivity to market risk.
180. In RBI's own version for Indian banks it meant systems and controls.
181. So read whether the question asks about India.
182. The marks themselves went from one to five in the American system where CAMELS was born.
183. And one was the best, not five.
184. Now a phone call from another bank, with five questions for you.
185. It comes from Shillong.
186. Hemanta is the Head of Internal Audit at Umiam Commercial Bank.
187. His Managing Director, Bharathi, wants to save money, and she has made a list.
188. First: she wants to give the whole internal audit to a consulting firm.
189. One clerk of the bank will sign the reports.
190. Is it allowed?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 191. ***
191. No.
192. Only a missing skill may be hired.
193. The work and the reports stay with the bank's own auditors.
194. Second: Hemanta reports to her.
195. She says, then I write his appraisal, and the matter is closed.
196. Is it?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 197. ***
197. No.
198. The Audit Committee reviews it and the Board accepts it.
199. And the committee meets Hemanta every quarter without her.
200. Third: the concurrent auditor at the main branch is an outside firm.
201. It has been there for three years and does good work.
202. Bharathi wants to keep it there for one year more.
203. Can she?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 204. ***
204. Not at this branch.
205. But it may go to another branch, because in the bank as a whole it can work for five years.
206. Fourth: for another branch she knows a very cheap firm.
207. One of its partners is a director of Umiam Bank, but he promises to stay away from this work.
208. Is that allowed?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 209. ***
209. It does not help.
210. The whole firm is out.
211. And last, a sixty-eight-year-old retired officer of the bank.
212. She would like him as concurrent auditor.
213. Here Hemanta can finally say yes.
214. For how long?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 215. ***
215. Until he is seventy.
216. In the car back, Tenzin closes his eyes and goes through the day.
217. Do it with him.
218. Which box means one hundred per cent testing?
219. How often is the risk looked at again?
220. And how many days for a monthly return?
   *** PAUSE of 14 seconds: the student works. The answer may not be on the board before sentence 221. ***
221. Box C.
222. At least once a year.
223. Fifteen days.
224. In your head, put one picture on the wall.
225. A bag, and five things in it.
226. The nine boxes.
227. The rule that nobody may buy the auditor.
228. The three bosses.
229. The auditor beside the branch.
230. And the clock for RBI's returns.
231. For tonight, take a page and make two columns.
232. On the left the Chief Compliance Officer, on the right the Head of Internal Audit.
233. Who is the boss, how long do they stay, and who meets them alone?
234. You will see how alike they are.
235. And one question to think about.
236. Zubin has now found everything.
237. How much of it must the bank tell the public?
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 238. ***
238. It is dark when the car is back in Siliguri.
239. Zubin puts the red pen into his bag.
240. Tomorrow another branch will not be happy to see him, and that is a good sign.
