# Boards for the class video ABM_D07

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D07/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 225 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Tenzin is in a very good mood.
2. On his table lies the file of a forex desk, and he has already written two words on the cover.
3. Low risk.
4. But before he shows it, one question from last time.
5. You had two checks.
6. One stops the wrong voucher before it is posted.
7. The other finds a wrong entry in the evening.
8. Which one is preventive, and which one is detective?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 9. ***
9. Before is preventive.
10. After is detective.
11. And the forex desk of our main branch has a problem with the second one.
12. Tenzin explains his two words.
13. This desk does only ten small deals a month, he says.
14. What can go wrong there?
15. Zubin opens the file at the last page.
16. The suspense account of this desk, where unclear entries wait, has not been matched by anybody for nine months.
17. So what do you write on the cover?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 18. ***
18. You will find the answer yourself in a few minutes.
19. First Tenzin must know what kind of risk we are talking about.
20. A bank breaks a rule.
21. What can happen to it?
22. Tenzin says at once, RBI will fine us.
23. Yes.
24. That is the first way to get hurt.
25. The second way costs real money.
26. The bank must pay back customers, or it loses a court case.
27. The third costs no money today.
28. People read about it in the newspaper, and they take their deposits to another bank.
29. Now you have RBI's definition of compliance risk, almost word by word.
30. Sanctions, a big financial loss, or a loss of reputation, the good name of the bank, because the bank did not follow the rules.
31. The rules are not only the laws and RBI's circulars.
32. An association that sets rules for its own members counts too.
33. In forex, that is FEDAI, the Foreign Exchange Dealers' Association of India.
34. And how does such trouble begin?
35. Never with a big bang.
36. A return goes out late.
37. A KYC paper is missing.
38. A customer signs something that nobody explained to her.
39. An old audit point sleeps in a drawer.
40. So Sunanda does not wait for the bang.
41. At least once a year she goes through the whole bank and asks where it could happen.
42. And a short report on it may go to the Managing Director every month.
43. The people at the desk can also look at themselves.
44. They sit together and ask, what can go wrong in our own work, and do our checks still hold?
45. This is called Risk and Control Self-Assessment, RCSA.
46. Two more tools stand beside it.
47. One looks forward.
48. You watch a number, for example how many entries are open, and when it climbs, you wake up before the accident.
49. This is a key risk indicator, KRI.
50. The other looks back.
51. The accident has happened, and you ask why, and again why, until you reach the real reason.
52. This is root cause analysis.
53. Tenzin wants to say it back.
54. Compliance risk is the risk that RBI fines us.
55. What did he forget?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 56. ***
56. The financial loss, and the good name.
57. A few neighbouring risks have come up in past exams, so meet them quickly.
58. If the owners of a bank choose the wrong road, for example, they open two hundred branches where nobody needs them, that is strategic risk.
59. And if a fraud eats the whole capital, or a ban closes the bank, there is a heavy word for it, annihilation risk.
60. You will not find this word in RBI's rules, but you may meet it in a question.
61. And the big neighbour, operational risk.
62. A process fails, a person fails, a system fails, or something comes from outside, like a flood.
63. RBI's sentence has a tail, and the tail is where people slip.
64. Legal risk is inside.
65. Strategic risk and reputation risk are outside.
66. A customer wins a court case against the bank, because a form was badly written.
67. Is this operational risk?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 68. ***
68. Yes, legal risk belongs to it.
69. But if the newspaper writes about it and people leave, that part is reputational risk.
70. And liquidity risk is the simplest.
71. The bank is healthy, but today it has no cash in hand for the people at the counter.
72. How does a bank see it coming?
73. In two ways.
74. It puts all the money that comes in and goes out on a calendar, day by day.
75. That is the flow way.
76. Or it takes the balance sheet and checks a few ratios, the stock way.
77. And it has a written plan for the day when the money runs short.
78. And one risk comes through the bank's computer network.
79. RBI wants every bank to have a cyber security policy of its own, not hidden inside the I-T policy.
80. The Board approves it.
81. Somebody watches the network day and night, in the Security Operations Centre.
82. And there is a plan for the bad day.
83. It has four steps: detect the attack, respond to it, recover, and keep it from spreading.
84. Back to Tenzin's file.
85. Zubin asks him, do you drive in the hills?
86. Then you know two questions that have nothing to do with each other.
87. How dangerous is the road?
88. And how good are my brakes?
89. The road is the business itself.
90. Large forex deals with foreign banks are a mountain road.
91. Ten small deals a month are a village lane.
92. This is inherent risk, the danger that is there before anybody checks anything.
93. The brakes are the checks.
94. If nobody matches the suspense account for nine months, there are no brakes.
95. This is control risk.
96. You met both on the way with Zubin.
97. And after all the checks a little danger always stays, because people make mistakes.
98. That is residual risk.
99. It never becomes zero.
100. Tenzin writes in his notebook: inherent risk is what is left after our checks.
101. Is the sentence right?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 102. ***
102. No.
103. He has mixed up the two ends.
104. Inherent is before the checks, residual is after them.
105. Now judge the forex desk.
106. The road is a village lane.
107. And there are no brakes.
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 108. ***
108. High risk.
109. Not low, and also not medium, as many people think.
110. Without brakes you can have an accident in a village lane too.
111. RBI puts this into a square with nine boxes, with the letters A to I.
112. The three rows are the road, with the mountain on top and the village lane at the bottom.
113. The three columns are the brakes, good, medium and bad.
114. So the village lane without brakes sits in the last corner, box I.
115. Now the first corner, box A.
116. A digital loan desk gives out a thousand loans a day, and its checks are excellent.
117. A mountain road with very good brakes.
118. Is this only medium?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 119. ***
119. No, it is high risk.
120. Good brakes do not make the mountain flat.
121. And when the brakes get worse on this road, you move along the top row.
122. Box B is very high risk, and box C, without brakes, is extremely high.
123. There Zubin checks every transaction.
124. Only if both are low is the risk low, that is box G.
125. And beside the box Zubin always writes one more word, better, worse, or the same.
126. If a box is already very high, and it says worse, he does not wait for his next turn.
127. He goes there at once.
128. Now fill the boxes that are left.
129. In the middle of the square sits box E, and it is high.
130. Beside it on the left, D, is medium.
131. Box F on the right is very high.
132. And H, a village lane with medium brakes, is medium.
133. Many banks also want a number.
134. RBI does not give a formula for it, but past exams have asked one that many banks use.
135. You only multiply, twice.
136. First, the road.
137. How likely is a threat, and how open are we to it?
138. Threat times vulnerability is the inherent risk.
139. Then the brakes.
140. Inherent risk times control risk is the residual risk.
141. Tenzin tries it with the locker room.
142. He gives the threat a four, and the vulnerability a three.
143. For the brakes he takes a number between zero and one, and small is good.
144. He takes zero point four.
145. Four times three is twelve.
146. Twelve times zero point four is four point eight.
147. That is what remains.
148. Now you try one.
149. Threat three, vulnerability five, and the control risk is again zero point four.
150. What is the residual risk?
   *** PAUSE of 14 seconds: the student works. The answer may not be on the board before sentence 151. ***
