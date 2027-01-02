# Boards for the class video ABM_B02

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/B/B02/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 336 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. On a busy Monday at Narmada Bank's Regional Human Resource office in Bengaluru, Joseph stares at three piles on his desk: a stack of transfer requests, a note from the regional head asking for thirty new digital-lending officers before March, and a complaint from a suburban branch about burnout.
2. Six months ago, Joseph sat in a credit branch sanctioning loans.
3. Now he turns to his boss, Shanthi, the Regional Human Resource Manager, and asks: are we clerks who process files, or are we supposed to shape where this region goes?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 4. ***
4. Good to have you in class.
5. Joseph's question is the exact spine of today's lesson: what an HR professional actually does, how Strategic Human Resource Management ties people work to business goals, and how India's HR function grew from old factory welfare laws into the Four Labour Codes in force today.
6. At the close of our previous class, I left you with the four hats of an HR manager.
7. Shanthi gives Joseph the short answer right at his desk: you wear the administrative hat to keep records clean, the employee-care hat to hear staff, the strategic hat to match people to targets, and the change hat when the bank transforms.
8. Every single pile on Joseph's table belongs to one of those hats.
9. Once you see which hat fits which job, the whole chapter clicks into place.
10. Shanthi turns to the whiteboard.
11. Joseph remembers the two circles from last class: HRM runs the whole house, and HRD, inside it, grows the people.
12. So today they go one step further: what does the person who runs all this actually do?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 13. ***
13. Now Joseph points back at his three messy piles and asks: how do textbooks organise all the roles an HR professional plays?
14. Shanthi puts up the most famous map in the subject, built by Dave Ulrich in nineteen ninety-seven.
15. Ulrich split HR work along two axes.
16. Top to bottom asks whether the work looks at the future and strategy, or at day-to-day operations.
17. Left to right asks whether the focus is on processes and systems, or on people.
18. Those two axes create four boxes, and each box is one of Ulrich's four key roles.
19. Let us fill all four boxes using Joseph's own desk at Narmada Bank.
20. Top left, future-focused and process-focused, is the management of strategic human resources, widely called the Strategic Partner role.
21. When Shanthi translates the regional head's digital-lending target into a hiring and training blueprint, she sits in this box.
22. Bottom left, day-to-day and process-focused, is the management of firm infrastructure, widely called the Administrative Expert role.
23. When Joseph runs error-free payroll, transfer orders, and leave records quickly and cleanly, he is acting as an Administrative Expert.
24. Bottom right, day-to-day and people-focused, is the management of employee contribution, widely called the Employee Champion role.
25. When Joseph visits that burnt-out suburban branch, listens to tellers, and raises their staffing gap with management, he is an Employee Champion.
26. Top right, future-focused and people-focused, is the management of transformation and change, widely called the Change Agent role.
27. When Narmada Bank moves from paper credit files to a new digital workflow and Shanthi helps staff let go of old habits without panic, she is a Change Agent.
28. Notice that Ulrich's model has been asked in past exams as a match-the-following set.
29. If you only memorise the short nicknames and forget the formal phrases, strategic human resources, firm infrastructure, employee contribution, transformation and change, an exam option can catch you off guard.
30. Let us test that right now.
31. At Narmada Bank, Joseph streamlines the medical-reimbursement portal so claims settle in two days instead of twenty.
32. Which Ulrich role is he performing, and which axis pair does it sit on?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 33. ***
33. Administrative Expert, management of firm infrastructure, sitting on day-to-day operations and processes.
34. Four boxes, one short line to carry them: Strategy, Systems, People, Change.
35. Ulrich's four chairs.
36. Beyond Ulrich's four chairs, exams also test a five-role list of HR work.
37. Watch Joseph do all five in one week.
38. He helps a branch that is short of people: the supportive role.
39. He studies why officers leave, and builds a better transfer system: system development and research.
40. He plans the training budget and follows it up: the managerial role.
41. He teaches new officers a skill: developing competence.
42. And he helps two quarrelling teams to talk to each other again: the process role.
43. Joseph runs a survey to find out why so many clerks fall sick in March.
44. Which of the five is it?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 45. ***
45. System development and research.
46. He is looking for the cause.
47. Now one more set of names.
48. Indian banking study material also gives HR work four role titles: the Core role, the People role, the Organisational Value role, also called the Value-Added role, and the Business Transformation role.
49. They describe much the same work in simpler words.
50. Hear each one on Shanthi's desk.
51. Core is the daily foundation: hiring, pay, compliance.
52. People is support, morale and capability.
53. Organisational Value is work that raises productivity and shows in the results.
54. Business Transformation carries the bank through a big change.
55. So when an option says role titles like Core or People, use this set; when it says infrastructure or contribution, it is Ulrich.
56. One more role question pops up again and again, and it has been asked in past exams directly: what is the primary role of an HR professional as an enabler?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 57. ***
57. Joseph thought an HR officer runs branches from the regional office.
58. Shanthi corrects him gently: HR does not run the cash counter or sanction loans.
59. HR's primary role as an enabler is to support the managers who run the business, and their staff, with the right tools, training, policies and work climate, so that they can do their best work.
60. Look at the difference between a controller and an enabler.
61. A controller sits in headquarters saying no.
62. An enabler removes the roadblocks, so that a branch manager can coach and motivate the team.
63. That branch manager has a name in management books: a line manager.
64. And that brings us to a favourite distinction, line functions and staff functions.
65. Who is on the line at Narmada Bank?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 66. ***
66. A branch manager, a regional business head, or a credit-sanctioning head performs a line function: they directly deliver the bank's core business of deposits, loans, and customer service, and hold direct authority over branch teams.
67. Now contrast that with a staff or corporate function.
68. Framing corporate HR policy, designing appraisal systems, or advising top management on labour compliance is a staff or corporate function, not a line function.
69. Quick check with four activities: sanctioning a branch loan, opening a customer's account, supervising the tellers, and drafting the leave rules for the whole bank.
70. Which one is not a line function?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 71. ***
71. Drafting the leave rules.
72. Nobody at the counter is served by it directly; it is advice and policy for the whole bank, so it is a staff function, also called a corporate function.
73. The two sides meet at one place, though.
74. Udai Pareek, the scholar who helped to start HRD in India, pointed it out in nineteen ninety: even line managers work as Human Resource Development facilitators.
75. Every time a branch manager coaches a probationary officer on credit risk, or gives calm feedback after a tough customer call, that manager is doing HRD on the floor.
76. It works the other way too.
77. Shanthi is an HR person, but for Joseph she is simply his manager.
78. She gives him work, checks how long it takes, and keeps him growing: a higher qualification, a study circle, time with technical experts.
79. And one thing more: a real problem to solve as a small project.
80. So there are four ways to develop HR people: a higher qualification, a study circle, technical experts, and project study.
81. If a question lists all four, all four are right.
82. Line or staff?
83. One short sentence keeps them apart.
84. HR builds the road; line managers drive the car.
85. Would Joseph make a good HRD manager himself?
86. He asks Shanthi what it takes.
87. She turns to the classic Indian answer, by Udai Pareek and T.V.
88. Rao.
89. Pareek and Rao grouped the qualities of an effective HRD manager into three clean buckets: Technical, Managerial, and Personality attributes.
90. Technical attributes are about knowing the craft: how training, appraisal and career planning work, how to find out what is going wrong inside an organisation, and how the human mind works.
91. Managerial attributes cover running the function smoothly: planning, organising, coordinating with line heads, communicating clearly, and getting work executed on time.
92. Personality attributes cover the inner human qualities of the HR professional: empathy, objectivity and fairness, openness to feedback, integrity, and one phrase that has been asked in past exams more than once: concern for excellence.
93. Here is one more sign of a good personality.
94. When the team wins, he shares the credit.
95. When it fails, he does not point at others.
96. Now come back to concern for excellence, because it is easy to file in the wrong place.
97. A manager also cares about good work, so why not Managerial?
98. Because Managerial is about organising the work.
99. Wanting it to be excellent, even when nobody is checking, is the person.
100. Now two people.
101. Officer one listens to both sides and never plays favourites.
102. Officer two can build a good appraisal system from a blank page.
103. Which bucket is each one showing?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 104. ***
104. Fairness is Personality; it is who the person is.
105. Building an appraisal system is Technical; it is knowledge of the craft.
106. Later that afternoon, the regional head walks into Shanthi's cabin.
107. Narmada Bank has just announced a three-year goal: double small-business digital loans in Karnataka while cutting branch turnaround time in half.
108. Joseph's first instinct is to post a standard clerk recruitment notice and book a generic two-day classroom seminar.
109. Shanthi stops him: that is traditional HR reacting to orders.
110. What the regional head needs is Strategic Human Resource Management.
111. What is Strategic Human Resource Management, or SHRM?
112. It is the deliberate linking of human resource strategy with the organisation's strategic goals and objectives in order to improve business performance.
113. Look at the difference in starting point.
114. Traditional HR starts inside the HR office: what training calendar did we run last year?
115. Strategic HRM starts in the boardroom: where is the bank trying to win three years from now, and what people capabilities will make that win possible?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 116. ***
116. In nineteen ninety, Dave Ulrich and Dale Lake captured this link in three interlocking elements: business strategy, organisational capabilities, and HR practices.
117. Walk that triangle at Narmada Bank.
118. The business strategy is doubling small-business digital loans.
119. The organisational capability needed is fast, accurate digital credit underwriting.
120. And the HR practices are hiring data-savvy credit officers, training branch teams on digital risk, and rewarding clean, fast turnaround rather than raw file volume.
121. Eleven years later, in two thousand and one, Brian Becker, Mark Huselid, and Dave Ulrich sharpened the picture by separating Technical HRM from Strategic HRM.
122. Technical HRM deals with the reliable delivery of HR basics: recruitment, payroll, compensation, and statutory compliance.
123. You cannot skip Technical HRM; if salaries arrive late, nobody cares about strategy.
124. Strategic HRM goes beyond basics to build what Becker, Huselid, and Ulrich called a High-Performance Work System, or HPWS: a system where every element of HR is designed to lift the overall quality of human capital across the whole organisation.
125. Quick check with two pieces of work.
126. Joseph corrects a mistake in the overtime payment of twelve clerks.
127. Shanthi redesigns hiring, training and rewards together, so that every officer in the region becomes stronger.
128. Which one is Technical HRM, and which is Strategic HRM?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 129. ***
129. Correcting the payment is Technical HRM: a basic, delivered well.
130. Redesigning everything together is Strategic HRM, and what she is building is a High-Performance Work System.
131. What must a person be able to do for such work?
132. The Society for Human Resource Management, an American body for HR people, is also shortened to SHRM.
133. It lists nine competencies, and papers have asked three or four of them.
134. Let us sort them into three groups.
135. About people: relationship management, communication, and global and cultural effectiveness.
136. About character: leadership, and ethical practice.
137. About the job: business acumen, consultation, critical evaluation, and of course HR expertise.
138. Which set comes fully from that list?
139. One: communication, cash handling, business acumen.
140. Two: relationship management, communication, business acumen.
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 141. ***
141. Set two.
142. Cash handling is a good thing at a counter, but it is not on the list.
143. Now the most important idea in Strategic HRM: fit.
144. Shanthi draws a bridge, with a pillar standing top to bottom, and a beam lying left to right.
145. The top-to-bottom pillar is called vertical fit, also known as external fit.
146. Vertical fit means aligning HR policies consistently with the organisation's overarching business strategy across every level of hierarchy.
147. If Narmada Bank's business strategy is fast digital lending, vertical fit means HR hires tech-comfortable officers and builds digital credit training: instead of hiring purely for manual ledger skills.
148. The left-to-right beam is called horizontal fit, also known as internal fit.
149. Horizontal fit means all your HR practices hang together as a coherent, self-reinforcing system rather than fighting each other.
150. Scholars call this combining of mutually supportive practices bundling: developing and running several HR practices in unison so that hiring, training, appraisal, and rewards all pull in the same direction.
151. Watch what happens when horizontal fit breaks at Narmada Bank.
152. Suppose Shanthi trains officers for three weeks on careful, customer-first small-business lending, but the appraisal system still gives ninety per cent of its bonus weight to raw account count opened per day.
153. Those two HR practices are fighting each other.
154. Training says take care; appraisal says rush.
155. Without horizontal fit, even a smart strategy fails on the branch floor.
156. A strategy succeeds only when you combine both: vertical or external fit with business strategy, and horizontal or internal fit across HR practices.
157. Two directions, then.
158. Vertical aims up at business goals; horizontal links practices side by side.
159. Let us test that bridge on a live example.
160. Suppose Narmada Bank decides to expand rural agri-finance, so HR shifts recruitment toward agriculture graduates.
161. Which fit is that?
162. And if HR also aligns its rural posting allowance, agri-training, and seasonal appraisal cycle so none of them clash, which fit is that?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 163. ***
163. Matching hiring to the agri-finance business goal is vertical or external fit.
164. Making allowance, training, and appraisal reinforce one another is horizontal or internal fit, also called bundling.
165. But how will Shanthi know whether all this is really holding on the branch floor?
166. She cannot see it from the regional office.
167. So she asks the people who work there, once a year, through an HR climate survey.
168. An HR climate survey measures how employees actually experience the workplace: their morale, engagement, trust in leadership, clarity of communication, and whether HR policies feel fair on the branch floor.
169. Think of it as a stethoscope for Strategic HRM.
170. Strategy looks tidy on headquarters slides; an HR climate survey tells Shanthi whether that strategy is energising branches or quietly burning them out.
171. Now Joseph asks a question that puts everything in perspective: how did Indian organisations move from the old factory-clerk era to Strategic HRM?
172. Shanthi clears the whiteboard and draws one timeline stretching across a full century, from nineteen twenty-three to twenty twenty-six.
173. Notice that the earliest roots of HR in India were not about strategy at all: they were statutory welfare and employment laws.
174. And one historical fact here has been asked in past exams repeatedly.
175. The law counted as India's earliest on employment and employee welfare is the Workmen's Compensation Act of nineteen twenty-three, which made employers compensate workers injured on the job.
176. Its name was later changed to the Employee's Compensation Act.
177. Right after Independence came nineteen forty-eight, a landmark year with two big statutes.
178. First, the Employees' State Insurance Act of nineteen forty-eight: India's first major post-Independence social security law, covering sickness, maternity, and employment injury benefits.
179. Second, in the very same year, the Factories Act of nineteen forty-eight.
180. Under Section forty-nine of that Act, every factory ordinarily employing five hundred or more workers had to appoint a dedicated Welfare Officer.
181. That single clause created the earliest generation of full-time personnel and welfare officers in Indian industry.
182. Eleven years later came an Act with a long name and a simple rule: the Employment Exchanges, Compulsory Notification of Vacancies, Act of nineteen fifty-nine.
183. Before filling certain posts, employers had to tell the public employment exchange about the vacancy.
184. Two years after that came the Apprentices Act of nineteen sixty-one, built to regulate and promote structured on-the-job apprenticeship training across Indian industry.
185. Hold on to that name, because unlike many older laws, the Apprentices Act of nineteen sixty-one is still in force today.
186. Two of those five old laws are asked by name.
187. Which Act was India's earliest employee welfare and compensation statute, and which nineteen fifty-nine statute made vacancy notification mandatory?
   *** PAUSE of 9 seconds: the student works. The answer may not be on the board before sentence 188. ***
