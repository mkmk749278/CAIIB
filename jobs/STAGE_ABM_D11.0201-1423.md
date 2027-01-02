# Boards for the class video ABM_D11

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D11/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 231 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Tenzin has packed his tea cup and crossed the street.
2. For one month he works at Mechi Finance Limited, a finance company.
3. No counter, no cash, no cheque book.
4. He looks around and asks, is this a bank or not?
5. It is not.
6. It gives loans like a bank.
7. But it has no banking licence, and nobody can keep money there and pay with a cheque.
8. It is a Non-Banking Financial Company, NBFC.
9. We simply say finance company.
10. So far everything in this module was about banks.
11. Now you see what RBI wants from the houses across the street.
12. On his first morning the finance head shows him three companies.
13. They all belong to the same owners.
14. One has four hundred crore rupees of assets, one three hundred and eighty, and one three hundred and fifty.
15. The strict rules begin at one thousand crore, says the finance head.
16. We are three small ones, so they are not for us.
17. Do you believe him?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 18. ***
18. We will see.
19. First you must know the house that RBI has built for these companies.
20. There are thousands of finance companies.
21. One lends money for scooters in a small town, and another is nearly as big as a bank.
22. The same rules for both would be silly.
23. So RBI put them on four floors.
24. The higher you live, the stricter it gets.
25. The ground floor is the Base Layer.
26. Here are the companies that take no deposits and have less than one thousand crore rupees.
27. There is one small group that does not even need a flat in this house.
28. They take no money from the public, they have no customers, and they are smaller than one thousand crore.
29. Since the first of July, twenty twenty-six, they need no registration with RBI.
30. Think of a family that only looks after its own shares.
31. One floor up is the Middle Layer.
32. Here are those with one thousand crore and more.
33. And every company that may take fixed deposits from the public, even if it is tiny.
34. A company in a small town takes deposits.
35. Its assets are only two hundred and fifty crore.
36. Which floor?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 37. ***
37. The Middle Layer.
38. When it is people's savings, size does not matter.
39. One more floor up is the Upper Layer.
40. Until June twenty twenty-six RBI used a complicated score for it.
41. Now it is one number.
42. One lakh crore rupees or more.
43. And right under the roof, the Top Layer?
44. Go up and look.
45. It is empty.
46. RBI wants it empty.
47. Only a company that becomes really dangerous for the whole system would be sent there.
48. Since when does this house stand?
49. Since the first of October, twenty twenty-two.
50. And if one day RBI does send a company to the Top Layer?
51. Then it must hold more capital than all the others, and RBI tells it by letter how much.
52. Does the Top Layer also need a bigger Net Owned Fund?
53. There is no separate number for it.
54. That money depends on what the company does, not on its floor.
55. You will see the numbers in a minute.
56. Some companies always live on the same floor, however big they are.
57. The lending platforms where people lend to people, P-two-P, and the account aggregators, who only carry your bank data to a lender when you say yes, always stay in the Base Layer.
58. Others can never live on the ground floor, for example housing finance and infrastructure finance companies.
59. They begin in the Middle Layer.
60. Two more that you will always meet on the first floor are the primary dealers, who deal in Government bonds, and the infrastructure debt funds.
61. And two more live downstairs for ever.
62. One is the Non-Operative Financial Holding Company, which only holds the shares of a bank's group.
63. The other is the company that takes no public money and has no customers, even if it is above one thousand crore.
64. And the companies of the Government?
65. For years they had an easier life.
66. Since June twenty twenty-six they go to their floor by size, like everybody else.
67. Back to the three small companies.
68. RBI has seen this trick before.
69. You cut a big company into three pieces, and every piece is small.
70. So for the Middle Layer RBI adds up all finance companies of one group.
71. Four hundred plus three hundred and eighty plus three hundred and fifty.
72. How much is it together?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 73. ***
73. One thousand one hundred and thirty crore.
74. Together they are over the line.
75. So all three go up to the Middle Layer.
76. The finance head puts down his cup.
77. And you may say now that you did not believe him.
78. Now yours.
79. A group has a loan company with four hundred and fifty crore, a microfinance company with three hundred and ninety, and a P-two-P platform with two hundred and ten.
80. Which floor for each?
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 81. ***
81. Together one thousand and fifty crore, so the line is crossed.
82. The loan company and the microfinance company go up to the Middle Layer.
83. And the platform?
84. Its assets were counted, but it stays where it is, on the ground floor.
85. P-two-P always lives there.
86. This adding up is only for the Middle Layer.
87. For the Upper Layer, RBI looks at each company alone.
88. But how do we know that a company is a finance company at all?
89. Take a shoe factory that also has some money in shares.
90. RBI has a simple test with two halves.
91. More than half of the assets must be financial assets.
92. And more than half of the income must come from them.
93. Both.
94. A trading company has sixty per cent financial assets.
95. But only forty per cent of its income comes from them.
96. Finance company or not?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 97. ***
97. No.
98. One half is not enough.
99. There is one trap in the sum.
100. Things that you cannot touch, like goodwill, must first be taken out of the total assets.
101. Try it.
102. Total assets, two hundred and forty crore, and twenty of these are goodwill.
103. Financial assets, one hundred and fifteen crore.
104. Is it more than half?
   *** PAUSE of 22 seconds: the student works. The answer may not be on the board before sentence 105. ***
