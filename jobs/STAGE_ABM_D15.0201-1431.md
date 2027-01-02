# Boards for the class video ABM_D15

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D15/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 212 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Zubin puts a small bag of rice on Sunanda's table.
2. She takes a handful, and it is not rice.
3. It is husk, only the empty skin.
4. He has brought it from the warehouse of a rice mill.
5. The bank has lent four crore rupees against the sacks in there.
6. You thought about this one: the money is gone, so who must be told, and how fast?
7. Today we take this rice mill and walk the whole road with it, from the first warning to the last rupee.
8. Tenzin wants to call RBI at once and say, it is a fraud.
9. Would you let him?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 10. ***
10. Not yet.
11. There are three stops before that.
12. And if you jump over one of them, a court may throw the whole thing back at you.
13. Stop one, the early warning.
14. Cheques come back.
15. The stock report is late.
16. A lot of cash goes out on one day.
17. The computer should see such signs by itself.
18. A committee of the Board, the one for risk, decides which signs the bank watches.
19. And no warning sign should lie on a table for more than thirty days, preferably less.
20. Stop two.
21. There is a sign, and it looks like fraud.
22. Now the account gets a red flag.
23. This does not say, he is a thief.
24. It says, we must look very closely.
25. If all loans and guarantees to this customer together make three crore rupees or more, RBI must see the flag too.
26. The bank puts it on CRILC, the big list of large loans, within seven days.
27. Old books say fifty crore here.
28. That was the rule before.
29. Today it is three.
30. Whose three crore?
31. What this one bank has given him.
32. It may be alone, or three banks may lend together.
33. Each bank looks at its own part.
34. And a flag cannot wave for years.
35. Within one hundred and eighty days the bank decides, fraud or no fraud.
36. If it needs longer, it must explain that to a special committee of the Board.
37. Stop three.
38. You must listen to the man before you call him a fraud.
39. The Supreme Court said so in twenty twenty-three.
40. So he gets a letter, a show cause notice.
41. In it is everything that you hold against him.
42. He has at least twenty-one days to answer.
43. Then the bank reads his answer, decides, and writes down why.
44. The day of this order is the date of classification.
45. Remember this date.
46. From here the next clock runs.
47. Three clocks so far.
48. The red flag on CRILC, the decision, and the answer of the customer.
49. How many days each?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 50. ***
50. Seven, one hundred and eighty, and at least twenty-one.
51. The mill owner has answered, and it was a bad answer.
52. The bank says, it is fraud.
53. Now two doors.
54. The police, and RBI.
55. First the police.
56. RBI wants every fraud of one lakh rupees or more to go there.
57. Which police?
58. In a private bank it is the police of the state.
59. And from one crore rupees also the SFIO, the Serious Fraud Investigation Office in Delhi.
60. So for the rice mill, both.
61. In a public sector bank it is different.
62. Below six crore the state police.
63. From six crore the CBI.
64. A public sector bank finds a fraud of sixty million rupees.
65. Who gets it?
66. Be careful with the zeros.
   *** PAUSE of 9 seconds: the student works. The answer may not be on the board before sentence 67. ***
