# A06 · "When the plan changes" · CLASS EDITION (script c3, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_A1.md`, all fixes applied. **LOCKED (craft).**

- **pq1 (2026-12-14) LOCKED: past-question pass, batch 1** (owner: "cover all previous questions… tell traps, how the examiner asks, how it was asked earlier… case studies"): recalls `research/bfm/recalls/bank_mapped.csv` audited by Gemini (`gemini_edits_pastq1.md`), every edit checked by Claude (out-of-lesson additions dropped and their rows remapped, [FACT?] lines verified or dropped, round questions made new), past-exam mentions only for cycles in the rows, a today's-style case and a past-exam round; content review `course/bfm/_batches/review_pastq1.md` ADOPT WITH FIXES, 2 H / 13 M / 14 L, all fixed.
- **Status**: **c5 locked (2026-12-12, batch 1)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch1.md`), every edit checked (give-aways and "real" removed, cues tidied); content review `course/bfm/_batches/review_batch1.md` 0 H / 0 M / 2 L, fixed; new goodbye in greetings.md. Previous version kept as `script_class_c4.1.md`. Earlier: **c4 locked**. c4 (2026-12-06): book-check fixes: N047a added (a forward hedges *transaction* exposure) with a card naming the three kinds of exposure (transaction, translation, economic / operating; in full at C07; F17); trap card on N047 "hedge on past performance ✗ · separate USD 100,000 route for individuals ✗ (replaced by the 2020 framework, in force 1 Sep 2020) · today a real exposure, or up to USD 5 m without proving it ✓" (cue only; A.P. (DIR) 29/2020, 31/2020; F18); practice P9; `c4_changes.md`; voice page https://claude.ai/artifact/5sxhou2foTTHNamCNvfmZg (2 parts). c3 locked, 2026-11-21: re-review `review_c2.md` ADOPT (0 H, 0 M, 4 L), all Lows applied. If a take runs over 15:00, cut N036a, then N048, then N046. c2, 2026-11-21: every High and Medium of the three c1 reviews fixed (`review_ack_c1.md`). c1,
  2026-11-21. Standard style (`course/spec/lesson_spec.md`): teaching plus sums.
- **Plan**: `course/bfm/A/plans_A.md` §A06. Course order v4: A05 → **A06** → A07.
- **Syllabus**: A1.5 (forwards), A1.6 (FEDAI rules: Rules 2.2(c), 6), A1.7 (forex arithmetic).
- **Facts**: `research/bfm/facts/A1.5-A1.7_A06.md`; rows cited as [F3]. Sums: `numericals.md`, checked two ways by
  `tools/check/fx_forward_contracts.py`. Practice: `practice.md` (9 items).
- **Rule version (opening card)**: "FEDAI Rules, 10th edition (updated to 20 Aug 2026) · RBI A.P. (DIR Series)
  Circulars 25–27 (Oct 2026) · as at 31 December 2026".
- **Greeting / goodbye** (in `course/bfm/greetings.md`): greeting "Good to see you, everyone. Today, plans change, and
  we find out what it costs."; goodbye "That's the class. Well done on the sums today; we'll pick up the next one together."
- **Money**: all rates, points, margins and interest illustrative, labelled on screen. Purchase and sale always from
  the bank's side.
- **Holds**: questions at least 3 s; press-along: "equals", hold 5–8 s, then the answer; your-turn sums 15–20 s; map
  3–5 s. Every rate is rounded to 4 places and keyed in fresh before the rupee step.
- **Length target**: about 14–15 minutes. Chapters: 1 cancellation (~4.5 min) · 2 early delivery (~4 min) · 3
  extension and the 2026 rules (~3 min) · 4 when the customer does nothing (~1.5 min) · close (~1 min).
- **Cue sheet**: S scene · N note · G glow · M map · C card · B board mark · H hold. Picture: the counter from A01,
  flipped to amber for cancelling (the opposite deal at today's rate for the same date); the calendar strip from A05.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 16 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · An exporter booked a three-month forward contract with your bank last month, and today her overseas buyer pays two months early. Does she simply get the contract rate, or does early money carry a price?
> 0 C: rule-version card · 1 S: notebook page; title "A06 · When the plan changes" · H: 4 s

N002 · First, last class's homework. A bank sale at a discount, delivery in the second month. Which date? The first date, the bank's best. Eighty-five point four two, before the margin.
> 1 N: "sale + discount → first date · 85.62 − 0.20 = 85.42 ✓" · H: 3 s after "Which date?"

N002a · Remember the full rule for an option delivery period: the bank always prices the date that is best for the bank. When the bank buys at a premium or sells at a discount, it uses the start of the option period; when it buys at a discount or sells at a premium, it uses the end.
> 1 S: 2×2 grid "buy/sell × premium/discount → start or end"

N003 · Forex sums came in all seven exam cycles we studied, and one recent paper asked straight out which rate cancels a forward contract.
> 1 N: "forex: 7 of 7 cycles · Dec 2025: cancellation rate" [importance_map A-FXNUM; fullpaper Q40]

N004 · That brings back last class's question. Picture an exporter in Ludhiana. A month ago, she sold the bank a lakh of dollars, three months forward, at eighty-six point zero five.
> 1 S: exporter card "forward sale to bank · USD 1,00,000 · @ 86.05 · due in 2 months" (illustrative)

N004a · Her buyer paid two months early. What happens to the bank's purchase contract?
> 1 S: the card adds "paid today, 2 months early" · H: 4 s

N005 · Does the bank just hand her the contract rate, or does she gain if the market moved her way?
> 1 S: two buttons "contract rate, no cost" · "she keeps any gain" · H: 4 s

N006 · Keep that question open. By the end, you'll work out what she actually gets.
> 1 G: the exporter card

## Chapter 1 · Cancellation: the opposite deal

N007 · Start with the simplest change. The deal is off, and the customer cancels the contract.
> 1 S: chapter title "1 · Cancellation" · 2 S: the counter from A01

N008 · Say it in one short line: cancel means the mirror deal on TT. Cancelling is doing the opposite deal, at today's rate for the same date. The counter flips.
> 1 S: the counter flips to amber: "cancel = the opposite deal at today's rate for the same date" [F7, F8]

N009 · A contract where the bank buys dollars is a purchase contract. Our exporter sold the bank dollars, so for the bank, hers is a purchase contract.
> 1 C: card "customer sells USD → bank's purchase contract · customer buys USD → bank's sale contract"

N009b · Pause on that wording, because exams love to twist it: when a question says an exporter booked a forward sale, that is the bank's purchase contract; and when an importer books a forward purchase, that is the bank's sale contract.
> 1 S: "exporter's forward sale = bank's purchase" · "importer's forward purchase = bank's sale"

N009c · On a normal maturity with no changes, settlement is simple: multiply the dollar amount by the contracted forward rate. An importer paying one lakh dollars at eighty-seven point five five pays eighty-seven lakh, fifty-five thousand rupees.
> 1 S: "1,00,000 × 87.55 = ₹87,55,000"

N009a · To cancel a purchase contract, the bank sells the dollars back. At its TT selling rate.
> 1 C: card "purchase contract → cancelled at TT selling" [F8]

N010 · Quick check. A sale contract, where the bank sells dollars. Cancelled at which rate?
> 1 S: card "sale contract → cancelled at ?" · H: 3 s

N011 · TT buying. The bank buys the dollars back. Then it settles the difference: contract rate against cancellation rate.
> 1 C: card "sale contract → cancelled at TT buying" [F8] · 2 B: box "difference = contract rate vs cancellation rate" [F7]

N012 · Press along. A different exporter: a purchase contract, a lakh of dollars at eighty-six point zero five. His buyer cancels the order. On maturity, spot is eighty-six point three eight, eighty-six point four zero.
> 1 S: data card "purchase contract USD 1,00,000 @ 86.05 · spot 86.38 / 86.40 · TT selling +0.12%" (illustrative)

N013 · TT selling, from the ask, with our point one two percent margin. Eighty-six point four, times one point zero zero one two, equals.
> 1 S: keys 86.40 × 1.0012 = · H: 6 s

N013a · Eighty-six point five zero three seven. Rounded to four places; key that in fresh.
> 1 B: box "TT selling 86.5037" · 2 N: "round to 4 places, then re-key"

N014 · The bank bought at eighty-six point zero five. It sells back at eighty-six point five zero three seven. Who pays the difference?
> 1 S: two figures side by side "bought 86.05 · sells back 86.5037" · H: 4 s

N015 · The exporter. Eighty-six point five zero three seven, minus eighty-six point zero five, times a lakh, equals.
> 1 S: keys 86.5037 − 86.05 = × 100000 = · H: 6 s

N015b · Forty-five thousand, three hundred seventy rupees.
> 1 B: box "exporter pays ₹45,370.00"

N015a · Why him? He must buy the dollars back dearer than he sold them. So the rule. Purchase contract: cancellation rate above the contract rate, the customer pays. Below it, the bank pays him.
> 1 C: card "purchase contract: cancel rate > contract → customer pays · < contract → bank pays" [F7, F16]

N015c · Questions on picking the opposite TT rate and working out the cancellation amount came up in June twenty twenty-three, December twenty twenty-five, and June twenty twenty-six.
> 1 C: chip "past exams: Jun 2023 · Dec 2025 · Jun 2026"

N016 · Your turn on your calculator. The bank's sale contract with an importer, fifty thousand dollars at eighty-six point two zero. Cancelled on maturity. Spot eighty-five point eight zero, eighty-five point eight two. TT buying margin, point zero eight percent. Work it on your own first; the pause button is yours.
> 1 S: card "sale contract USD 50,000 @ 86.20 · spot 85.80 / 85.82 · TT buying −0.08%" (illustrative) · H: 12 s

N017 · TT buying, from the bid. Eighty-five point eight, times point nine nine nine two, equals. Eighty-five point seven three one four. The importer pays the difference: twenty-three thousand, four hundred thirty rupees.
> 1 S: keys 85.80 × 0.9992 = · 86.20 − 85.7314 = × 50000 = · 2 B: box "TT buying 85.7314 · importer pays ₹23,430.00"

N017a · A sale contract is the mirror. Cancellation rate below the contract rate, the customer pays. Above it, the bank pays.
> 1 C: card "sale contract: cancel rate < contract → customer pays · > contract → bank pays" [F16]

N018 · A common slip here is using TT selling because the importer is buying dollars. Stay on the bank's side: the bank cancels its sale by buying back, at TT buying.
> 1 C: trap card "sale contract at TT selling 85.9230 ✗ · at TT buying 85.7314 ✓" [F8]

N018a · Notice how the examiner asks this now. In June twenty twenty-three it was a one-liner: which rate cancels a forward? In December twenty twenty-five it was a five-question case: the spot rate, the cancellation rate with margin, the loss per dollar, the total, and a rebooking rate. And with fifteen to twenty typed-answer questions in recent papers, you must work out the four-decimal rate cleanly, without leaning on choices.
> 1 S: "Jun 2023: one-liner" → "Dec 2025: five-question case" · 2 C: chip "typed answers · 4 decimals"

N019 · And before maturity? The same opposite deal. Today's rate for the maturity date is the forward TT rate.
> 1 C: card "cancelled before maturity → forward TT rate" [F8] · 2 N: "e.g. 1 month left: (86.40 + 0.20) × 1.0012 = 86.7039"

N020 · A loss can be paid in one go, or in instalments at least once a quarter, until the original maturity.
> 1 N: "loss: lump sum or quarterly instalments · not beyond maturity · Board policy" [F9]

N021 · Test the mirror idea. One. A purchase contract is cancelled at which rate?
> 1 S: card "purchase contract → ?" · H: 3 s

N022 · TT selling. Two, here's where people slip. Cancelled a month before maturity. Spot rate, or forward?
> 1 N: "TT selling ✓" · H: 4 s

N023 · The forward TT rate. Back to that one line: cancel means the mirror deal on TT, at today's rate for the same date.
> 1 N: "forward TT rate ✓" · 2 S: the amber counter; finished parts dim to grey

## Chapter 2 · Early delivery

N024 · Flip it round. A sale contract is cancelled at which rate?
> 1 S: chapter title "2 · Early delivery" · H: 3 s

N025 · TT buying. Now back to our Ludhiana exporter. Her dollars came two months early. The bank doesn't have to accept early delivery. It's optional. But usually it does.
> 1 N: "TT buying ✓" · 2 C: card "early delivery / extension: optional for the bank" [F1]

N026 · Here's the problem. When the bank bought her dollars forward, it sold the same dollars forward in the market, to stay safe. That sale is due in two months.
> 1 S: calendar strip: "today" and "market sale due in 2 months"; a dollar bag pinned to the later date

N027 · But her dollars came today. So the bank does a swap. It sells today's dollars at spot, and buys dollars forward, to meet its market sale on the original date.
> 1 S: two arrows "sell spot today → buy forward for the original date" [F2] · 2 B: box "swap"

N027a · Know the names of those two sides of a forex swap. The spot deal today is the first leg, or near leg; the opposite forward deal on the original maturity date is the second leg, also called the far leg or forward leg.
> 1 S: swap bar "first / near leg: spot" → "second / far / forward leg: original date"

N027b · Questions asking you to name the first leg, the second leg and the forward leg of a swap have come up in past exams, in December twenty twenty-six.
> 1 C: chip "past exams: Dec 2026"

N028 · With the dollar at a premium, buying forward costs more than selling spot. That gap is the swap cost. The customer pays it, even if the bank does no actual swap. Keep this line with you: early delivery is a swap plus outlay interest.
> 1 C: card "swap cost: recovered in all cases, even if no actual swap is done" [F3]

N029 · Press along. Interbank spot, eighty-five point seven zero, eighty-five point seven two. Two-month points, zero point three six, zero point three nine.
> 1 S: data card "spot 85.70 / 85.72 · 2m 0.36 / 0.39 · contract 86.05 · USD 1,00,000" (illustrative)

N030 · In the market, the bank sells at the bid, eighty-five point seven zero. It buys forward at the ask: eighty-five point seven two plus point three nine. Eighty-six point one one.
> 1 B: boxes "sell spot 85.70 (bid)" · "buy 2m forward 86.11 (ask)"

N030a · Notice the basic formula we just used: forward exchange rate equals spot rate plus forward premium, or spot rate minus forward discount when the dollar is at a discount.
> 1 C: rule card "forward = spot + premium · spot − discount"

N031 · Eighty-six point one one, minus eighty-five point seven, times a lakh, equals.
> 1 S: keys 85.72 + 0.39 = − 85.70 = × 100000 = · H: 6 s

N031a · Forty-one thousand rupees of swap cost.
> 1 B: box "swap cost ₹41,000.00"

N032 · One more piece. The bank pays her eighty-six point zero five today. But it got only eighty-five point seven zero from the spot sale. That thirty-five paise gap, on one lakh dollars, is thirty-five thousand rupees of outlay: the bank's own money, paid out until the original date.
> 1 C: card "outlay = money the bank pays from its own pocket" [F4] · 2 B: box "outlay = 86.05 − 85.70 = 0.35 × 1,00,000 = ₹35,000"

N033 · The bank charges interest on that outlay, for the two months. Say ten percent a year. Thirty-five thousand, times point one, times two, divided by twelve, equals.
> 1 S: keys 35000 × 0.10 × 2 ÷ 12 = · H: 8 s (after "equals")

N034 · Five hundred eighty-three rupees, thirty-three paise. If the swap had brought money in instead, the bank would pay her interest.
> 1 B: box "interest on outlay ₹583.33" · 2 N: "inflow → bank pays interest" [F4]

N034a · And a swap can earn, too. With the dollar at a discount, buying forward is cheaper than selling spot. Then the bank pays the customer a swap gain. Same for an importer taking dollars early at a premium.
> 1 C: card "swap cost → customer pays · swap gain → customer receives (e.g. a discount market; an importer taking early delivery at a premium)" [F2, F3]

N035 · Back to her. A lakh of dollars at eighty-six point zero five is eighty-six lakh, five thousand. Less forty-one thousand, less five hundred eighty-three thirty-three, equals.
> 1 S: keys 8605000 − 41000 − 583.33 = · H: 6 s

N036 · Eighty-five lakh, sixty-three thousand, four hundred sixteen rupees, sixty-seven paise. Not the full contract amount.
> 1 B: box "₹85,63,416.67"

N036a · A cousin of early delivery: an export bill paid early. The bank refunds interest for the days left, and settles a notional swap, just like this.
> 1 C: card "early realisation of a bill: refund interest for unexpired days + notional swap cost or gain" [F13]

N037 · Early delivery, tested. One. Must the bank accept it?
> 1 S: card "early delivery: must accept?" · H: 3 s

N038 · No, it's optional. Two, watch this detail. The bank never actually did a swap. Does it still recover swap cost?
> 1 N: "optional ✓" · H: 4 s

N039 · Yes. In all cases. Hold that line again: early delivery is a swap plus outlay interest.
> 1 N: "always ✓" [F3] · 2 S: finished parts dim to grey

## Chapter 3 · Extension and the 2026 rules

N040 · Now, the opposite problem. The buyer will pay late. The customer wants more time: a rollover, carrying the contract on to a later date.
> 1 S: chapter title "3 · Extension" · 2 S: calendar strip, the due date sliding later

N042 · FEDAI's rule: settle the old contract at today's rate, and start a new one at the current rate. The request must come on or before maturity.
> 1 C: card "FEDAI 6.3: cancel at today's rate + new contract at the current rate · request on or before maturity" [F5]

N042a · Press along. The importer from chapter one, fifty thousand dollars at eighty-six point two zero. On maturity, he asks for one more month.
> 1 S: card "sale contract USD 50,000 @ 86.20 · spot 85.80 / 85.82 · 1m points 0.18 / 0.20" (illustrative)

N042b · Step one: settle at TT buying, eighty-five point seven three one four. He pays twenty-three thousand, four hundred thirty, as before.
> 1 B: box "settle: pays ₹23,430.00"

N042c · Step two: a new one-month contract at today's forward TT selling. Take the ask eighty-five point eight two, add a one-month premium of point two zero, and add the point one two percent margin: eighty-five point eight two, plus point two, times one point zero zero one two, equals.
> 1 S: keys 85.82 + 0.20 = × 1.0012 = · H: 6 s

N042d · Eighty-six point one two three two. Not his old eighty-six point two zero. A rollover is always at the current rate.
> 1 B: box "new contract 86.1232" · 2 C: trap card "rollover at the old rate 86.20 ✗ · current rate 86.1232 ✓" [F5]

N043 · Now, on the tenth of October twenty twenty-six, RBI changed the game. A rupee forward contract cancelled after that can't be rebooked, with any bank.
> 1 C: card "RBI, 10 Oct 2026: no rebooking of a cancelled INR forex contract · with any AD" [F6]

N044 · What's still allowed? A rollover, done on the maturity date itself. He may ask earlier, but it happens on maturity. Priced just as we did.
> 1 B: box "rollover on maturity ✓ · rebook after cancelling ✗" [F6]

N045 · So FEDAI's method is still how a rollover is priced, and exams ask it. Keep this one-liner in mind: rollover on maturity, never cancel and rebook.
> 1 C: card "FEDAI 6.3 method = rollover pricing ✓ · rebook after cancelling ✗ (any AD, since 10 Oct 2026)" · H: 3 s

N045a · A December twenty twenty-five paper asked students to calculate a one-month rebooking rate after cancelling a forward contract, and that was before the tenth of October twenty twenty-six rule change. Today, an option allowing rebooking after cancellation is a trap; the same forward-rate arithmetic applies only to a rollover done on maturity.
> 1 C: trap card "rebook after cancelling ✗ (since 10 Oct 2026) · rollover on maturity ✓" [F6] · 2 N: "Dec 2025 paper: old rule"

N046 · Same circular, one more number. A customer can fix a forward rate without showing papers for the real trade behind it. That's hedging without proving the underlying.
> 1 N: "hedge = fix a rate · underlying = the real trade behind it"

N046a · The limit was a hundred million dollars. Now, how much?
> 1 S: card "hedge without proving the underlying: USD 100 million → ?" · H: 4 s

N047 · Five million dollars, across all banks. And the bank takes an undertaking that the same exposure isn't hedged elsewhere.
> 1 C: card "USD 5 million (all ADs together) · undertaking: not hedged with another AD" [F14] · 2 N: "some study material still prints 100 million: old" · 3 C: trap card "hedge on past performance ✗ · a separate USD 100,000 forward route for individuals ✗ (old; replaced from 1 Sep 2020) · today: hedge a real exposure, or up to USD 5 m without proving it ✓" [F18]

N047b · A separate limit of five million dollars applies to exchange-traded currency derivatives, across all exchanges. And watch two old textbook figures the examiner still plants: a hundred million dollars without proving the exposure, and the pre-twenty twenty past-performance route, with its separate one-lakh-dollar route for individuals. Both were replaced.
> 1 C: trap card "USD 100 m without proof ✗ → USD 5 m · past-performance / USD 1 lakh route ✗ (2020)" [F14]

N047a · And why book forwards at all? To cover transaction exposure: a known payment in dollars, on a known date.
> 1 C: card "three kinds of currency exposure: transaction (a known payment on a known date) → a forward hedges this ✓ · translation (foreign accounts restated in rupees) · economic / operating (future earnings and competitiveness) · in full: C07" [F17]

N047c · And what credit risk does the bank itself carry on an over-the-counter forward contract? Counterparty credit exposure, which has two parts: current replacement exposure, the cost of replacing the contract at today's rate if the customer defaults right now, plus potential future exposure, the extra loss if exchange rates move further before maturity.
> 1 S: "counterparty exposure = replacement cost today + potential future exposure"

N048 · One line for later. For some contracts, the bank now keeps twenty percent of the rupee value in cash with RBI. We'll work that later, in the derivatives rulebook class.
> 1 N: "FERR: 20% of notional, cash with RBI · users buying foreign currency to hedge current-account exposures: any size for contracts after 3 Dec 2026, MSEs exempt (A.P. (DIR) 30); above USD 2 m only for contracts 10 Oct – 3 Dec 2026 (C09b)" [F15]

N049 · Rollovers, tested. One. Old rate or current rate?
> 1 S: card "rollover rate?" · H: 3 s

N050 · Current. Two, and the rule changed recently. A contract cancelled with Bank A. Can it be rebooked with Bank B?
> 1 N: "current ✓" · H: 4 s

N051 · No, with no bank. Say that short rule back: rollover on maturity, never cancel and rebook.
> 1 N: "no bank ✓" · 2 S: finished parts dim to grey

## Chapter 4 · When the customer does nothing

N052 · Last case: the customer goes quiet.
> 1 S: chapter title "4 · When the customer does nothing"

N053 · A customer simply forgets. Maturity passes, no delivery, no instructions. What does the bank do?
> 1 S: calendar strip; maturity passes; a silent phone · H: 4 s

N054 · It cancels the contract itself, within three working days after maturity. Any swap cost is charged to the customer, with a written note, an advice.
> 1 C: card "automatic cancellation: within 3 working days after maturity · swap cost recovered from the customer, under advice" [F11]

N055 · On time, a cancellation gain goes to the customer. But after maturity? Say the market moved in his favour. Does he get the gain?
> 1 S: a gain figure in green "+ ₹?" · H: 4 s

N056 · No. He defaulted, so the gain stays with the bank. A loss, he must pay. The bank may pass the gain only if the delay was beyond his control.
> 1 C: card "after maturity: gain → not passed · loss → recovered (gain passed only if delay beyond his control, on record)" [F12]

N057 · And if a government order makes the deal impossible? The contract still stands. The customer must ask to cancel it.
> 1 N: "impossible ≠ void → customer applies to cancel" [F10]

N057a · One question on silence. No instructions after maturity. Within how many days does the bank cancel?
> 1 S: card "auto-cancel within ?" · H: 4 s

N058 · Three working days. Put one crisp line on the board: silence cancels in three working days, he pays the loss, the bank keeps the gain.
> 1 N: "3 working days ✓" · 2 S: finished parts dim to grey

N058a · Watch the two common examiner traps on automatic cancellation: the window is within three working business days after maturity, not on the maturity date itself and not fifteen days later, and even if the market moved in the customer's favour, a defaulting customer gets no gain unless the bank is satisfied the delay was beyond his control.
> 1 C: trap card "auto-cancel: within 3 working days after maturity · not on the date · not 15 days · gain kept by the bank" [F11, F12]

N058b · Full case studies on forward contracts have come up repeatedly, including in December twenty twenty-three, December twenty twenty-four, and December twenty twenty-five. Let's work one together in today's multi-step style, where you derive each figure yourself.
> 1 C: chip "past exams: Dec 2023 · Dec 2024 · Dec 2025"

N058c · Picture a textile exporter in Surat whose three-month forward purchase contract with your branch is for one lakh fifty thousand dollars at eighty-six point four zero. On the maturity date, her overseas buyer delays shipment by a month, so she requests a one-month rollover on maturity. Remember, rollover on maturity is allowed, whereas cancelling and rebooking is barred after the tenth of October twenty twenty-six.
> 1 C: case "Surat exporter · forward sale $1,50,000 @ 86.40 · rollover 1 month on maturity"

N058d · Here is your branch desk's market data on maturity. Interbank spot is eighty-six point one zero, eighty-six point one six. One-month forward premium is zero point two zero, zero point two four. Your bank's TT selling margin is zero point one five percent, and TT buying margin is zero point one zero percent.
> 1 S: desk "spot 86.10 / 86.16 · 1M 0.20 / 0.24 · TT sell 0.15% · TT buy 0.10%"

N058e · Step one. If she had delivered on maturity as originally planned, how many rupees would she have received? Press one lakh fifty thousand, times eighty-six point four zero, equals.
> 1 S: Q1 keys "150000 × 86.40 =" · H: 10 s

N058f · One crore, twenty-nine lakh, sixty thousand rupees. Straightforward maturity settlement: dollar amount times contracted forward rate.
> 1 S: answer "₹1,29,60,000"

N058g · Step two. To settle the maturing contract before the rollover, which rate applies, and what is the cancellation rate to four decimal places? Pause if you want to key it first.
> 1 S: Q2 "which rate? cancellation rate?" · H: 12 s

N058h · TT selling. The bank had a purchase contract with her, so the bank undoes it by selling, from the ask: eighty-six point one six, times one point zero zero one five, equals eighty-six point two eight nine two four. Rounded, eighty-six point two eight nine two. Key that four-decimal figure in fresh.
> 1 S: "bank's purchase → undo by selling · 86.16 × 1.0015 = 86.28924 → 86.2892"

N058i · Step three. What is the exchange difference per dollar, and who pays, the exporter or the bank? Press eighty-six point four zero, minus eighty-six point two eight nine two, equals.
> 1 S: Q3 keys "86.40 − 86.2892 =" · H: 8 s

N058j · Zero point one one zero eight rupees per dollar, and the bank pays the exporter. Because the TT selling cancellation rate of eighty-six point two eight nine two is below her contract rate of eighty-six point four zero, she has a gain, and since she requested the rollover on maturity, she gets that gain.
> 1 S: "0.1108 per $ · bank pays her"

N058k · Step four. What is the total rupee gain your branch pays her on this settlement? Press zero point one one zero eight, times one lakh fifty thousand, equals.
> 1 S: Q4 keys "0.1108 × 150000 =" · H: 8 s

N058l · Sixteen thousand, six hundred twenty rupees.
> 1 S: answer "₹16,620"

N058m · Step five. Now price her new one-month forward purchase contract for the rollover, to four decimal places. The bank is buying dollars one month forward, so take the spot bid, add the one-month bid premium, and deduct the zero point one zero percent TT buying margin. Press eighty-six point one zero, plus zero point two zero, equals eighty-six point three zero; then times zero point nine nine nine, equals.
> 1 S: Q5 "86.10 + 0.20 = 86.30 × 0.999 =" · H: 12 s

N058n · Eighty-six point two one three seven. Notice how every single step fed the next, with no intermediate figures handed to you.
> 1 S: answer "86.2137"

N058o · Now let's run an eight-question past-exam round in mixed exam formats. Pause the video whenever you want extra time on your calculator.
> 1 C: card "past-exam round · 8 questions"

N058p · Question one, statement check. Statement one: when an exporter cancels his forward sale, the bank undoes its purchase at its TT selling rate. Statement two: if a forward contract is cancelled before maturity, the bank applies the appropriate forward TT rate. Statement three: on automatic cancellation after maturity, any exchange gain must be passed to the customer. Which statements are correct?
> 1 S: Q1 statements 1–3 · H: 6 s

N058q · Statements one and two only. Statement three is wrong because after maturity, a defaulting customer is not entitled to an exchange gain unless the bank records that the delay was beyond the customer's control.
> 1 S: answer "1 ✓ 2 ✓ 3 ✗"

N058r · Question two, spot the word not. Which of the following is not permitted under current RBI and FEDAI rules? A: rolling over a rupee forward contract on its maturity date at the current rate. B: rebooking a cancelled rupee forward contract with another bank the next day. C: recovering a cancellation loss in uniform quarterly instalments up to original maturity. D: hedging up to five million dollars across all banks without submitting underlying documents.
> 1 S: Q2 options A–D, NOT boxed · H: 6 s

N058s · B. Under RBI's directions of the tenth of October twenty twenty-six, a cancelled rupee forward contract cannot be rebooked with any bank.
> 1 S: answer "B ✗: no rebooking since 10 Oct 2026"

N058t · Question three, no options, type the exact rupee amount. An importer books a six-month forward purchase of eighty thousand dollars from the bank at eighty-seven point two five. How many rupees are payable at maturity?
> 1 S: Q3 keys "80000 × 87.25 =" · H: 10 s

N058u · Sixty-nine lakh, eighty thousand rupees. Dollar amount times the contracted forward rate.
> 1 S: answer "₹69,80,000"

N058v · Question four, no options, four decimal places. An exporter cancels a forward sale on maturity when interbank spot is eighty-five point four zero, eighty-five point four six, and the bank's TT margin is zero point two zero percent. What is the cancellation rate?
> 1 S: Q4 "85.40 / 85.46 · margin 0.20% · exporter cancels → rate?" · H: 12 s

N058w · Eighty-five point six three zero nine. The bank undoes its purchase by selling: the ask, eighty-five point four six, times one point zero zero two, gives eighty-five point six three zero nine two.
> 1 S: answer "85.46 × 1.002 = 85.63092 → 85.6309"

N058x · Question five. In a forex swap arranged for early delivery of an export forward, the bank sells dollars at spot today and buys them back forward. What are those two legs called?
> 1 S: Q5 swap "spot sale today · forward purchase later → names?" · H: 5 s

N058y · The first leg, or near leg, is the spot sale today; the second leg, also called the far leg or forward leg, is the forward purchase.
> 1 S: answer "first / near leg · second / far / forward leg"

N058z · Question six. What two components make up a bank's counterparty credit exposure on an over-the-counter forex forward contract?
> 1 S: Q6 "bank's exposure on an OTC forward = ? + ?" · H: 5 s

N201 · Current replacement exposure plus potential future exposure.
> 1 S: answer "replacement cost + potential future exposure"

N202 · Question seven. A customer books an option-period forward sale contract where the bank sells dollars at a forward premium for delivery any time in month three. Does the bank price the start of month three or the end of month three?
> 1 S: Q7 "bank sells at premium · any time in month 3 → start or end?" · H: 4 s

N203 · The end of month three. On a bank sale at a premium, the higher end-of-period rate is best for the bank.
> 1 S: answer "end of month 3"

N204 · Question eight, mini-case. The bank's sale contract with an importer for forty thousand dollars at eighty-six point five zero matures with no instructions. Two working days later, the bank cancels it automatically at a TT buying rate of eighty-six point eight zero. Who gets the twelve-thousand-rupee difference?
> 1 S: Q8 "importer · $40,000 @ 86.50 · auto-cancel @ 86.80 · ₹12,000 → who?" · H: 6 s

N205 · The bank keeps it. Thirty paise times forty thousand dollars is twelve thousand rupees, normally a gain for an importer when the cancellation rate exceeds the contract rate, but because he defaulted past maturity, the gain stays with the bank.
> 1 S: answer "the bank keeps it" [F12]

N206 · That wraps our past-exam round. Now let's close the loop on our opening story.
> 1 N: back to the opening story

## Close

N059 · Back to Ludhiana. The contract rate, with no cost? No. She gets the contract rate, less swap cost and interest on the outlay.
> 1 S: exporter card returns

N059a · And any market gain? Not here. Early delivery is priced by the swap. Eighty-five lakh, sixty-three thousand, four hundred sixteen rupees, sixty-seven paise.
> 1 B: box "₹85,63,416.67"

N060 · Read the four branches back off the board. Cancelling a purchase contract?
> 1 M: branch "Rates", nodes "cancellation · early delivery · extension · no instructions" empty (amber) · H: 4 s

N061 · TT selling: cancel means the mirror deal on TT. Branch two. Early delivery?
> 1 M: node "cancellation" fills · H: 4 s

N062 · Early delivery is a swap plus outlay interest. Branch three. Extension?
> 1 M: node "early delivery" fills · H: 4 s

N063 · Rollover on maturity, never cancel and rebook. Branch four. No instructions?
> 1 M: node "extension" fills · H: 4 s

N064 · Silence cancels in three working days, he pays the loss, the bank keeps the gain. That's the whole board.
> 1 M: node "no instructions" fills; branch completes

N065 · One drill for tonight. Take our fifty-thousand-dollar bank sale contract at eighty-six point two zero, with TT buying margin point zero eight percent, and suppose the market fell to spot eighty-five point nine zero, eighty-five point nine two. Work out who pays now, and how much.
> 1 S: notebook page "purchase contract @ 86.05 · spot 85.90 / 85.92 · TT selling +0.12%"

N066 · Next class, we move to the goods themselves: who pays the freight and where risk passes under Incoterms.
> 1 S: a ship and a truck on a road

N067 · Steady work through all four forward changes today. Keep those four hooks close, and bring your answer to that market-fall drill next time.
> 1 S: the amber counter flips back; lights dim

N067a · The Incoterms road opens next, here on OfficerOS.
> 1 S: the OfficerOS emblem and name settle in, end card
