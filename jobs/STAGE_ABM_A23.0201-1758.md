# Boards for the class video ABM_A23

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/A/A23/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 167 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small. The question itself takes two lines at most; an answer in the map at most 32 letters.
6. Each line belongs to the sentence that says it: never two lines on one sentence when the voice says the second one later.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. Farooq is standing beside the strongroom register at Gomti Bank in Lucknow, counting out cash packets for the morning counters, and he looks up with a tired smile.
2. Welcome to the last class of Module A.
3. By the end you will simulate a week at his counter by hand, on your basic calculator, and test a plan before it costs a rupee.
4. First, the simplex homework.
5. The entering column had minus two against forty in the first row, and plus five against one hundred in the second.
6. We never divide by a negative number, so the first row drops out.
7. One hundred divided by five is twenty: the second row leaves, with a ratio of twenty.
8. Now look at Farooq's morning headache.
9. Every weekday at nine thirty he has to requisition wrapped cash packets from the currency chest for the teller counters.
10. Over the past one hundred working days, daily demand has bounced randomly between ten and forty packets in steps of ten with no neat pattern.
11. If he orders too few, counters run dry before lunch.
12. If he orders too many, idle cash sits in the branch vault earning nothing.
13. Alka steps over and asks why Dheeraj cannot simply run linear programming like he did last week.
14. Dheeraj shakes his head: linear programming is a deterministic model, meaning every input is fixed and known with certainty, so algebra hands you one exact best answer.
15. Here, customer demand changes by chance every single day; you need a stochastic model, meaning a model where inputs follow probabilities rather than fixed numbers.
16. That is what simulation does.
17. In plain words, simulation means imitating a real banking system through a mathematical model so you can test what-if plans safely on paper or on a computer without disrupting live counters.
18. It is used when a problem is too complex for a direct formula: a teller queue, the cash in an ATM, a stress test on the loan book.
19. Outside banking, air-traffic control uses it too.
20. One quick thought before we touch any numbers.
21. Simulation imitates a real system.
22. So can a bank use it to look back at an old bottleneck, or only to plan ahead?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 23. ***
23. Both.
24. It helps trace why a past queue built up, and it forecasts how a new plan will behave tomorrow.
25. And managers use it along with their other statistical tools, not in place of them.
26. To rehearse Farooq's mornings without moving real cash, we use Monte Carlo simulation: a method that feeds random numbers into a probability table to generate artificial days of demand.
27. Here are the five steps.
28. Do not learn them now; we will do each one with Farooq's numbers right after.
29. Step one: define the uncertain variable: here, daily demand for cash packets.
30. Step two: turn past counts into probabilities by dividing each frequency by the total number of days, and add them down to build cumulative probabilities ending at one.
31. Step three: assign non-overlapping two-digit random-number tags to each demand level, matching its exact share of the hundred numbers from zero zero to nine nine.
32. Step four: read each given random number and match it to its demand bucket across your simulated days.
33. Step five: compute the simulated average demand, and any profit or cost the branch wants to check.
34. Here is Farooq's table, built from his last one hundred working days.
35. Follow the first row.
36. Ten packets were needed on twenty days out of one hundred, so the probability is zero point two zero.
37. Twenty packets were needed on thirty-five days: zero point three five.
38. Add the two, and the cumulative probability is zero point five five.
39. Thirty packets on thirty days is zero point three zero, and the total climbs to zero point eight five.
40. Forty packets on fifteen days is zero point one five, and the total ends at one.
41. Now step three, slowly, because easy marks go missing here.
42. We have one hundred two-digit random numbers running from zero zero up to nine nine.
43. Because zero zero itself counts as the first number, a twenty-per cent share takes the twenty numbers from zero zero to one nine: not zero zero to two zero.
44. Count it on your fingers if you ever doubt it: zero zero to zero nine is ten numbers, and one zero to one nine is another ten numbers, making exactly twenty.
45. If you wrote zero zero to two zero, you would have twenty-one numbers, and twenty would overlap with the next row.
46. So on Farooq's board, ten packets gets zero zero to one nine.
47. Twenty packets takes the next thirty-five numbers, starting right at two zero and ending at five four: one less than fifty-five.
48. Thirty packets takes five five to eight four: one less than eighty-five.
49. And forty packets takes eight five to nine nine, which is fifteen numbers, closing the full hundred with zero gaps and zero overlaps.
50. One small caution on exam tables: occasionally an exam paper numbers its hundred tags from zero one to one hundred, using zero zero to stand for one hundred.
51. Under that convention, twenty per cent gets zero one to two zero and the next thirty-five per cent gets two one to five five: still exactly twenty and thirty-five numbers.
52. Always check whether the question starts at zero zero or zero one, and never mix the two.
53. Now let us run Step four and Step five together on that table.
54. First, I will simulate five days using five two-digit random numbers drawn from a table: fourteen, sixty-two, forty-five, ninety-one, and twenty-eight.
55. Day one: fourteen sits inside zero zero to one nine, so demand is ten packets.
56. Day two: sixty-two sits inside five five to eight four, so demand is thirty packets.
57. Day three: forty-five sits inside two zero to five four, so demand is twenty packets.
58. Day four: ninety-one sits inside eight five to nine nine, so demand is forty packets.
59. Day five: twenty-eight sits inside two zero to five four, so demand is twenty packets.
60. Now pick up your basic exam calculator and add the five demands: ten, thirty, twenty, forty and twenty.
61. The screen shows one hundred twenty packets.
62. Divide by five: twenty-four packets a day.
63. Now it is your turn on the same Lucknow table in front of you.
64. Simulate the next five days using the five random numbers on the board: zero five, eighty-nine, sixty-four, ninety-two, and fifty-eight.
65. Map each number to its packet demand, add the five demands, and divide by five to get your simulated average.
   *** PAUSE of 40 seconds: the student works. The answer may not be on the board before sentence 66. ***
