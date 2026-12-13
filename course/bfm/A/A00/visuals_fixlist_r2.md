# A00c fix list · round 3 (from Claude, after the checks on r2)

## 1. Watch the cut first, as an audience (your main job this round)
r2: https://drive.google.com/file/d/1FZvvffPh6W9NdZpRRVoHe1nGW8znst85/view
Download the full cut and watch it in full motion, start to end, as a bank officer studying on a phone in the evening
(then step frame by frame through any moment that looks off). Note every moment (time + what
you saw) that a viewer would feel: board empty or still while the voice moves on; picture not matching the
words; text too small, cut off, overlapping or crowded; something appearing late or too early (giving an
answer before the pause); motion that distracts; a pause card missing in a pause; a wrong number, date or
spelling on screen; a caption error; a dull stretch. Then fix each one in the code yourself.
Also check motion itself: jerky or too-fast moves, things popping in without a fade, flicker, two cards crossing.

## Claude's own look at r2 (frames sampled across the cut; fix these too)
Good progress: frozen screens 8 → 0, still stretches 74 → 18, sentences with no beat 247 → 89 (your report said 14:
count from the word timings, not by estimate). Overlaps a viewer will notice:
- ~1:20–4:00 pocket 1 (N023): the small cards "Pocket 1 · FCY kept / deposits · credits · balances / Passbook · USD a/c"
  stack on top of an older "…deposits · credits…" card: text over text. Clear the old card before the new ones land.
- ~28:00 (N146–N150): the chip "Market-determined since 1993 · RBI steadies, never fixes" sits on the desk and covers
  the "customer" label. Move it clear of the figures.
- ~29:30 closing map (Branch 4): the "Branch 4 · What moves the rate?" label covers the "What forex is" node and the
  "money + 3 pockets / FEMA s. 2(m), 2(n)" notes. Give the branch label its own space.
- ~1:00 opening counter: faint "₹ notes" / "$ slip" ghosts float behind the customer: finish their fade or remove them.
- ~6:40 value dates (N037): all four date cards stay greyed while FEDAI is explained; light the card being named.
- The 0.8 s silence at 14:38 is a planned pause (N089): leave it.

## 2. Machine checks on r2
- sentences where the picture did not move within 1.5 s: **89** (target under 30)
- stretches over 6 s of voice with an unchanged picture: **18** (target 0)
- smoothness: 1. dead silences > 0.8 s: 1 14:38.4 | 2. hard cuts (diff > 18.0): 0 | 3. frozen > 4 s: 0  | inside planned pause countdowns (not failed): 5 | FAIL (1 issues)

Every sentence gets its own visible change on its first word (`W()` / `B()` with the `words` timings);
never an empty board under a question; list items appear one by one as spoken. Never change the timeline,
words, facts, numbers or caption text. Crossfades only.

### Sentences with no beat, by line

