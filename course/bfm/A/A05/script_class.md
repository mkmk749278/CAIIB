# A05 · "Today's price for a later date" · CLASS EDITION (script c3, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_A1.md`, all fixes applied. **LOCKED (craft).**

- **pq1 (2026-12-14) LOCKED: past-question pass, batch 1** (owner: "cover all previous questions… tell traps, how the examiner asks, how it was asked earlier… case studies"): recalls `research/bfm/recalls/bank_mapped.csv` audited by Gemini (`gemini_edits_pastq1.md`), every edit checked by Claude (out-of-lesson additions dropped and their rows remapped, [FACT?] lines verified or dropped, round questions made new), past-exam mentions only for cycles in the rows, a today's-style case and a past-exam round; content review `course/bfm/_batches/review_pastq1.md` ADOPT WITH FIXES, 2 H / 13 M / 14 L, all fixed.
- **Status**: **c4 locked (2026-12-12, batch 1)**: strict Gemini listen-and-adjust 6/7 → 9/8 (`gemini_edits_batch1.md`), every edit checked (give-aways and "real" removed, cues tidied); content review `course/bfm/_batches/review_batch1.md` ADOPT, 0 H / 0 M / 2 L, fixed; N045 now gives both bids so the date choice stays a test. Previous version kept as `script_class_c3.md`. Earlier: **c3 locked, 2026-11-21**: re-review `review_c2.md` ADOPT WITH FIXES (0 H, 2 M, 4 L), all applied; no further re-review needed. If the measured take runs over 15:00, cut in order: merge N014–N015; merge N029b into N029a; drop N019's "one thing" sentence. c2, 2026-11-21: every High and Medium of the three c1 reviews fixed (`review_ack_c1.md`). c1,
  2026-11-21. Standard style (`course/spec/lesson_spec.md`): teaching plus sums.
- **Plan**: `course/bfm/A/plans_A.md` §A05. Course order v4: A04 → **A05** → A06.
- **Syllabus**: A1.5 (forwards), A1.6 (FEDAI rules: value dates, option period, transit period), A1.7 (forex
  arithmetic).
- **Facts**: `research/bfm/facts/A1.5-A1.7_A05.md`; rows cited as [F3]. Sums: `numericals.md`, checked two ways by
  `tools/check/fx_forwards.py`. Practice: `practice.md` (8 items).
- **Rule version (opening card)**: "FEDAI Rules, 10th edition (updated to 20 Aug 2026), as at 31 December 2026".
- **Greeting / goodbye** (in `course/bfm/greetings.md`): greeting "Hi, everyone. Calculator out, please; today we look
  a little ahead."; goodbye "Thank you for staying till the end. Keep that calendar in mind, and we'll meet again soon."
- **Money**: all quotes, points, margins, interest rates and dates illustrative, labelled on screen.
- **Holds**: questions at least 3 s; press-along: the voice says "equals", holds 6–12 s, then gives the answer;
  your-turn sums 15–20 s; map 3–5 s.
- **Say it right**: points as rupees ("zero point three six"); "T-T"; "F-E-D-A-I".
- **Length target**: about 14–15 minutes. Chapters: 1 value dates (~3 min) · 2 premium and discount (~4.5 min) · 3
  the option period (~3.5 min) · 4 usance bills (~2.5 min) · close (~1 min).
- **Cue sheet**: S scene · N note · G glow · M map · C card · B board mark · H hold. Picture: the rate ladder with a
  calendar strip beside it; the "bank's favour" arrow.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 16 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · Picture an importer in Coimbatore sitting across your desk. He owes a US supplier fifty thousand dollars in about two months, the exact day isn't fixed yet, and the morning paper says the rupee may fall.
> 0 C: rule-version card · 1 S: notebook page; title "A05 · Today's price for a later date"; calculator beside it

N002 · Today we look at forward rates, rates for money that moves later. That also answers the question from last class, why the dollar is dearer three months from now. Forex sums came up in all seven exam cycles we studied.
> 1 N: "why is the dollar dearer later?" · 2 N: "forex sums: 7 of 7 cycles" [importance_map A-FXNUM] · 3 S: the rate ladder from A03, now with a calendar strip beside it

N003 · Keep that Coimbatore importer on the board.
> 1 S: importer card "USD 50,000 · due in the 2nd month, day not fixed"; a headline "Rupee may slip" (illustrative)