105. Two hundred and forty minus twenty is two hundred and twenty.
106. One hundred and fifteen divided by that is a little more than fifty-two per cent.
107. Passed.
108. If you forgot the goodwill, you got less than forty-eight, and the wrong answer.
109. The test is passed, but the company still gets no licence.
110. It also needs money of its own.
111. This is the Net Owned Fund, the owners' own money after losses and goodwill are taken out.
112. Remember three numbers, two, ten and three hundred crore.
113. Two crore for the platforms and the aggregators.
114. Ten crore for the normal companies, that is loans, microfinance and factoring, which means buying the unpaid bills of a business.
115. Three hundred crore for infrastructure finance.
116. The normal loan company has a name in the papers, Investment and Credit Company, ICC.
117. So for ICC, MFI and factor it is ten.
118. Many old companies started with much less than ten crore.
119. They have time until the thirty-first of March, twenty twenty-seven.
120. After that they lose their registration.
121. And RBI wants to know who stands behind the company, beginning with the country of the owners.
122. There is an international list, the FATF list, of countries that do too little against dirty money.
123. New investors from there must stay below twenty per cent of the votes, all of them together.
124. And at the Board's table, on every floor, at least one director must have worked in a bank or a finance company before.
125. The people at the top may not be everywhere at the same time.
126. From the Middle Layer upwards, a top manager holds no post in a second big finance company.
127. And an independent director sits at three such tables at most.
128. Bigger than five thousand crore?
129. Then there must be a Chief Risk Officer too.
130. From April twenty twenty-seven also in every company that takes deposits, big or small.
131. Back to our house with the four floors.
132. A company has grown to one lakh crore, and a letter from RBI arrives.
133. Welcome to the Upper Layer.
134. Within three months the Board must have a plan for all the stricter rules.
135. Within twenty-four months the company must follow every one of them.
136. Will it always be one lakh crore?
137. No.
138. RBI looks at this number again every three years.
139. Now back to the Upper Layer timeline: from when do we count those twenty-four months?
140. From the letter.
141. The three months for the Board's plan are inside.
142. And within three years it must be listed on a stock exchange, unless it belongs fully to the Government.
143. Now think of a company up there.
144. In its second year it has heavy losses, and shrinks far below one lakh crore.
145. Can it go down now and have easier rules?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 146. ***
146. No.
147. Who comes up stays up, for at least five years.
148. A sick patient does not get less care.
149. It may leave early only if it is healthy, and has decided by itself to become smaller.
150. Tenzin opens his notebook.
151. There are four rules in this house that come with a number, and he writes them down one by one.
152. Capital first.
153. A bank needs nine per cent plus a buffer.
154. A finance company from the Middle Layer upwards needs fifteen, and ten of it must be the best kind, Tier One.
155. In the Upper Layer, at least nine per cent must be pure share capital and reserves, CET One.
156. And on the ground floor?
157. There RBI gives only a leverage limit: do not borrow more than seven times your own money.
158. There is one special guest, the gold loan company.
159. It needs Tier One of twelve per cent, wherever it lives.
160. And a microfinance company, which gives very small loans to poor families?
161. Its name must be true.
162. At least sixty per cent of its assets have to be microfinance loans.
163. Old books say seventy-five.
164. One more number before the second rule.
165. When does a loan become bad on the ground floor?
166. For years it could be late for one hundred and eighty days.
167. Since the end of March twenty twenty-six it is ninety days on every floor, the same as in a bank.
168. The second notebook rule is lending limits: do not put all your eggs into one basket.
169. In the Middle Layer one borrower may get at most twenty-five per cent of the Tier One capital, and one group forty per cent.
170. In the Upper Layer it is tighter.
171. Twenty per cent for one borrower, twenty-five for a group.
172. With a good reason the Board may allow twenty-five for one borrower too.
173. In the Middle Layer two cases get a little more room.
174. If the loan is for infrastructure, five per cent more for one borrower and ten for a group.
175. And an infrastructure finance company starts even higher, thirty per cent for one borrower and fifty for a group.
176. Now a sum for you.
177. A normal finance company in the Middle Layer has eight hundred crore of Tier One.
178. How much may it lend to one borrower, and how much if the extra part is for a road project?
   *** PAUSE of 16 seconds: the student works. The answer may not be on the board before sentence 179. ***
