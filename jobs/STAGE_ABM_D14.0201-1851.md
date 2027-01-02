# Boards for the class video ABM_D14

You are the board writer of a video class for bank officers who study on a phone. The voice is recorded: below stands every spoken sentence with its number.
Write what stands on the board while each sentence is heard. Our tools draw it, time it and build the video: you write no code, no times, no zip.
The class script with its cue sheet is on `main` in `course/abm/D/D14/script_class.md`: read it first; the cues say what each board is for. Where a cue and the spoken words differ, the spoken words are right.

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
1. Every sentence from 1 to 232 has something new on the board at its number. Two short sentences may share one line; never leave three sentences without a change.
2. No answer, also not in a heading or a label, stands on the board before the pause is over.
3. In a question all the figures the student needs stand in "lines".
4. Solve every sum yourself once more, and compare each figure with the sentence.
5. Nothing is longer than the letters allowed: phones are small. The question itself takes two lines at most; an answer in the map at most 32 letters.
6. Each line belongs to the sentence that says it: never two lines on one sentence when the voice says the second one later.
6. The block is valid JSON: straight quotes, no comments, no comma after the last item.

## The spoken sentences
1. A young man puts a new phone on the counter.
2. It is real, it works, and he got it cheap, twenty thousand rupees.
3. But this morning the police called him.
4. Somebody else paid for this phone, they said, and that somebody knows nothing about it.
5. His name is Bikram, and he has done nothing wrong.
6. Last time I asked you, how can somebody reach your money without a pen and without a counter?
7. Here is one way.
8. Can you guess what happened?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 9. ***
9. There was a false shop on the internet.
10. Bikram paid twenty thousand there.
11. The thief kept the money, went to a real shop, and bought the phone with the stolen card of a third person.
12. The real shop sent it to Bikram.
13. Three sides, the buyer, the real shop, and the owner of the card.
14. That is why it is called triangulation.
15. We do every trick like this today.
16. First the story, then the name.
17. And there are only three doors for a thief.
18. The person, the way, and the machine.
19. One name stands above all the others.
20. A cyber attack is every attempt, through a computer or a network, to steal data, to spy on it, to damage it or to destroy it.
21. The easiest door is you.
22. Why break a lock, when somebody opens it for you?
23. All tricks of this kind together are called social engineering.
24. An email comes, it looks like your bank, and it wants your password on a page that is also false.
25. This is phishing.
26. Like fishing with a net, and somebody always bites.
27. The same trick as an SMS is smishing.
28. And as a call, with a friendly voice, it is vishing.
29. Listen to the first letters.
30. S for SMS, V for voice.
31. With a net you catch anybody.
32. But this thief wants only one person, and he takes his time.
33. He writes to Tenzin.
34. He knows his name, his branch, and even his boss.
35. What do we call that?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 36. ***
36. Spear phishing.
37. One spear, for one fish.
38. And if he hunts the very big fish, the head of the bank, it is whaling.
39. Try one.
40. A woman gets a call.
41. I am from your card department, there is a penalty, tell me the OTP quickly.
42. Which name?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 43. ***
43. Vishing.
44. And did you hear the word quickly?
45. They always want you to hurry, so that you do not think.
46. Here is another trick at this door.
47. Somebody shows you a QR code and says, scan it, enter your PIN, and you will receive money.
48. Is that possible?
   *** PAUSE of 4 seconds: the student works. The answer may not be on the board before sentence 49. ***
49. Never.
50. A PIN is only for paying.
51. And some thieves simply guess.
52. A program tries thousands of passwords in a minute, until one opens the door.
53. This is a password attack.
54. If they try every possible combination, it is called brute force.
55. And if somebody collects your PAN, your photo and your birthday, and opens a loan in your name, he has stolen more than money.
56. He has stolen you.
57. Identity theft.
58. Now a careful customer.
59. She never gives anything away.
60. So the thief does not go to her.
61. He waits somewhere on the way between her and the bank.
62. He can put on a mask.
63. A call shows the name of your bank, and it is not your bank.
64. A false number, a false address, a false website.
65. This is spoofing.
66. Or he sits down in the middle, between you and the bank, and listens to both sides.
67. That is the man in the middle.
68. And from there he can do something worse.
69. You have already logged in, the door is open.
70. He takes over your place, puts his own address where yours was, and goes on as if he were you.
71. This is session hijacking.
72. So what is the difference between spoofing and session hijacking?
   *** PAUSE of 7 seconds: the student works. The answer may not be on the board before sentence 73. ***