N004 · Put yourself in his chair. Would you wait and hope, or fix the rate with the bank today?
> 1 S: two buttons "wait and hope" · "fix the rate today" · H: 4 s

N005 · Hold that thought. By the end of this class, you'll quote him the exact forward rate.
> 1 G: the "fix the rate today" button

## Chapter 1 · Value dates

N006 · Every forex deal has two dates. The day you agree it, and the day the money moves. That second day is the value date.
> 1 S: chapter title "1 · Value dates" · 2 S: calendar strip; "deal date" and "value date" pins [F1]

N007 · Cash, or ready, means the money moves the same day. Value next day, or tom, means the next working day.
> 1 N: "cash / ready = same day · tom = next working day" [F1]

N008 · And spot means the second working day after the deal. That's the market's normal date.
> 1 B: box "spot = 2nd working day" [F1]

N009 · Quick check on the calendar. A deal is struck on Thursday, the third of December. When is spot? Remember, Saturday is not a forex working day.
> 1 S: calendar "Thu 3 Dec 2026" (illustrative) · H: 5 s

N010 · Monday, the seventh. Friday is day one, the weekend is skipped, Monday is day two. A holiday in between is skipped the same way.
> 1 N: "Fri = 1 · Sat, Sun skipped · Mon 7 Dec = spot ✓ · holidays skipped too" [F3]

N010a · Watch how the exam tests this: a holiday in India, a weekend, and a holiday in the United States can chain together and push settlement several days ahead. And if the question mentions a European holiday on a dollar-rupee deal, ignore it, because only the two currencies' own holidays count.
> 1 S: calendar "India holiday → weekend → US holiday" chained · 2 B: strike "EU holiday: ignore"

N011 · Anything later than spot is a forward. And a forward's months are counted from the spot date, not the deal date.
> 1 C: card "forward = beyond spot · months counted from the spot date" [F1, F2]

N012 · So a one-month forward from that Thursday's deal falls on the seventh of January.
> 1 S: arrow on the strip "7 Dec → 7 Jan 2027" [F2]

N013 · What if that delivery day is a holiday? Put this line on the board: known pulls back, sudden pushes forward. A known holiday, known at least three working days ahead, pulls delivery back to the working day before. A sudden holiday pushes it forward, to the next working day.
> 1 C: card "known holiday → preceding working day · sudden holiday → next working day (merchant contracts, FEDAI 5.2)" [F4, F5]

N013a · That same known-versus-sudden holiday rule applies both to a fixed delivery date and to the last date of an option period.
> 1 C: rule card "known holiday → day before · sudden → day after · fixed date or last day of option period" [F5]

N014 · A forward with a bank is OTC, over the counter. Any amount, any date.
> 1 S: two columns open: "forward (OTC): any amount · any date · settled by delivery" [F20]

N015 · A currency future is standard, traded on an exchange. You keep a deposit there, topped up daily. The clearing corporation guarantees every deal.
> 1 S: second column "future: exchange (since 2008) · USD 1,000 lots · daily deposit (margin) · clearing corporation guarantee" [F20] · 2 N: "futures margin = a deposit, not the bank's rate margin"

N016 · Let's check the date rules before we price anything. First, spot is which day after the deal?
> 1 S: card "spot = ?" · H: 3 s

N017 · The second working day. Second, a known holiday lands on the delivery date. Earlier day or later day?
> 1 N: "2nd working day ✓" · H: 3 s

N018 · Earlier, the working day before, because known pulls back, sudden pushes forward. Third, watch the starting point. A one-month forward is counted from which date?
> 1 N: "known → earlier ✓" · H: 4 s

N019 · From spot. Read the board back: spot is two working days, forwards count from spot, and known pulls back, sudden pushes forward.
> 1 N: "from spot ✓" · 2 S: the strip; finished parts dim to grey

## Chapter 2 · Premium and discount

N020 · Now, where forwards are bought. A forward with a bank: exchange or over the counter?
> 1 S: chapter title "2 · Premium and discount" · H: 3 s

N021 · Over the counter. Now, the price. A forward rate is the spot rate, plus or minus some points. Here, points are just rupees. Zero point three six is thirty-six paise.
> 1 N: "OTC ✓" · 2 C: card "forward = spot ± points" [F9] · 3 N: "points = ₹ amounts: 0.36 = 36 paise"

N022 · If the dollar costs more later, it's at a premium. You add. If it costs less later, it's at a discount. You take away.
> 1 B: arrow up "premium → add" · arrow down "discount → subtract" [F9]