67. Ten million is one crore.
68. So it is six crore, and the CBI gets it.
69. Before this there were many steps for the public sector banks.
70. Three crore, twenty-five crore, fifty crore, and a joint director in Delhi.
71. All gone.
72. Only one line is left, six crore.
73. The second door is RBI.
74. There is an online form, the Fraud Monitoring Return, FMR.
75. It goes in for every fraud, even for five hundred rupees, within fourteen days from that date of classification.
76. Old books say twenty-one days, and they count from the day the fraud was found.
77. Both are gone.
78. It is fourteen, and it runs from the day the bank has decided, yes, this is fraud.
79. In the bank one senior person answers for all this reporting.
80. He must be at least a general manager.
81. All these forms together make one big list, the Central Fraud Registry.
82. Before you give somebody a loan, look for his name there.
83. You may still hear of a flash report and a monthly certificate.
84. RBI does not want them any more.
85. Now another kind.
86. A customer calls, somebody has paid with my card.
87. That is a payment fraud, and it has its own quick road, a system called DAKSH.
88. Seven days, and every amount.
89. Even if somebody only tried and failed.
90. DAKSH is quite young.
91. It took this job on the first of January twenty twenty-three.
92. Before that it was a portal called EDSP.
93. Such cases also have a list of their own, the Central Payments Fraud Information Registry, CPFIR.
94. The card fraud goes there.
95. The rice mill goes into the other one.
96. One card case can end up in both.
97. If it turns out that the bank itself was cheated, it goes into the FMR too.
98. Now a trick.
99. Somebody brings false papers for a loan of one and a half crore.
100. The bank notices it in time, and no money goes out.
101. Must RBI be told?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 102. ***
102. No.
103. Since fifteenth November twenty twelve, such a failed attempt is not reported to RBI.
104. From one crore rupees it goes to the Audit Committee of the bank's own Board.
105. There they read how he tried, and what stopped him.
106. Some old answers say yes.
107. They are wrong.
108. And the frauds that did happen?
109. The seniors bring a regular review of them to the Board or its Audit Committee.
110. Why all this reporting?
111. Because people trust us with their money, and that trust needs the highest ethical standards.
112. And if somebody comes with a real gun, and not with a computer?
113. A robbery or a theft goes to RBI within seven days too, even if they ran away with nothing.
114. And after every quarter there is a list of all of them, within fifteen days.
115. So, two forms.
116. A loan fraud goes into the FMR, in how many days?
117. And the card fraud into DAKSH, in how many?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 118. ***
118. Fourteen, and seven.
119. And who reports a false cheque, the bank where it was put in, or the bank that paid it?
120. The bank that paid it.
121. Four crore rupees are gone.
122. The bank must take them out of its profit.
123. This hurts, so RBI gives a gift to those who reported in time.
124. They may spread it over up to four quarters.
125. And if you were late with the report?
126. Then the whole amount, at once.
127. And RBI may also fine the bank for being late.
128. That power is in the Banking Regulation Act, Section forty-seven A.
129. And when may the bank close the file?
130. When the court or the police have finished, and the staff question is finished too.
131. For small cases there is a short cut, only for reporting.
132. A case of up to one crore can be closed early in the reports, if the staff side is done and the police or court case has taken more than three years.
133. Now back to spreading that loss over four quarters, with a quick sum.
134. A fraud of sixteen crore, found in quarter three, October to December, and reported in time.
135. We take four equal parts.
136. How much is one part?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 137. ***
137. Four crore.
138. And how many parts fall into this year, before the thirty-first of March?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 139. ***
139. Two, quarter three and quarter four.
140. So eight crore goes against this year's profit, and eight crore is still open.
141. This open eight crore cannot simply be hidden till next year.
142. The bank takes it out of its reserves on the thirty-first of March.
143. But never out of the Statutory Reserve.
144. Now yours.
145. Twenty-four crore, found in quarter four, reported in time, four equal parts.
146. How much goes out of this year's profit, and how much out of the reserves?
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 147. ***
147. One part is six crore.
148. Only one quarter is left in this year, so six from the profit, and eighteen from the reserves.
149. Zubin asks the question that nobody likes.
150. Who in our bank looked at these sacks and wrote, rice?
151. For every fraud the bank must examine its own staff.
152. In a public sector bank, a case of three crore or more also goes to a special board, the ABBFF, the Advisory Board for Banking and Financial Frauds.
153. And the mill owner?
154. He pays everything back, and next morning he wants a new loan.
155. Can he have one?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 156. ***
156. No.
157. After the full payment, five years without any loan from a bank or a finance company.
158. But suppose the mill goes through the insolvency court and gets new, honest owners.
159. Then the mill is free, and only the old owner stays outside.
160. Who watches all this from above?
161. The special committee of the Board for frauds.
162. At least three members of the Board.
163. And the chair is never the Managing Director, but an independent or a non-executive director.
164. Its short name is SCBMF.
165. One of the three is a whole-time director, and at least two come from outside the daily business.
166. What does it do?
167. It asks why the fraud was possible, and what must change.
168. And the Board looks at the whole fraud policy again, at least once in three years.
169. Now take the road alone, with another bank.
170. By the sea in Gopalpur there is a branch of Chilika Bank, a private bank.
171. Manjari is new in the fraud department, and Ratna, her boss, asks her five things.
172. A borrower got our show cause notice twelve days ago, and he is silent.
173. May I sign the order today?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 174. ***
174. No.
175. He has at least twenty-one days.
176. Another account has had its red flag for two hundred days.
177. Is somebody waiting for an explanation?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 178. ***
178. The special committee of the Board.
179. The line was one hundred and eighty.
180. A customer lost forty thousand rupees with her card this morning.
181. It is so little.
182. Do we need to report it?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 183. ***
183. Yes, on DAKSH, within seven days.
184. The amount does not matter.
185. We called a loan of twelve crore a fraud.
186. Our FMR went to RBI on day twenty.
187. Can we spread the loss?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 188. ***
188. No.
189. Six days too late, so twelve crore at once.
190. And who gets the complaint for these twelve crore?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 191. ***
191. The state police and the SFIO.
192. We are a private bank, so not the CBI.
193. Four clocks, and you give me the thing that belongs to each.
194. Seven.
195. Fourteen.
196. Twenty-one.
197. One hundred and eighty.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 198. ***
198. Seven for the red flag on CRILC, and for a payment fraud on DAKSH.
199. Fourteen for the FMR.
200. Twenty-one for the customer's answer.
201. One hundred and eighty for the decision.
202. Now see the road from above.
203. First a smell, then a flag.
204. A letter, and then the order.
205. There the road splits, left to the police and right to RBI.
206. And at the far end stand the bill, the staff, and the five years.
207. The young officer who wrote rice is sitting outside Sunanda's door.
208. He says, I made a mistake, I did not steal.
209. Think about it for next time: is there a difference, and who decides that?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 210. ***
210. The husk from the rice mill still lies in a glass on Sunanda's window sill.
211. She keeps it there so that everybody asks what it is.
212. Go and rest now, it was a long road.
