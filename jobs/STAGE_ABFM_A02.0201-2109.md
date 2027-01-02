# Boards for the class video ABFM_A02

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abfm/A/A02/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 202 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small. The question itself takes two lines at most; an answer in the map at most 32 letters.
6. Each line belongs to the sentence that says it: never two lines on one sentence when the voice says the second one later.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Morning sun slips through the Hubballi window as Ranjani lays two branch reports on the table.
2. One is a busy cash hub, and the other is a quiet semi-urban branch.
3. Harsha leans forward and asks whether Mandovi Bank should use one single best method for every branch across the region.
4. Ranjani taps both folders and says it depends on the branch and its people, not a single mould.
5. Ketan pours tea with a dry smile.
6. In thirty years here I have worked under three kinds of boss, he says, and today you meet the first two kinds.
7. One kind runs an office like a clock.
8. The other runs it like a family.
9. Let us start in Karwar, where Ketan spent his first posting.
10. The cash section chief, Mr.
11. Pinto, walked the floor with a brass stopwatch in his palm.
12. Mr.
13. Pinto broke note-bundle tying into eleven small hand movements, cut every wasted reach, and wrote down one standard way to tie a packet.
14. Harsha grins and guesses that all this timing was only to catch lazy clerks.
15. Think about it for a moment.
16. Mr.
17. Pinto trained every clerk himself.
18. So what was he really after?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 19. ***
19. More output from the same effort, by finding the best way to do each task.
20. This is Scientific Management, first set out by Frederick Winslow Taylor in nineteen eleven, in his book Principles of Scientific Management.
21. Many people simply call it Taylorism.
22. Mr.
23. Pinto replaced guesswork with measured steps, trained each clerk carefully, watched them follow the method, and kept planning at his desk while clerks executed at the counter.
24. Now watch Mr.
25. Pinto's pay slip rule for voucher sorting.
26. The standard quota is one hundred slips in a shift.
27. Below one hundred slips, a clerk earns four rupees per slip.
28. At one hundred slips or more, every slip pays six rupees.
29. That higher rate above quota is differential piece-rate pay, and modern sales commissions borrow the same idea.
30. It is quite different from paying a flat daily wage regardless of output.
31. Harsha picks up a scratch pad.
32. Clerk A sorts ninety-five slips today, so how much does Clerk A earn in rupees?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 33. ***
33. Ninety-five is below one hundred, so the rate is four rupees a slip, and ninety-five times four equals three hundred eighty rupees.
34. Clerk B sorts one hundred five slips today, so how much does Clerk B take home in rupees?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 35. ***
35. One hundred five meets and beats the quota, so the rate jumps to six rupees a slip, and one hundred five times six equals six hundred thirty rupees.
36. Look at the two pay slips together, says Ranjani.
37. Only ten more vouchers, and two hundred fifty rupees more.
38. That jump is what makes a clerk reach for the quota.
39. Taylor worked in factories, Ketan says, and there he went one step further.
40. He wanted supervision itself split among up to eight specialist foremen, one for speed, one for repairing the machines, and so on.
41. Harsha blinks.
42. Eight bosses for one clerk?
43. Did every thinker agree to that?
44. Ketan laughs.
45. My next boss was a clock too, he says, only much higher up.
46. In Dharwad, Regional Chief Mr.
47. Kulkarni ran the whole circle from a wide desk on the sixth floor.
48. One morning a clerk ran a paper slip up six floors for permission to fix a minor clearing date, and ran it six floors back down.
49. Mr.
50. Kulkarni stepped out and told the two section heads at the same level to speak straight across the corridor for urgent clearing matters, and just copy him afterward.
51. That long vertical line is the scalar chain, and Mr.
52. Kulkarni's shortcut across peers is the gang plank.
53. Mr.
54. Kulkarni kept a worn blue book of fourteen adaptable rules on his shelf, written not as rigid laws but as flexible guides.
55. That came from Henri Fayol's Administrative Theory in nineteen sixteen, translated into English in nineteen twenty-nine as General and Industrial Management.
56. Note the level difference.
57. Taylor focused on frontline shop-floor managers, whereas Fayol focused on top managers setting direction and is honoured as the founder of modern management methods.
58. Harsha writes in his notebook: nineteen eleven, the book for top managers.
59. Listen to that line again.
60. What has he mixed up?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 61. ***
61. Two men.
62. Nineteen eleven is Taylor, with Principles of Scientific Management, written for the shop floor.
63. The book for top managers is Fayol's General and Industrial Management, and it came in nineteen sixteen.
64. One busy Friday in Dharwad, Ketan got opposite orders from two senior officers at the same desk and stood frozen with two ledgers in his hands.
65. Mr.
66. Kulkarni stopped both seniors and opened the blue book.
67. Fayol's list starts with division of work, so that each person becomes good at one job.
68. Next come authority to give orders, and discipline in following them.
69. The fourth rule settled Ketan's trouble, and the fifth sits right beside it.
70. The fourth is unity of command: one boss for each employee, so nobody gets two orders.
71. The fifth is unity of direction: one head and one plan for all work with the same objective.
72. Harsha nods.
73. So unity of direction means that the whole team gets along well?
74. No, says Ranjani.
75. For that, Fayol has another rule among his fourteen.
76. It is Esprit de Corps, French for team spirit.
77. Keep the team together, let people trust each other, and never rule them by dividing them.
78. Unity of direction is about the plan.
79. Esprit de Corps is about the people.
80. Still in Dharwad, a local dignitary once walked in asking Mr.
81. Kulkarni to bend a transfer order for his nephew, and Mr.
82. Kulkarni pointed to the written circular instead.
83. No favour, no mood, no family name could override the rulebook, the clear hierarchy, or promotion on merit.
84. The rule looks at the case and never at the person.
85. To look at the case and never at the person, that is called impersonality.
86. That ideal belongs to Max Weber, in nineteen twenty-two.
87. He called it legal-rational authority: people obey the office and the written rule.
88. In his bureaucracy it is the middle managers who carry out the strategy, by law and by precedent.
89. Weber set it against two older kinds of power, Ketan adds.
90. In traditional authority you obey a man because his family has always ruled.
91. In charismatic authority you obey him because he charms you.
92. And bureaucracy did not mean red tape to Weber.
93. It meant a fair office with no favourites.
94. Put Taylor, Fayol, and Weber together and you have the Classical School, which treats the bank like a well-oiled machine and staff like machine parts.
95. Ranjani sums up what this Classical, or Traditional, model cares about in a bank.
96. Efficiency and technology come first.
97. Money is watched through strict accounts, decisions stay at the top, and errors are found and corrected.
98. Its blind spot is equally clear, because it neglects motivation, leadership, and informal human communication.
99. Before we leave this school, Ranjani wants Harsha to see where its neat rules start to fight each other.
100. She hands him a list of forty branches and asks him to sort them into departments.
101. Harsha tries.
102. By the kind of work, home loans here and crop loans there: that is purpose.
103. By the skill or the machine, like one centre that does all the clearing: that is process.
104. By the customer, like farmers in one and pensioners in another: that is persons.
105. And by the district: that is place.
106. Those are Luther Gulick's four Ps of departmentalisation.
107. Then Ranjani holds up one card, the Hubballi home loan branch.
108. Does it go under purpose, or under place?
109. Both, says Harsha, and there is the trouble: the four Ps overlap.
110. Ketan points out the same snag in the old rulebooks.
111. One proverb urges specialization, yet another urges a single boss, and they collide in real corridors.
112. That was Herbert Simon's famous criticism.
113. The classical principles, he said, are like proverbs: they come in pairs, and the two contradict each other.
114. Now Ketan sets down his cup and smiles.
115. Time to meet the second kind of boss, he says, and we drive into the green hills of Sirsi.
116. At the Sirsi semi-urban branch, manager Mrs.
117. Kamat never started the morning with a stopwatch.
118. She pulled up a chair, poured tea, and asked people how they were.
119. Two clerks there fought over the heavy pension counter on the first of the month.
120. Neither wanted it.
121. One asked the boss to order somebody, and the other wanted to cut the shift in half.
122. Instead, Mrs.
123. Kamat asked why each one disliked that desk.
124. One had to drop a child at school.
125. The other could not read the small print any more.
126. So one now gives out the tokens from early morning, the other takes the counter after the school run, and both are happy.
127. That quiet wisdom echoes Mary Parker Follett, who applied human relations to fix the blind spots of scientific management through three conflict options.
128. Dominance lets one side dictate terms, which rarely lasts.
129. Compromise forces both to give up something, while integration finds a new way, where both sides get what they need.
130. Harsha asks whether any factory ever proved that attention and tea could rival wages.
131. Ranjani tells the story of a giant Western Electric plant at Hawthorne, near Chicago, with twenty-five thousand workers.
132. Harsha is sure that Elton Mayo started these Hawthorne Studies.
133. Many books put only Mayo's name on them.
134. Ranjani shakes her head.
135. Scholars from MIT began them in nineteen twenty-four.
136. Elton Mayo joined in nineteen twenty-seven, studied the findings, and later made them famous.
137. Ketan nods with a smile.
138. Getting that three-year gap right keeps the whole story straight.
139. In the Illumination study, output rose even when engineers dimmed the room lights, leaving the lighting test inconclusive.
140. In the Relay Assembly Test Room, being watched and heard lifted morale.
141. Then came the Bank Wiring Observation Room in nineteen thirty-one to nineteen thirty-two, where workers agreed informally to slow down together even when faster work paid extra money.
142. So the Hawthorne studies never claimed wages do not matter.
143. They proved that money still matters, yet informal groups and attitudes shape output alongside pay.
144. Ranjani sums it up.
145. The Neoclassical, or Human Relations, school is about motivation, communication, and informal groups.
146. And your third kind of boss, asks Harsha, a clock or a family?
147. Neither, says Ketan.
148. He trusted numbers, models and experiments.
149. The books call that the Quantitative school, and you will meet him in the next class.
150. Before that, let us see whether you can tell the clock from the family.
151. Here is a short five-question case from Gandak Commercial Bank in Kalaburagi.
152. Padmaja runs the branch, Shashank handles cash, and Vasanti runs loans.
153. Case question one.
154. Padmaja times Shashank's note counting to drop three extra gestures and cuts cash tally mistakes.
155. Which classical thinker does that match, and why not Fayol?
   *** PAUSE of 9 seconds: the student works. The answer may not be on the board before sentence 156. ***