N023 · How do you tell from the dealing screen? Look at the two point figures, and keep this rule on the board: small then big, add the premium; big then small, cut the discount.
> 1 S: two cards "0.36 / 0.39 → premium, add" · "0.24 / 0.20 → discount, subtract" [F9]

N023a · Watch a common trap on the screen: the exam often drops the words premium and discount and prints raw two-way points like twenty-eight, thirty-two. Always match the decimal places of the spot quote. If spot is quoted to four decimals, say eighty-three point two five zero zero, eighty-three point three three zero zero, then twenty-eight, thirty-two sits in the fourth decimal place: zero point zero zero two eight and zero point zero zero three two, not twenty-eight paise. Add them and you get eighty-three point two five two eight and eighty-three point three three three two. Only when spot is quoted to two decimals, like eighty-two point five zero, eighty-two point five two, do points like forty-five, fifty mean forty-five and fifty paise.
> 1 S: "83.2500 / 83.3300 · points 28 / 32" → "0.0028 / 0.0032" · 2 B: underline "4th decimal"

N024 · Press along. Spot eighty-five point six zero, eighty-five point six two. Two-month points, zero point three six, zero point three nine.
> 1 S: quote card "spot 85.60 / 85.62 · 1m 0.18/0.20 · 2m 0.36/0.39 · 3m 0.54/0.58" (illustrative); the card stays up to N047

N025 · Small then big, so add. Bid: eighty-five point six, plus point three six, equals eighty-five point nine six. Ask: eighty-five point six two, plus point three nine, equals.
> 1 S: keys 85.60 + 0.36 = · 2 S: keys 85.62 + 0.39 = · H: 6 s

N025a · Eighty-six point zero one.
> 1 B: box "2m forward 85.96 / 86.01"

N025b · Forward rates from spot plus or minus points, often inside a multi-tenor table, came up in December twenty twenty-three, July and December twenty twenty-four, and both June and December twenty twenty-five. Watch two traps in a table like that. First, if the table also lists a cash-to-spot line, ignore it for a forward, because forwards count from spot. Second, a margin can be a flat paise figure instead of a percentage, say five paise. For an export, the bank buys low, so take spot bid plus bid premium minus five paise; for an import, the bank sells high, so take spot ask plus ask premium plus five paise.
> 1 C: chip "past exams: Dec 2023 · 2024 · 2025" · 2 B: strike "cash/spot line: ignore"

N026 · Now last class's question. Why is the dollar dearer later? The popular answer: the market expects the rupee to fall.
> 1 S: thought bubble "the rupee will fall?" · H: 3 s

N027 · Not quite. The premium comes from interest rates. Rupee deposits pay more than dollar deposits. The forward rate evens that out.
> 1 C: card "premium = interest-rate gap, not a forecast" [F10]

N028 · Say you borrow dollars at four and a half percent. Change them to rupees, and earn six and a half.
> 1 S: two piggy banks "$ 4.5%" · "₹ 6.5%" (illustrative) [F10]

N028a · Change back at the same rate, and that's two percent free. The premium closes that door. Buying dollars back costs more, and eats the two percent.
> 1 S: a door closing; "+2% − 2% = 0" [F10]

N029 · Let's see it. Spot eighty-five point six zero. Rupee interest six and a half percent, dollar four and a half. Three months.
> 1 S: data card "S 85.60 · ₹ 6.5% · $ 4.5% · 3 months" (illustrative)

N029a · Three months is a quarter year. A quarter of six and a half percent is one point six two five percent. So one rupee grows to one point zero one six two five.
> 1 S: keys 6.5 ÷ 4 = 1.625 · 2 N: "₹ growth 1.01625"

N029b · A quarter of four and a half is one point one two five percent. One dollar grows to one point zero one one two five.
> 1 N: "$ growth 1.01125"

N029c · Forward equals spot, times the rupee growth, divided by the dollar growth.
> 1 C: card "F = S × (1 + ₹ rate × t) ÷ (1 + $ rate × t)" [F11]

N030 · Eighty-five point six, times one point zero one six two five, divided by one point zero one one two five, equals.
> 1 S: keys 85.60 × 1.01625 ÷ 1.01125 = · H: 10 s

N030a · Eighty-six point zero two three two.
> 1 B: box "3m forward 86.0232" [F11]

