# Boards for the class video ABM_D04

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D04/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 246 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. It is the thirty-first of March, past nine in the evening, and at Teesta Bank nobody has gone home.
2. The year ends tonight.
3. On Tenzin's table there is cold tea and a page called Notes to Accounts.
4. You have two columns from the last class, the compliance head and the audit head.
5. Keep them near.
6. The question under them was this: when the auditors have finished, what must a bank tell the public?
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 7. ***
7. Not everything.
8. But some bad news it must print, even if nobody asks.
9. Tonight Tenzin meets three pieces of such news.
10. First, where is this page?
11. Every bank's accounts have numbered schedules.
12. The rules that the bank used for its accounts are Schedule seventeen.
13. The Notes to Accounts are Schedule eighteen.
14. Old papers have asked for these two numbers.
15. And who decides how a bank's balance sheet looks?
16. The Banking Regulation Act does, in Section twenty-nine and the Third Schedule.
17. Form A is the balance sheet, Form B is the profit and loss account.
18. The first piece of news lies in an envelope from RBI.
19. Its inspectors have looked at the loans of Teesta Bank, and they have counted more bad loans than the bank did.
20. For those loans the bank should have kept thirty-five point two crore rupees more as a provision.
21. Tenzin wants to be nice to the depositors.
22. Let us make the provision, and say nothing.
23. Why frighten people?
24. Because people trusted the profit that we printed, says Sunanda.
25. If RBI finds that it was too high, they must hear it from us.
26. The gap between the bank's count and RBI's count has a name: divergence.
27. A small gap need not be printed.
28. RBI has two tests, both with five per cent.
29. If the bank crosses even one of them, it must be in the Notes.
30. The first test looks at the extra provision.
31. Is it more than five per cent of the profit, the profit before provisions and contingencies?
32. That is what the bank earned in the year, before it put anything aside for bad loans or tax.
33. The second test looks at the bad loans themselves.
34. RBI found some more.
35. Is that more than five per cent of the bad loans that the bank itself added in the year?
36. Now Teesta Bank.
37. The profit before provisions is six hundred forty crore rupees.
38. Five per cent of six hundred forty is thirty-two crore.
39. Thirty-five point two is more than thirty-two.
40. So it goes into the Notes.
41. Now you, with the second test.
42. A bank wrote that it added two hundred crore rupees of bad loans this year.
43. RBI found twelve crore more.
44. Must the bank print it?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 45. ***
45. Five per cent of two hundred is ten crore.
46. Twelve is more.
47. Yes, it must.
48. The second piece of news is shorter.
49. If RBI fined the bank during the year, the fine is printed here too.
50. And also for what, and how often.
51. Half past ten.
52. Zubin comes with two long lists.
53. Entries that nobody could match for months or years.
54. It is our third piece of news, and exams like it the most.
55. One list is about the Nostro accounts.
56. A Nostro account is our own account in a bank abroad, for example dollars in New York.
57. The other list is about entries between our own branches.
58. Siliguri wrote, I have sent this money to Malda.
59. And Malda says, what money?
60. Take an old debit first.
61. Money went out, and we cannot say where it is.
62. Probably it is lost.
63. So the bank must be ready for the full loss: a provision of one hundred per cent.
64. An old credit is the opposite.
65. Money is lying with us, and we do not know whose it is.
66. Tenzin's eyes shine.
67. Then it is our profit, he says.
68. No.
69. Somebody may come and ask for it.
70. It goes into a separate drawer, the Blocked Account.
71. Only one question remains: how old is old?
72. For Nostro, a debit is old after two years, and a credit after three.
73. Between branches, a debit becomes old after just six months.
74. And a credit after five years.
75. Why so strict with the branches?
76. Because that is inside our own house.
77. Malda is one phone call away.
78. New York is not.
79. On Zubin's lists there are two entries.
80. One is a debit between two branches, eight months old.
81. The other is a credit in the New York account, four years old.
82. What does Tenzin do with each?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 83. ***
83. The first is older than six months, so a full provision.
84. The second is older than three years, so into the Blocked Account.
85. Midnight is near, and now there is a net profit.
86. Four hundred eighty crore rupees.
87. The directors are already thinking of the dividend.
88. But first a part must stay in the bank, in the Statutory Reserve.
89. Tenzin has the Banking Regulation Act open.
90. Section seventeen says, at least twenty per cent.
91. The Act is right, and still it is the wrong answer.
92. The Act gives only the lowest limit.
93. RBI wants more from the commercial banks: twenty-five per cent.
94. One fourth of four hundred eighty is one hundred twenty crore rupees.
95. That much stays.
96. And a foreign bank, which has no shares here?
97. For it the same idea stands in Section eleven.
98. One fifth of its profit in India goes into a deposit with RBI under the Act, and in the books RBI again wants one fourth.
99. Another bank has earned two hundred crore.
100. How much must go to the Statutory Reserve?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 101. ***
101. Fifty crore rupees.
102. If you got forty, you stopped at the Act.
103. Can the bank later use this reserve, for example for a big loss?
104. RBI must approve it first.
105. And Section seventeen says the bank must report any such use to RBI within twenty-one days.
106. Now the auditor's own list.
107. All companies in India follow the Accounting Standards.
108. But a bank works differently from other companies, so for some of the standards RBI has said how a bank must apply them.
109. You need only a few.
110. Tenzin finds an old bill from last year that nobody booked.
111. Is it worth a separate note?
112. Under Accounting Standard five, yes, if it is more than one per cent of the bank's total expenditure.
113. Next, interest.
114. On a bad loan the bank does not book interest until it comes.
115. Will the auditor write a bad remark for that?
116. No.
117. Accounting Standard nine is about revenue, and it says the same: no income that you may never see.
118. Then the offices abroad.
119. A foreign branch does its own business, it lives its own life.
120. In Accounting Standard eleven it is called non-integral.
121. A representative office only helps the head office, so it is integral.
122. Teesta Bank opens a small office in Singapore.
123. It takes no deposits, and it only sends the names of customers to Siliguri.
124. Integral or non-integral?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 125. ***
125. Integral.
126. It is only a longer arm of the head office.
127. One is new.
128. In Accounting Standard seventeen the bank shows its business in parts, for example treasury and retail.
129. And RBI says that retail must be split again: digital banking, and all other retail.
130. Now a delicate one, Accounting Standard eighteen: business with people and companies close to the bank.
131. The bank must show it, group by group.
132. But suppose there is only one company in a group.
133. Then everybody would know its private figures.
134. Then the bank prints only the relationship, and no amounts.
135. The secrecy of the customer is stronger.
136. And many banks have a Regional Rural Bank under their wing.
137. In the group accounts, by Accounting Standard twenty-three, it is an associate, not a joint venture.
138. The Malda branch and the Cooch Behar branch become one next month.
139. Is that a discontinued business, Accounting Standard twenty-four?
140. No.
141. The loans and deposits only move to another room in the same house.
142. And the last one.
143. Accounting Standard twenty-eight is about things that lose their value.
144. In a bank it is mainly for buildings and machines.
145. For loans, the bank has RBI's provisioning rules.
146. Two more numbers from past papers, only to recognise them.
147. Accounting Standard fifteen is about what the bank owes its own people, pension and gratuity.
148. Accounting Standard twenty-two is about taxes on income.
149. Teesta Bank is also listed on the stock exchange.
150. So SEBI wants to hear from it too, and this is a matter of days and hours.
151. The Board will meet to approve the results.
152. The bank must tell the exchange at least two working days before.
153. The day of the letter and the day of the meeting do not count.
154. Not for every meeting.
155. Only for the ones that move the share price.
156. The results, the dividend, bonus shares.
157. A buyback, and leaving the stock exchange.
158. And raising money, for example with a rights issue.
159. And if the Board only wants to move the registered office?
160. Is that on the list, or not?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 161. ***
161. Not on it.
162. For that you need no letter two days before.
163. Older papers say five days for the results, and eleven for some other things.
164. Since twenty twenty-four it is two working days for all of them.
165. After the meeting, the results must be out in thirty minutes.
166. If the market has already closed for the day, there are three hours.
167. Beside financial results, SEBI also lists other major news in Schedule Three of the same rules.
168. Paragraph A is always important: a merger, a fraud, or a new managing director.
169. Paragraph B is important only if it is big enough.
170. Back to the financial results, within forty-eight hours comes the advertisement in the newspaper, with a QR code that opens the full results.
171. Now test that two working days rule before the meeting.
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 172. ***
172. The Board meets on a Thursday, and the letter goes to the exchange on Tuesday, with all working days.
173. Is that early enough?
174. No.
175. Tuesday and Thursday do not count, so only Wednesday is left.
176. The letter should have gone on Monday.
177. And what is the last date for the results?
178. Forty-five days after a quarter.
179. For the full year, sixty days, because the auditors must sign first.
180. And other news?
181. A big fire, a big loss, a director who leaves.
182. If the Board decided it, thirty minutes.
183. If it happened inside the bank, twelve hours.
184. If it came from outside, twenty-four.
185. Who says what is big?
186. Paragraph A events are always big because SEBI has already decided them.
187. For Paragraph B events there are three measures, two per cent of the turnover, two per cent of the net worth, five per cent of the average profit.
188. The smallest of them counts.
189. Old books give you twenty-one days for the governance report and for the list of complaints.
190. Since the end of twenty twenty-four that is gone from the regulation, and SEBI fixes the day itself.
191. For the list of shareholders, twenty-one days are still right.
192. Let us put a number on each of these doors, the regulation numbers in SEBI's rules.
193. Twenty-nine is the letter before the meeting.
194. Thirty is big news.
195. Thirty-three is the results.
196. Forty-six is the bank's own website.
197. And forty-seven is the newspaper.
198. You read, regulation thirty.
199. What is it about?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 200. ***
200. Big news.
201. And the results are thirty-three.
202. Now to Kakinada, to Subansiri Commercial Bank.
203. Vasanthi looks after its accounts, and young Debajit helps her.
204. The auditors come in the morning, and Debajit has five questions.
205. Question one: our profit before provisions is five hundred crore rupees.
206. RBI wants a provision of twenty-eight crore more.
207. Must we print it?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 208. ***
208. Five per cent of five hundred is twenty-five.
209. Twenty-eight is more, so yes.
210. Question two: a debit of three crore rupees in our London account is open for two and a half years.
211. I have made a provision of fifty per cent.
212. Fine?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 213. ***
213. No.
214. After two years it is one hundred per cent.
215. Question three: a credit from another branch is six years old.
216. May I take it into the profit?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 217. ***
217. No.
218. It belongs in the Blocked Account, after five years.
219. Question four: our net profit is three hundred sixty crore.
220. How much goes to the Statutory Reserve?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 221. ***
221. One fourth, so ninety crore rupees.
222. Question five: the auditor says that we did not book interest on our bad loans, and he will write a remark.
223. Can he?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 224. ***
224. No.
225. RBI wants it so, and Accounting Standard nine agrees.
226. Now close your eyes for the four times.
227. Nostro debit, Nostro credit.
228. Branch debit, branch credit.
229. How old is old?
   *** PAUSE of 14 seconds: the student works. The answer may not be on the board before sentence 230. ***
230. Two years and three years.
231. Six months and five years.
232. One page for tonight's cold tea.
233. In the middle, Schedule eighteen.
234. Around it, five words.
235. Divergence, twice five per cent.
236. Old entries, four ages.
237. Reserve, one fourth.
238. The standards that a bank reads in its own way.
239. And the stock exchange with its clock.
240. Tomorrow, find the annual report of your own bank.
241. Go to Schedule eighteen and look for two words, divergence and penalty.
242. And ask yourself: in a big bank, who makes sure that nobody forgets a rule?
243. Who at the top, and who in the branch?
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 244. ***
244. At one o'clock at night the year is closed.
245. Tenzin has told the public more about the bank than he ever wanted to.
246. Next time we see who has to do all this, from the Board down to the smallest branch.