73. Spoofing is a false face at the door.
74. In session hijacking the door is already open, and he takes your chair.
75. Some thieves want your phone number.
76. They go to the phone company with your papers and say, I have lost my SIM.
77. They get a new one, with your number.
78. What will you notice first?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 79. ***
79. Your phone goes silent.
80. No network, although everybody around you has it.
81. And every OTP goes to him now.
82. This is SIM swapping, or SIM cloning.
83. Others want your card, but not in your pocket.
84. They fix a small reader on the ATM, and it copies the strip on the back.
85. A tiny camera watches your fingers.
86. That is skimming.
87. And at the airport there is a free charging point.
88. You plug in your phone, and along with the power a thief comes in through the cable.
89. It has a funny name, juice jacking.
90. Then there is one who does not want to come in at all.
91. He sends thousands of computers to the bank's website at the same moment, until the site crashes, and no customer gets through.
92. Its name is long, Distributed Denial of Service, DDoS.
93. Come with me to the server room.
94. It is cold here, and it hums.
95. The people here fear one word, malware, bad software.
96. There are many kinds.
97. Do not learn how they are built, only ask, what does it do?
98. The first one brings a present.
99. A nice free game, or a tool.
100. Inside sits something else, and it opens the back door.
101. In an old story, soldiers came into a city in this way.
102. What is it called?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 103. ***
103. The Trojan, like the wooden horse of Troy.
104. It does not copy itself from computer to computer, that is a worm.
105. A Trojan waits until you invite it in.
106. And a virus?
107. It needs a carrier.
108. It sticks to another file, and it wakes up when you open that file.
109. The worm needs nobody, it walks alone.
110. And sometimes you only open a bad web page, you click on nothing, and it is already on your machine.
111. That is called drive-by downloading.
112. Now the next one on our list.
113. It breaks nothing.
114. It only watches, and writes down every key that you press.
115. Spyware.
116. The third one locks all your files, and then a letter comes.
117. Pay, and you get the key.
118. Ransomware.
119. This is the one that has come up most in past exams.
120. What helps against ransomware?
121. Copies of all your data, kept somewhere else, and tested.
122. Updates on time.
123. And what never helps?
124. Clicking on the link in a strange email, just to test it.
125. And the last threat is the quiet one.
126. He gets into the network of the bank, and stays for months.
127. Nobody hears him.
128. He takes a little every day.
129. Advanced Persistent Threat, APT.
130. Zubin says, an APT hits at once, makes a lot of noise, and is gone again.
131. True?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 132. ***
132. False.
133. It is persistent, it stays.
134. The noisy one is the DDoS.
135. All three doors are full now.
136. In the exam you may still meet four rare names, and it is enough to hear them once.
137. Pharming, you type the right address and still land on a false page.
138. Malvertising, the poison is in an advertisement.
139. Sniffing, somebody reads the data while it travels.
140. And zero-day, a hole in a program that even its maker does not know yet.
141. Tenzin asks, and what does the bank do all day against this?
142. A lot.
143. Since July twenty twenty-six RBI has one big rule book for it.
144. It begins at the top.
145. The Board has a committee for I-T, and an independent director who really understands computers leads it.
146. It meets every quarter.
147. Then there is one person who guards everything, the Chief Information Security Officer, the CISO.
148. In an earlier class we saw the compliance officer, who must be free of the business.
149. Now guess.
150. Can the CISO have sales targets?
151. And can the CISO report to the head of I-T?
   *** PAUSE of 9 seconds: the student works. The answer may not be on the board before sentence 152. ***