188. The Workmen's Compensation Act of nineteen twenty-three was the earliest, and the Employment Exchanges, Compulsory Notification of Vacancies, Act of nineteen fifty-nine made vacancy notification mandatory.
189. Now watch the timeline jump from welfare policing to human development.
190. In nineteen seventy-five, Larsen and Toubro took a historic decision in India to set up a dedicated Human Resources Development department, guided by Dr.
191. Udai Pareek and Dr.
192. T.V.
193. Rao.
194. In the very same year, nineteen seventy-five, State Bank of India and its Associate Banks decided to create new Human Resource Development departments on Dr.
195. Udai Pareek's suggestion: bringing structured HRD directly into Indian banking.
196. A decade later, the profession organised itself nationally: the National HRD Network, or NHRDN, was formed in nineteen eighty-five, followed by the Academy of HRD, or AHRD, in nineteen ninety.
197. From the nineteen nineties onward, economic liberalisation, core banking computerisation, and new private-sector banks pushed Indian bank HR away from pure industrial-relations administration toward talent acquisition, competency building, and Strategic HRM.
198. And now we arrive at the present-day legal landmark on Shanthi's timeline: the part where outdated textbooks will trip you up if you are not careful.
199. On the twenty-first of November, two thousand and twenty-five, the Government of India brought all Four Labour Codes into force, rationalising twenty-nine existing central labour laws into four unified codes.
200. Those four codes are the Code on Wages, the Industrial Relations Code, the Occupational Safety, Health and Working Conditions Code, shortened to OSHWC Code, and the Code on Social Security.
201. Today we focus closely on the two codes that reshape HR administration and welfare directly: the OSHWC Code and the Code on Social Security.
202. But first a word on the Industrial Relations Code.
203. It took the place of three old Acts.
204. A paper asked only the year of one: the Trade Unions Act is from nineteen twenty-six.
205. The Standing Orders Act is nineteen forty-six, and the Industrial Disputes Act is nineteen forty-seven.
206. So under which law is a union registered today?
207. Earlier the Trade Unions Act.
208. Now the Industrial Relations Code.
209. And if the options carry only the old names, the Trade Unions Act is the answer.
210. Start with the OSHWC Code of two thousand and twenty.
211. It replaces thirteen central labour laws, including the old Factories Act of nineteen forty-eight, with one single legislation.
212. Look at three practical shifts under the OSHWC Code that change how an HR desk works.
213. First, every employee must be given a formal appointment letter in the prescribed format.
214. Second, the old inspector who came to find faults becomes an Inspector-cum-Facilitator, and a computer picks at random whom to inspect.
215. The idea is to help employers follow the law, not only to catch them.
216. Third, and go slowly here, because this one is easy to get half right.
217. What happened to the Welfare Officer rule from Section forty-nine of the old Factories Act?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 218. ***
218. Under the old Factories Act of nineteen forty-eight, a factory needed a Welfare Officer at five hundred or more workers.
219. Under the OSHWC Code of two thousand and twenty and Rule fifty-seven of the OSHWC Central Rules of two thousand and twenty-six, notified on the eighth of May, two thousand and twenty-six, that headcount threshold was lowered to two hundred and fifty or more workers.
220. Wait, do not stop at the number two hundred and fifty.
221. Listen to the three words right before it in Rule fifty-seven: the employer of every factory, mine and plantation ordinarily employing two hundred and fifty or more workers must appoint a Welfare Officer.
222. Try it on Shanthi's neighbour.
223. A carton factory down the road has two hundred and eighty workers.
224. Did it need a Welfare Officer under the old Act, and does it need one now?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 225. ***
225. Under the old Act, no, because two hundred and eighty is below five hundred.
226. Today, yes, because it is a factory and it has crossed two hundred and fifty.
227. There is a second part to Rule fifty-seven that catches senior officers too.
228. A Welfare Officer may not deal with disciplinary cases.
229. The officer may not appear for the management against workers, not even before a conciliation officer or a tribunal.
230. Why?
231. Because workers must trust the Welfare Officer as a neutral welfare bridge, not fear them as a prosecutor in a departmental inquiry.
232. So remember, two fifty, and only in a factory, a mine or a plantation.
233. Now turn to the second major code on Shanthi's desk: the Code on Social Security of two thousand and twenty, which also took effect on the twenty-first of November, two thousand and twenty-five.
234. It merges nine existing social security laws into one framework.
235. Remember the old nineteen fifty-nine Employment Exchanges Act we pinned earlier?
236. Under Chapter thirteen, Section one hundred and thirty-nine of the Code on Social Security, that system evolves into reporting vacancies to Career Centres.
237. And remember the Apprentices Act of nineteen sixty-one?
238. Section two, clause twenty-six of the Code on Social Security explicitly carves out apprentices engaged under the Apprentices Act of nineteen sixty-one from the definition of employee: confirming that the nineteen sixty-one Act still stands on its own.
239. Next come three headline changes under the Code on Social Security.
240. First is Fixed-Term Employees, or FTEs.
241. Regular staff normally need five years of service for gratuity, but under Section fifty-three that five-year rule is not needed when a fixed term ends.
242. The Labour Ministry puts the line at one year of service, and the amount is paid pro rata, that is, in proportion to the time worked.
243. How is gratuity counted?
244. For every completed year of service, fifteen days' wages.
245. And a month is taken as twenty-six working days.
246. So the last monthly wage, times fifteen, divided by twenty-six, times the years.
247. An officer's last wage was twenty-six thousand rupees a month, and he worked for eight years.
248. What is his gratuity?
   *** PAUSE of 14 seconds: the student works. The answer may not be on the board before sentence 249. ***