N029d · Now the same habit for six months. Exam tables give per-annum rates, so scale both by the months over twelve. Spot eighty-five point eight five, India six percent a year, the US two percent: for six months that's three percent and one percent. Eighty-five point eight five, times one point zero three, divided by one point zero one, equals eighty-seven point five five.
> 1 S: "6% × 6/12 = 3% · 2% × 6/12 = 1%" → "85.85 × 1.03 ÷ 1.01 = 87.55"

N031 · Dollar at a premium means the rupee, the higher-interest currency, is at a discount.
> 1 C: trap card "premium = forecast ✗ · = volatility ✗ · = interest gap ✓" [F10] · H: 2 s

N031a · How big a premium, per year? Forward minus spot, divided by spot. Then times twelve over the months, times a hundred.
> 1 C: card "annual % = (F − S) ÷ S × 12/months × 100" [F11]

N031b · Eighty-six point zero two three two, minus eighty-five point six. Divided by eighty-five point six, times four, times a hundred, equals.
> 1 S: keys 86.0232 − 85.60 = ÷ 85.60 × 4 × 100 = · H: 8 s

N031f · One point nine eight percent. Right around the two percent interest gap.
> 1 B: box "≈ 1.98% a year ≈ 6.5% − 4.5%" · H: 2 s

N031h · Parity sums have come up in past exams, in February twenty twenty-two and again in June twenty twenty-five, and both times one used a non-dollar pair: the Saudi riyal, where the foreign currency pays the higher interest.
> 1 C: chip "past exams: Feb 2022 · Jun 2025 · SAR/INR"

N031i · Try it. Spot riyal, twenty-two point nine zero. Rupee interest five point seven five percent a year, riyal six point five zero, for three months. A quarter of each: the rupee grows to one point zero one four three seven five, the riyal to one point zero one six two five. Twenty-two point nine zero, times one point zero one four three seven five, divided by one point zero one six two five, equals twenty-two point eight five seven seven, or twenty-two point eight six. Lower than spot: a forward discount, because the riyal carries the higher rate.
> 1 S: "22.90 × 1.014375 ÷ 1.01625 = 22.8577 → 22.86 · discount (riyal pays more)"

N031j · And read what the question asks. If it wants the twelve-month premium in rupees, not percent, find the forward and subtract spot. Spot eighty-five point eight five, India six point two five percent, the US two point two five: eighty-five point eight five, times one point zero six two five, divided by one point zero two two five, equals eighty-nine point two zero eight four. Minus spot: a premium of three rupees thirty-six paise.
> 1 S: "85.85 × 1.0625 ÷ 1.0225 = 89.2084 − 85.85 = ₹3.36"

N031c · Exams also run it backwards, with no options. Say spot is eighty-three point five zero, and the premium is two point four percent a year, for two months. Two point four, divided by twelve, times two, equals.
> 1 S: label "No options · 4 decimals" · card "spot 83.50 · premium 2.4% p.a. · 2 months" (illustrative) · 2 S: keys 2.4 ÷ 12 × 2 = · H: 6 s

N031d · Point four percent. So eighty-three point five, times one point zero zero four, equals.
> 1 S: keys 83.50 × 1.004 = · H: 6 s

N031g · Eighty-three point eight three four zero.
> 1 B: box "83.8340" · 2 C: trap card "× 1.024 = 85.5040 ✗ (not cut to 2 months)"

N031e · One condition. The premium follows the interest gap fully only when both currencies are freely convertible. For the rupee, exporters' and importers' demand also moves it.
> 1 C: card "premium = interest gap exactly → only for freely convertible currencies" [F10] · 2 N: "C01: how dealers trade the gap"

N032 · Read these points off the board for me. First, zero point two four, zero point two zero. Premium or discount?
> 1 S: card "0.24 / 0.20 → ?" · H: 4 s

N033 · Discount. Big then small, so cut the discount. Second, which currency trades at a forward discount, the higher-interest one or the lower?
> 1 N: "discount ✓" · H: 4 s

N034 · The higher-interest one. So on the board we have: small then big, add the premium; big then small, cut the discount; and the premium reflects the interest gap.
> 1 N: "higher interest → discount ✓" · 2 S: the ladder; finished parts dim to grey

## Chapter 3 · The option period

N035 · Now, like our importer, a customer often doesn't know the exact day. So he picks a window: the option period.
> 1 S: chapter title "3 · The option period" · 2 S: calendar strip with a shaded window [F6]

N037 · The window is at most one month. The contract states the first and the last date. And the customer chooses the day of delivery inside it.
> 1 C: card "option period ≤ 1 month · first & last dates in the contract · customer chooses the day" [F6, F7]

