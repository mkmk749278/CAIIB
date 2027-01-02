# Boards for the class video ABM_D08

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D08/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 187 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small. The question itself takes two lines at most; an answer in the map at most 32 letters.
6. Each line belongs to the sentence that says it: never two lines on one sentence when the voice says the second one later.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. An office note is going from table to table at Teesta Bank, and everybody who reads it signs it.
2. Then it comes to Sunanda.
3. She does not sign.
4. She takes out a ruler and a pencil.
5. Last time we left one question open.
6. You say that your brakes are good, but who tests them?
7. Today we meet four testers.
8. In the note are two wishes.
9. The first: we are so happy with our statutory auditors, the outside firm that signs the yearly accounts.
10. They have been here for three years.
11. Let us keep them for a fourth.
12. The second: the firm that sits in our main branch as concurrent auditor knows us very well.
13. Let us make it our statutory auditor from April.
14. Would you sign?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 15. ***
15. Sunanda draws a line through the first, and then a line through the second.
16. You will see why.
17. The compliance department itself is the first tester.
18. It picks a few cases, goes to the branches, and checks whether the rule is really followed.
19. The result goes to the Board, its Audit Committee, or the Managing Director.
20. And who tests the compliance department?
21. Zubin, the internal auditor.
22. But he works for the same bank.
23. So there is also a stranger.
24. The compliance department must have a programme to check its own quality, and somebody from outside must review this programme at least once in three years.
25. And the policy of the compliance department, how often is that looked at?
26. Do you still know it?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 27. ***
27. Every year.
28. And remember from the first class what that quality programme from a moment ago is called: QAIP, the Quality Assurance and Improvement Programme.
29. So keep the two apart.
30. The compliance policy is reviewed every year, and the stranger reviews that QAIP programme at least once in three years.
31. And if compliance finds a serious breach, and the big bosses do not want to hear it?
32. Then it may go straight to the Board, past all of them.
33. Now the second tester, the one from the note.
34. A firm of chartered accountants comes from outside, checks the yearly accounts and signs them.
35. This is the statutory auditor.
36. Such a firm stays for three years.
37. After three years people drink tea together, they know the children's names, and nobody asks a hard question any more.
38. So it must go.
39. And it may not come back soon.
40. It stays away for six years, that is two full terms.
41. Suppose a firm leaves after only one year.
42. Is its waiting time shorter?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 43. ***
43. No.
44. Six years, even after a part of a term.
45. And the bank cannot throw the firm out early either.
46. For that it needs RBI's permission first.
47. That was the first wish.
48. And the second?
49. The concurrent auditor checks the bank's daily work.
50. If the same firm also signs the yearly accounts, it gives marks to itself.
51. Not allowed.
52. It is the same with other work.
53. If a firm has advised the bank, for example, there must be a gap of at least one year before it may audit the accounts.
54. A bank may not simply hire its auditor.
55. Every year it asks RBI first, before the thirty-first of July.
56. Is it the same for a finance company, an NBFC?
57. No.
58. It does not ask first.
59. It only informs RBI, within one month, on Form A.
60. And how many banks may one audit firm take in a year?
61. Four commercial banks, and among them only one from the public sector.
62. On top of that, eight urban cooperative banks and eight NBFCs.
63. Four, eight, eight.
64. When the work is done, the auditors write a second, much longer report, about loans, controls and compliance.
65. It is called the Long Form Audit Report, LFAR.
66. After the bank has received it, it has sixty days to send it on to RBI.
67. And if the auditors themselves have a serious lapse, the bank must report that too, within two months after the audit ends.
68. Two numbers from memory.
69. How long does the firm stay, and how long does it stay away?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 70. ***
70. Three years, and then six.
71. In a large bank, the signature of one audit firm is not enough.
72. So how big is the bank?
73. Add up everything it owns, the total assets.
74. From fifteen thousand crore rupees, it needs at least two firms, and they audit together.
75. The two must really be strangers.
76. No partner may belong to both.
77. There is also an upper limit, and this too goes by the total assets.
78. Up to five lakh crore rupees, four firms.
79. Up to ten lakh crore, six.
80. Up to twenty lakh crore, eight.
81. And above twenty lakh crore, twelve.
82. These firms cannot visit every branch.
83. But they must see the big loans.
84. So they take the twenty branches with the largest advances, and together these must cover at least fifteen per cent of all advances of the bank.
85. Take a bank with advances of five lakh crore rupees.
86. Its top twenty branches have eighty thousand crore.
87. Eighty thousand divided by five lakh, times one hundred, is sixteen per cent.
88. Enough.
89. Now yours.
90. The advances are four lakh crore, and the top twenty have fifty-six thousand crore.
91. Is that enough?
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 92. ***
92. Only fourteen per cent, so not enough.
93. More branches must be added.
94. The third tester looks only at loans.
95. After a big loan is given, somebody who had nothing to do with it opens the file again.
96. This is credit audit.
97. Banks also call it the loan review mechanism.
98. He asks three things.
99. Did we follow our own loan policy?
100. Did we follow the conditions of the sanction?
101. And do we see the first signs of trouble?
102. When does he come?
103. For a new or a renewed loan, usually three to six months after the sanction, and the really big ones first, within three months.
104. The big ones he reads all.
105. From the small ones he picks a random sample, say five to ten out of a hundred.
106. Then he comes back by the danger.
107. High risk every three months, average risk every six, low risk once a year.
108. And where does he sit?
109. Must he go and see the borrower's factory?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 110. ***
110. No.
111. He sits in the branch, with the files.
112. Visiting the factory is somebody else's work.
113. An exam statement says: credit audit finds early warning signs, and then it starts the court case against the borrower.
114. Which half is wrong?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 115. ***
115. The second half.
116. He writes his report and goes home.
117. The court case is the work of the recovery people.
118. And the fourth tester is the legal audit.
119. A lawyer reads only one kind of paper, the title deeds of the property.
120. RBI is afraid of false deeds.
121. So for every loan of five crore rupees or more, the deeds are checked again and again.
122. And somebody must see that this really happens.
123. Every quarter a note goes to the Board, or to its Audit Committee.
124. How many deeds were due, how many were checked, what was wrong.
125. Careful with the five crore.
126. For the legal audit, RBI has fixed it.
127. For the credit audit, each bank's own Board fixes the amount, and in many papers it is also five crore.
128. And until when are those title deeds re-checked in the legal audit?
129. Until the loan is fully repaid.
130. Tenzin has a heavy head.
131. So many testers.
132. Tell me, he asks Sunanda, how does a bank look where all this works?
133. Boring, she says.
134. Nobody runs around on the evening before an inspection.
135. A new product goes to compliance before it is sold, not after.
136. The top people follow the rules themselves.
137. And a young clerk who has made a mistake says so at eleven o'clock, not after three months.
138. Now you sit at the table yourself.
139. In Kollam there is Pamba Bank, a public sector bank with total assets of eighteen lakh crore rupees.
140. Sumitra prepares the Board meeting, and Anirban has brought her five papers.
141. First paper: we want ten audit firms this year.
142. Possible?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 143. ***
143. No.
144. Up to twenty lakh crore, the limit is eight.
145. Second: the advances are six lakh crore, and the top twenty branches have ninety-six thousand crore.
146. Do they cover enough?
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 147. ***
147. Ninety-six thousand divided by six lakh, that is sixteen per cent.
148. Yes.
149. Third: a firm left us four years ago, after only two years of work.
150. We liked them.
151. Can they come back?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 152. ***
152. Not yet.
153. They need two more years.
154. Fourth: the auditors gave us the long report seventy days ago.
155. It is still on somebody's table.
156. Is there a problem?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 157. ***
157. Yes.
158. It should have been with RBI ten days ago.
159. Fifth: to save money, the lawyer should look at title deeds only for loans above ten crore.
160. And once is enough.
161. What do you say?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 162. ***
162. Two mistakes.
163. It begins at five crore, and it goes on until the loan is paid back.
164. Sumitra has a sixth paper for you.
165. A loan of high risk was last read by the credit audit in April.
166. It is now August.
167. And a low-risk loan was read last December.
168. Which one is late?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 169. ***
169. The first.
170. High risk means three months, so July.
171. The other one has time until December.
172. Now the four testers, without looking.
173. Who are they?
174. And one number: how often does the stranger come to the compliance department?
   *** PAUSE of 14 seconds: the student works. The answer may not be on the board before sentence 175. ***
175. Compliance testing, the statutory auditor, credit audit, and the legal audit of the deeds.
176. And the internal auditor Zubin stands behind them all.
177. The reviewer from outside, our stranger, comes at least once in three years.
178. See them as four people round your desk.
179. On your left compliance with a few samples, and in front of you the firm that signs the accounts.
180. On your right the credit auditor with the loan files.
181. The lawyer stands behind you and holds the deeds.
182. And at the door waits the stranger, who comes every three years.
183. Take one thought home.
184. All these people look at the work of others.
185. But at night, when the last tester has gone, what makes an officer follow the rule when nobody is watching?
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 186. ***
186. Sunanda puts the paper back into its envelope, with two lines through it and without a signature.
187. Sometimes the best work of a day is a signature that is not there.