249. Twenty-six thousand divided by twenty-six is one thousand a day.
250. Fifteen days make fifteen thousand.
251. Eight years make one lakh twenty thousand rupees.
252. The slip is to divide by thirty.
253. The law counts twenty-six days, because the weekly holidays are taken out.
254. Second, gig and platform workers, like the riders who bring your food.
255. Sections one hundred and thirteen and one hundred and fourteen bring them under social security.
256. The Code calls their platform companies aggregators.
257. An aggregator contributes one to two per cent of its annual turnover, but never more than five per cent of what it pays, or has to pay, to these workers.
258. Third, Employees' Provident Fund, or EPF.
259. Earlier it covered only the industries named in a list.
260. Now it covers every establishment with twenty or more employees.
261. Quick check.
262. A taxi app asks its banker what it will owe under this Code.
263. What share of its yearly turnover does it contribute, and what is the ceiling?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 264. ***
264. One to two per cent of turnover, with a ceiling of five per cent of what it pays its drivers.
265. Let us put this entire lesson to work on a five-mark case study.
266. Walk two streets down from Shanthi's regional office to Narmada Bank's Bengaluru Central Operations Hub, which processes retail loans and digital KYC for the state.
267. The Hub employs two hundred and eighty full-time and fixed-term staff under one roof.
268. Last month, the Hub launched a new digital-onboarding strategy to cut loan approval time in half.
269. HR hired tech-savvy officers to match that goal, but left the annual appraisal sheet untouched: rewarding staff purely on how many physical files they archived.
270. Two notes land on Shanthi's table from the Hub head on the same day.
271. The first says: we have crossed two hundred and fifty staff, so please appoint a Welfare Officer.
272. And by the way, our new recruits joined on a phone message with the date and the salary; they have asked for something on paper, is that really needed?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 273. ***
273. The second note is about Meera, a bright Fixed-Term Employee hired for fourteen months for digital onboarding.
274. Her contract ends next week.
275. The payroll clerk tells her she gets no gratuity, because she has not completed five years.
276. Five questions, one mark each.
277. Question one: does the Hub have to appoint a Welfare Officer under Rule fifty-seven?
278. Say why.
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 279. ***
279. No.
280. The number is crossed, but the place is wrong.
281. The rule covers only a factory, a mine or a plantation, and a bank's operations hub is none of the three.
282. Even with a thousand people on that floor, this rule would not ask for one.
283. Question two: the recruits have only a phone message.
284. Under the Occupational Safety, Health and Working Conditions Code, what must each of them get?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 285. ***
285. A formal letter of appointment, in the prescribed format.
286. A message with a date and a salary does not do that job.
287. Question three: is the payroll clerk right about Meera?
288. Give the section.
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 289. ***
289. No.
290. Section fifty-three of the Code on Social Security.
291. The five years are not needed when a fixed term ends, so Meera gets gratuity pro rata for her fourteen months.
292. The clerk is using the rule for regular employees.
293. Question four: look at the Hub's hiring and appraisal mismatch: hiring tech-savvy staff for a digital goal while still rewarding physical file archiving.
294. Which type of Strategic HRM fit is present, and which type of fit is broken?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 295. ***
295. Vertical or external fit is present on hiring because recruitment aligns with the bank's digital strategy, while horizontal or internal fit, bundling, is broken because appraisal works against the new hiring and workflow.
296. Question five: Shanthi does two things.
297. First, she redesigns the appraisal sheet so that it serves the digital goal.
298. Then she sits with the staff and helps them let go of the old way of working.
299. Which of Ulrich's four roles is the first, and which is the second?
   *** PAUSE of 9 seconds: the student works. The answer may not be on the board before sentence 300. ***