152. No, and no.
153. It is the same idea as in compliance.
154. Who guards must not sell, and must not work for the one that he guards.
155. The safest time to think about risk is before the bank builds something.
156. Say the bank wants to start a new loan app.
157. Which risks come with it?
158. People who do not pay back, that is credit risk.
159. A system that fails, or a hacker, that is operational risk.
160. Too many loans at the same time, and no cash left, that is liquidity risk.
161. And if nobody wants the app, it was the wrong road from the beginning.
162. That is strategic risk.
163. And one more, if prices move against the bank, interest rates for example.
164. That is market risk.
165. So one small app can carry all five.
166. The bank also tests its own walls by attacking itself.
167. Every six months it looks for holes in its most important systems, this is the vulnerability assessment.
168. And once a year friendly hackers really try to get in, this is the penetration test.
169. And if it still happens, one night, at two?
170. Then a very short clock runs.
171. Within six hours the bank must report it to RBI, on the platform DAKSH.
172. The national computer emergency team, CERT-In, must be told as well.
173. For CERT-In the clock is also six hours.
174. And it wants one more thing.
175. The bank must keep the logs of its computers for a hundred and eighty days, and it must keep them in India.
176. So much for the bank.
177. And what about you, when you are the customer?
178. No link from a stranger.
179. No OTP and no PIN to anybody.
180. And if your money goes, block the card and call nineteen thirty.
181. The faster you call, the better the chance that the money can still be stopped.
182. One more warning, for your children too.
183. Somebody offers you a small commission for letting his money pass through your account.
184. Say no.
185. You would be a money mule, and the police come to you first.
186. Two numbers, quickly.
187. How often is the vulnerability assessment?
188. And after an attack, how many hours does the bank have to tell RBI?
   *** PAUSE of 9 seconds: the student works. The answer may not be on the board before sentence 189. ***
189. Six months, and six hours.
190. Now you sit at the desk, and I only tell the story.
191. We are at Dhansiri Bank in Silchar, on a Friday afternoon.
192. Tripti gets an SMS.
193. Your account closes in two hours, click here.
194. She clicks, and types in her login.
195. What was that?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 196. ***
196. Smishing.
197. An hour later her phone has no network any more, and four and a half lakh rupees leave her account.
198. How did they get the OTP?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 199. ***
199. With a second SIM.
200. SIM swapping.
201. She wants to look at her account from another computer, but the bank's website is dead.
202. Thousands of machines call it at the same time.
203. Is this an APT?
   *** PAUSE of 5 seconds: the student works. The answer may not be on the board before sentence 204. ***
204. No, a DDoS.
205. An APT would not make a sound.
206. In the back office Partha opens an email.
207. New salary list.
208. He clicks on it, and all files are locked.
209. On his screen there is a price.
210. And this one?
   *** PAUSE of 6 seconds: the student works. The answer may not be on the board before sentence 211. ***
211. Ransomware.
212. Close the three doors with me.
213. Who comes through the person?
214. Who waits on the way?
215. And who sits in the machine?
216. Say as many names as you can.
   *** PAUSE of 20 seconds: the student works. The answer may not be on the board before sentence 217. ***
217. Through the person come phishing, smishing, vishing and spear phishing.
218. On the way wait spoofing, session hijacking, SIM swapping, skimming and DDoS.
219. And in the machine sit the Trojan, spyware, ransomware, and the quiet APT.
220. If you found more than ten, you are ready for this topic.
221. So your picture is easy today.
222. A house with three doors.
223. On each door you hang the names, with the weapon beside it.
224. And on the roof sits the guard, the CISO, with three numbers on his cap.
225. Every six months, once a year, six hours.
226. And now something for tonight.
227. The thief is gone, and so is the money.
228. The bank has found it out.
229. Who must be told, and how fast?
230. Bikram's phone stays with the police for now.
231. He goes home with an old one that has real buttons, and says it is not so bad.
232. Put yours away too, and charge it with your own plug.
