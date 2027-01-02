# Boards for the class video ABM_D06

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D06/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 158 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Half past three at the Siliguri main branch, last day of the month.
2. The queue goes out of the door.
3. A young clerk calls across the counter, sir, please, only for five minutes, give me your password.
4. He means Tenzin.
5. Tenzin has come from Head Office for one day to help.
6. The clerk enters the payments, and Tenzin approves them.
7. With both passwords the clerk could do it alone, and the queue would be gone.
8. And the clerk is honest.
9. Everybody knows him.
10. Would you give it to him?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 11. ***
11. Tenzin says no.
12. Because from that minute only one pair of hands would be doing everything.
13. And the computer would write down that there were two.
14. The computer would lie for you.
15. Last time you saw who looks after the rules in a big bank, from the Board down to the branch.
16. Today is a short class about the last metre, your own counter.
17. A thing like this second approval is called an internal control.
18. It is not the thick book in the cupboard.
19. If nobody opens the book, it protects nobody.
20. Internal control aims for three things.
21. The work should run well, the books should be right, and nobody should break the law.
22. Some checks work before the mistake.
23. The second approval is one.
24. The vault with two keys is another.
25. They stop it before it happens, so they are preventive.
26. Some work after the mistake.
27. You count the cash in the evening, and a hundred rupees are missing.
28. This check did not stop anything, but it found it.
29. It is detective.
30. And then somebody must clean up.
31. The wrong entry is reversed, the clerk is trained again.
32. This is corrective.
33. At six in the evening Tenzin goes through the suspense account.
34. He finds a transfer from the morning that never went out.
35. Which kind of check was that?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 36. ***
36. Detective.
37. The mistake was already there.
38. When he sends the transfer now, that is corrective.
39. In nineteen ninety-eight the Basel Committee, the club of the bank supervisors of the world, wrote down what a good control system needs.
40. It has five parts.
41. You can see all five in one day at a branch.
42. The same club has also written the Core Principles for good supervision, and there are twenty-nine of them.
43. So do not mix the two numbers.
44. Five parts are for your branch.
45. Twenty-nine principles are for the supervisors.
46. Now the five parts at your branch.
47. The first is the people at the top.
48. If the manager says, today we forget the rules, there is a queue, then the other four parts do not help you any more.
49. The second: before the day begins, somebody asks, what could go wrong today?
50. Month end, a new clerk, a lot of cash.
51. The third is what you do all day.
52. The second approval, the two keys.
53. And one person never does a whole job alone.
54. The fourth: people must know.
55. The new circular reaches the counter, and a warning from the counter reaches the manager.
56. The fifth: somebody checks whether the other four still work, and repairs what is broken.
57. That is where Zubin comes in, from internal audit.
58. A manager sees that two clerks share one password.
59. He says nothing, because both bring many deposits.
60. Which of the five parts has broken first?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 61. ***
61. The first, the people at the top.
62. From now on everybody knows that deposits count more than rules.
63. Let us look closer at the checks of every day.
64. One person enters, and another one approves.
65. Banks call them maker and checker.
66. If one person did both, nobody would ever see his typing mistake.
67. And nobody would see his theft.
68. Now a strange rule.
69. In some jobs the bank forces you to take a holiday.
70. Why?
71. Think of a man who hides a hole in the books.
72. Every morning he must move it a little, so that nobody sees it.
73. As long as he comes every day, it works.
74. Then one morning somebody else sits on his chair.
75. And by eleven o'clock the hole is there for everybody to see.
76. So RBI says: in sensitive jobs you go on leave for at least ten working days at a stretch, every year.
77. And nobody tells you in advance.
78. And who decides which jobs are sensitive?
79. Not the branch manager.
80. The Board has a policy, and from it comes a list.
81. The list is reviewed from time to time.
82. While you are away, you may read the general office mail, and nothing else.
83. No files, no system.
84. An officer in the treasury says, please give me five days in May and five in October, and tell me in time, because I must book a train.
85. Is that all right?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 86. ***
86. No, twice no.
87. The ten days must be at a stretch, and they must be a surprise.
88. Now count one with me.
89. A cashier went on leave on Monday and came back on the next Friday, with one bank holiday in between.
90. How many working days was he away?
91. The week has five working days.
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 92. ***
92. Five days in the first week, and four in the second, from Monday to Thursday.
93. That is nine.
94. Take away the holiday, eight.
95. Too short, he needs ten.
96. Tenzin is proud of his branch now.
97. Two people for everything, surprise holidays.
98. So nothing can happen to us any more, he says.
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 99. ***
99. Sunanda smiles.
100. A control gives you reasonable assurance, she says, never a guarantee.
101. Four things can still beat it.
102. People get tired.
103. Even a good checker reads a seven for a one.
104. Two people can plan it together.
105. If maker and checker steal together, two are as bad as one.
106. This is called collusion.
107. The boss can push it aside.
108. Skip the check, I take the responsibility.
109. This is management override.
110. And a check costs money.
111. Nobody pays ten lakh rupees to protect one lakh.
112. Now a branch where you must find the holes yourself.
113. It is in Kangra, in the hills, and belongs to Beas Bank.
114. Chandan works there.
115. For four years he has kept the locker keys, he has written the rent book, and he has allowed customers not to pay a late fee.
116. All alone.
117. Every year his long leave came up, and every year Poonam, the branch manager, cancelled it.
118. We have too few people, she wrote.
119. Last evening Saurabh compared the rent book with the ledger.
120. Two payments are missing.
121. What was wrong here from the first day?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 122. ***
122. One man did the whole job.
123. Keys, books and approval should never be in one hand.
124. Segregation of duties was missing.
125. Saurabh compared the two books and found the hole.
126. Now the branch collects the money and gives the keys to somebody else.
127. Two kinds of checks.
128. Which is which?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 129. ***
129. The comparison was detective, and the clean-up is corrective.
130. Poonam had the power to cancel the leave, and she used it.
131. What do we call that?
132. Collusion?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 133. ***
133. No.
134. For collusion two people must make a secret plan.
135. She only pushed the rule aside because she was the boss.
136. It is management override.
137. This morning the auditor is there.
138. Poonam shows him her letter about too few people.
139. May he accept it and close the file?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 140. ***
140. No.
141. RBI wants him to report it, whatever the reason is.
142. And he must look closely at everything that Chandan did in this job.
143. Three kinds of checks, and four things that can beat them.
144. Say them once.
   *** PAUSE of 14 seconds: the student works. The answer may not be on the board before sentence 145. ***
145. Preventive, detective, corrective.
146. Human error, the tired eye.
147. Collusion, two who agree.
148. Management override, the boss who pushes.
149. And the cost.
150. You can hang all of it on one key ring.
151. Three keys for the kinds of checks.
152. Five for the parts of a good system.
153. And four rusty ones, for what can still go wrong.
154. Tomorrow, at your own desk, look for two checks.
155. One that stops a mistake before it happens, and one that finds it in the evening.
   *** PAUSE of 3 seconds: the student works. The answer may not be on the board before sentence 156. ***
156. The queue in Siliguri has gone home, the shutter is down, and Tenzin's password is still only in Tenzin's head.
157. Lock your screen when you get up.
158. See you at the forex desk.