156. That matches Frederick Winslow Taylor and scientific management, because it studies frontline hand motions and tasks.
157. Fayol focused on top-level administration instead.
158. Case question two.
159. Vasanti receives opposite recovery targets from two regional deputies on the same Monday morning.
160. Which principle is broken, and why not unity of direction?
   *** PAUSE of 9 seconds: the student works. The answer may not be on the board before sentence 161. ***
161. Unity of command is broken, because one employee is getting orders from two bosses.
162. Unity of direction is about one head and one plan for shared activities.
163. Case question three.
164. When two clerks argue over evening vault closing, Padmaja invents an earlier cash-count slot so neither loses overtime or family time.
165. Which Follett method is that?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 166. ***
166. That is integration, a creative win-win.
167. Dominance would force one clerk's way, and compromise would make both give up part of what they need.
168. Case question four.
169. Shashank sees a clerk team quietly capping daily cheque scanning despite a bonus slab.
170. Which Hawthorne room mirrors that exact group behavior?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 171. ***
171. The Bank Wiring Observation Room from nineteen thirty-one to nineteen thirty-two mirrors it, showing informal group norms restricting output despite pay incentives.
172. Case question five.
173. A Kalaburagi customer begs Padmaja to ignore a KYC circular because they attended the same college.
174. Padmaja refuses politely, citing written rules.
175. Which Weber feature is that?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 176. ***
176. That is impersonality under legal-rational authority, applying written rules equally instead of personal ties or favour.
177. Back in Hubballi, Ketan pours one more round of tea.
178. Five quick questions, he says, and then you can go home.
179. Question one from Harsha: a regional office groups branches by loan product and by district at the same time, causing clashes.
180. Which classical framework shows that exact overlap?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 181. ***
181. Luther Gulick's four Ps of departmentalisation: Purpose, Process, Persons, and Place.
182. They often overlap.
183. Question two from Ketan: which scholar compared the classical principles to proverbs that contradict each other?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 184. ***
184. Herbert Simon.
185. His favourite pair: one rule asks for many specialists, and the next asks for a single boss.
186. Question three from Ranjani: in which year did Henri Fayol's book appear in English, and did he treat his fourteen principles as rigid laws?
   *** PAUSE of 9 seconds: the student works. The answer may not be on the board before sentence 187. ***
187. Nineteen twenty-nine.
188. And no, to Fayol they were flexible guides, never rigid laws.
189. Question four from Harsha: which managerial level did Max Weber emphasise, and which two authority types sit outside his legal-rational model?
   *** PAUSE of 9 seconds: the student works. The answer may not be on the board before sentence 190. ***
190. Middle managers, who carry out the strategy.
191. And outside his model stand traditional authority and charismatic authority.
192. Question five from Ranjani: why was the Illumination study at the Hawthorne plant judged inconclusive?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 193. ***
193. Because the output kept rising even when the engineers dimmed the lights.
194. Harsha closes his notebook.
195. Upstairs somebody is still counting slips, and downstairs somebody is singing.
196. One small thing for today.
197. Take a page with two columns, Taylor and Fayol, and write one example from your own branch under each.
198. And look for one rule in your team that nobody ever wrote down.
199. One kind of boss watched the clock, and the other listened to the people.
200. Both looked only inside the four walls of the branch.
201. When a sudden RBI circular, a rival bank's app, and a salary-day queue hit Hubballi at the same hour, what would the third kind of boss do?
202. Take that question back to your desk, and we will open the door to the third kind of boss next time.