N037a · "Second month" means from the end of month one to the end of month two. "Third month", from the end of month two to the end of month three.
> 1 S: the strip marked "1m · 2m · 3m"; the 2nd-month window shaded between the 1m and 2m pins

N038 · But which rate does the bank quote for a whole window? Put this hook on the board: option window picks the bank's best date. Selling dollars, the bank wants the most rupees. Buying dollars, it wants to pay the fewest.
> 1 S: the "bank's favour" arrow appears over the window · 2 N: "sell → highest ₹ · buy → lowest ₹" [F12]

N039 · So, if the bank is selling dollars at a premium, it charges the premium to the last date. The highest rate.
> 1 B: arrow to the window's end "sale + premium → last date" [F12]

N040 · If the bank is buying dollars at a premium, it gives the premium only to the first date. The lowest rate. That's the exam convention, not a FEDAI, Foreign Exchange Dealers' Association of India, rule.
> 1 B: arrow to the window's start "purchase + premium → first date" [F12] · 2 N: "(exam convention)"

N041 · Bring our Coimbatore importer back to the counter. He doesn't know the exact day, so the bank enters a sale contract to sell him dollars, delivery any day in the second month. Premium, so which date does the bank pick?
> 1 S: importer card "bank sells USD · option: 2nd month" · H: 4 s

N042 · The last date, end of month two. Two-month ask, eighty-six point zero one. Plus the TT, telegraphic transfer, selling margin, point one two percent.
> 1 B: box "2m ask 86.01" · 2 S: margin card "TT selling + 0.12%" (illustrative)

N040a · Let's put all four cases on the board so no option-period question can trip you. Selling at a premium, use the last date. Buying at a premium, the first date. Buying at a discount, the last date. And selling at a discount, the first date, because a smaller discount leaves the bank with a higher selling rate. Don't fall for an option that says use the mid-point; banks price at the date that favours the bank, while the customer holds the option of choosing the delivery day inside the window in every merchant contract except non-deliverable derivative contracts.
> 1 S: 2×2 grid "buy/sell × premium/discount → first or last date" · 2 B: strike "mid-point ✗"

N043 · Back to our importer's number: eighty-six point zero one, times one point zero zero one two, equals. Eighty-six point one one three two. That's his rate.
> 1 S: keys 86.01 × 1.0012 = · H: 6 s (after "equals") · 2 B: box "86.1132"

N044 · Round it to four decimals first. Eighty-six point one one three two, times fifty thousand, equals. Forty-three lakh, five thousand, six hundred sixty rupees. Fixed today.
> 1 S: keys 86.1132 × 50000 = · H: 5 s (after "equals") · 2 B: box "₹43,05,660.00"

N044a · Watch for a simpler interbank version too: if Bank A contracts on the second of December to buy twenty lakh dollars from Bank B at a fixed forward rate of eighty-three point seven two five zero, settling on the thirty-first of January, ignore both dates and just multiply twenty lakh by eighty-three point seven two five zero, giving sixteen crore, seventy-four lakh, fifty thousand rupees.
> 1 S: "20,00,000 × 83.7250 = ₹16,74,50,000" · 2 B: strike both dates

N045 · Your turn on your calculator. The bank enters a purchase contract to buy dollars from an exporter, delivery in the third month. TT buying margin, point zero eight percent. Our bids: two months, eighty-five point nine six; three months, eighty-six point one four. Run the keys once on your own; I can wait if you pause.
> 1 S: card "bank buys USD · option: 3rd month · TT buying − 0.08% · bids 2m 85.96 · 3m 86.14" (illustrative) · H: 14 s

N046 · The bank buys at a premium, so only to the first date, the end of month two. Two-month bid, eighty-five point nine six, times point nine nine nine two. Eighty-five point eight nine one two.
> 1 S: keys 85.96 × 0.9992 = · 2 B: box "85.8912"

N047 · Did you get eighty-six point zero seven one one? You used three-month points, the last date. That's the trap.
> 1 C: trap card "3m points → 86.0711 ✗ · first date → 85.8912 ✓" [F12]

N048 · Two quick checks on option forwards. First, how long can an option period be?
> 1 S: card "option period ≤ ?" · H: 3 s

N049 · One month at most. Second, think from the bank's side. The bank buys dollars at a discount. First date or last date?
> 1 N: "1 month ✓" · H: 4 s

