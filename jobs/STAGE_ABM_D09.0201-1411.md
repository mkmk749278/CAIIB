# Boards for the class video ABM_D09

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D09/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 150 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. In the big hall of Teesta Bank there is cake.
2. One branch has sold twenty per cent more insurance than planned, and a regional head has written on the wall screen, our heroes.
3. Sunanda takes a piece of cake and does not eat it.
4. In her bag she has forty letters.
5. Forty small shopkeepers have a loan at this branch.
6. And all of them have paid for an insurance policy that they never asked for.
7. It was simply cut from their loan accounts.
8. Last time I left you with a question.
9. What makes an officer follow the rule when nobody is watching?
10. Here we have the opposite.
11. Nobody was watching, and forty times nobody followed it.
12. Tenzin says, then there must be a very bad person in that branch.
13. What do you think?
14. One bad person, or something else?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 15. ***
15. Sunanda has been there.
16. She found no bad person.
17. She found a bonus that depended only on sales.
18. She found a message from the regional head.
19. Great quarter, it said, do the paperwork later.
20. When the boss calls the rule paperwork, everybody below him has understood.
21. This is called the tone from the top.
22. The risk department had seen the first complaints in June.
23. It wrote them into its own list and told nobody.
24. And a young clerk had a bad feeling, but she was afraid to say so.
25. There is a word for departments that do not talk to each other, and exams love it.
26. They work in silos.
27. A silo is a tall closed tower for grain.
28. You sit in yours, I sit in mine, and between us there is no window.
29. So there was no bad person, but a bad culture.
30. Four small cracks, and forty customers fell through.
31. Which of these is a sign of a good culture?
32. Checks are felt as a nuisance.
33. Nobody asks why we always do it this way.
34. Staff are encouraged to say what worries them.
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 35. ***
35. The third.
36. Now turn it round.
37. If somebody asks which one is not a sign of a poor culture, the answer is the same.
38. How do you know a good culture when you walk into a bank?
39. Look for the opposite of those cracks.
40. The boss keeps the rules himself.
41. People speak up, and nothing bad happens to them.
42. Training never stops.
43. The bonus is not only for sales.
44. Departments talk to each other.
45. Compliance is independent.
46. Somebody is responsible for every mistake.
47. Problems are looked for early.
48. Nobody is too important for the rules.
49. And from time to time the bank asks, how are we really doing?
50. Ten signs.
51. You do not need the exact words, just keep the picture in your mind.
52. Think of the branch with the cake, and turn everything round.
53. You cannot order people to be honest.
54. But RBI's rules on compliance ask for a few things that help.
55. First, compliance is not only the work of Sunanda's department.
56. It belongs to the whole bank.
57. So everybody gets training, again and again, and not only the new ones.
58. Second, your yearly appraisal.
59. The bank may look there not only at what you sold, but also at how well you followed the rules.
60. Third, when a rule is broken, the bank must ask who was responsible.
61. Always, not only when RBI has noticed it.
62. And all this belongs in the compliance policy, the tone from the top too.
63. A small test.
64. The bank plans a new loan for students.
65. When do you call the compliance people?
66. When the first complaints come, or when the product is still an idea?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 67. ***
67. When it is still an idea.
68. A wrong product is cheap on paper, and expensive with forty customers.
69. To stop departments from checking things separately like that, banks use three letters: GRC.
70. Governance, Risk and Compliance.
71. It sounds like a thick book.
72. But take only one of those forty loan files, and ask it three questions.
73. The first: do our Board and our bosses want us to do business like this?
74. Who decides, and who answers for it?
75. This is governance.
76. Don't mix it up with management.
77. Governance decides the direction and watches.
78. Management drives.
79. The second: what can go wrong here, and how much would it hurt?
80. This is risk.
81. The third: is it allowed?
82. Did the customer really say yes?
83. This is compliance.
84. In a bank with silos, three departments ask these questions on three different days, in three different lists.
85. In a bank with GRC they look at one file together.
86. Less work is done twice, and the Board sees one picture.
87. What does the bank gain from it?
88. The same thing is not checked three times.
89. It costs less.
90. The Board sees trouble earlier.
91. And when a rule changes, the bank changes faster.
92. Many banks buy a computer system for it.
93. It has modules for incidents, for policies and for audits, and one where the branches assess themselves.
94. Two things do not belong here, although they sound useful.
95. Profitability is not a part of GRC.
96. And a customer feedback module does not belong to such a system.
97. Tenzin says, this is something for the very big banks.
98. We in Siliguri do not need it.
99. Is he right?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 100. ***
100. No.
101. The three questions fit a small bank, and also a finance company.
102. Only the computer system will be smaller.
103. Almost every bank has a compliance policy.
104. Thick, and beautifully printed.
105. So why does it still go wrong?
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 106. ***
106. You have already seen four reasons in one branch, the bonus, the boss, the silos and the fear.
107. Two more come from the compliance office itself.
108. It has too few people.
109. Or it sees the problem and reports it too late.
110. And then there is the most common one.
111. People tick the box and do not look.
112. Now another bank, and you can test yourself on it.
113. In Palakkad, at Kalpathy Bank, an angry letter from RBI has arrived.
114. Three people sit at the table.
115. Shailaja from compliance, Pradyumna from risk, and Satyajit, who is responsible for sales.
116. Pradyumna says, I had all the warnings in my list since March.
117. Shailaja says, and why do I hear it only today?
118. What is this defect called?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 119. ***
119. They work in silos.
120. Satyajit is angry.
121. Rules are Shailaja's job, he says, my people must sell.
122. What does RBI say to that?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 123. ***
123. Compliance is a culture of the whole bank, so it is the job of his people too.
124. His people get their bonus and their yearly rating only for sales.
125. What may the bank also look at in the appraisal?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 126. ***
126. At their record in following the rules.
127. A software salesman offers them a GRC system with four modules.
128. Incidents, policies, audits, and customer feedback.
129. Which one does not belong?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 130. ***
130. Customer feedback.
131. And the last one.
132. The Board wants to know what the G in GRC should bring to this table.
133. Say it in your own words.
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 134. ***
134. The direction from the top, somebody who watches, and somebody who answers for it.
135. That wraps up Kalpathy Bank: now one quick recap before we finish.
136. What do the three letters stand for?
137. And which four cracks did Sunanda find in the branch with the cake?
   *** PAUSE of 14 seconds: the student works. The answer may not be on the board before sentence 138. ***
138. Governance, Risk and Compliance.
139. A bonus only for sales, a bad tone from the top, silos, and the fear of speaking up.
140. Now one tree for the whole class.
141. The roots are the culture.
142. The trunk has three rings, one for each letter of GRC.
143. And on top there are five sick branches: the bonus, the tone from the top, the silos, the fear, and ticking the box without checking.
144. Cut any one of them, and the tree gets better.
145. Stay with the fear for a moment.
146. The young clerk had a bad feeling, and she kept quiet.
147. Suppose you see something really bad in your own branch, and your boss is a part of it.
148. Whom can you tell without losing your job?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 149. ***
149. The cake in the big hall is gone, and somebody has quietly switched off the screen with the word heroes.
150. Tomorrow a letter without a signature will lie on Sunanda's table.
