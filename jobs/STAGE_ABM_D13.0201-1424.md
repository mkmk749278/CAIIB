# Boards for the class video ABM_D13

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D13/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 219 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. The cheque lies in the middle of the table, and nobody wants to touch it.
2. Two lakh rupees, paid out last Friday.
3. The signature looks perfect.
4. But the customer, old Mister Dorjee, says, I never wrote this.
5. Tenzin is back at Teesta Bank, his first day after a month across the street.
6. And this is his welcome.
7. A copied signature, and the money is gone.
8. You had a night to think about it.
9. Is it forgery, is it fraud, or is it both?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 10. ***
10. Both.
11. Somebody made a false paper, that is the forgery.
12. And with this paper he took money that was not his, that is the fraud.
13. In the news the two words mean the same.
14. In law, and in your exam, they do not.
15. Today we take them apart.
16. First, fraud.
17. Two people come into a branch.
18. One forgot to write a second loan into his form, and is really sorry.
19. The other one also left it out, but on purpose, so that the bank would say yes.
20. On the paper both forms look the same.
21. What is different?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 22. ***
22. What they wanted.
23. The first one made a mistake.
24. The second one wanted to deceive.
25. Without the wish to deceive there is no fraud.
26. The Indian Contract Act has said so since eighteen seventy-two.
27. The Contract Act looks at two people who make a deal.
28. It counts it as fraud if one says something that he does not believe himself.
29. If he hides a fact.
30. If he makes a promise that he will never keep.
31. Or if he deceives in any other way.
32. And if he only says nothing?
33. He sells you an old scooter, and you do not ask about the engine.
34. Fraud?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 35. ***
35. Usually not.
36. Silence alone is not fraud, unless it was his duty to speak.
37. For companies there is a newer and harder law.
38. The Companies Act, twenty thirteen, Section four hundred and forty-seven.
39. This is the one number of today that you must not lose.
40. What counts as fraud there?
41. Doing something, not doing something, hiding a fact, or using your position in a bad way.
42. Always with the wish to cheat somebody, or to win something that is not yours.
43. Now a director hides a big tax debt when he asks for a loan.
44. The bank finds it one day before the money goes out.
45. He laughs.
46. You have lost nothing, so where is the fraud?
47. Is he right?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 48. ***
48. No.
49. The law says, whether or not anybody has won or lost.
50. The lie is enough.
51. And is this law only for government companies?
52. No, for every company, private too.
53. Only the vigilance people of the CVC look at the public sector alone.
54. Now back to our director.
55. What does the fraud cost him?
56. For this the law first asks, is it a big fraud or a small one?
57. The line is ten lakh rupees, or one per cent of the company's turnover.
58. Whichever is lower.
59. Lower.
60. Not higher.
61. Say it once more to yourself, because in a hurry the two words change places.
62. Why lower?
63. Think of a small company.
64. Eight lakh rupees can already break it.
65. So for a small company, the line comes down.
66. If the fraud reaches the line, prison from six months up to ten years.
67. And a fine too.
68. At least the amount of the fraud, and at most three times that amount.
69. And if it hurts the public, for example people who gave the company their savings?
70. Then prison begins at three years.
71. Below the line, and no harm to the public, it is softer.
72. Up to five years, or a fine of up to fifty lakh rupees, or both.
73. Let us use it.
74. A company has a turnover of eight crore rupees a year.
75. Its cashier has stolen nine lakh, with false bills.
76. Big or small?
77. Find the line first.
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 78. ***
78. One per cent of eight crore is eight lakh.
79. That is lower than ten lakh, so eight is the line.
80. Nine is above it.
81. A big one.
82. So how much can the fine be, at least and at most?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 83. ***
83. At least nine lakh, at most twenty-seven.
84. The same nine lakh, but now in a company with a turnover of fifty crore.
85. What do you say?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 86. ***
86. One per cent would be fifty lakh.
87. But ten lakh is lower, so ten is the line, and nine stays below it.
88. Same money, softer law.
89. Now back to the cheque.
90. The thief sat at a table somewhere, and copied a name.
91. In that minute, before he had one rupee, he had already done something.
92. He had made a false document, to cheat with it.
93. That is forgery.
94. It does not need ink.
95. Tenzin shows Sunanda a salary slip that somebody changed on a phone.
96. Is that also forgery?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 97. ***
97. Yes.
98. A false electronic record counts just like paper.
99. And if you change a real document in a dishonest way, that counts too.
100. Which law?
101. Until twenty twenty-four it was the old Indian Penal Code, Section four hundred and sixty-three.
102. Since the first of July, twenty twenty-four, we have the Bharatiya Nyaya Sanhita, and there it is Section three hundred and thirty-six.
103. Keep the old number and the new one together, like an old house number and a new one.
104. Four sixty-three, three thirty-six.
105. And the punishment?
106. The law asks, what did you want to do with this paper?
107. Think of three steps on a stair, two, three, and seven years.
108. Just a forgery, up to two years, or a fine, or both.
109. If you want to hurt somebody's good name with it, up to three.
110. And if you want to cheat somebody out of something, up to seven.
111. In these two there is always a fine as well.
112. So for the false salary slip, made to get a loan.
113. How many years, at most?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 114. ***
114. Seven, because he wanted to cheat the bank.
115. But the cheque is worse.
116. A cheque is an order to pay money, and, just like a will or a share certificate, a paper of great value.
117. For false papers of this kind there is another section, three hundred and thirty-eight.
118. It goes up to ten years, or even prison for life.
119. And the man who did not make the false paper, but uses it and knows that it is false?
120. He is punished as if he had made it himself.
121. Forgery has three relatives in the new law, and people mix them up.
122. Cheating.
123. You trick somebody, and he gives you his money himself.
124. That is Section three hundred and eighteen.
125. Criminal breach of trust.
126. The money was given to you, honestly, to look after it.
127. And then you use it for yourself.
128. Section three hundred and sixteen.
129. And if two people plan it together, that alone is a crime, criminal conspiracy, Section sixty-one.
130. Now try sorting two cases.
131. A cashier takes home the bank's money that he keeps every day.
132. A stranger sells you a flat that is not his.
133. Which is which?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 134. ***
134. The cashier, breach of trust, because he was trusted first.
135. The stranger, cheating.
136. Now without looking.
137. The old section and the new one for forgery?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 138. ***
138. Four sixty-three, and three thirty-six.
139. Tenzin asks, where in our branch would you steal?
140. Sunanda says, come, I will show you.
141. They walk past the counters like two thieves.
142. First the deposits.
143. The best account for a thief is a sleeping one, a dormant account.
144. Nobody looks at it, and the owner is far away or dead.
145. Then the loans.
146. Here come false title deeds, and stock that is only on paper.
147. That is why for loans of five crore rupees and more, a lawyer looks at the title deeds again and again, until the last rupee is paid back.
148. Then trade and forex, with false bills for goods that no ship has ever carried.
149. And how do you make it hard for the thief?
150. Blank drafts lie under two keys and are counted every day.
151. Every year somebody checks whether the bank follows the law in its transactions.
152. And an alert clerk who stops a fraud gets a reward.
153. And the cash.
154. One evening five thousand rupees are missing.
155. The cashier was tired, and counted wrong.
156. Is this a fraud?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 157. ***
157. No.
158. A mistake is a shortage, not a fraud.
159. It becomes one when somebody has taken the money and hidden it.
160. Old books had amounts for this.
161. A shortage above ten thousand rupees was called fraud.
162. That rule is gone.
163. Today only one thing counts: was it fraud, or only a mistake?
164. For all this RBI has a list with eleven kinds of fraud, so that every bank uses the same words.
165. Forged instruments are on it, false books, false foreign exchange deals, digital payments.
166. And the last one is simply called other.
167. One more question about Mister Dorjee's cheque.
168. The thief put it into his account at another bank.
169. That bank sent it to us, and we paid it.
170. Two banks.
171. Which one must tell RBI?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 172. ***
172. We must, the bank that paid.
173. The other bank has to give us the paper when we ask for it.
174. But imagine that the other bank was in a hurry.
175. It gave the thief the money before we had paid, and we sent the cheque back as false.
176. Then the loss is theirs, and they must report.
177. Now you are alone.
178. We go to Jammu, to Chenab Bank, where Farida has two files on her desk.
179. The first file.
180. A company with a turnover of six crore.
181. One of its officers has cheated the company out of seven lakh rupees, and no public interest is touched.
182. Rajinder says, it is under ten lakh, so it is a small one.
183. Do you agree?
   *** PAUSE of 15 seconds: the student works. The answer may not be on the board before sentence 184. ***