N050 · The last date. The discount is biggest there, so the rate is lowest. Remember: option window picks the bank's best date.
> 1 N: "purchase + discount → last date ✓" · 2 C: card, four rows "sale+premium → last · sale+discount → first · purchase+premium → first · purchase+discount → last" [F12] · 3 S: finished parts dim to grey

## Chapter 4 · Usance bills

N051 · Quick check before we open bill sums. The bank is selling at a premium. First date or last?
> 1 S: chapter title "4 · Usance bills" · H: 3 s

N052 · Last. Now, a usance bill: a bill with time to pay. Say an exporter brings a twenty-thousand-dollar bill, payable sixty days after sight, meaning sixty days after the buyer first sees it. The bank buys the bill today.
> 1 N: "last ✓" · 2 S: an export bill "USD 20,000 · 60 days sight" (illustrative)

N052a · The dollars come in later, so the bank prices them for that later date. That's a forward rate.
> 1 N: "dollars later → forward rate"

N053 · How long does the bank wait? First the bill travels abroad, and the money comes back. That's the normal transit period.
> 1 S: strip "bill travels → buyer sees it → 60 days → money home"

N053a · For a foreign currency bill not under a letter of credit, FEDAI sets it at twenty-five days. For a bill payable after sight, the bank adds it to the usance.
> 1 C: card "normal transit period: FC bill, not under LC = 25 days (FEDAI 2.3) · after-sight bill: transit + usance" [F15]

N053b · Keep the other FEDAI normal transit periods handy too: twenty days for rupee bills not under a letter of credit; three, seven, or twenty days for rupee bills under a letter of credit depending on where reimbursement happens; and a maximum of one hundred twenty days for exports to countries under UN guidelines.
> 1 C: card "NTP: FC not under LC 25 d · ₹ not under LC 20 d · ₹ under LC 3/7/20 d · UN countries ≤ 120 d" [F15]

N054 · Sixty plus twenty-five, eighty-five days. Premium, and the bank is buying. Round up to three months, or down to two?
> 1 S: "85 days → ? months" · H: 4 s

N055 · Down, to two completed months. Rounding up would give more premium than he has earned. Exam convention again.
> 1 B: box "85 days → 2 months (premium, round down)" [F14] · 2 N: "(exam convention)"

N055a · At a discount, it's the other way. Round up to the next month. A bigger discount gives a lower rate, again in the bank's favour.
> 1 C: card "bank buys · premium → round down · discount → round up" [F14]

N056 · Two-month bid, eighty-five point nine six. Less the bill buying margin, point one five percent. Times point nine nine eight five, equals.
> 1 S: keys 85.96 × 0.9985 = · H: 6 s

N056a · Eighty-five point eight three one one.
> 1 B: box "85.8311"

N057 · Rounded first: eighty-five point eight three one one, times twenty thousand dollars, equals.
> 1 S: keys 85.8311 × 20000 = · H: 5 s

N057a · Seventeen lakh, sixteen thousand, six hundred twenty-two rupees. And the bank recovers interest for those eighty-five days upfront.
> 1 B: box "₹17,16,622.00" · 2 N: "interest for transit + usance: recovered upfront" [F13]

N057b · One rounding detail. Round the rate to four decimals first. And if a question tells you to round to the nearest quarter-paisa, point zero zero two five, move that fourth decimal to the nearest multiple of twenty-five: sixty-eight point four eight seven one becomes sixty-eight point four eight seven five.
> 1 S: "68.4871 → nearest 0.0025 → 68.4875"

N058 · One exception. If the bill has a fixed due date, the bank already knows when it's paid. Then the transit period doesn't apply.
> 1 C: card "fixed due date → no transit period" [F16]

N059 · Listen carefully to this line, because every usance bill sum follows it: usance plus transit, rounded in the bank's favour, then the margin.
> 1 S: the strip; finished parts dim to grey

N059a · One full branch case now, built the way recent papers build their multi-step sets: you derive each piece yourself. Picture a textile firm in Tiruppur walking up to your forex desk. Spot dollar-rupee is eighty-four point zero zero zero zero, eighty-four point zero four zero zero. Six-month annual interest rates are six percent for India and two percent for the United States. On your customer board, two-month forward points are zero point three two zero zero, zero point three six zero zero, and three-month points are zero point four eight zero zero, zero point five two zero zero. Your bill buying margin is point one five percent, and your TT selling margin is point one zero percent.
> 1 C: case card "Tiruppur textile firm · spot 84.0000 / 84.0400 · India 6% · US 2% · forward table"