66. Let us check every day together.
67. Zero five falls in zero zero to one nine, giving ten packets.
68. Eighty-nine falls in eight five to nine nine, giving forty packets.
69. Sixty-four falls in five five to eight four, giving thirty packets.
70. Ninety-two falls in eight five to nine nine, giving forty packets.
71. Fifty-eight falls in five five to eight four, giving thirty packets.
72. On your basic calculator: press ten, plus forty, plus thirty, plus forty, plus thirty, equals: one hundred fifty packets.
73. Press divide by five, equals: thirty packets per day.
74. Hold on, says Farooq, looking puzzled.
75. My five-day run gave twenty-four packets a day, and your five-day run on the same table gave thirty packets a day.
76. Which one is the true long-run average?
77. Let us compute the theoretical expected value from our probability lesson, where you multiply each demand by its probability and add the products.
78. On your basic calculator, because there are no brackets, work one product at a time and jot each figure down.
79. Ten times zero point two zero equals two.
80. Twenty times zero point three five equals seven.
81. Thirty times zero point three zero equals nine.
82. Forty times zero point one five equals six.
83. Now add them: two plus seven plus nine plus six equals twenty-four packets per day.
84. Look at what just happened.
85. The true long-run expected value is twenty-four packets a day.
86. In my five-day draw, luck happened to land right on twenty-four; in your five-day draw, three high random numbers pulled the average up to thirty.
87. So a short simulation run wanders randomly around the true expected value, and only when you simulate a large number of days does the sample mean settle close to twenty-four.
88. Why does this matter to a branch manager?
89. If Farooq trusts a five-day trial that happened to run hot at thirty, he will over-order cash every morning and lock up idle vault money.
90. In practice, banks run hundreds or thousands of simulated days on a computer before setting branch cash limits.
91. Kalpana joins the desk from the regional office and asks the sharpest question of the morning: once Farooq runs a thousand simulated days, will simulation hand him the mathematically best number of packets to order?
92. Think for a moment before answering.
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 93. ***
93. No.
94. Simulation does not find the best answer on its own, and papers ask this.
95. Linear programming optimises; simulation only tests the specific plan you give it.
96. If Farooq asks what happens if he stocks twenty-five packets, simulation estimates his average sales and shortage; if he wants to compare stocking thirty packets, he runs the simulation again and compares the two outcomes.
97. What else goes against it?
98. It takes time, money, and people who know computers.
99. Every run is only an estimate.
100. And if the probabilities you feed into the table are wrong, the simulated answer will be wrong too.
101. A paper may give you three statements.
102. One, it studies a real system through a model.
103. Two, it needs computer knowledge.
104. Three, it imitates the real system.
105. Which are true?
   *** PAUSE of 8 seconds: the student works. The answer may not be on the board before sentence 106. ***
