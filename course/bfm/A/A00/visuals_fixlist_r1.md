# A00c fix list · round 2 (from Claude, after the checks on r1)

## 1. Watch the cut first, as an audience (your main job this round)
r1: https://drive.google.com/file/d/1IWqlZW90fVnXuiEo4SEDanaXOSYrGqO_/view
Download the full cut and watch it in full motion, start to end, as a bank officer studying on a phone in the evening
(then step frame by frame through any moment that looks off). Note every moment (time + what
you saw) that a viewer would feel: board empty or still while the voice moves on; picture not matching the
words; text too small, cut off, overlapping or crowded; something appearing late or too early (giving an
answer before the pause); motion that distracts; a pause card missing in a pause; a wrong number, date or
spelling on screen; a caption error; a dull stretch. Then fix each one in the code yourself.
Also check motion itself: jerky or too-fast moves, things popping in without a fade, flicker, two cards crossing.

## 2. Claude's own look at r1
- 2:12 (N015): only the chapter chip on screen while the puzzle is asked: show the puzzle itself.
- 3:50 (N023): the coat and pocket 1 sit unchanged for the whole pocket list: reveal each pocket's card as it is named.
- 26:48 (N143b): the FBIL board holds still for 6 s: mark the noon window and the "real deals" as spoken.
- Pictures, colours and timelines are good: keep them.

## 3. Machine checks on r1
- sentences where the picture did not move within 1.5 s: **247** (target under 30)
- stretches over 6 s of voice with an unchanged picture: **74** (target 0)
- smoothness: 1. dead silences > 0.8 s: 1 14:38.4 | 2. hard cuts (diff > 18.0): 0 | 3. frozen > 4 s: 8 02:12.6(5s) 03:50.4(5s) 08:56.1(5s) 11:39.7(5s) 18:03.0(5s) 22:19.3(4s) 25:36.3(4s) 26:48.1(6s) | inside planned pause countdowns (not failed): 5 | FAIL (9 issues)

Every sentence gets its own visible change on its first word (`W()` / `B()` with the `words` timings);
never an empty board under a question; list items appear one by one as spoken. Never change the timeline,
words, facts, numbers or caption text. Crossfades only.

### Sentences with no beat, by line