N059b · Step one, no options. Using the spot bid of eighty-four point zero zero and interest rate parity, find the six-month dollar-rupee forward rate to four decimals, and the six-month forward premium in rupees. Pause the video if you want to key it first.
> 1 S: Q1 "6-month forward? premium?" · H: 14 s

N059c · Six months is half a year, so scale both rates by six over twelve: India is three percent, US is one percent. Press eighty-four, times, one point zero three, divided by, one point zero one, equals eighty-five point six six three three six six, which rounds to eighty-five point six six three four. Now subtract spot: press minus, eighty-four, equals one point six six three four rupees as the six-month forward premium.
> 1 S: keys "84 × 1.03 ÷ 1.01 = 85.6634" → "premium 1.6634"

N059d · Step two. The same firm hands you a thirty-thousand-dollar export bill, payable sixty days after sight, not under a letter of credit. First derive the total waiting period in days, and decide which month's forward bid you pick.
> 1 S: Q2 "$30,000 bill · 60 days sight · not under LC → days? month?" · H: 10 s

N059e · A foreign-currency bill not under a letter of credit carries a twenty-five-day normal transit period. Sixty plus twenty-five equals eighty-five days. The points are ascending, so the dollar is at a premium, and the bank is buying. Round down to two completed months, so pick the two-month bid.
> 1 S: "60 + 25 = 85 days → premium, bank buys → 2 months"

N059f · Step three. Calculate the bill buying rate to four decimals, and the rupee payout to the exporter. Stop the video here if you'd like to press the keys yourself.
> 1 S: Q3 "bill buying? ₹?" · H: 14 s

N059g · Two-month forward bid is eighty-four point zero zero zero zero plus zero point three two zero zero, equals eighty-four point three two zero zero. Deduct the point one five percent bill buying margin: press eighty-four point three two, times, point nine nine eight five, equals eighty-four point one nine three five two, rounded to eighty-four point one nine three five. Multiply by thirty thousand: press eighty-four point one nine three five, times, thirty thousand, equals twenty-five lakh, twenty-five thousand, eight hundred five rupees.
> 1 S: "84.0000 + 0.3200 = 84.3200 × 0.9985 = 84.1935" → "× 30000 = ₹25,25,805"

N059h · Step four. The firm also needs to pay ten thousand dollars to a machinery supplier anytime during the third month. Which date's rate does the bank pick, what is the TT selling rate to four decimals, and what is the rupee cost? Pause and press.
> 1 S: Q4 "$10,000 any time in month 3 → date? rate? ₹?" · H: 14 s

N059i · The bank is selling at a premium, so it charges the premium up to the last date, end of month three. Three-month ask is eighty-four point zero four zero zero plus zero point five two zero zero, equals eighty-four point five six zero zero. Add the point one zero percent selling margin: press eighty-four point five six, times, one point zero zero one, equals eighty-four point six four four five six, rounded to eighty-four point six four four six. Times ten thousand equals eight lakh, forty-six thousand, four hundred forty-six rupees.
> 1 S: "selling at premium → last date · 84.0400 + 0.5200 = 84.5600 × 1.001 = 84.6446" → "₹8,46,446"

N059j · Now, a six-question past-exam round modelled on recent cycles, in mixed formats. Pause the video whenever you want extra time on your calculator.
> 1 C: card "past-exam round · 6 questions"

N059k · Question one, no options. Spot dollar-rupee is eighty-four point one two zero zero, eighty-four point one six zero zero, and one-month swap points, another name for forward points, are thirty-five, thirty. What is the one-month forward selling rate to four decimals?
> 1 S: Q1 "84.1200 / 84.1600 · 1M 35 / 30 → selling?" · H: 10 s

N059l · Eighty-four point one five seven zero. The points fall, thirty-five then thirty, so the dollar is at a discount. On a four-decimal quote, thirty means point zero zero three zero, taken off the ask.
> 1 S: "falling → discount · 84.1600 − 0.0030 = 84.1570"

N059m · Question two, statements one, two, and three. Statement one: a one-month forward is counted from the spot value date. Statement two: a known holiday on the delivery date moves delivery to the next working day. Statement three: Saturday is not a forex working day for interbank deals. Which statements are correct?
> 1 S: Q2 statements 1–3 · H: 6 s

N059n · One and three only. A known holiday moves delivery back to the preceding working day; only a sudden holiday pushes it to the next working day.
> 1 S: answer "1 ✓ 2 ✗ (known → day before) 3 ✓"