179. A quarter of eight hundred is two hundred crore.
180. With five per cent more it is thirty per cent, so two hundred and forty.
181. Third, somebody wants a loan to buy new shares, an IPO.
182. No finance company may give him more than one crore rupees.
183. The fourth rule is about the software.
184. A company in the Middle or Upper Layer with ten or more branches needs one central system for all of them, like the core banking of a bank.
185. Offices that never see a customer do not count as branches.
186. One borrower.
187. How much of the Tier One capital in the Middle Layer, and how much in the Upper Layer?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 188. ***
188. Twenty-five, and twenty.
189. Tenzin has understood the house.
190. Have you?
191. Let us test all of this on a fresh case.
192. By the sea in Kannur, the Chaliyar Group has three finance companies.
193. A loan company with six hundred and forty crore, a factoring company with three hundred and ninety, and an account aggregator with thirty.
194. Hemalatha, the compliance officer, has to put them on their floors.
195. Help her.
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 196. ***
196. Together one thousand and sixty crore.
197. Loans and factoring go to the Middle Layer.
198. The aggregator stays in the Base Layer, as always.
199. The loan company has eight branches, and three back offices where no customer ever comes.
200. Must it have the central computer system?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 201. ***
201. No.
202. Only the eight count, and the line is ten.
203. Srivatsa, one of the owners, is looking for new directors.
204. All his candidates are shoe makers and doctors.
205. Is one thing missing?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 206. ***
206. Yes, somebody who has worked in a bank or in a finance company.
207. One is enough.
208. Last one.
209. A very big company in Mumbai got RBI's letter for the Upper Layer on the first of October, twenty twenty-six.
210. When must the plan be ready, and when must everything be done?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 211. ***
211. The plan by the first of January, twenty twenty-seven.
212. Everything by the first of October, twenty twenty-eight.
213. Walk down the house once more, without looking.
214. Which floor is empty?
215. Where does the Upper Layer begin?
216. Where does the Middle Layer begin?
217. And who always lives on the ground floor?
   *** PAUSE of 18 seconds: the student works. The answer may not be on the board before sentence 218. ***
218. The Top Layer is empty.
219. The Upper begins at one lakh crore, the Middle at one thousand crore.
220. And P-two-P platforms and account aggregators always live downstairs.
221. Take the house with you as a picture.
222. Four floors, and on every door one number.
223. Only on the highest door you write, empty.
224. And in the staircase hang the four numbers from your notebook.
225. On the way out Tenzin looks for the compliance officer of Mechi Finance, somebody like Sunanda.
226. He finds an empty chair.
227. Think about it.
228. Must every finance company have such a person, or only the big ones?
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 229. ***
229. Mechi Finance locks its door at six, and Tenzin walks back across the street with his tea cup.
230. Four floors, and one group that thought it was small.
231. Good night from Siliguri.