300. The first is the Strategic Partner, because she ties an HR system to the business strategy.
301. The second is the Change Agent, because she carries people through a change.
302. Six short questions to finish, on points the case did not touch.
303. Question one: under Dave Ulrich's nineteen ninety-seven model, which role focuses on day-to-day operations and people, formally termed the management of employee contribution?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 304. ***
304. Employee Champion.
305. Question two: Ulrich and Lake's framework of nineteen ninety joins three elements.
306. Which one of these is not among them: business strategy, organisational capabilities, market share, or HR practices?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 307. ***
307. Market share.
308. It may be the result the bank wants, but the three elements are business strategy, organisational capabilities and HR practices.
309. Question three: a statement says, only officers of the HR department can work as Human Resource Development facilitators.
310. True or false?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 311. ***
311. False.
312. Line managers do it too, each time they coach or give honest feedback to their own team.
313. Question four: which Indian company set up the first dedicated Human Resource Development department in nineteen seventy-five on the advice of Udai Pareek and T.V.
314. Rao, and which banking group followed in the very same year?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 315. ***
315. Larsen and Toubro set up the first dedicated HRD department in nineteen seventy-five, and State Bank of India along with its Associate Banks adopted HRD departments in the same year.
316. Question five: which one of these still stands as a separate Act today: the Factories Act of nineteen forty-eight, the Employment Exchanges Act of nineteen fifty-nine, or the Apprentices Act of nineteen sixty-one?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 317. ***
317. The Apprentices Act of nineteen sixty-one.
318. The other two were folded into the new codes.
319. Question six: a mine with six hundred workers has a dispute.
320. The management wants its Welfare Officer to speak for it before the conciliation officer.
321. Is that allowed?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 322. ***
322. No.
323. A Welfare Officer may not appear for the management against workers, before a conciliation officer or a tribunal.
324. The management must send somebody else.
325. Let us pull the day at Shanthi's office together.
326. It had five big parts.
327. Say as many of them as you can before I do.
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 328. ***
328. All five parts stand on the summary card: HR roles including Ulrich's four chairs and line versus staff, Pareek and Rao's three HRD attributes, Strategic HRM with vertical and horizontal fit, India's HR journey from nineteen twenty-three to nineteen seventy-five and the Four Labour Codes effective twenty-first November two thousand and twenty-five.
329. Four short lines to keep sharp before exam day.
330. Strategy, Systems, People, Change: Ulrich's four chairs.
331. HR builds the road; line managers drive the car.
332. Vertical aims up at business goals; horizontal links practices side by side.
333. And two fifty, only in a factory, a mine or a plantation.
334. Before your next study session, look at one recent policy or circular at your own branch and tag two things on a sticky note: which Ulrich role created it, and whether it shows vertical fit and horizontal fit with how your branch is actually appraised.
335. And one question to carry with you into our next class: once Shanthi aligns HR strategy with Narmada Bank's goals, which exact subsystems inside Human Resource Development does she use on the job to grow an officer like Joseph or Meera year after year?
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 336. ***
336. In our next class, we open Shanthi's HRD toolkit and walk through every one of those subsystems in action.