151. Three times five is fifteen.
152. Fifteen times zero point four is six.
153. And is six good or bad?
154. For this the same model has a scale from one to ten.
155. Read it like a fever thermometer, not like marks at school.
156. A high number is bad.
157. There are four steps on the thermometer.
158. Up to three, the desk is well controlled.
159. Up to five, it meets the requirement.
160. Up to seven, it needs improvement.
161. And above seven, it needs significant improvement.
162. So Tenzin's locker room, with four point eight, just meets the requirement.
163. And yours, with six?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 164. ***
164. Yours needs improvement.
165. One branch gets a two.
166. Tenzin wants to send them a sad letter, only two out of ten.
167. Should he?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 168. ***
168. He should send flowers.
169. On this thermometer two means well controlled.
170. One more habit belongs to the compliance risk of every branch, and that is the report about cash.
171. A customer brings more than ten lakh rupees in cash.
172. The report goes to the Government's financial intelligence unit in Delhi by the fifteenth of the next month.
173. And if something looks wrong, the amount does not matter at all.
174. That is the suspicious transaction report, and nobody tells the customer about it.
175. How fast must it go?
176. Promptly, once the bank is satisfied that the transaction is suspicious.
177. Older books say within seven working days.
178. That limit was taken out in October twenty twenty-three, so do not wait for a seventh day.
179. Now to Mangaluru, to Netravati Commercial Bank.
180. Madhumita, the auditor, and Soumya, from operations, have two desks to judge.
181. The first desk opens accounts for online shops, hundreds in a day.
182. Every file is checked by a second person and by the system.
183. The second desk looks after old lockers.
184. Little happens there.
185. But for two years nobody has checked the spare keys.
186. Question one: Soumya says, desk one is dangerous but well checked, desk two is safe but badly checked.
187. So both are medium.
188. What do you tell her?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 189. ***
189. Both are high.
190. Desk one is box A, and desk two is box I.
191. Nobody takes the middle.
192. Question two: for the lockers Madhumita writes threat five, vulnerability three, and control risk zero point five.
193. What is the residual risk?
   *** PAUSE of 14 seconds: the student works. The answer may not be on the board before sentence 194. ***
194. Fifteen, times one half.
195. Seven point five.
196. Question three: where on the thermometer is that?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 197. ***
197. Above seven.
198. It needs significant improvement.
199. Question four: next month one person of the checking team at desk one leaves.
200. The brakes are now only medium, and it is getting worse.
201. Into which box does the desk move, and when does Madhumita go there?
   *** PAUSE of 14 seconds: the student works. The answer may not be on the board before sentence 202. ***
202. Box B, very high risk.
203. And because it is getting worse, she goes at once.
204. Question five: the compliance head did her risk assessment twenty months ago.
205. The branches have not changed, she says.
206. Is that fine?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 207. ***
207. No.
208. Once a year is the least.
209. Without your notebook now.
210. In what three ways can a broken rule hurt the bank?
211. And which risk comes before the checks, and which after?
   *** PAUSE of 14 seconds: the student works. The answer may not be on the board before sentence 212. ***
212. Sanctions, a financial loss, and the good name.
213. Inherent before, residual after.
214. On a clean page, draw the road with the brakes in the middle.
215. On one side the three ways to get hurt, on the other side the nine boxes.
216. Below them the two small multiplications.
217. And above, the neighbours, beginning with operational risk.
218. Tomorrow, take one job from your own desk.
219. Write down two things, how dangerous the road is, and how good the brakes are.
220. And then think one step further.
221. You say that your brakes are good.
222. Who tests them?
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 223. ***
223. In the evening Tenzin takes the file with the two words on the cover.
224. He crosses out low and writes high.
225. Then he goes home, a little slower than usual.