- **N003**: 0:09.1 "Today, we finally start the subject.…"
- **N004**: 0:13.7 "By the end, you'll be able to…"
- **N005**: 0:31.4 "Your exam follows the rules in force…"
- **N006**: 0:43.4 "But easy now is not the same…"
- **N007**: 0:50.2 "When I do, answer out loud, even…"; 0:57.9 "This is a class, not a movie.…"
- **N009**: 1:12.6 "That's foreign exchange and you've done it…"; 1:16.1 "Today, we look at what sits behind…"
- **N013**: 1:47.7 "Which one do you believe? Pick one…"
- **N014**: 1:57.5 "This whole class is the road to…"; 2:04.7 "What foreign exchange is, where it's traded…"
- **N015**: 2:14.6 "What exactly counts as foreign exchange? Here's…"
- **N016**: 2:30.9 "It's in rupees. So, how can it…"; 2:31.7 "So, how can it be foreign? Keep…"
- **N017**: 2:41.3 "Foreign currency and foreign exchange.…"
- **N018**: 2:53.4 "It replaced the older law, FERA, the…"
- **N019**: 3:05.9 "Any currency other than Indian currency. The…"
- **N020**: 3:16.2 "It also covers checks, drafts, travellers checks,…"
- **N021**: 3:28.4 "So, a dollar note and a dollar…"
- **N022**: 3:38.6 "It is all of that foreign money…"; 3:44.3 "The money is the quote and it…"
- **N023**: 3:48.0 "Pocket one, money kept in a foreign…"; 3:51.5 "Deposits, credits and balances payable in dollars…"
- **N024**: 4:05.3 "For example, a travellers check worded in…"; 4:10.8 "The same goes for a draft, a…"
- **N026**: 4:34.3 "The London draft, payable in rupees. Is…"
- **N027**: 4:47.6 "Someone outside India drew it. That's why…"; 4:49.6 "That's why the law counts it.…"
- **N029**: 5:03.0 "One, foreign currency balances. Two, rupee paper,…"; 5:05.5 "Two, rupee paper, foreign pay. Three, drawn…"; 5:08.5 "Three, drawn abroad, rupee pay.…"
- **N036**: 5:16.2 "Foreign exchange, which pocket?…"
- **N039**: 5:39.7 "In rupees, it fits none of the…"; 5:43.0 "Compare it with the London draft. Same…"; 5:44.9 "Same rupees but drawn abroad.…"
- **N041**: 6:01.7 "The narrower words, currency notes, cover only…"
- **N042**: 6:07.9 "The foreign money itself and three pockets…"
- **N033**: 6:25.7 "In India, we say it has so…"
- **N033a**: 6:37.2 "The other way around, dollars for one…"
- **N101**: 6:47.1 "If you need more rupees to buy…"
- **N034**: 7:09.9 "An importer has to pay dollars. Does…"; 7:12.3 "Does he want a strong rupee or…"
- **N045**: 7:47.1 "Banks and dealers deal with each other…"; 7:56.7 "It means no exchange stands between the…"
- **N049**: 8:21.0 "For the exam, keep two short lists…"; 8:24.1 "Who trades here and why? Who first?…"; 8:26.1 "Who first? Six kinds of players, and…"; 8:27.4 "Six kinds of players, and you know…"; 8:30.5 "The central bank, that is RBI, banks,…"
- **N052**: 8:42.6 "And why do they come to this…"; 8:44.7 "Some to pay for trade, some to…"
- **N053**: 9:03.6 "Hedging means protecting yourself from a rate…"
- **N054**: 9:16.1 "It fixes its rate with the bank…"; 9:18.7 "Is that hedging or speculation?…"
- **N056**: 9:31.9 "Buying where something is cheap and selling…"
- **N057**: 9:39.6 "Arbitrage comes in two kinds, named by…"; 9:45.5 "Two, like buying dollars cheap in one…"
- **N058**: 10:06.4 "It has two floors. When banks deal…"; 10:08.1 "When banks deal with each other, that's…"
- **N061**: 10:44.0 "Interbank or merchant market?…"
- **N064**: 11:10.4 "When does the money actually move?…"
- **N066**: 11:12.9 "Here's a branch story. It's Friday afternoon.…"; 11:22.0 "We'll see exactly what spot means in…"
- **N067**: 11:27.9 "I pay salaries on Monday. Monday or…"; 11:29.7 "Monday or Tuesday? Decide now.…"
- **N068**: 11:41.2 "Cash, Tom, spot, and forward. Each one…"; 11:44.8 "Each one names the day the money…"
- **N069**: 11:50.3 "It's the day the money actually changes…"
- **N070**: 12:01.4 "The bank's own body that frames the…"
- **N076**: 12:32.0 "Many officers believe spot means on the…"; 12:35.2 "So, today, it doesn't. A spot deal…"; 12:37.5 "A spot deal done on Monday settles…"
- **N078**: 12:49.1 "So, when a dealer gives you a…"
- **N075**: 12:56.3 "A forward deal fixes its price today,…"; 13:02.8 "The date is counted from the spot…"; 13:06.6 "So, for a Monday deal, spot is…"; 13:09.5 "And a one month forward falls one…"
- **N075a**: 13:17.8 "Cash, same day. Tom, next working day.…"; 13:19.6 "Tom, next working day. Spot, second working…"; 13:21.7 "Spot, second working day. Forward, beyond spot.…"
- **N079a**: 13:42.7 "In India, the forex market itself does…"; 13:46.7 "So, when you count working days for…"
- **N080**: 13:54.8 "Do his rupees come on Monday or…"
- **N081**: 14:07.0 "Value today instead of spot.…"
- **N082**: 14:11.9 "A Monday deal with Wednesday or holiday…"
- **N083**: 14:17.8 "A deal on Thursday, spot. Friday is…"
- **N089**: 14:32.4 "So, here's a harder one. A deal…"; 14:33.5 "A deal on Wednesday, spot. And Thursday…"; 14:36.1 "And Thursday is a holiday. Which day?…"
- **N092**: 14:45.9 "So, Friday is day one. Saturday and…"
- **N085**: 14:58.4 "So, when that date lands on a…"; 15:02.4 "Forwards get their own class later. But…"; 15:04.3 "But this rule belongs with the dates.…"; 15:12.3 "So, delivery moves to the working day…"
- **N086**: 15:18.8 "So, delivery moves to the next working…"; 15:25.6 "Sudden, go forward.…"
- **N087**: 15:27.3 "Apply it. A customer's forward contract falls…"; 15:28.3 "A customer's forward contract falls due on…"
- **N088**: 15:40.9 "If it had been declared suddenly, the…"
- **N093**: 15:45.9 "Count working days only. And spot is…"; 15:47.8 "And spot is the second one. And…"; 15:52.3 "Known early, go back. Sudden, go forward.…"; 15:54.3 "Sudden, go forward.…"
- **N094**: 15:59.3 "Now, the last of our four things.…"; 16:03.3 "Why does the rate itself change? Why…"; 16:05.5 "Why was the dollar dearer today than…"
- **N097**: 16:10.2 "On one side, sit the people who…"; 16:13.1 "Importers paying bills. Students paying fees. Investors…"; 16:14.8 "Students paying fees. Investors taking money out…"; 16:16.7 "Investors taking money out of India.…"
- **N098**: 16:18.6 "On the other side, sit the people…"; 16:22.0 "Exporters. Families receiving money from relatives abroad.…"; 16:23.1 "Families receiving money from relatives abroad. Investors…"; 16:26.2 "Investors bringing money into India.…"
- **N099**: 16:28.2 "When more people want to buy dollars…"
- **N100**: 16:43.9 "That's the whole engine. One limit. The…"; 16:45.7 "One limit. The seesaw shows which way…"; 16:46.6 "The seesaw shows which way the rate…"
- **N105**: 16:54.7 "Fundamental, technical and speculative. A simple way…"; 16:59.0 "The economy, the markets plumbing and the…"
- **N104**: 17:26.4 "No checkbook comes with it.…"
- **N106**: 17:30.0 "A big current account deficit means India…"; 17:36.6 "More people want dollars, so the rupee…"
- **N107**: 17:43.6 "And that strengthens the rupee. So do…"; 17:52.3 "Their opposites weaken it.…"
- **N108**: 17:54.4 "The second group, technical, is the markets…"; 18:04.6 "Because they change the pipes the money…"; 18:07.7 "Not what India earns or spends. So…"; 18:13.2 "On a quiet day with few sellers,…"
- **N109**: 18:18.9 "The third group, speculative, is the mood.…"; 18:22.2 "What traders expect? If they expect the…"; 18:24.0 "If they expect the dollar to rise,…"; 18:26.7 "And their buying makes it rise.…"
- **N112**: 19:02.0 "Today, you only need the idea.…"
- **N117**: 19:06.3 "Which of these strengthens the rupee? A…"
- **N118**: 19:28.2 "Each rupee buys less.…"
- **N121**: 19:57.8 "Fundamental, technical or speculative?…"
- **N122**: 20:06.6 "Not a change in the economy or…"
- **N112a**: 20:12.5 "One last thing. Interest rates also set…"; 20:14.0 "Interest rates also set the price for…"; 20:17.1 "The forward rate we met with the…"; 20:19.9 "The short version first. The extra interest…"; 20:21.5 "The extra interest one currency pays is…"; 20:31.0 "Rupee deposits pay 7 % a year.…"; 20:33.8 "Dollar deposits,…"
- **N112b**: 20:34.9 "4. Now a dealer tries three steps.…"; 20:35.0 "Now a dealer tries three steps. One,…"; 20:41.3 "Two, earn 7 % instead of 4…"
- **N112c**: 20:56.0 "Markets don't leave free money lying around.…"; 21:03.0 "Roughly 3 % above 85. About 87…"; 21:06.0 "About 87 and a half. That wipes…"
- **N112d**: 21:13.6 "So is the rupee at a premium?…"; 21:30.7 "That rule is called interest rate parity.…"
- **N112f**: 21:50.3 "Stronger because the higher rate pulls money…"; 21:55.5 "A discount to cancel the extra interest.…"
- **N123**: 22:02.0 "More rupees per dollar means a weaker…"; 22:05.4 "The seesaw tells you which way it'll…"
- **N124**: 22:19.2 "To answer it, we first need the…"
- **N127**: 22:34.5 "The market sets the rate, and the…"; 22:39.8 "Keep that one in mind. It's where…"; 22:40.8 "It's where India is today.…"
- **N128**: 22:45.1 "When a fixed rate is officially cut,…"
- **N130**: 22:59.2 "It comes in two stretches. The controlled…"; 23:01.1 "The controlled years, up to 1991, and…"; 23:06.4 "The controlled years first. After the Second…"; 23:12.2 "A fixed official rate. It was part…"; 23:14.1 "It was part of the Bretton Woods…"; 23:16.3 "A world agreement under which currencies were…"
- **N131**: 23:20.4 "When that system broke down in 1971,…"
- **N132**: 23:25.9 "And from September 1975, it was pegged…"; 23:33.4 "That ends the controlled years.…"
- **N133**: 23:38.9 "Step 1, 1991. India ran short of…"; 23:41.4 "India ran short of dollars, and in…"
- **N135**: 23:59.9 "A depreciation is a fall in the…"
- **N136**: 24:06.6 "LERMS, the Liberalized Exchange Rate Management System.…"; 24:10.9 "It was a dual rate. Anyone earning…"; 24:12.5 "Anyone earning foreign exchange, like an exporter,…"; 24:19.7 "The other 60 % was converted at…"; 24:24.6 "Today, RBI sets no official rate.…"
- **N137**: 24:32.7 "From then on, the rupee's rate is…"
- **N137b**: 24:36.6 "And step 4, the next year, is…"; 24:50.2 "A promise to let everyday foreign payments,…"
- **N137c**: 25:08.0 "A few need approval and a few…"; 25:11.1 "You'll meet that list in the class…"; 25:14.5 "Capital moves, like investing abroad, are a…"
- **N137a**: 25:25.2 "Par value, 1971 sterling, 75 basket. Reform…"; 25:31.2 "91 devaluation. 92 dual rate, 40 and…"; 25:32.8 "92 dual rate, 40 and 60. 93…"; 25:36.2 "93 unified. 94 current account convertible.…"; 25:38.1 "94 current account convertible.…"
- **N140**: 25:45.9 "Since when has the rupee's rate been…"
- **N141**: 25:57.5 "Not 92, that was the dual rate.…"
- **N143a**: 26:32.6 "There is a reference rate published every…"; 26:39.8 "Since then, it comes from FBIL, Financial…"
- **N143c**: 27:02.2 "RBI doesn't force it on your deal,…"
- **N150**: 27:22.1 "The rate moves with the market every…"; 27:27.7 "The rate on its board has to…"
- **N151**: 27:35.9 "Your customer asks, who changed it? RBI?…"; 27:38.4 "RBI? Answer him out loud in one…"; 27:39.4 "Answer him out loud in one line.…"
- **N152**: 27:53.0 "Our board is the interbank rate, plus…"
- **N153**: 27:56.0 "In one sentence, India's rate has been…"; 28:03.5 "It doesn't fix it.…"
- **N154**: 28:10.2 "Answer each before I do. A traveler's…"; 28:17.3 "Foreign exchange? Which pocket?…"
- **N155**: 28:24.3 "Pocket two. Rupee paper, foreign pay. Two.…"; 28:25.2 "Rupee paper, foreign pay. Two. A deal…"
- **N156**: 28:36.0 "Tom is the next working day, and…"; 28:39.7 "Three. L -E -R -M -S. The…"; 28:40.6 "L -E -R -M -S. The dual…"; 28:43.6 "Which year? 1992.…"; 28:44.0 "1992.…"
- **N157**: 28:57.2 "Fundamental, technical or speculative factor?…"
- **N158**: 29:04.5 "The mood. Five. The trap. Rupee interest…"; 29:05.4 "Five. The trap. Rupee interest rates are…"; 29:10.2 "Is the rupee at a forward premium…"; 29:13.8 "And does that higher rate lift the…"
- **N159**: 29:24.3 "And yes, today it lifts the rupee…"; 29:28.6 "Two different questions. Count your score. Four…"; 29:30.2 "Count your score. Four or five, you're…"; 29:33.4 "Fewer, rewatch the part you missed tonight.…"
- **N160**: 29:39.3 "Five branches, our four things, and the…"; 29:43.3 "Say each one out loud before I…"; 29:46.0 "Branch one. What is foreign exchange?…"
- **N161**: 29:56.0 "Branch two. What is its price and…"; 29:57.0 "What is its price and where is…"
- **N162**: 30:07.2 "More rupees means a weaker rupee. An…"; 30:09.5 "An over -the -counter market with no…"; 30:14.0 "Interbank and merchant. Branch three. The value…"; 30:16.0 "Branch three. The value dates.…"
- **N163**: 30:26.1 "Spot is the second working day. And…"; 30:28.1 "And a customer's forward on a holiday.…"; 30:30.5 "Known three working days early, go back,…"; 30:35.0 "Branch four. What moves the rate?…"
- **N164**: 30:43.2 "Three groups of causes and two traps.…"; 30:46.2 "Inflation and the forward discount. Branch five.…"; 30:48.7 "Branch five. Who sets India's rate?…"
- **N165**: 31:02.8 "RBI studies. It doesn't fix. FBIL publishes…"; 31:04.1 "It doesn't fix. FBIL publishes the reference…"; 31:05.5 "FBIL publishes the reference rate. That's the…"
- **N166**: 31:13.6 "You can name the value date of…"; 31:16.0 "And you can say which factors push…"
- **N168**: 31:34.5 "Five branches. From memory. Two minutes. That's…"; 31:35.5 "From memory. Two minutes. That's all.…"
- **N169**: 31:41.0 "One question there trips up a lot…"; 31:47.0 "Is it the bank buying or the…"
- **N170**: 31:51.5 "Take care of yourselves and come back…"

