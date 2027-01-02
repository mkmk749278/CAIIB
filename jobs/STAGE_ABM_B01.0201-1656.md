# Boards for the class video ABM_B01

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/B/B01/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 262 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. On Joseph's very first Monday at Narmada Bank's regional human resources office in Bengaluru, two memos land on his desk before ten o'clock.
2. The first memo asks every branch for pending attendance sheets and leave encashment forms.
3. The second invites junior officers to a three-day workshop on credit appraisal.
4. Joseph reads both memos twice and looks across the table at Shanthi, who runs the regional office.
5. Both came from the human resources floor, he says, yet one feels like strict office paperwork and the other feels like helping people grow.
6. Welcome to our very first class on people at work.
7. Today we step behind the desk and learn what human resource teams really do.
8. Joseph spent six years on the loans desk, so he already knows how a branch looks from the customer side.
9. Today we stay beside him in Bengaluru for one working day.
10. By evening he will know what each of those two memos stands for, and how a bank decides how many people it needs.
11. Before Shanthi defines a single term, she pushes a tray of four live files across Joseph's desk.
12. File one is an advertisement to recruit twenty probationary officers.
13. File two is a salary revision sheet.
14. File three is a branch union notice about overtime hours.
15. File four is the credit appraisal workshop memo that Joseph noticed earlier.
16. She draws one big circle on her notepad and writes all four files inside it.
17. Every one of them belongs to Human Resource Management, or HRM.
18. Then, inside the big circle, she draws a smaller one around file four alone, the workshop.
19. That inner circle is Human Resource Development, or HRD.
20. This is the single relationship you must never mix up.
21. HRM is the broad umbrella that manages people from the day they apply until the day they retire.
22. HRD is a developmental subsystem inside HRM.
23. HRM runs the house.
24. HRD grows the people inside it.
25. Inside that big HRM umbrella sit several broad subsystems.
26. Acquisition brings the right people in: recruitment, selection and placement.
27. Compensation and maintenance look after them: pay and benefits, safety and industrial relations.
28. And HRD makes them grow: learning, appraisal and career.
29. HRM is an enabler.
30. HR people do not replace the branch manager.
31. They help the managers who run the daily business, called line managers, to look after their people, solve problems early, and bring out more from the team.
32. One question has come up in past exams more than once.
33. You get four choices and are asked which one is not a function of HRM, such as recruitment, training, performance appraisal, and financial management.
34. Financial management belongs to the finance and treasury department, never to HRM.
35. Cross it out the moment you see it.
36. Quick check.
37. First, is HRD a separate department standing beside HRM, or is it a part inside HRM?
38. Second, which subsystem of HRM handles recruitment, selection and placement?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 39. ***
39. HRD is a developmental subsystem inside HRM.
40. And recruitment, selection, and placement belong to the Acquisition subsystem.
41. Mid-morning, Joseph walks past the regional server room and sees rows of identical computers.
42. He asks Shanthi why two banks running the very same core banking software can still deliver wildly different service quality.
43. Shanthi points through the glass toward the branch officers working on the floor.
44. In the old agrarian era, land was the primary source of wealth creation.
45. In the industrial era, machines and factories led the way.
46. In today's knowledge era, the primary source of wealth creation is Human Capital.
47. Human capital means the collective knowledge, skills, abilities, and experience carried inside a bank's employees.
48. Competitors can buy the same software tomorrow, yet they cannot copy a skilled, committed team overnight.
49. One child of this knowledge era is ITES, Information Technology Enabled Services.
50. That is work like call centres and back offices that lives on people and computers.
51. Now, back to human capital.
52. That shift in how banks value people did not happen in one leap.
53. Management scholar Dave Ulrich and his co-authors mapped the evolution of human resources across four clear waves.
54. To feel the difference instead of mugging up labels, let us put one single branch headache into all four waves: long customer wait times at the branch loan desk.
55. Start on step one, Wave One: Administrative and Compliance.
56. Here HR focuses on rules, payroll and labour law compliance.
57. Facing our slow loan desk, a Wave One HR team checks attendance logs and makes sure branch clerks sign in on time.
58. Climb to step two, Wave Two: HR Practices.
59. Here HR builds professional internal systems for hiring, training, appraisal, and rewards.
60. Facing the same slow loan desk, a Wave Two HR team sharpens its recruitment test for loan officers and runs a structured credit-processing workshop.
61. Climb to step three, Wave Three: Strategic Partner.
62. Here HR sits at the management table and aligns people plans with the bank's internal business strategy.
63. Facing our slow loan desk, a Wave Three HR team studies the bank's five-year retail lending target and reallocates skilled credit staff to high-growth branches.
64. Now reach the top, Wave Four: HR from the Outside In.
65. Here HR stops looking only inside the bank's boardroom.
66. It looks outward to customers, investors, regulators, and local communities, then builds internal talent around what those external stakeholders value.
67. Facing our slow loan desk, a Wave Four HR team talks directly to small-business borrowers to find out why approvals feel painful.
68. Then it trains and rewards officers on transparent status updates and faster customer turnaround so customers stay loyal and investors see steady growth.
69. Notice the cleanest trap between the top two steps.
70. Wave three looks inside at strategy.
71. Wave four looks outside at the customer.
72. Quick check before we leave the four waves.
73. Suppose a bank's HR team meets major corporate clients and retail depositors to understand what they expect from digital banking, and then redesigns branch training and incentives around those expectations.
74. Is that Wave Three or Wave Four?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 75. ***
75. Wave Four, HR from the Outside In.
76. Starting with external stakeholders and working back into HR practices is the exact signature of Wave Four.
77. Before lunch, Joseph sits in on Shanthi's weekly review call with branch heads.
78. Within ten minutes he hears four different complaints.
79. Policy rates jumped unexpectedly, a new digital payments rule is still awaiting final clarity, three legacy software modules are clashing during end-of-day batch runs, and nobody knows how customers will react to a brand-new instant loan app.
80. Shanthi laughs gently and writes four bold letters on the board: V, U, C, A.
81. This is the VUCA framework, which describes the turbulent modern world every banker operates in.
82. Where did this word come from?
83. From the army, not from a bank.
84. The records of the United States Army War College show VUCA entering its course in the autumn of nineteen eighty-seven, to describe a world that was becoming hard to read.
85. Managers took it up later, because business faces the same four storms.
86. Let us unpack each letter cleanly with one small picture for each.
87. Volatility is speed.
88. Uncertainty is fog.
89. Complexity is tangles.
90. Ambiguity is no map.
91. V stands for Volatility.
92. It means rapid, sudden, large swings in the environment, like interest rates or bond yields jumping sharply in a matter of days.
93. The key clue is speed and size of change.
94. If a question uses the word turmoil, think of the letter V.
95. Turmoil is Volatility.
96. U stands for Uncertainty.
97. It means lack of predictability about what will happen next, like waiting in thick fog for a pending regulatory decision or a competitor's next move.
98. Even if you know the past, the future outcome is not yet visible.
99. C stands for Complexity.
100. It means many tangled rules, systems and teams where pulling one wire shakes five others.
101. Go slowly here, because past exams test the letter C often.
102. C is always Complexity: never Change, Crisis or Competition.
103. A stands for Ambiguity.
104. It means hazy reality with no historical precedent and no clear cause-and-effect rulebook.
105. You have no map because nobody has walked this exact road before.
106. What does all this do to a plan?
107. You get less time.
108. Lead time is the gap between deciding something and having it ready.
109. When a rule changes in a month, a training plan that needs a year is already late.
110. So plan in short steps, and keep checking.
111. Before she wipes the board, Shanthi adds a younger cousin of VUCA called BANI: Brittle, Anxious, Nonlinear and Incomprehensible.
112. It has come up only a few times, so remember those four words and that the last letter I stands for Incomprehensible.
113. Quick check on VUCA.
114. First, what does the letter C stand for in VUCA?
115. Second, which institution introduced the term VUCA in its nineteen eighty-seven curriculum?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 116. ***
116. C stands for Complexity.
117. And the term entered the curriculum of the United States Army War College in Fall nineteen eighty-seven.
118. After lunch, Shanthi takes Joseph on a fifteen-minute walk across the Bengaluru regional floor.
119. People think management history lives in dusty textbooks, she says.
120. Watch carefully and you will meet the founding thinkers right at our desks.
121. Their first stop is the central pension processing desk.
122. A supervisor stands beside a neat board showing the exact minutes each pension voucher takes, with the job broken into four repeatable steps so nobody wastes a single hand movement.
123. That stopwatch mindset comes straight from Frederick Winslow Taylor, the father of Scientific Management.
124. Taylor studied work scientifically using time studies to find the one best, fastest way to complete a task and tie pay to output.
125. Taylor did not invent every piece alone.
126. Decades earlier, Charles Babbage had laid the groundwork by showing how division of labour lowers costs and sharpens skill.
127. Right alongside Taylor, Henry Gantt built the visual Gantt scheduling chart while Frank and Lillian Gilbreth pioneered motion studies to cut wasted physical effort.
128. One more idea from this family.
129. The supervisor does not check every voucher.
130. She looks only when something is far away from the standard.
131. This is management by exception: routine work goes on without the boss, and only the unusual case comes to her.
132. Next, Joseph and Shanthi pass the reception lounge where a wealthy local builder is pressing a clerk to put his nephew straight onto a counter post without sitting the written exam.
133. Shanthi steps in politely, opens the bank's recruitment rulebook and explains that every candidate must clear the same merit test.
134. As they walk away, Shanthi names the thinker behind that rulebook: German sociologist Max Weber.
135. Weber championed formal Bureaucracy built on clear written rules, a defined chain of authority, and hiring strictly by merit rather than family favours or personal whims.
136. Just past reception, Joseph peeks into the bright staff lunchroom and the clean first-aid room.
137. Shanthi mentions Robert Owen, the nineteenth-century British reformer who proved at his New Lanark textile mills that investing in decent worker housing, education, and welfare lifts both dignity and commercial results.
138. Their third stop is the cheque clearing bay, and something looks odd.
139. Four veteran clerks who used to clear batches faster than anyone in the zone were split across two separate floors last week.
140. Even with the same machines and pay, their speed has dropped by a third.
141. This is the exact lesson of the famous Hawthorne Studies, led by Elton Mayo and his team in the nineteen twenties and thirties, which launched the Human Relations movement.
142. Researchers expected lighting and pay alone to explain factory output, yet they discovered that social bonds, group belonging, supervisor attention, and employee attitudes shape productivity powerfully.
143. Two words cleanly separate these early thinkers so far.
144. Taylor and Weber saw the organisation as a machine of rules, process, and system, which is the mechanistic approach.
145. Owen and Mayo saw people with their feelings and culture, which is the humanistic approach.
146. Test it.
147. A bank wants to improve its service.
148. One manager says, measure every step and write a stricter manual.
149. The other says, sit with the team and find out what bothers them.
150. Which approach is each?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 151. ***
151. The manual is mechanistic.
152. Sitting with the team is humanistic.
153. Mayo also pushed back against an old cynical view called the Rabble Hypothesis, which claimed that workers in a group act only out of narrow individual self-interest.
154. The Hawthorne findings showed that people at work are deeply social beings, not isolated gears.
155. Back near her room, a young officer is building a sheet that spots risky loans.
156. He lifts nothing and carries nothing; he is paid for what he knows.
157. Peter Drucker had a name for him already in nineteen fifty-nine, in his book The Landmarks of Tomorrow: the knowledge worker.
158. And Joseph notices one more thing: junior officers always study a senior's face before they speak, though no rule book asks them to.
159. Shanthi credits Edgar Schein, who showed that culture has three layers.
160. On top are artefacts you can see, like dress and seating.
161. Next are stated values that the bank says it believes.
162. Deepest are unspoken assumptions like not speaking before the senior does.
163. Quick check on Joseph's floor walk.
164. When that tight-knit clearing team slowed down purely because their social group was split apart, which classic management study and thinker explained why social relationships and supervisor attention drive productivity?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 165. ***
165. The Hawthorne Studies led by Elton Mayo, the foundation of the Human Relations movement.
166. Back at Shanthi's desk at three in the afternoon, the phone rings.
167. The Indiranagar branch manager wants an extra credit officer by Monday because one senior officer just put in retirement papers.
168. Joseph immediately reaches for a blank recruitment requisition form.
169. Shanthi gently puts her hand over the form.
170. Wait, Joseph, she says.
171. Before we hire even one person, HR asks three disciplined questions.
172. How many people will we need?
173. Whom do we already have?
174. And what is the exact gap between the two?
175. And where do you look for that person?
176. Inside the bank, or outside?
177. Promoting your own people is quick, and it keeps them happy.
178. But if a bank only ever looks inside, no new ideas come in, and slowly the performance itself goes down.
179. Papers have asked exactly this.
180. And one more question from the papers.
181. Suppose people keep leaving a bank, one after another.
182. Which HR function should work on it first?
183. Not recruitment.
184. Employee relations: listening to people, settling their grievances, making them want to stay.
185. Now come back to Shanthi's three questions before hiring: how many we need, whom we have, and the gap.
186. That disciplined process is Human Resource Planning, or HR Planning.
187. Its goal is simple and vital: having the right number of people, with the right skills, in the right branches, at the right time.
188. Let us work through Bengaluru zone's real numbers for the coming twelve months right on Shanthi's whiteboard.
189. Step one is the Supply Forecast.
190. You take an inventory of current employees and adjust for expected exits such as retirements, resignations, transfers out, and promotions.
191. Suppose Bengaluru zone has one hundred twenty branch officers on its rolls today.
192. Over the next twelve months, eight officers will retire and four officers will move up on promotion to the regional credit office.
193. Subtract eight and four from one hundred twenty, and your internal Supply Forecast is one hundred eight available officers.
194. Step two is the Demand Forecast: looking at new branches, new products and workload to predict how many officers the zone will need.
195. Managers predict it using their own judgement, past workload, timing tasks through work study or asking experts in rounds until they agree under the Delphi technique.
196. In Bengaluru zone, Narmada Bank is keeping all one hundred twenty existing branch seats active and opening three new suburban branches that need fifteen additional officers.
197. Add fifteen to one hundred twenty, and your total Demand Forecast is one hundred thirty-five officers.
198. Step three is measuring the Gap.
199. Compare Demand of one hundred thirty-five officers against internal Supply of one hundred eight officers.
200. One hundred thirty-five minus one hundred eight leaves a Shortage of twenty-seven officers.
201. Supply is who stays.
202. Demand is who you need.
203. And the Gap tells you whether to hire or redeploy.
204. Now, what action plan does a bank build once it knows the gap?
205. When Demand exceeds Supply, you face a Manpower Shortage.
206. Your remedies are external recruitment, internal promotions or transfers from surplus zones, targeted training to upgrade existing staff, temporary overtime, or outsourcing non-core tasks.
207. What if the numbers flip and Supply exceeds Demand, say after a bank merger or heavy digital automation?
208. Then you face a Manpower Surplus.
209. Notice how carefully banks handle a surplus.
210. First come gentler, humane steps: a hiring freeze so you do not replace people who retire or resign naturally, redeploying and retraining surplus staff into growing digital or sales desks, and offering Voluntary Retirement Schemes, or VRS, to encourage early retirement.
211. Layoffs or retrenchment sit strictly as a painful last resort.
212. And who wanted those bank mergers in India?
213. The Narasimham Committee.
214. It recommended merging banks into fewer, stronger institutions for greater efficiency and stability, not opening more banks or restricting mergers to private banks alone.
215. Quick check.
216. A bank merges two branches in the same street and now has ten clerks too many.
217. Three ideas are on the table: overtime for the others, hiring a few trainees, or not replacing the two clerks who retire in May.
218. Which one fits a surplus?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 219. ***
219. Not replacing the two who retire.
220. That is a hiring freeze, and the number comes down without hurting anybody.
221. Overtime and hiring are for a shortage; here they would make things worse.
222. Now let us test your sharper eye on a clean case study.
223. Meet Raghav, who heads a newly reorganised regional zone at a mid-sized bank.
224. Listen carefully to two distinct challenges hitting Raghav's zone this quarter.
225. Challenge one: over three straight weeks, sudden liquidity swings in the money market cause local bulk-deposit rates to jump up, fall sharply, and jump again so fast that Raghav must revise his branch deposit-rate circular three times in twenty-one days.
226. Challenge two: the bank launches a brand-new digital co-lending product with zero historical data and no established cause-and-effect rulebook.
227. When applications suddenly double in week two, Raghav's branch managers genuinely cannot interpret whether the surge means healthy new borrowers or hidden default risk.
228. Now the question.
229. Which letter of VUCA is challenge one, and which is challenge two?
230. And why not the other two letters?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 231. ***
231. Challenge one is Volatility, and Challenge two is Ambiguity.
232. Look how cleanly they separate from the other two letters.
233. In Challenge one, the rate swings are already happening in plain sight at high speed, three revisions in twenty-one days.
234. Speed and magnitude of swings is pure Volatility, not Uncertainty about an unseen future event.
235. In Challenge two, there is zero historical precedent and no clear cause-and-effect link between the surge and risk.
236. Having no map to interpret what a signal means is pure Ambiguity.
237. And Complexity does not fit either challenge because neither problem comes from dozens of tangled, interdependent legacy systems or overlapping rulebooks.
238. Six short questions to finish, on points we have not tested yet.
239. Question one: who wrote the nineteen fifty-nine book The Landmarks of Tomorrow and introduced the concept of the knowledge worker?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 240. ***
240. Peter Drucker.
241. Remember both the book title and the year, nineteen fifty-nine.
242. Question two: in the VUCA framework, what exact word does the letter U represent?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 243. ***
243. Uncertainty.
244. Remember our hook: Uncertainty is fog about what will happen next.
245. Question three: when Shanthi refused a visitor's request to hire his nephew without the written test, which early management thinker's principle of formal written rules and hiring by merit was she applying?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 246. ***
246. Max Weber, the pioneer of formal Bureaucracy.
247. Question four: a quick headcount sum for you.
248. Suppose a banking zone forecasts a Demand of ninety officers for next year, and after retirements its internal Supply Forecast stands at seventy-eight officers.
249. Does the zone face a shortage or a surplus, and by how many officers?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 250. ***
250. A shortage of twelve officers.
251. Demand of ninety minus Supply of seventy-eight leaves twelve seats to fill through recruitment, transfers, or promotions.
252. Question five: which nineteenth-century reformer demonstrated at the New Lanark mills that investing in worker welfare, housing, and education strengthens business performance?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 253. ***
253. Robert Owen.
254. Question six: when a bank's HR department moves past routine payroll paperwork and starts building structured recruitment tests, appraisal systems, and training workshops internally, which of Dave Ulrich's four waves is that?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 255. ***
255. Wave Two, HR Practices.
256. Wave One is compliance and paperwork, Wave Two is professional HR practices, Wave Three is internal strategic partner, and Wave Four is outside-in.
257. By five o'clock in Bengaluru, Joseph closes his notebook with a much clearer picture than he had over those two morning memos.
258. He now sees how HRM runs the house while HRD grows the people inside it, how HR evolved from paperwork to outside-in value, how VUCA names the storms, how early thinkers still live on the branch floor, and how HR Planning counts heads before a crunch hits.
259. One small thing for your own branch.
260. Pick one routine people headache at your desk and ask yourself: would a Wave One HR team, a Wave Two team, a Wave Three team, or a Wave Four team solve it best?
261. Two morning memos, and one of them reached the strategy table.
262. Next time, the four hats that Shanthi wears there.
