# Boards for the class video ABM_D16

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D16/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. The chair outside Sunanda's door is taken.
2. A young man sits on it with his cap in his hands.
3. He is the officer who signed the paper about the rice mill.
4. On the paper it says, four hundred sacks of rice.
5. In the sacks was husk.
6. Come in, she says.
7. And he says, madam, I never opened a sack.
8. It was so hot, and I had a train to catch.
9. But I did not take one rupee.
10. You had this question for the night.
11. A mistake, or something worse?
12. And who decides that?
13. This is the work of vigilance.
14. Vigilance looks for one thing, and that is corruption.
15. So the first question is always the same.
16. Did he get something for it?
17. RBI names five signs.
18. He took a bribe.
19. He got a valuable thing from a customer, for nothing or too cheap.
20. He misused his position to get an advantage for himself or a friend.
21. He owns much more than his salary can explain.
22. Or he stole, forged or cheated.
23. One of these is enough, and it is a vigilance case.
24. Now three people, and you tell me for each one, vigilance case, yes or no.
25. A manager gets a new car from a borrower, for almost nothing.
26. A clerk types a wrong digit and reports it herself.
27. And a cashier signs with the name of a customer.
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 28. ***
28. The car, yes.
29. The wrong digit, no.
30. The false signature, yes.
31. But our young man is in between.
32. He was very careless, and he took nothing, or so he says.
33. For such cases there is no quick answer.
34. The bank must look at everything carefully and then ask, do we have a good reason to doubt his honesty?
35. So Sunanda does not decide it alone, and not today.
36. She sends the papers to the vigilance department.
37. There a woman gets up from behind a high pile of files.
38. Most people think I only punish, she says.
39. But look, my work has three parts.
40. Before anything happens, I make it hard to do wrong.
41. I move people to other desks, and I send them on leave.
42. That is preventive vigilance.
43. While it happens, I try to see it.
44. Surprise visits, strange accounts, people who live too well.
45. That is surveillance and detection.
46. Some books say detective vigilance.
47. And when it has happened, there is an inquiry, and then a punishment.
48. That is punitive vigilance.
49. Sometimes a fourth one is added, corrective vigilance.
50. It sounds good, but it is not one of the three.
51. Another word that you may meet is participative vigilance.
52. The CVC wants the customers and the citizens to take part, for example in the Vigilance Awareness Week.
53. That is an idea of the CVC, not a fourth box in this list.
54. Which of the three is it?
55. One, an officer has sat at the cash desk for five years and must now change.
56. Two, an officer loses two increments after an inquiry.
57. Three, somebody notices that the same signature is on every bill.
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 58. ***
58. Preventive.
59. Punitive.
60. And detective.
61. Who watches over this work from above?
62. Here there are two worlds, and you must not mix them.
63. In a public sector bank, the road goes up to Delhi.
64. There sits the Central Vigilance Commission, the CVC.
65. You know it already from the rule on anonymous complaints, the letter without a name.
66. It started in nineteen sixty-four, after the Santhanam Committee had looked into corruption.
67. Since two thousand and three it stands on its own law.
68. How many people sit at the top?
69. At most three.
70. One Central Vigilance Commissioner, and not more than two Vigilance Commissioners.
71. The President appoints them.
72. But first three people must give their advice, the Prime Minister, the Home Minister, and the leader of the opposition in the Lok Sabha.
73. They stay four years, or until they are sixty-five, whichever comes first.
74. So take a commissioner who starts at sixty-three.
75. How long can she stay?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 76. ***
76. Two years.
77. Then she is sixty-five.
78. Does the CVC look at every clerk in the country?
79. No, only at the senior people.
80. In public sector banks, from Scale Five up.
81. And inside each public sector bank there is a Chief Vigilance Officer, the CVO.
82. Can the bank take one of its own officers for this?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 83. ***
83. No.
84. He comes from another bank.
85. Would you like to investigate your old friends?
86. He stays three years, and two more are possible.
87. The names are so similar that people mix them up.
88. So who is the head of the CVC, the Chief Vigilance Officer or the Central Vigilance Commissioner?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 89. ***
89. The commissioner.
90. The officer sits in one bank.
91. How does RBI see this work in the public sector?
92. Four times a year the bank sends a return on its vigilance work, the Vigilance Monitoring Return, VMR.
93. The CVC also puts a clock on the CVO's desk.
94. When the CVC sends a complaint, the CVO has one month to look at it and decide what to do.
95. If an investigation is needed, the report is due in three months.
96. The twelve weeks you know are only for the letter of a whistle-blower, the PIDPI letter.
97. And every quarter the CVO tells the CVC how the work is going.
98. That is the Quarterly Performance Report, due by the tenth of the next month.
99. A complaint reaches the vigilance officer today.
100. In how many months must the investigation report be ready?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 101. ***
101. Three.
102. Teesta Bank is private.
103. No CVC, no CVO.
104. But RBI wants the same work here too.
105. The woman with the pile of files has this job.
106. She is the Chief of Internal Vigilance, the CIV.
107. She advises the head of the bank, and she speaks with the police.
108. But she must stay away from the daily business.
109. She does not sanction loans, and she does not buy things for the bank.
110. Why not?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 111. ***
111. Because then one day she would have to investigate herself.
112. And why must she speak with the police at all?
113. Because they hear one half of the story, and she hears the other.
114. So they meet from time to time and put the halves together.
115. How long does she stay?
116. Also three years, and up to two more, so five in one bank.
117. If she goes to another private bank with the same job, all her years together may not be more than six.
118. In the first week of every month she goes through all her open cases.
119. No file should sleep here.
120. Now a surprise.
121. An anonymous complaint, a letter without a name, arrives on her table.
122. For the CVC, and for RBI, it would be a dead letter.
123. Is it dead for her too?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 124. ***
124. No.
125. RBI says, she may look at it, if there is something in it.
126. This difference is a lovely trap.
127. One last difference between the two worlds is the police.
128. From last time, a private bank with a fraud of one crore or more.
129. Who gets it?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 130. ***
130. The state police, and the SFIO, the Serious Fraud Investigation Office.
131. And the CBI, that was for public sector banks, from six crore.
132. Now it is your turn, with four files.
133. We go to Machilipatnam, to Kolleru Bank, a public sector bank.
134. Yamini works there.
135. She has just started in the vigilance department, and her boss, Mathew, puts them on her table.
136. File one.
137. A branch head in Scale Five is under suspicion.
138. In file two it is an officer in Scale Two.
139. Which of the two goes to the CVC for advice?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 140. ***
140. The branch head.
141. From Scale Five up.
142. File three.
143. A manager in our own bank wants to become our new CVO.
144. He is honest, and everybody likes him.
145. Can he?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 146. ***
146. Not here.
147. He may apply for this post in another bank.
148. And file four.
149. A clerk has bought a flat, a farm and two cars in one year, and the salary is small.
150. Nobody has complained.
151. Is that a matter for us?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 152. ***
152. Yes.
153. Assets that the known income can't explain.
154. And the officer with the cap in his hands?
155. Three weeks later he sits in front of Sunanda again, and gets his answer.
156. The woman has gone through his accounts and all the papers, and has talked to the people at the mill.
157. He took nothing.
158. So it is no vigilance case.
159. Is he free then?
160. No.
161. He signed for something that he never saw.
162. For this the bank holds an ordinary inquiry against him, as for any other serious carelessness.
163. But nobody calls him a thief.
164. Tenzin asks, and if somebody finds such a mistake only after ten years?
165. The usual answer is this.
166. After four years, or after two internal audits have seen nothing, the bank normally lets an honest mistake rest.
167. But never a fraud, never a crime, and never bad intention.
168. Before you go, fill in the two worlds.
169. Public sector bank, who watches inside the bank, and who watches above?
170. And in a private bank, who is it inside?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 171. ***
171. The CVO inside, and the CVC above.
172. In the private bank it is the CIV.
173. And the three parts of the work?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 174. ***
174. Preventive, detective, punitive.
175. Before, during, after.
176. And the whole module ends with one picture.
177. Two houses.
178. On the left the public sector bank, with the CVO inside and the CVC far above it.
179. On the right the private bank, with the CIV inside and RBI above.
180. In the garden between them stand three trees, for before, during and after.
181. The young man still works at Teesta Bank.
182. They say that now he opens every sack himself, and that he has a small knife for it.
183. Tenzin has heard all this, and goes back to his table.
184. Not so long ago he came up from the branches and did not know what a compliance officer does all day.
185. Now a girl from a branch is standing at his table, and she asks him exactly this.
186. He pulls out a chair for her.
187. Sleep well, and thank you for walking this whole road with us.
