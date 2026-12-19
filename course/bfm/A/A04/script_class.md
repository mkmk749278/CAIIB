# A04 · "Rates through a third currency" · CLASS EDITION (script c3, with cue sheet) · DRILL (N)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_A1.md`, all fixes applied. **LOCKED (craft).**

- **pq1 (2026-12-14) LOCKED: past-question pass, batch 1** (owner: "cover all previous questions… tell traps, how the examiner asks, how it was asked earlier… case studies"): recalls `research/bfm/recalls/bank_mapped.csv` audited by Gemini (`gemini_edits_pastq1.md`), every edit checked by Claude (out-of-lesson additions dropped and their rows remapped, [FACT?] lines verified or dropped, round questions made new), past-exam mentions only for cycles in the rows, a today's-style case and a past-exam round; content review `course/bfm/_batches/review_pastq1.md` ADOPT WITH FIXES, 2 H / 13 M / 14 L, all fixed.
- **Status**: **c5 locked (2026-12-12, batch 1)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch1.md`), every edit checked (give-aways and "real" removed, cues tidied); content review `course/bfm/_batches/review_batch1.md` 0 H / 0 M / 3 L, fixed (N040f id left: file order is what counts). Previous version kept as `script_class_c4.md`. Earlier: **c4 locked**. c4 (2026-12-06): book-check fix: a Vostro-funding sum added to chapter 4 (N046h–N046k: a London bank funds its ₹50 lakh Vostro by paying USD into our Nostro → the bank buys USD at TT buying 85.5315 → USD 58,458.00; traps ask and no-margin; F14 (FEDAI 4.4 by analogy: FEDAI has no Vostro-funding rule); numericals Q13; practice P9; checker); N046c "Last one" → "Now one"; `c4_changes.md`. c3 locked, 2026-11-21: re-review `review_c2.md` ADOPT WITH FIXES (0 H, 2 M, 7 L), all applied; no further re-review needed. c2, 2026-11-21: every High and Medium of the three c1 reviews fixed (`review_ack_c1.md`). c1, Voice page: https://claude.ai/artifact/DDf4adcT4qQnwWdtrHrCeQ
  2026-11-21. Standard style, drill format (`course/spec/lesson_spec.md`).
- **Plan**: `course/bfm/A/plans_A.md` §A04. Course order v4: A03 → **A04** → A05.
- **Syllabus**: A1.3 (quotes, cross rates), A1.7 (forex arithmetic).
- **Facts**: `research/bfm/facts/A1.3-A1.7_A04.md`; rows cited as [F3]. Sums: `numericals.md`, checked two ways by
  `tools/check/fx_cross_rates.py`. Practice: `practice.md` (9 items).
- **Rule version (opening card)**: "FEDAI Rules, 10th ed. (updated to 20 Aug 2026) · FBIL Reference Rate method v2
  (15 Jan 2019) · as at 31 December 2026".
- **Greeting / goodbye** (in `course/bfm/greetings.md`): greeting "Hello again, everyone. Good to see you back,
  calculator in hand."; goodbye "That's all for today. Practise one cross rate tonight. Until next class."
- **Money**: all quotes illustrative, labelled on screen.
- **Holds**: questions 3 s; press-along: the voice says "equals", holds 6–8 s, then gives the answer; your-turn sums
  15–20 s; map 3–5 s.
- **Say it right**: "EUR/USD" as "euro-dollar"; "USD/JPY" as "dollar-yen"; "per hundred yen"; the first time,
  "one hundred forty-nine point five zero", after that "one forty-nine".
- **Length target**: about 14–15 minutes (drill; ~1,810 spoken words after c4 + ~210 s holds). Chapters: 1 reading a quote
  (~3.5 min) · 2 cross rates (~4.5 min) · 3 chain rule (~3 min) · 4 exam case (~3.5 min) · close (~1 min). If the
  measured take runs over 15:00, cut N022–N023 (practice P2 drills the same rule).
- **Cue sheet**: S scene · N note · G glow · M map · C card · B board mark · H hold. Picture: the balance scale (base
  left, quote currency right); the chain of rings.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 14 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · Picture an exporter in Tiruppur walking up to your desk. She ships T-shirts to Germany and gets paid in euros, yet your dealing screen shows only euro-dollar and dollar-rupee. There is no euro-rupee quote on the board.
> 0 C: rule-version card · 1 S: notebook page; title "A04 · Rates through a third currency"

N001a · Forex sums came up in all seven exam cycles we checked, and cross rates sit right inside that core.
> 1 N: "forex sums: 7 of 7 cycles" [importance_map A-FXNUM]

N002 · That answers the question from our last class, how a bank builds a rate when no direct quote exists. It crosses through a third currency, creating a cross rate.
> 1 N: margin question "no direct quote → ?" · 2 N: "cross rate = through a third currency"

N003 · So what rupee rate does our Tiruppur exporter get for her euros? Keep that picture on the board.
> 1 S: a Tiruppur exporter with a euro invoice "EUR 40,000"; a screen with two quotes "EUR/USD · USD/INR" · H: 3 s

N004 · By the end of this class, you'll build any cross rate cleanly in under a minute.
> 1 G: the two quotes

## Chapter 1 · Reading a quote

N005 · Every quote is a pair of currencies. Euro-dollar one point zero eight five zero means one euro costs one point zero eight five zero dollars.
> 1 S: chapter title "1 · Reading a quote" · 2 S: a balance scale: "1 EUR" on the left, "1.0850 USD" on the right [F1]

N006 · The currency on the left is the base. Always one unit. The one on the right is the quote currency. It tells you the price.
> 1 N: left pan "base (1 unit)" · right pan "quote currency (the price)" [F1]

N007 · Quick check. In dollar-rupee eighty-five point six zero, which currency is the base?
> 1 S: scale "1 USD = 85.60 INR" · H: 3 s

N008 · The dollar. One dollar costs eighty-five point six zero rupees. That's a direct quote: so many rupees for one unit of foreign currency. India quotes directly.
> 1 N: "base = USD ✓" · 2 C: card "direct = ₹ per 1 (or 100) foreign units · India's merchant quotes (FEDAI 5.7)" [F2]

N009 · Turn it round, and you get an indirect quote: either per one rupee, as we saw earlier, or in exam sums, foreign currency for a hundred rupees. A hundred, divided by eighty-five point six. One point one six eight two dollars per hundred rupees.
> 1 S: keys 100 ÷ 85.60 = · 2 C: card "indirect = foreign units per ₹100 (USD 1.1682 per ₹100)" [F2]

N009a · With two sides, use two simple words: flip and swap. The indirect bid is where the bank buys rupees and sells dollars, equal to a hundred divided by the direct ask. The indirect ask is where the bank sells rupees and buys dollars, equal to a hundred divided by the direct bid.
> 1 S: "85.60 / 85.62 → USD 1.1680 / 1.1682 per ₹100" · 2 B: crossed arrows "÷ ask → bid · ÷ bid → ask" [F2]

N009b · Listen carefully to why. Here the rupee is the base. In an indirect quote you are pricing foreign currency per hundred rupees, so when the bank buys dollars it wants more dollars for its hundred rupees, the higher figure one point one six eight two. When it sells dollars it gives fewer dollars, the lower figure. That's why indirect quotes follow buy high, sell low.
> 1 N: "indirect: bank buys USD at 1.1682, sells USD at 1.1680 → buy high, sell low (for the foreign currency)" [F2, F12]

N010 · And remember the two sides. The bid is where the bank buys the base currency. The ask is where it sells it.
> 1 N: "bid: bank buys the base · ask: bank sells the base" [F3]

N011 · Now the word for today. A cross rate is the rate between two currencies, fixed through a third. Usually the dollar.
> 1 C: card "cross rate = rate between two currencies through a third (usually USD)" [F4]; second line "FBIL crosses its EUR, GBP, JPY rates through USD/INR · JPY per 100" [F5] · 2 B: box "through a third"

N011a · Keep two names straight right from the start. Cross rate is the exchange rate you get between two currencies through a third currency when no direct market quote exists; chain rule is the arithmetic method used to work out that cross rate.
> 1 C: card "cross rate = the result · chain rule = the method"

N011b · You see cross rates in India every working day. Around one-thirty in the afternoon, FBIL, Financial Benchmarks India Limited, publishes reference rates for dollar-rupee, euro-rupee, pound-rupee, and yen-rupee. Those last three are crossed through dollar-rupee, with yen quoted per hundred to two decimals and the others to four, while merchant and exam cross rates go to four decimals.
> 1 S: clock "~1:30 pm" FBIL board "USD · EUR · GBP · JPY (per 100)", arrows from USD/INR [F5]

N012a · Let's check three quick points before we touch the keys. First, in pound-dollar, which currency is the base?
> 1 S: card "GBP/USD: base = ?" · H: 3 s

N012b · The pound. Second, rupees for one dollar, direct or indirect?
> 1 N: "GBP ✓" · H: 3 s

N012c · Direct. Third, slower this time. The direct quote is eighty-five point six zero, eighty-five point six two. Which figure gives the indirect bid?
> 1 N: "direct ✓" · H: 4 s

N012d · The direct ask. A hundred divided by eighty-five point six two. Flip and swap.
> 1 N: "100 ÷ 85.62 = 1.1680 ✓"

N013 · Look at the two anchors on the board: base on the left, one unit, and a cross rate travels through a third currency.
> 1 S: the scale and the card; finished parts dim to grey

## Chapter 2 · Cross rates: multiply or divide

N014 · Our Tiruppur exporter's euros are still waiting. Remind me, in euro-dollar, which currency is the base?
> 1 S: chapter title "2 · Multiply or divide" · H: 3 s

N015 · The euro. Now look where the dollar sits. In euro-dollar, it's on the right. In dollar-rupee, it's on the left. Opposite sides.
> 1 N: "base = EUR ✓" · 2 S: two scales side by side; the USD glows right in one, left in the other [F7]

N016 · Rule one on the board. Opposite sides multiply, like with like. When the dollar sits on opposite sides, multiply. The dollars cancel out and leave you with euro-rupee.
> 1 C: card "USD on opposite sides → MULTIPLY" [F7] · 2 S: "EUR→USD × USD→INR = EUR→INR"

N017 · And multiply like with like: bid with bid, ask with ask. Small times small gives the smallest answer, which is the bank's bid.
> 1 B: box "bid × bid · ask × ask" [F7, F9]

N018 · Press along. Euro-dollar: bid one point zero eight five zero, ask one point zero eight five five. Dollar-rupee: bid eighty-five point six zero, ask eighty-five point six two.
> 1 S: quote cards (illustrative)

N019 · Bid: key one point zero eight five, you don't need the trailing zero, times eighty-five point six, equals.
> 1 S: keys 1.085 × 85.60 = · H: 6 s

N019a · Ninety-two point eight seven six zero.
> 1 B: box "EUR/INR bid 92.8760"

N020 · Ask: one point zero eight five five, times eighty-five point six two, equals.
> 1 S: keys 1.0855 × 85.62 = · H: 6 s

N020a · Ninety-two point nine four zero five.
> 1 B: box "EUR/INR ask 92.9405"

N021 · Watch one common slip: multiplying the euro-dollar bid by the dollar-rupee ask gives ninety-two point eight nine seven seven. That's wrong, because bid must go with bid.
> 1 C: trap card "bid × ask = 92.8977 ✗ · bid × bid = 92.8760 ✓" [F7]

N021a · A cross rate's spread, in percent, is about the two spreads added. So a cross costs a little more.
> 1 N: "EUR/USD 0.046% + USD/INR 0.023% ≈ EUR/INR 0.069%"

N021b · By market convention, euro, pound, Australian dollar, and New Zealand dollar are quoted with the dollar on the right, so they always multiply with dollar-rupee.
> 1 S: chips "EUR · GBP · AUD · NZD: $ on the right → multiply" [F6]

N021c · Pound-rupee and euro-rupee cross sums have come up in past exams again and again: December twenty twenty-four, June twenty twenty-five, December twenty twenty-five, June twenty twenty-six, and December twenty twenty-six.
> 1 C: chip "past exams: Dec 2024 → Dec 2026, every cycle"

N021d · Notice how the examiner asks it. In December twenty twenty-four the pound-rupee bid came with four-decimal quotes and no options at all: you typed the rate. Other papers use round figures with close options. Either way, the side decides the mark.
> 1 S: "Dec 2024: 4 decimals · no options · typed" · "others: round figures, close options"

N021e · So never round either leg before you multiply. Key all four decimals into your twelve-digit calculator, multiply straight through, and round only the final cross rate to four decimal places.
> 1 C: rule card "never round a leg · round only the final cross rate"

N022 · Your turn on your calculator. Your calculator, your pace; pause whenever you need to. Pound-dollar: bid one point two six five zero, ask one point two six six zero. Same dollar-rupee: eighty-five point six zero, eighty-five point six two. Find pound-rupee, bid and ask.
> 1 S: card "GBP/USD 1.2650 / 1.2660 · USD/INR 85.60 / 85.62" (illustrative) · H: 14 s

N023 · Bid, one point two six five, times eighty-five point six. One hundred eight point two eight four zero. Ask, one point two six six, times eighty-five point six two. One hundred eight point three nine four nine.
> 1 B: boxes "GBP/INR 108.2840 / 108.3949"

N024 · Now rule two. Look at dollar-rupee and dollar-yen. Dollar-yen: bid one hundred forty-nine point five zero, ask one hundred forty-nine point six zero. The dollar is the base in both. Same side.
> 1 S: two scales, USD on the left in both [F8]

N025 · When the dollar sits on the same side in both, divide. Here, rupees per dollar, divided by yen per dollar, gives rupees per yen.
> 1 C: card "USD on the SAME side (base in both, or quote in both) → DIVIDE" [F8] · 2 S: "(INR per USD) ÷ (JPY per USD) = INR per JPY"

N026 · And here the sides cross. For the bid, divide the rupee bid by the yen ask. For the ask, divide the rupee ask by the yen bid.
> 1 B: crossed arrows "bid ÷ ask · ask ÷ bid" [F8]

N027 · Why? The bid must be the smallest answer you can make. So put the smaller rupee figure on top, and the bigger yen figure below.
> 1 S: a fraction "85.60 (small) / 149.60 (big) → smallest = bid" · 2 B: circle "small" and "big" [F8, F9]

N027a · Keep this hook on the board: same side divides, small over big for bid. Small on top, big below gives the smallest answer, the bid. The ask is the reverse: big on top, small below.
> 1 S: second fraction "85.62 (big) / 149.50 (small) → biggest = ask"

N028 · Press along. Eighty-five point six, divided by one forty-nine point six, times a hundred, for per hundred yen, equals.
> 1 S: keys 85.60 ÷ 149.60 × 100 = · H: 8 s

N028a · Fifty-seven point two one nine three.
> 1 B: box "JPY/INR bid 57.2193 per 100"

N029 · Ask: eighty-five point six two, divided by one forty-nine point five, times a hundred, equals.
> 1 S: keys 85.62 ÷ 149.50 × 100 = · H: 8 s

N029a · Fifty-seven point two seven zero nine.
> 1 B: box "JPY/INR ask 57.2709 per 100"

N030 · If you divided bid by bid and ask by ask, you landed on fifty-seven point two five seven five, and fifty-seven point two three two six.
> 1 C: trap card "bid ÷ bid 57.2575 · ask ÷ ask 57.2326" [F9]

N030a · Look. That bid is above that ask. That can't be. So always check: is my bid below my ask?
> 1 B: circle "57.2575 > 57.2326 ✗" · 2 B: box "check: bid < ask" [F9] · H: 3 s

N030b · Same side works on the right too. Euro-dollar and pound-dollar: the dollar is the quote currency in both. Divide, and cross the sides, for euro-pound.
> 1 S: "EUR/GBP bid 1.0850 ÷ 1.2660 = 0.8570 · ask 1.0855 ÷ 1.2650 = 0.8581" (illustrative) [F8]

N030c · Two classic traps sit right here: dividing bid by bid instead of crossing sides, and forgetting to multiply by a hundred for yen, which leaves you with a per-one-yen figure a hundred times too small.
> 1 C: trap card "bid ÷ bid ✗ · yen: × 100 forgotten ✗"

N031 · Let's check the operation before we move on. First, euro-dollar and dollar-rupee: multiply or divide?
> 1 S: card "EUR/USD & USD/INR → ?" · H: 3 s

N032 · Multiply. The dollar sits on opposite sides. Second, dollar-rupee and dollar-yen?
> 1 N: "multiply ✓" · H: 3 s

N033 · Divide. The dollar is on the same side. Third, the step people mix up most. For the yen-rupee bid, which yen figure do you divide by?
> 1 N: "divide ✓" · H: 4 s

N034 · The yen ask, the bigger one. So the bid comes out smaller.
> 1 N: "÷ yen ask ✓" [F8]

N035 · Read both rules back off the board. Opposite sides multiply, like with like. Same side divides, small over big for bid.
> 1 S: the two rule cards; finished parts dim to grey

N035a · One quick bridge before we move on. If an exam gives you forward quotes instead of spot quotes for both legs, the very same two rules apply once you have each leg's forward bid and ask, which we'll build in our next class.
> 1 N: "forward legs? same two rules → next class"

## Chapter 3 · The chain rule

N036 · Longer chains next.
> 1 S: chapter title "3 · The chain rule"

N037 · Whether a question has two links through the dollar or three or four links across several currencies, the arithmetic method behind it is the chain rule. Think of rings, each holding the next.
> 1 S: a chain of rings [F10]

N037a · The chain rule came up in June twenty twenty-three, December twenty twenty-three, and December twenty twenty-four, including a multi-statement question. Remember what is true about it: it derives an exchange rate indirectly through an intermediary currency, it produces a cross rate, and it is used when a direct quote is absent.
> 1 C: chip "past exams: Jun 2023 · Dec 2023 · Dec 2024" · 2 S: three true lines "indirect · gives a cross rate · no direct quote"

N037b · Watch the statement trap here: claiming the chain rule always requires more than three currencies or three-plus links is false, because even a two-link pound-to-dollar-to-rupee cross rate uses the chain rule.
> 1 B: strike "needs more than three currencies ✗"

N038 · How many rupees for one pound? On another day's rates: one pound is one point one seven euro. One euro is one point zero eight five dollars. One dollar is eighty-five point six zero rupees.
> 1 S: rings fill: "1 GBP = 1.17 EUR" · "1 EUR = 1.085 USD" · "1 USD = 85.60 INR" (illustrative, a different day's rates)

N039 · See how each ring starts with the currency the last one ended in? Pound, euro, dollar, rupee.
> 1 B: underline the joining currencies EUR, USD [F10]

N040 · So multiply along the chain. One point one seven, times one point zero eight five, times eighty-five point six, equals.
> 1 S: keys 1.17 × 1.085 × 85.60 = · H: 8 s

N040f · One hundred eight point six six four nine.
> 1 B: box "₹108.6649 per GBP"

N040a · Sometimes a ring starts with a number other than one, such as a hundred yen. Then keep this hook on the board: right side on top, left side below. Multiply the right-hand numbers, and divide by the left-hand ones.
> 1 C: card "chain: × every right-hand number · ÷ every left-hand number" [F10, F11]

N040b · Your turn. One pound is one point one seven euro. Zero point nine two one seven euro is one dollar.
> 1 S: rings "1 GBP = 1.17 EUR" · "0.9217 EUR = 1 USD" (illustrative)

N040c · One dollar is one forty-nine point five yen. A hundred yen is fifty-seven point two two rupees. Rupees for one pound? Press it through yourself first, and pause me if you're mid-way.
> 1 S: rings "1 USD = 149.5 JPY" · "100 JPY = 57.22 INR"; left numbers 1 · 0.9217 · 1 · 100 circled · H: 15 s

N040d · Right side: one point one seven, times one forty-nine point five, times fifty-seven point two two. Then divide by zero point nine two one seven, and by a hundred.
> 1 S: keys 1.17 × 149.5 × 57.22 ÷ 0.9217 ÷ 100 =

N040e · One hundred eight point five eight eight nine. If you multiplied by zero point nine two one seven, you got ninety-two point two four nine six. Too small. Check the left side.
> 1 B: box "₹108.5889 per GBP" · 2 C: trap card "× 0.9217 → 92.2496 ✗" [F10]

N041 · One more before we test the logic. At the first chain's rate, one hundred eight point six six four nine rupees per pound, how many pounds do you get for five lakh rupees? Stop and think before pressing multiply. Pause if you like.
> 1 S: card "₹5,00,000 → GBP ? (at ₹108.6649)" · H: 10 s

N042 · Divide. The rate is rupees for one pound. You have rupees and want pounds, so divide. Five lakh, divided by one hundred eight point six six four nine.
> 1 S: the rings walked backward, rupee → pound, "÷" · keys 500000 ÷ 108.6649 = · H: 6 s

N042a · Four thousand, six hundred one pounds, thirty pence.
> 1 B: box "GBP 4,601.30"

N042b · Two quick checks on chains. First, in a chain, what joins each ring to the next?
> 1 S: card "ring joins by ?" · H: 3 s

N042c · The same currency. Second, mind the units. A ring starts with a hundred yen. Multiply by that hundred, or divide?
> 1 N: "same currency ✓" · H: 3 s

N042d · Divide. It's on the left-hand side.
> 1 N: "left-hand → divide ✓"

N043 · So chains come down to one clean line: link the rings, right side on top, left side below.
> 1 S: the chain; finished parts dim to grey

## Chapter 4 · Exam case

N044 · Now bring our Tiruppur exporter back to the counter. Forty thousand euros come in, so the bank buys euros. Which side of the cross rate applies?
> 1 S: chapter title "4 · Exam case" · 2 S: the exporter card returns, "EUR 40,000 in" · H: 4 s

N045 · The bid. The bank buys the base, the euro: ninety-two point eight seven six zero. Round the cross rate to four decimals first, as we did in our last class. Before the bank's margin, how many rupees? Pause if you want to key it.
> 1 N: "bank buys EUR → bid 92.8760 (4 decimals)" · H: 10 s

N046 · Forty thousand times ninety-two point eight seven six. Thirty-seven lakh, fifteen thousand, forty rupees. Then the bank's margin comes off.
> 1 B: box "₹37,15,040.00 (before margin)" · 2 N: "then the merchant margin (A03)"

N046a · Now the opposite deal. A Coimbatore importer pays twenty lakh yen to Japan. Using our yen-rupee quote, fifty-seven point two one nine three, fifty-seven point two seven zero nine per hundred, the bank sells yen. Which side, and how many rupees? Take a moment with it; pause me if you need.
> 1 S: card "JPY 20,00,000 out · JPY/INR 57.2193 / 57.2709 per 100" · H: 12 s

N046b · The ask, fifty-seven point two seven zero nine per hundred. Twenty lakh yen is twenty thousand hundreds. Eleven lakh, forty-five thousand, four hundred eighteen rupees.
> 1 S: keys 57.2709 × 20000 = · 2 B: box "₹11,45,418.00" · 3 C: trap card "bid → ₹11,44,386 ✗ · no ÷ 100 → ₹11,45,41,800 ✗"

N046c · Now one with no options. Work backwards. Euro-rupee is ninety-two point eight seven six zero, ninety-two point nine four zero five.
> 1 S: label "No options · 4 decimals" · card "EUR/INR 92.8760 / 92.9405"

N046d · Euro-dollar is one point zero eight five zero, one point zero eight five five. Find dollar-rupee, bid and ask. Pause and press.
> 1 S: card "EUR/USD 1.0850 / 1.0855 → USD/INR ?" · H: 14 s

N046e · Here the euro is the link, the base in both. Same side, so divide, and cross the sides. Bid: ninety-two point eight seven six, divided by one point zero eight five five.
> 1 S: keys 92.876 ÷ 1.0855 =

N046f · Eighty-five point five six zero six. Ask: ninety-two point nine four zero five, divided by one point zero eight five. Eighty-five point six five nine four.
> 1 S: keys 92.9405 ÷ 1.085 = · 2 B: boxes "USD/INR 85.5606 / 85.6594"

N046g · If you got exactly eighty-five point six zero, you divided bid by bid. It looks right. It's the trap.
> 1 C: trap card "92.876 ÷ 1.085 = 85.6000 ✗" · 2 N: "a backed-out leg is wider than the original (spread adds up)"

N046h · One more. A London bank wants fifty lakh rupees in its rupee Vostro account with us, and pays dollars into our Nostro. Which rate applies?
> 1 S: card "London bank funds its ₹ Vostro: ₹50,00,000 · pays USD into our Nostro" (illustrative) · 2 S: arrows "USD → our Nostro (New York) · ₹ → its Vostro (our books)" · H: 4 s

N046i · The bank is buying its dollars, and they're already in our Nostro. So TT buying, as for any inward remittance.
> 1 N: "bank buys USD, funds already in Nostro → TT buying" [F14] · 2 B: circle "buys"

N046j · Interbank bid eighty-five point six zero, less point zero eight percent. Eighty-five point five three one five. Fifty lakh, divided by that.
> 1 S: keys 85.60 × 0.9992 = → 85.53152 · 2 B: box "TT buying 85.5315 (margin 0.08%, as in A03)" · 3 S: keys 5000000 ÷ 85.5315 = · H: 6 s

N046k · Fifty-eight thousand, four hundred fifty-eight dollars. Divide by the ask, and you'd ask for fewer dollars. Wrong side: the bank is buying.
> 1 B: box "USD 58,458.00 debited to the London bank" · 2 C: trap card "÷ 85.62 (ask) → USD 58,397.57 ✗ · ÷ 85.60 (no margin) → USD 58,411.21 ✗" [F14] · 3 N: "check: 58458 × 85.5315 = ₹50,00,000.43 ≈ ₹50 lakh"

N046l · Now let's work through a branch case in today's exam style, where you derive the cross rates yourself before touching the customer's amount.
> 1 C: case card "today's style · derive the cross rates first"

N046m · Picture an afternoon at your branch. A garment exporter in Ludhiana brings in an export remittance of eighty thousand pounds. At the same desk, a machine-parts importer needs to remit fifteen lakh yen to Tokyo.
> 1 S: Ludhiana exporter "£80,000 in" · Tokyo importer "¥15,00,000 out"

N046n · Your dealing room screen shows three interbank quotes: dollar-rupee eighty-three point two four zero zero, eighty-three point two six zero zero; pound-dollar one point two six seven zero, one point two six eight zero; and dollar-yen one hundred fifty-four point four zero, one hundred fifty-four point six zero. The bank charges an exchange margin of point one zero percent on both deals.
> 1 S: screen "USD/INR 83.2400 / 83.2600 · GBP/USD 1.2670 / 1.2680 · USD/JPY 154.40 / 154.60 · margin 0.10%"

N046o · Step one. Find the interbank pound-rupee buying rate, rounded to four decimal places. Keep all digits unrounded while multiplying. Pause if you want to try it first.
> 1 S: Q1 "GBP/INR bid?" · H: 12 s

N046p · The dollar sits on opposite sides in pound-dollar and dollar-rupee, so multiply bid with bid. Key one point two six seven zero, times, eighty-three point two four zero zero, equals. Your calculator shows one hundred five point four six five zero eight. Rounded to four decimals, that is one hundred five point four six five one.
> 1 S: keys "1.2670 × 83.2400 = 105.46508" → "105.4651"

N046q · Step two. Apply the point one zero percent buying margin to get the customer TT buying rate, and find the rupee amount credited to the Ludhiana exporter for eighty thousand pounds. Pause and press.
> 1 S: Q2 "TT buying? ₹ for £80,000?" · H: 14 s

N046r · On a buying deal, the bank deducts its point one zero percent margin, so times point nine nine nine. Key one hundred five point four six five one, times point nine nine nine, equals one hundred five point three five nine six three and a few extra digits, which rounds to one hundred five point three five nine six. Now key one hundred five point three five nine six, times eighty thousand, equals eighty-four lakh, twenty-eight thousand, seven hundred sixty-eight rupees.
> 1 S: "105.4651 × 0.999 = 105.3596" → "× 80000 = ₹84,28,768"

N046s · Step three. Now for the Tokyo importer who needs fifteen lakh yen. First find the interbank yen-rupee selling rate per hundred yen to four decimals, then add the point one zero percent selling margin, and calculate the rupee amount debited. Pause if you want to work all three steps yourself.
> 1 S: Q3 "JPY/INR selling per 100? ₹ for ¥15 lakh?" · H: 18 s

N046t · The dollar is on the left in both dollar-rupee and dollar-yen, so divide and cross the sides. For the selling rate, put the higher dollar-rupee ask on top and the lower dollar-yen bid below. Key eighty-three point two six, divided by, one fifty-four point four, times, one hundred, equals. That gives fifty-three point nine two four eight seven, which rounds to fifty-three point nine two four nine per hundred yen.
> 1 S: keys "83.26 ÷ 154.40 × 100 = 53.9249" · 2 B: "ask on top, bid below"

N046u · Now add the selling margin of point one zero percent, so times one point zero zero one. Key fifty-three point nine two four nine, times one point zero zero one, equals fifty-three point nine seven eight eight two, which rounds to fifty-three point nine seven eight eight. Fifteen lakh yen is fifteen thousand hundreds. Key fifteen thousand, times fifty-three point nine seven eight eight, equals eight lakh, nine thousand, six hundred eighty-two rupees.
> 1 S: "53.9249 × 1.001 = 53.9788" → "× 15000 = ₹8,09,682"

N201 · Eight past-exam questions on cross rates now, in the forms recent papers use. Pause the video whenever you want extra time on your calculator.
> 1 C: card "past-exam round · 8 questions"

N202 · Question one, concept check. When no direct quote is available between two currencies, what is the arithmetic method used to work out their exchange rate through a third intermediary currency called?
> 1 S: Q1 "method through a third currency?" · H: 4 s

N203 · The chain rule, and the exchange rate it produces is called a cross rate.
> 1 S: answer "chain rule → cross rate"

N204 · Question two, statements. One, the chain rule finds a rate through a third currency. Two, it can be used even when a direct quote is available. Three, two links through the dollar are enough for it. Which statements are correct?
> 1 S: Q2 statements 1–3 · H: 6 s

N205 · One and three. Statement two is the trap: the chain rule is for when there's no direct quote.
> 1 S: answer "1 ✓ 2 ✗ 3 ✓"

N206 · Question three, watch the word not. Which of the following statements is not correct? A, in an indirect quote, the bank buys high and sells low. B, when the dollar sits on opposite sides, you multiply bid with bid and ask with ask. C, when the dollar is the base in both quotes, you divide bid by bid to get the cross bid. D, a valid cross bid must always be lower than the cross ask.
> 1 S: Q3 options A–D, NOT boxed · H: 6 s

N207 · Option C is not correct. When the dollar is the base in both quotes, same side divides, small over big for bid, so you divide the rupee bid by the foreign ask.
> 1 S: answer "C ✗: cross the sides"

N208 · Question four, no options, type to four decimal places. Dollar-rupee is eighty-two point five four four five, eighty-two point six zero two five. Pound-dollar is one point two two one two, one point two four one three. What is the pound-rupee bid rate? Think it through; the pause button is yours.
> 1 S: Q4 "82.5445 / 82.6025 · 1.2212 / 1.2413 → GBP/INR bid?" · H: 12 s

N209 · One hundred point eight zero three three. Multiply one point two two one two by eighty-two point five four four five without rounding early, giving one hundred point eight zero three three four three four, which rounds to one hundred point eight zero three three.
> 1 S: "1.2212 × 82.5445 = 100.8033"

N210 · Question five, spot the slip. Dollar-rupee is eighty-four point one zero zero zero, eighty-four point two zero zero zero. Pound-dollar is one point two five zero zero, one point two five two zero. One candidate gets one hundred five point two five zero zero for the pound-rupee bid, and another gets one hundred five point one two five zero. Which one is right, and why?
> 1 S: Q5 "105.2500 or 105.1250?" · H: 6 s

N211 · One hundred five point one two five zero is right, because bid times bid is one point two five times eighty-four point one zero. One hundred five point two five zero zero is the bid-times-ask slip.
> 1 S: answer "105.1250 ✓ bid × bid · 105.2500 ✗ bid × ask"

N212 · Question six, branch deal. A customer sells one lakh pounds to your branch. Pound-dollar is one point two six five zero, one point two six seven zero, and dollar-rupee is eighty-three point two zero, eighty-three point three zero. Ignore margin. What cross rate applies, and how many rupees does the customer receive? Pause and press.
> 1 S: Q6 "£1,00,000 sold · 1.2650 / 1.2670 · 83.20 / 83.30" · H: 12 s

N213 · The bank is buying pounds, so use the bid cross rate: one point two six five times eighty-three point two zero equals one hundred five point two four eight zero. Times one lakh pounds gives one crore, five lakh, twenty-four thousand, eight hundred rupees.
> 1 S: "1.265 × 83.20 = 105.2480" → "₹1,05,24,800"

N214 · Question seven, mini-case. An importer needs ten lakh yen. Dollar-rupee is eighty-four point zero zero, eighty-four point one zero, and dollar-yen is one fifty point zero zero, one fifty point two zero. Ignore margin. What yen-rupee selling rate per hundred yen applies, and how many rupees are debited? Pause and press.
> 1 S: Q7 "¥10 lakh · 84.00 / 84.10 · 150.00 / 150.20" · H: 14 s

N215 · Divide dollar-rupee ask by dollar-yen bid and multiply by a hundred: eighty-four point one zero divided by one fifty equals point five six zero six six seven, times a hundred equals fifty-six point zero six six seven per hundred yen. Ten lakh yen is ten thousand hundreds, so five lakh, sixty thousand, six hundred sixty-seven rupees.
> 1 S: "84.10 ÷ 150 × 100 = 56.0667" → "₹5,60,667"

N216 · Question eight, last one, no options. Pound-dollar is one point two eight zero zero, one point two eight two zero, and dollar-rupee is eighty-three point zero zero, eighty-three point one zero. What is the pound-rupee bid cross rate?
> 1 S: Q8 "1.2800 / 1.2820 · 83.00 / 83.10 → bid?" · H: 10 s

N217 · One hundred six point two four zero zero. Dollar is on opposite sides, so multiply bid with bid: one point two eight times eighty-three equals one hundred six point two four.
> 1 S: answer "106.2400"

## Close

N047 · Let's read the board back together before we close. First, which currency sits on the left, and what's our rule for indirect quotes?
> 1 M: branch "Rates", nodes "quotes · multiply · divide · chain rule" empty · H: 8 s

N047a · The base sits on the left, one unit, and indirect quotes flip and swap. Next, dollar on opposite sides?
> 1 M: node "quotes" fills · H: 6 s

N048 · Opposite sides multiply, like with like. Dollar on the same side?
> 1 M: node "cross rates · multiply" fills · H: 6 s

N049 · Same side divides, small over big for bid. And the chain rule?
> 1 M: node "cross rates · divide" fills · H: 6 s

N050 · Right side on top, left side below.
> 1 M: node "chain rule" fills; branch completes

N051 · So the next time a Tiruppur exporter brings euros to a screen showing only euro-dollar and dollar-rupee, you know the quote in seconds, and you can solve any cross rate or chain cleanly.
> 1 S: checklist ticks

N052 · Homework. Make up your own dollar-yen and dollar-rupee quotes, and find yen-rupee per hundred. Then check: is your bid below your ask?
> 1 S: notebook page, blank scales · H: 4 s

N053 · Next class: forward rates. Why is the dollar dearer three months from now?
> 1 S: a calendar flips three months · H: 4 s

N054 · Solid work with the keys today. Run one yen cross rate tonight, and check that your bid sits below your ask.
> 1 S: the balance scale settles; lights dim

N054a · Forward rates are next, right here on OfficerOS.
> 1 S: the OfficerOS emblem and name settle in, end card