N059o · Question three, watch the word not. Which of the following is not true about an option-period forward contract? A: the option period cannot exceed one month. B: the customer chooses the delivery day within the window. C: when selling dollars at a discount, the bank quotes the rate for the last date of the option period. D: the contract must state both the first and last dates.
> 1 S: Q3 options A–D, NOT boxed · H: 6 s

N059p · C is not true. When selling at a discount, the bank wants the highest rupee rate, so it applies the smaller discount of the first date, not the last date.
> 1 S: answer "C ✗: selling at discount → first date"

N059q · Question four, no options. Spot dollar-rupee is ninety point zero zero, and the three-month forward rate is ninety point six seven. Pause the video if you want a moment: what is the annualised forward premium percentage to two decimals?
> 1 S: Q4 "spot 90.00 · 3M 90.67 → annualised %?" · H: 12 s

N059r · Two point nine eight percent. Press ninety point six seven, minus, ninety, divided by, ninety, times, four, times, one hundred, equals two point nine seven seven eight percent.
> 1 S: keys "90.67 − 90 ÷ 90 × 4 × 100 = 2.98%"

N059s · Question five, a short branch table. Spot dollar-rupee is eighty-two point five zero, eighty-two point five two, cash-to-spot is four, six, three-month forward points are forty-five, fifty, and flat TT margin is five paise. What is the three-month export forward rate? Take the time you need on the calculator, and pause me if it helps.
> 1 S: Q5 "82.50 / 82.52 · cash/spot 4/6 · 3M 45/50 · flat 5 paise · export forward?" · H: 14 s

N059t · Eighty-two point nine zero. Ignore cash-to-spot for a forward; export means the bank buys, so take spot bid eighty-two point five zero, plus forty-five paise, minus five paise margin.
> 1 S: "82.50 + 0.45 − 0.05 = 82.90" · 2 B: strike "cash/spot"

N059u · Question six. A foreign-currency export bill, not under a letter of credit, is drawn at thirty days' sight, and the dollar is at a forward premium. Which month's forward bid does the bank use?
> 1 S: Q6 "30 days' sight · not under LC · premium → which month?" · H: 6 s

N059v · One month. Thirty days plus the twenty-five-day transit period makes fifty-five days. At a premium the bank is buying, so it rounds down to completed months.
> 1 S: "30 + 25 = 55 days → 1 month"

## Close

N060 · Back to our Coimbatore importer. Wait and hope, or fix the rate? He fixes it with the bank at eighty-six point one one three two, locking his rupee cost at forty-three lakh, five thousand, six hundred sixty rupees.
> 1 S: importer card returns; "fix the rate today" glows · 2 B: box "86.1132 · cost known"

N061 · Read the four branches back off the board before we close. Branch one: spot is which day, and what happens on a holiday?
> 1 M: branch "Rates", nodes "value dates · premium / discount · option period · usance bill" empty · H: 6 s

N062 · Spot is the second working day, forwards count from spot, and known pulls back, sudden pushes forward. Branch two: how do you read swap points?
> 1 M: node "value dates" fills · H: 6 s

N063 · Small then big, add the premium; big then small, cut the discount; and the premium is the interest gap. Branch three: how is an option period priced?
> 1 M: node "premium / discount" fills · H: 6 s

N064 · Up to one month, and option window picks the bank's best date. Branch four: a usance export bill?
> 1 M: node "option period" fills · H: 6 s

N065 · Usance plus transit, rounded in the bank's favour, then the margin. That's the whole board.
> 1 M: node "usance bill" fills; branch completes · 2 S: checklist ticks

N066 · One short drill to try tonight. Take spot eighty-five point six zero, eighty-five point six two, and one-month discount points zero point two four, zero point two zero. The bank sells, delivery in the second month. Work out which date applies and what rate the bank quotes.
> 1 S: notebook page "spot 85.60 / 85.62 · 1m 0.24 / 0.20 (discount)"; the four-row card faint

N067 · Next class, an exporter's buyer pays two months early, and we see what happens to the bank's forward purchase contract.
> 1 S: a calendar page tears off early

N068 · Good session on the calendar and the points today. Keep those four hooks close, and bring your answer to that discount drill next time.
> 1 S: the calendar strip settles; lights dim

N068a · Thanks for learning with OfficerOS today.
> 1 S: the OfficerOS emblem and name settle in, end card