- **N003**: 0:09.1 "Today, we finally start the subject.…"
- **N007**: 0:53.8 "And then I'll check you. Keep a…"; 0:55.1 "Keep a notebook and pen near you…"; 0:57.9 "This is a class, not a movie.…"
- **N009**: 1:12.6 "That's foreign exchange and you've done it…"; 1:16.1 "Today, we look at what sits behind…"
- **N014**: 2:02.4 "To get there, we need four things.…"
- **N015**: 2:14.6 "What exactly counts as foreign exchange? Here's…"
- **N019**: 3:05.9 "Any currency other than Indian currency. The…"
- **N022**: 3:38.6 "It is all of that foreign money…"
- **N023**: 3:56.4 "Like an exporter's dollar account in your…"
- **N042**: 6:07.9 "The foreign money itself and three pockets…"
- **N033**: 6:20.3 "Price first. The exchange rate is simply…"; 6:21.2 "The exchange rate is simply the price…"
- **N033a**: 6:42.7 "India uses the direct quote.…"
- **N101**: 6:47.1 "If you need more rupees to buy…"
- **N045**: 7:56.7 "It means no exchange stands between the…"
- **N049**: 8:26.1 "Who first? Six kinds of players, and…"; 8:27.4 "Six kinds of players, and you know…"
- **N052**: 8:54.7 "These five reasons have short names, trade,…"
- **N053**: 9:03.6 "Hedging means protecting yourself from a rate…"
- **N054**: 9:13.0 "A company has to pay dollars in…"; 9:18.7 "Is that hedging or speculation?…"
- **N057**: 9:45.5 "Two, like buying dollars cheap in one…"
- **N058**: 10:06.4 "It has two floors. When banks deal…"
- **N067**: 11:29.7 "Monday or Tuesday? Decide now.…"
- **N068**: 11:38.3 "To answer him, you need four words.…"
- **N076**: 12:32.0 "Many officers believe spot means on the…"; 12:35.2 "So, today, it doesn't. A spot deal…"
- **N075**: 12:56.3 "A forward deal fixes its price today,…"
- **N075a**: 13:17.8 "Cash, same day. Tom, next working day.…"; 13:19.6 "Tom, next working day. Spot, second working…"; 13:21.7 "Spot, second working day. Forward, beyond spot.…"
- **N079a**: 13:42.7 "In India, the forex market itself does…"
- **N080**: 13:54.8 "Do his rupees come on Monday or…"
- **N083**: 14:17.8 "A deal on Thursday, spot. Friday is…"
- **N089**: 14:32.4 "So, here's a harder one. A deal…"
- **N092**: 14:43.9 "The Thursday holiday doesn't count. So, Friday…"
- **N085**: 14:58.4 "So, when that date lands on a…"; 15:04.3 "But this rule belongs with the dates.…"
- **N086**: 15:18.8 "So, delivery moves to the next working…"
- **N093**: 15:47.8 "And spot is the second one. And…"; 15:52.3 "Known early, go back. Sudden, go forward.…"; 15:54.3 "Sudden, go forward.…"
- **N094**: 16:03.3 "Why does the rate itself change? Why…"; 16:05.5 "Why was the dollar dearer today than…"
- **N097**: 16:16.7 "Investors taking money out of India.…"
- **N098**: 16:26.2 "Investors bringing money into India.…"
- **N112**: 19:02.0 "Today, you only need the idea.…"
- **N122**: 20:06.6 "Not a change in the economy or…"
- **N112a**: 20:17.1 "The forward rate we met with the…"
- **N112b**: 20:38.3 "One, change dollars into rupees today. Two,…"
- **N112d**: 21:13.6 "So is the rupee at a premium?…"; 21:30.7 "That rule is called interest rate parity.…"
- **N123**: 22:05.4 "The seesaw tells you which way it'll…"
- **N124**: 22:19.2 "To answer it, we first need the…"
- **N127**: 22:39.8 "Keep that one in mind. It's where…"
- **N130**: 22:59.2 "It comes in two stretches. The controlled…"; 23:16.3 "A world agreement under which currencies were…"
- **N136**: 24:06.6 "LERMS, the Liberalized Exchange Rate Management System.…"
- **N137**: 24:32.7 "From then on, the rupee's rate is…"
- **N137a**: 25:29.6 "Reform steps. 91 devaluation. 92 dual rate,…"; 25:31.2 "91 devaluation. 92 dual rate, 40 and…"; 25:32.8 "92 dual rate, 40 and 60. 93…"; 25:36.2 "93 unified. 94 current account convertible.…"; 25:38.1 "94 current account convertible.…"
- **N152**: 27:50.5 "RBI only calms while swings. Our board…"
- **N153**: 28:03.5 "It doesn't fix it.…"
- **N154**: 28:10.2 "Answer each before I do. A traveler's…"
- **N156**: 28:40.6 "L -E -R -M -S. The dual…"; 28:44.0 "1992.…"
- **N158**: 29:07.4 "Rupee interest rates are higher than dollar…"; 29:13.8 "And does that higher rate lift the…"
- **N159**: 29:24.3 "And yes, today it lifts the rupee…"
- **N160**: 29:39.3 "Five branches, our four things, and the…"; 29:46.0 "Branch one. What is foreign exchange?…"
- **N161**: 29:57.0 "What is its price and where is…"
- **N162**: 30:07.2 "More rupees means a weaker rupee. An…"; 30:09.5 "An over -the -counter market with no…"; 30:14.0 "Interbank and merchant. Branch three. The value…"; 30:16.0 "Branch three. The value dates.…"
- **N163**: 30:26.1 "Spot is the second working day. And…"; 30:28.1 "And a customer's forward on a holiday.…"; 30:30.5 "Known three working days early, go back,…"; 30:35.0 "Branch four. What moves the rate?…"
- **N164**: 30:43.2 "Three groups of causes and two traps.…"; 30:46.2 "Inflation and the forward discount. Branch five.…"; 30:48.7 "Branch five. Who sets India's rate?…"
- **N169**: 31:41.0 "One question there trips up a lot…"

### Still stretches over 6 s

- 0:25.0–0:32.0 (N005)
- 0:52.0–0:59.0 (N007)
- 6:19.0–6:29.0 (N033)
- 8:48.0–8:57.0 (N052)
- 11:17.0–11:23.0 (N066)
- 11:26.0–11:32.0 (N067)
- 13:15.0–13:24.0 (N075a)
- 20:43.0–20:49.0 (N112b)
- 21:28.0–21:34.0 (N112d)
- 22:02.0–22:10.0 (N123)
- 24:05.0–24:11.0 (N136)
- 24:59.0–25:05.0 (N137c)
- 25:22.0–25:39.0 (N137a)
- 29:07.0–29:15.0 (N158)
- 29:38.0–29:47.0 (N160)
- 30:06.0–30:17.0 (N162)
- 30:25.0–30:36.0 (N163)
- 30:44.0–30:50.0 (N164)

## 3. Report
Save the whole file as `_inbox/gemini/A00c/A00c_visuals` and a short `A00c_visuals_report`: what you saw
as a viewer, what you fixed, and your verdict: **FIXED** (you changed the code) or **PASS** (you watched it,
found nothing a viewer would notice, and the machine list is empty). Then wake Claude as the request says.
