# Boards for the class video ABM_D05

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D05/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 188 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Monday morning in a small regional office of Teesta Bank.
2. The regional manager has a good idea.
3. We are only nine people here, he says to his compliance officer.
4. You are free on Thursday, aren't you?
5. Then please inspect two branches for me.
6. She calls Tenzin at Head Office.
7. Can I do that?
8. What do you think, can she?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 9. ***
9. Keep your answer.
10. For that you must know who does what, and this was also your homework.
11. Who makes sure that nobody forgets a rule?
12. Who at the top, and who in the branch?
13. We go down through the bank floor by floor, as in a lift.
14. We begin on the top floor, with the Board.
15. The Board carries the overall responsibility.
16. Not Sunanda, though she is the Chief Compliance Officer.
17. If something goes wrong, the Board cannot say, that was her department.
18. Four times a year the Board or its Audit Committee looks at how compliance is working.
19. Once a year it looks very closely.
20. And Sunanda is invited to the table.
21. And the Board keeps two people apart, the one who helps you to follow the rules, and the one who later checks if you did.
22. Compliance and internal audit are never one department.
23. Before we go down, look at the people round this table.
24. And first ask, for whom are they sitting here?
25. A shoe factory works for its owners.
26. A bank has a second group, and it is much bigger.
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 27. ***
27. The depositors.
28. In a bank most of the money belongs to them, not to the shareholders.
29. Then come the borrowers, the staff, RBI, the Government and the people of the town.
30. All of them get hurt when the bank falls.
31. They are its stakeholders.
32. A question may put a stranger in this list.
33. A rival bank, for example.
34. It watches you, but it has no stake in you.
35. Next, who may sit here?
36. At least fifty-one per cent of the directors must know something useful, says the Banking Regulation Act.
37. Accounts, law, farming, small industry, economics.
38. A table full of friends is not enough.
39. Some of them must also be strangers to the owners.
40. They are the independent directors.
41. How many?
42. If the chairperson is non-executive, and does no daily work, one third.
43. If an executive chairperson is in that chair, or somebody close to the owners, then half.
44. A Board has ten directors, and an executive chairperson.
45. How many must be independent?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 46. ***
46. Five.
47. With a chairperson from outside it would be one third of ten, and because you cannot cut a director into pieces, four.
48. That is the rule of the stock market, for every listed company.
49. For a private sector bank RBI goes further.
50. The chairperson must be an independent director.
51. And of the directors who sit in the meeting, at least half must be independent.
52. The Audit Committee is the smaller table.
53. Nobody who runs the bank may sit there, only non-executive directors.
54. Even the chairperson of the Board has to stay outside.
55. Who leads it?
56. An independent director, who leads no other committee, and who never sits where loans are given.
57. Guess why.
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 58. ***
58. In the morning he would say yes to a loan.
59. In the afternoon he would have to ask if it was a good one.
60. It meets at least once in every quarter.
61. At least three members must be there, and at least two-thirds of those in the room must be independent.
62. One of them must really understand accounts.
63. SEBI says it for listed companies in its own words.
64. Never more than one hundred and twenty days between two meetings.
65. And the Managing Director himself?
66. Can the Board of a private bank choose him, and he starts on Monday?
67. No.
68. RBI must approve first, for his appointment, for his reappointment, and also for his removal.
69. In a public sector bank the Government appoints him.
70. Keep the two jobs apart.
71. The Board shows the direction and watches, that is governance.
72. The people below do the daily work, that is management.
73. A director who starts to sanction loans at the counter has forgotten where he sits.
74. One floor below sits the Managing Director.
75. He must see that there really is a compliance department, and that it is independent.
76. Around him are the general managers, the senior management.
77. They write the compliance policy, and the Board approves it.
78. When a rule is broken in a big way, they must tell the Board at once, and not at the next quarterly meeting.
79. Who has the overall responsibility for compliance in the bank?
80. The CCO, the Managing Director or the Board?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 81. ***
81. The Board.
82. The CCO is the nearest wrong answer, and many people take it.
83. Now the lift stops at Sunanda's floor.
84. Every bank must have a compliance department at its Head Office, and she leads it.
85. A foreign bank has it at its main office in India.
86. But she cannot sit in four hundred branches.
87. So in every department, every regional office and every branch, one person is named.
88. This person does the compliance work there and reports to Sunanda.
89. In a small branch it may be the same person who opens accounts in the morning.
90. Small banks may give their compliance people other work too, if the two jobs do not clash.
91. So the regional manager is right, says Tenzin.
92. We are a small office.
93. Is he?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 94. ***
94. No.
95. There is one kind of work that RBI never allows them, not even in the smallest bank.
96. Audit and inspection.
97. Why?
98. Last month she told a branch, do it like this.
99. On Thursday she would come and check if this was right.
100. She would give marks to her own advice.
101. Now think of a compliance officer in the treasury.
102. The dealers there earn a lot of money, and the bank says, you belong to the team, so you also get a part of the trading profit.
103. Kind, isn't it?
104. It is a trap.
105. The day she stops a wrong deal, she cuts her own bonus.
106. So her pay must never depend on the business that she watches.
107. May it depend on how the whole bank has done?
108. Yes, that is allowed.
109. Try it.
110. A compliance officer looks after home loans.
111. Bonus A depends on how many home loans were given.
112. Bonus B depends on the profit of the whole bank.
113. Which one is allowed?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 114. ***
114. B.
115. Be careful with the date here.
116. From the first of April, twenty twenty-seven, this door closes too.
117. RBI's new rule says the pay of these people must not depend on the bank's profit at all.
118. Some compliance people sit inside a business department.
119. In the morning their boss there tells them what to do.
120. May they have such a boss?
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 121. ***
121. Yes.
122. But they need a second line, straight to Sunanda.
123. Otherwise the business boss could say, keep it quiet, and nobody would ever know.
124. In departments that do not sell anything, for example legal or risk, it is easier.
125. They do not always need this second line.
126. But they must have a fixed way of working with Sunanda.
127. And abroad?
128. The bank opens a branch in Singapore.
129. There the rules of Singapore count.
130. So somebody does the work who knows them.
131. And if the bank has several branches in one part of the world, one officer may look after the whole group.
132. He is usually an officer of Scale three or four.
133. Now test that second line rule.
134. Two compliance officers, one in the legal department and one in the loan sales department.
135. Which one must have a line to Sunanda?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 136. ***
136. The one in loan sales.
137. That is where somebody might want her to be quiet.
138. Now the lift reaches the ground floor, the branch.
139. How does Sunanda know what happens here?
140. In many banks the branch sends a compliance certificate.
141. It says which rules were followed, and lists the gaps.
142. The regional office collects them and sends them to her department.
143. By which day these papers must be ready is not in RBI's rules.
144. Each bank fixes it itself.
145. Only for a branch abroad you should keep the number from the first class.
146. Every month, within five days after the month ends.
147. Now a bank that has not done its homework.
148. In Panaji there is Zuari Bank.
149. Anselm is its new Managing Director, and he has a list with four ideas.
150. Cynthia, his CCO, has only a pencil.
151. One: the Audit Committee is busy, so it will look at compliance once a year.
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 152. ***
152. Not enough.
153. Every quarter, and once a year in detail.
154. Two: to save money, I put compliance and internal audit together in one department, and you will lead both.
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 155. ***
155. No.
156. The Board must keep them apart.
157. Three: our officer in the Dubai branch reports only to the branch manager there.
158. He knows the place best.
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 159. ***
159. He may report there.
160. But he also needs a line to Cynthia.
161. Four: all compliance people get a small bonus if the whole bank makes a good profit.
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 162. ***
162. Today that is fine, until the end of March, twenty twenty-seven.
163. And Cynthia puts her first tick on the list.
164. She has one question left for him.
165. The Audit Committee met with four directors, and two of them were independent.
166. Was that a good meeting?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 167. ***
167. No.
168. Two thirds of four is more than two, so the meeting needed three independent directors.
169. Who carries the overall responsibility?
170. How often does the Board look?
171. What may a compliance officer never do?
172. And on what may her pay never depend?
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 173. ***
173. The Board.
174. Every quarter, and once a year in detail.
175. No audit and no inspection.
176. And not on the business that she watches.
177. Now draw your house.
178. On the top floor the Board, with the small table of the audit people in it.
179. Under it the Managing Director.
180. Then Sunanda.
181. Then the officer in every branch, with a thin line up to her.
182. And beside the house, with a door of his own, the internal auditor.
183. Now you know the people.
184. But people forget, and people get tired.
185. Look at your counter tomorrow and ask yourself: what stops a mistake there, before any auditor sees it?
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 186. ***
186. On Thursday the two branches in the hills are inspected, but by somebody else.
187. And the compliance officer stays at her desk, where she belongs.
188. Good luck, and lock your drawer.
