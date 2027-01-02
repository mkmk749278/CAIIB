# Boards for the class video ABM_D10

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D10/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 182 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. There is no name on the letter, and no date.
2. It lies on Sunanda's table, written in block letters, as if somebody was afraid even of his own handwriting.
3. In our branch, it says, nine people have accounts, and none of the nine exists.
4. You had this question.
5. You see something really bad in your branch, and your boss is a part of it.
6. Whom can you tell without losing your job?
7. The writer of this letter had the same fear.
8. So he left out his name.
9. Was that a good idea?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 10. ***
10. It feels safe.
11. But for the protection that the law can give you, it is the one big mistake.
12. Today you will see how to do it better.
13. A person who sees something wrong and reports it is called a whistle-blower.
14. Like a referee, he blows the whistle.
15. So four things must come together.
16. A person who blows the whistle.
17. Something wrong that he has seen.
18. Somebody who may receive it.
19. And a policy that shows the way.
20. Textbooks call these the four parts of whistle-blowing.
21. If he tells somebody inside his own bank, it is internal whistle-blowing.
22. If he goes to somebody outside, it is external.
23. The envelope that you will see now goes outside.
24. Let us begin with the public sector banks, which belong to the Government.
25. Since two thousand and four, a resolution of the Government of India protects the people who write such letters.
26. Its name is long, so everybody says PIDPI.
27. Public Interest Disclosure and Protection of Informers.
28. Keep the full name, and the year.
29. Why do we have it?
30. It makes an office transparent, and it builds a culture of accountability.
31. Accountability means, somebody has to answer for what he does.
32. Anybody may write, an officer, a customer, or an organisation.
33. About corruption, or about somebody who misuses his post.
34. And to whom?
35. To the Central Vigilance Commission in Delhi, the CVC.
36. Not to the CBI.
37. The CVC can call the CBI for help, but your letter goes to the CVC.
38. Now the letter without a name.
39. The resolution says it in one sentence.
40. If the complaint is anonymous, no action.
41. Hard, isn't it?
42. But think.
43. The CVC must ask you, did you really write this?
44. And how can it protect a person when it does not know who it is?
45. A clerk sends a letter without a name.
46. But he puts photos of all nine false papers into it.
47. Now they must look at it, he thinks.
48. Must they?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 49. ***
49. No.
50. No name, no action, even with the best proof.
51. Many people would say yes here.
52. It is still no.
53. But read the question slowly.
54. Some banks have their own internal helpline, and there you may call without giving your name.
55. That is the bank's own policy.
56. In the Government's resolution and in RBI's scheme, the name must be there.
57. So you must give your name.
58. But your boss must not see it.
59. You do it with a closed envelope.
60. On the outside you write, Complaint under the Public Interest Disclosure.
61. Your own name is not on the outside, and the post office will still accept it.
62. Your name is inside, at the beginning, at the end, or on a separate page.
63. And in the text you write nothing that shows who you are.
64. For example, do not write, I sit next to the manager.
65. Then you wait, and you will not get a receipt.
66. That is not rude, it protects you.
67. If a letter from the CVC arrived at your branch, everybody would know who has written.
68. So the CVC asks you quietly, was it really you?
69. Then it removes your name, and sends only the rest to the bank.
70. The vigilance officer of the bank looks into it.
71. A first report, only from the records, is due in one month.
72. A full investigation, in twelve weeks.
73. The CVC keeps your name secret.
74. But there is one person who can spoil it all, and that is you.
75. An officer has done everything right with the envelope.
76. Then she sends a copy to a newspaper.
77. Must the CVC still keep her name secret?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 78. ***
78. No.
79. She has opened the envelope herself.
80. And if the boss finds out, and sends you to a branch four hundred kilometres away?
81. Then you go back to the CVC, and it can give orders to protect you.
82. And not only you.
83. The witnesses too.
84. But the whistle is not a toy.
85. If somebody writes only to hurt a colleague, the CVC can act against him.
86. Sunanda looks at the letter again.
87. Teesta Bank is a private bank.
88. Who receives the envelope then?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 89. ***
89. Many people say, nobody.
90. Private banks have nothing.
91. That is wrong.
92. For private and foreign banks it is RBI itself.
93. It works almost in the same way.
94. A closed envelope, and on it, Complaint under Protected Disclosure Scheme for Banks.
95. The name inside.
96. Letters without a name are not accepted here either.
97. And the bank must have its own scheme too, approved by the Board.
98. Everybody who joins the bank should hear about it.
99. What belongs in such a policy?
100. Four things.
101. A proper way to report.
102. Your name stays secret.
103. Nobody may punish you.
104. And somebody really looks into it.
105. Tenzin says, under a good policy, staff may report through any informal channel, even over a cup of tea.
106. Right?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 107. ***
107. No.
108. If you only say it over tea, nobody has to do anything about it.
109. There must be a fixed channel.
110. And if you were wrong?
111. You reported it honestly, and then it was no fraud at all.
112. A good policy still protects you.
113. And what about a company that is not a bank?
114. The Companies Act asks some of them for the same thing, and calls it a vigil mechanism.
115. Three kinds of companies need it.
116. Those that are listed on a stock exchange.
117. Those that take deposits from the public.
118. And those that have borrowed more than fifty crore rupees from banks and public financial institutions.
119. The Audit Committee looks after it.
120. If a company has no such committee, the Board names one director for it.
121. In exceptional cases you may go straight to the chairperson of that committee.
122. And the company must write about it on its website and in the Board's report.
123. For listed companies SEBI says the same in its own rules, in Regulation twenty-two.
124. And the finance companies, the NBFCs?
125. From the Middle Layer upwards, RBI wants a whistle-blower system for directors and staff.
126. Back to the Companies Act.
127. A company makes biscuits, it is not listed, and it takes no deposits.
128. But it has loans of sixty crore from two banks.
129. Does it need a vigil mechanism?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 130. ***
130. Yes, because sixty is more than fifty.
131. One statement to think about.
132. India has one single law that is in force and protects every whistle-blower, in private companies too.
133. Right?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 134. ***
134. Wrong.
135. You saw it today.
136. A resolution for the public sector, RBI's scheme for private banks, and the Companies Act for some companies.
137. A patchwork, not one coat.
138. Now somebody who does nearly everything wrong.
139. Rushikulya Bank is a public sector bank.
140. In its branch in Berhampur, Sujatha finds out that her manager Naresh pays subsidies to people who do not exist.
141. She is very angry, and she does three things.
142. On Monday she sends a letter without a name to the CBI.
143. On Tuesday she sends a signed letter in an open envelope to her zonal office.
144. On Wednesday she tells a reporter everything, with her name.
145. What was wrong on Monday?
146. There are two things.
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 147. ***
147. No name, and the wrong address.
148. It should have gone to the CVC.
149. On Tuesday she did sign.
150. Is she protected under PIDPI now?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 151. ***
151. No.
152. The zonal office cannot receive such letters.
153. And the envelope was open.
154. And if a perfect envelope goes to the CVC on Thursday, can her name still be kept secret?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 155. ***
155. No.
156. Since Wednesday the whole town knows it.
157. A colleague helped Sujatha to collect the papers, and now Naresh makes his life hard.
158. Can the CVC protect him too?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 159. ***
159. Yes, if the matter comes to the CVC in the right way.
160. Witnesses are included.
161. Back to the letter on Sunanda's table.
162. Somebody in a public sector bank wants to write one, and somebody in a private bank.
163. Where does each envelope go?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 164. ***
164. To the Central Vigilance Commission.
165. And to RBI.
166. And what must be inside, but never outside?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 167. ***
167. Your name.
168. Put the envelope in the middle of a page and draw three arrows.
169. Public sector bank, to the CVC.
170. Private or foreign bank, to RBI.
171. A company, to its Audit Committee.
172. And under the envelope three small words.
173. Closed.
174. Signed inside.
175. Silent outside.
176. Now you know the way for a bank.
177. But across the street from Teesta Bank there is a finance company.
178. It also gives loans.
179. Think about it until next time: does RBI want the same from it?
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 180. ***
180. In the evening Sunanda puts the letter into a drawer and locks it.
181. Somewhere in the hills somebody is sitting at a kitchen table with a pen, thinking about a name.
182. Sleep well, and see you across the street.
