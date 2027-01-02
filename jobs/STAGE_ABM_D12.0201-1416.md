# Boards for the class video ABM_D12

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D12/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 117 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. The chair is still empty at Mechi Finance.
2. On the door somebody has already put a small new sign, Chief Compliance Officer.
3. Now they only need a person for it.
4. And Tenzin, who has seen how Sunanda works, is asked to help.
5. Must every finance company have such a person?
6. That was your question.
7. Remember the house with the four floors.
8. What do you say?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 9. ***
9. Only from the Middle Layer upwards.
10. In the Base Layer, on the ground floor, these rules do not apply.
11. That is the answer for today.
12. But RBI has written a new rule on the twenty-second of December, twenty twenty-six, and it will change this from the first of April, twenty twenty-seven.
13. We come back to it at the end.
14. Mechi is in the Middle Layer, you remember, because the three small companies were added up.
15. So the chair must be filled.
16. Tenzin says, this is easy, I know these rules by heart.
17. At least three years in the post, without any exception.
18. And not lower than two levels below the chief executive, without any exception.
19. For a bank he is right.
20. But here he is wrong on two points.
21. The rules for finance companies open two small doors.
22. The first door is the time.
23. Three years, yes.
24. But in an exceptional case the Board may make it one year shorter, if it already has a plan for who comes next.
25. The second door is the rank.
26. Not lower than two levels below the chief executive, as in a bank.
27. But in the Middle Layer it may be one level lower, so three.
28. The first door is open for the Middle and the Upper Layer.
29. The second one only for the Middle Layer.
30. A company as big as a bank must take it as seriously as a bank.
31. A company in the Upper Layer wants a CCO who stands three levels below the chief executive.
32. Allowed?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 33. ***
33. No.
34. Only in the Middle Layer.
35. And one more difference.
36. Do you remember the age limit of fifty-five, and the fifteen years of experience?
37. In the rules for finance companies you will not find these numbers.
38. There it says only, a clean record, honest, and a good knowledge of the rules.
39. The rest Tenzin really does know by heart, and so do you.
40. Try to finish my sentences.
41. A committee recommends the person.
42. But the one who decides is...
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 43. ***
43. The Board, or its Audit Committee.
44. And the person may come from outside.
45. If the CCO reports to the Managing Director, the Board must meet her alone, every...
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 46. ***
46. Every quarter, without the Managing Director.
47. She cannot be head of sales at the same time.
48. This has a funny name.
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 49. ***
49. Dual hatting.
50. One head, two hats, and it is forbidden.
51. Before the company appoints her, or lets her go early, it must tell...
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 52. ***
52. RBI.
53. Before, not after.
54. And every new product goes over her table before it is sold.
55. After that, compliance watches it very closely for the first six months.
56. And when RBI has inspected the company, the reply to RBI always goes through the compliance office.
57. No other department may send it alone.
58. The compliance policy is reviewed every year, as in the bank.
59. And once a year she asks where the company could break a rule.
60. And now without Sunanda's help.
61. In Durgapur, Debabrata runs two sister companies.
62. Brahmani Credit is in the Middle Layer.
63. Brahmani Housing Finance is so big that it is in the Upper Layer.
64. For Brahmani Credit he has found Indrani.
65. She comes from another company.
66. She would sit three levels below the chief executive.
67. Is this possible?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 68. ***
68. Yes, both.
69. From outside is allowed, and three levels are allowed in the Middle Layer.
70. To save a salary, she will also head the collection of bad loans.
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 71. ***
71. No.
72. Dual hatting.
73. Now the bigger of the two companies.
74. Its CCO has served two years, and there is a family reason why he must go.
75. A good successor is ready, and the Board agrees.
76. Is this possible in the Upper Layer?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 77. ***
77. Yes.
78. The time may be one year shorter in the Upper Layer too.
79. It is only the rank that may not go lower there.
80. Fine, says Debabrata, then I will write to RBI next month, when he is gone.
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 81. ***
81. No.
82. RBI must know before.
83. And the last one.
84. The bigger company has a new home loan.
85. The sales people want to start on Monday, and the CCO will look at it when he has time.
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 86. ***
86. No.
87. First his table, then the market.
88. Now the new rule.
89. From the first of April, twenty twenty-seven, every finance company needs a compliance head and an audit head.
90. The ground floor too.
91. Only there, a suitable senior person is enough.
92. Do you remember the second door, three levels in the Middle Layer?
93. RBI closes it.
94. Two levels below the chief executive, for the Middle and the Upper Layer.
95. And this work cannot be outsourced.
96. Before a big company changes one of these people, it must tell RBI at least five working days earlier.
97. So Indrani, three levels below the chief executive.
98. Could Debabrata appoint her in May twenty twenty-seven?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 99. ***
99. No.
100. In December, yes, in May, no.
101. So always look for the date in the question.
102. Say the two doors once more, as they stand before April.
103. What may be shorter, what may be lower, and on which floors?
   *** PAUSE of 12 seconds: the student works. The answer may not be on the board before sentence 104. ***
104. The time, one year shorter, in the Middle and the Upper Layer.
105. The rank, one level lower, only in the Middle Layer.
106. A small drawing for the notebook.
107. The chair stands in the middle.
108. On the left, everything that is the same as in a bank.
109. On the right, the two doors.
110. And below, in another colour, the first of April.
111. Tomorrow we leave the quiet world of rules.
112. Somebody has copied the signature of a customer on a cheque, and has taken the money.
113. Is this forgery, or is it fraud?
114. Or is it both?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 115. ***
115. The chair at Mechi Finance is not empty any more, and Tenzin's month across the street is over.
116. He takes his tea cup and goes home to Teesta Bank.
117. There, a very bad cheque is waiting for him.