106. All three.
107. And if they ask where it is not used, look for the job where a plain formula gives the exact answer, like simple interest.
108. Queues, stock, traffic and weather are all uncertain, so simulation helps there.
109. Three terms from Farooq's own set-up also come up in past papers.
110. First, every simulation separates controllable inputs, the ones Farooq decides, such as how many packets to stock, from uncontrollable inputs, such as how many customers walk in.
111. Right alongside those inputs, watch out for two look-alike model checks that come up in exams.
112. Verification asks: did we build the model correctly, with no mistakes in the program?
113. Validation asks: does it behave like the real branch?
114. Second, a simulation clock can advance in two ways.
115. With fixed time steps, we check the counter at equal gaps, say every five minutes, and we may miss exactly when something happened.
116. With next-event steps, the clock jumps straight from one customer to the next and skips the quiet minutes.
117. Third, you must set a clear stopping rule: stop after a fixed simulated period such as an eight-hour banking day, stop after a fixed count of customers or trials, or run until the average stops moving much, which is called a steady state.
118. Time to put all of this to work in a five-question exam-style case at a fresh branch.
119. Srinath, Padmaja and Raghuram work at Musi Commercial Bank in Warangal.
120. Their forex desk stocks thirty prepaid travel cards every morning; each card sold earns eighty rupees of net fee income, while each unsold card at day-end costs twenty rupees in holding and expiry loss.
121. Over the past fifty working days, daily demand for travel cards across the four rows on the board was twenty cards on fifteen days, thirty cards on twenty days, forty cards on ten days, and fifty cards on five days.
122. That table stays on the board for all five questions, along with four random numbers for a four-day trial: starting with eighteen and ending with ninety-five, which I will read out in full when we need them.
123. Question one.
124. Using the zero zero to nine nine convention, what is the probability for a demand of thirty cards, and what exact two-digit random-number tag interval does Padmaja assign to that row?
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 125. ***
125. Twenty days divided by fifty total days equals zero point four zero.
126. The first row, twenty cards, took fifteen divided by fifty, or zero point three zero, tags zero zero to two nine.
127. Adding zero point four zero brings cumulative probability to zero point seven zero, so thirty cards gets tags three zero to six nine.
128. Watch the trap of writing three zero to seven zero, which sneaks in forty-one numbers instead of forty.
129. Let us finish the remaining two tag rows on the board before Question two: forty cards has probability zero point two zero, cumulative zero point nine zero, tags seven zero to eight nine; fifty cards has probability zero point one zero, cumulative one point zero zero, tags nine zero to nine nine.
130. Question two.
131. Using the four random numbers on the board, eighteen, seventy-four, forty-two, and ninety-five, compute the average simulated daily demand over those four days.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 132. ***
132. Map each random number: eighteen gives twenty cards, seventy-four gives forty cards, forty-two gives thirty cards, and ninety-five gives fifty cards.
133. On your basic calculator: twenty plus forty plus thirty plus fifty equals one hundred forty; divide by four equals thirty-five cards per day.
134. Do not mix it up with twenty-seven point five: that happens if you cap demand at the stock of thirty before averaging, which gives average sales rather than average demand.
135. Question three.
136. Remember that Warangal stocks exactly thirty cards each morning, earns eighty rupees per card sold, and loses twenty rupees per unsold card.
137. What is the branch's net profit across all four simulated days combined?
   *** PAUSE of 25 seconds: the student works. The answer may not be on the board before sentence 138. ***
138. Go day by day.
139. On day one only twenty are asked for: twenty sold, ten left over.
140. On the other three days, demand reaches or passes thirty, so all thirty cards are sold each day: ninety cards in all.
141. That makes one hundred ten cards sold and ten left.
142. One hundred ten times eighty is eight thousand eight hundred.
143. Ten times twenty is two hundred.
144. The profit is eight thousand six hundred rupees.
145. Whoever answers eight thousand eight hundred forgot the ten cards nobody bought.
146. Question four.
147. Suppose on day five, Padmaja tests a dynamic stocking rule: order whatever number of cards was demanded the previous day.
148. Day four's demand was fifty cards, so she stocks fifty cards on day five, and day five's random number is twelve.
149. What is day five's net profit?
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 150. ***
150. Random number twelve sits in zero zero to two nine, so day five demand is twenty cards.
151. Having stocked fifty cards, Padmaja sells twenty cards and is left with thirty unsold cards.
152. On your basic calculator: twenty times eighty equals one thousand six hundred rupees; thirty times twenty equals six hundred rupees; one thousand six hundred minus six hundred equals one thousand rupees net profit.
153. Watch out for one thousand six hundred rupees: that ignores the steep six hundred rupee loss from over-ordering based on yesterday's spike.
154. Question five.
155. Srinath looks at the four-day net profit of eight thousand six hundred rupees and asks Raghuram: does this run prove that stocking thirty cards is the mathematically best policy for Warangal?
156. Give the two reasons why Raghuram should say no.
   *** PAUSE of 10 seconds: the student works. The answer may not be on the board before sentence 157. ***
157. First, simulation is a what-if testing tool, not an optimisation tool: it only measures the policy you feed into it, so we have not even tested stocking thirty-five or forty cards.
158. Second, four days is far too short a run; random luck makes small samples wander wildly, so Raghuram needs many more simulated days before recommending a permanent branch policy.
159. Another common slip is blaming the random-number table itself, when the real flaw is treating a tiny what-if trial as an exact optimum.
160. Before we close Module A, pause and say four things from memory: the two-digit tag end rule, what a short run does, what simulation cannot guarantee, and the two ways a simulation clock can advance.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 161. ***
161. Here they are: for zero zero to nine nine tags, each row ends one below the cumulative percentage so zero zero to one nine holds twenty numbers; a short run wanders around the true expected value; simulation tests a policy rather than finding a guaranteed mathematical optimum; and a simulation clock advances either in fixed time ticks or by jumping from one event to the next.
162. Here is one quick homework problem for your Module A revision.
163. In a zero zero to nine nine random-number table, if an event has a probability of zero point one five and the previous cumulative probability was zero point four zero, what exact two-digit random-number interval do you assign to this event?
164. In Lucknow, Farooq closes his register, and Alka switches off the desk lamp.
165. That was Module A.
166. You've been through the whole of statistics on a basic calculator, and you can be proud of that.
167. In Module B the numbers rest, and the people come in.