184. No.
185. One per cent of six crore is six lakh, and that is the line.
186. Seven is above.
187. So at least six months in prison, and not more than ten years.
188. The second file is about a big company, turnover fifty crore.
189. It has taken savings from the public.
190. A director made a false board letter on his computer, and with it he moved fifteen lakh rupees of these savings to himself.
191. Is this above the line?
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 192. ***
192. Yes.
193. The line is ten lakh.
194. And what is the minimum prison term here?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 195. ***
195. Three years.
196. It was the money of the public.
197. And for the false letter, which section of the new law, and up to how many years?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 198. ***
198. Three hundred and thirty-six.
199. Up to seven years.
200. Close your eyes.
201. The line between a big and a small fraud?
202. The three steps for forgery?
203. And who reports a forged cheque?
   *** PAUSE of 14 seconds: the student works. The answer may not be on the board before sentence 204. ***
204. Ten lakh or one per cent, whichever is lower.
205. Two, three and seven years.
206. And the bank that paid.
207. Two hands for tonight.
208. In the left hand the lie, that is fraud.
209. In the right hand the false paper, that is forgery.
210. Write the section and the years on each palm.
211. Mister Dorjee's cheque needs both hands.
212. This thief was old-fashioned.
213. He needed a pen, and a steady hand.
214. But most thieves today never touch paper, and never see a counter.
215. Tonight, look at your own phone.
216. How could somebody reach your money through it?
217. Sunanda puts the cheque into a plastic cover and writes the date on it.
218. Mister Dorjee has drunk three cups of tea by now, and he smiles a little again.
219. Next time we go after the thieves who never needed a pen, next to the server room.