### Still stretches over 6 s

- 0:14.0–0:20.0 (N004)
- 0:25.0–0:37.0 (N005)
- 1:12.0–1:18.0 (N008)
- 1:44.0–1:50.0 (N013)
- 2:05.0–2:11.0 (N014)
- 2:54.0–3:00.0 (N018)
- 3:14.0–3:23.0 (N020)
- 3:25.0–3:32.0 (N020)
- 3:45.0–3:56.0 (N022)
- 3:58.0–4:23.0 (N023)
- 4:43.0–4:50.0 (N027)
- 5:02.0–5:10.0 (N029)
- 5:38.0–5:46.0 (N039)
- 5:59.0–6:05.0 (N041)
- 6:23.0–6:29.0 (N033)
- 6:32.0–6:41.0 (N033a)
- 7:25.0–7:31.0 (N035)
- 7:45.0–7:52.0 (N045)
- 8:21.0–8:35.0 (N049)
- 8:37.0–8:54.0 (N049)
- 9:31.0–9:38.0 (N056)
- 9:34.0–9:51.0 (N056)
- 11:07.0–11:14.0 (N064)
- 11:17.0–11:24.0 (N066)
- 11:26.0–11:32.0 (N067)
- 11:40.0–11:46.0 (N068)
- 11:56.0–12:04.0 (N070)
- 12:32.0–12:42.0 (N076)
- 12:55.0–13:12.0 (N075)
- 13:15.0–13:24.0 (N075a)
- 13:43.0–13:50.0 (N079a)
- 14:56.0–15:05.0 (N085)
- 15:23.0–15:33.0 (N086)
- 16:10.0–16:17.0 (N097)
- 16:13.0–16:27.0 (N097)
- 16:23.0–16:33.0 (N098)
- 16:40.0–16:48.0 (N100)
- 17:30.0–17:38.0 (N106)
- 17:47.0–17:53.0 (N107)
- 17:49.0–17:58.0 (N107)
- 18:00.0–18:10.0 (N108)
- 18:13.0–18:28.0 (N108)
- 18:33.0–18:39.0 (N110)
- 20:12.0–20:27.0 (N112a)
- 20:30.0–20:38.0 (N112a)
- 20:40.0–20:49.0 (N112b)
- 20:51.0–20:58.0 (N112b)
- 21:01.0–21:07.0 (N112c)
- 21:28.0–21:34.0 (N112d)
- 22:02.0–22:10.0 (N123)
- 22:33.0–22:42.0 (N127)
- 22:58.0–23:08.0 (N130)
- 23:10.0–23:19.0 (N130)
- 23:15.0–23:34.0 (N130)
- 23:39.0–23:47.0 (N133)
- 24:05.0–24:23.0 (N136)
- 24:32.0–24:40.0 (N137)
- 24:46.0–24:55.0 (N137b)
- 24:58.0–25:05.0 (N137c)
- 25:07.0–25:18.0 (N137c)
- 25:21.0–25:29.0 (N137a)
- 25:31.0–25:39.0 (N137a)
- 26:46.0–26:53.0 (N143b)
- 27:00.0–27:06.0 (N143c)
- 27:52.0–28:01.0 (N152)
- 28:36.0–28:42.0 (N156)
- 29:09.0–29:15.0 (N158)
- 29:22.0–29:35.0 (N159)
- 29:38.0–29:47.0 (N160)
- 30:06.0–30:17.0 (N162)
- 30:24.0–30:36.0 (N163)
- 30:44.0–30:50.0 (N164)
- 30:58.0–31:08.0 (N165)
- 31:12.0–31:19.0 (N166)

## 4. Report
Save the whole file as `_inbox/gemini/A00c/A00c_visuals` and a short `A00c_visuals_report`: what you saw
as a viewer, what you fixed, and your verdict: **FIXED** (you changed the code) or **PASS** (you watched it,
found nothing a viewer would notice, and the machine list is empty). Then wake Claude as the request says.
