# A12 · "When the money is late" · CLASS EDITION (script c3, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_A1.md`, all fixes applied. **LOCKED (craft).**

- **pq2 (2026-12-14) LOCKED: past-question pass, batch 2** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq2.md` 0 H / 10 M / 12 L fixed).
- **Status**: **c5 locked (2026-12-12, batch 2)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch2.md`), every edit and figure checked; content review `course/bfm/_batches/review_batch2.md` 0 H / 0 M / 1 L, fixed. Previous version kept as `script_class_c4.md`. Earlier: **c4 locked**. c4 (2026-12-02): book-check fixes: trap "bill selling ✗" added to the crystallisation card (N041, cue only); realisation = the Nostro credit (value) date (N048 reworded, N049a added, N049 trimmed; F24; numericals Q5a; practice P13); commission line decided: not in the sums, cue note on N017a's card (charges are each bank's own schedule, FEDAI Rules preamble para 1; F23); not added: the book's Vostro-debit rule for rupee bills (not in FEDAI 10th edition or the CF Directions); `c4_changes.md`. c3 locked, 2026-11-22: re-review c2 ADOPT WITH FIXES (1 H, 1 M, 7 L), all applied (`review_c2.md`). c2, 2026-11-22: every High and Medium of the three c1 reviews fixed (`review_ack_c1.md`). c1, 2026-11-22.
  Standard style (`course/spec/lesson_spec.md`); a case lesson (C): the moves kept, the time spent on the case's steps
  and sums.
- **Plan**: `course/bfm/A/plans_A.md` §A12. Course order v4: A11b → **A12** → A13.
- **Syllabus**: A5.11 (case study on export finance), A5.3 (post-shipment), A1.7 (forex arithmetic).
- **Facts**: `research/bfm/facts/A5.11-A5.3_A12.md`; rows cited as [F3]; A11b facts as [A11b F3]. Sums:
  `numericals.md`, checked by `tools/check/export_bills.py`. Practice: `practice.md`.
- **Rule version (opening card)**: "FEDAI Rules, 10th edition (updated to 20 Aug 2026) · RBI (Commercial Banks –
  Credit Facilities) Directions, 2025, Chapter XV (updated 1 Oct 2026) · as at 31 December 2026".
- **Greeting / goodbye** (in `course/bfm/greetings.md`): greeting "Hello, everyone. Today the money is late, and we
  find out who carries the risk."; goodbye "That's the full case, start to finish. Breathe out, and I'll see you in the
  next class."
- **Story**: the Tiruppur exporter (A08, A11, A11b) ships a second lot to Hamburg: bill USD 100,000, 60 days after
  sight, not under an LC, discounted Mon 1 Mar 2027. All rates, interest rates and dates illustrative.
- **The crystallisation day**: FEDAI's current rule sets no day; each bank makes its own policy and keeps it
  transparently available to customers [F9]. The old rule's "thirtieth day" is taught as history and as the usual exam
  set-up ("the case tells you the day"), never as today's FEDAI rule (fact sheet "Leads").
- **What happens on crystallisation day** [F10, F11]: the dollar debt becomes a rupee debt at TT selling; the overdue
  interest is recovered that day; the rupee debt stays owed, with interest, until she pays or the dollars come.
- **Holds**: questions at least 3 s; one-step sums 8 s; multi-step "work it out" sums 10 s; map 3–5 s per node.
- **Say it right**: "T-T selling"; "N-T-P"; "F-E-D-A-I"; "E-D-P-M-S"; rupee amounts in full ("eighty-five lakh eighty
  thousand rupees", "eighty-five rupees ninety-five paise"); "ten point nine five per cent".
- **Not in this video**: import bill crystallisation (A13); ECGC cover (A15); EBR detail (A11b); externalisation
  countries and EBR overdue rules (fact sheet F12, F18: PDF traps page). The five statements of chapter 4 cover period,
  no export, liquidation, running account and amount basis (eligibility was A11b's N012a).
- **Length**: ~1,700 spoken words (c4: +18) + ~3 min of holds ≈ 15 min. Chapters: 1 discounting the bill (~3.5 min) ·
  2 interest up front (~3.5 min) · 3 unpaid: crystallisation (~5 min) · 4 the packing-credit statements (~2 min) ·
  close (~1.5 min). If the measured take runs over 15:00, cut in order: N017a's second sentence; N052a.
- **Cue sheet**: S scene · N note · G glow · M map · C card · B board mark · H hold. Picture: A11b's money lane under the
  export road (green band "post-shipment"), A01's bank counter beside it (green side "bank buys", red side "bank
  sells"), and a calendar strip with three pins: discount, due date, crystallisation.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 21 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · Our Tiruppur exporter's second Hamburg bill sits unpaid on its due date. Your branch already paid her rupees in March, and today we find out who carries the risk.
> 0 C: rule-version card · 1 S: notebook page; title "A12 · When the money is late"

N002 · First, a quick check from last class. What normally repays her packing credit?
> 1 S: A11b's money lane, faint · H: 3 s

N003 · The export bill, when the bank buys or discounts it. Today we work that discounting sum in full, and then watch what happens when the bill goes unpaid.
> 1 N: "export bill → repays PC ✓" · 2 S: the green band "post-shipment" lights

N004 · Why it matters: this came in the papers we studied as linked case questions. Discounting, then crystallisation.
> 1 N: "asked: EDBP case 2023 · crystallisation case 2024 · discounting 2025 · Dec 2025 Q9–11" [importance_map A-FXNUM; items_tagged]

N005 · Put the case on the board: a hundred thousand dollars, payable sixty days after sight, discounted on the first of March.
> 1 S: bill card "USD 100,000 · 60 days after sight · not under LC · illustrative"

N006 · Her bank discounts it on the first of March. On the due date, Hamburg doesn't pay.
> 1 S: calendar strip; pin "1 Mar 2027"; a later pin "due date" with a red "?"

N007 · Hamburg doesn't pay on the due date. Does your branch just wait, or turn her dollar debt into rupees?
> 1 S: two buttons "bank waits" · "bank makes her owe it in rupees" · H: 4 s

N008 · Keep your answer. We settle it in chapter three, with the rule and the numbers.
> 1 G: both buttons; a calculator icon

## Chapter 1 · Discounting the bill

N009 · Banks use three words here. A sight bill is purchased. A usance bill is discounted. A bill under an LC is negotiated. Hold this one line: sight is purchased, usance discounted, LC negotiated.
> 1 S: chapter title "1 · Discounting the bill" · 2 C: card "sight → purchased · usance → discounted · under LC → negotiated" [F1]

N009a · In exam papers, a sight bill purchase is often shortened to EDBP, Export Documentary Bills Purchased, and a usance bill discount to EBD, Export Bill Discounting.
> 1 N: labels "sight bill bought = EDBP" · "usance bill discounted = EBD"

N009b · Both give the exporter money now, before the overseas buyer pays. Cases on export bill rates and discounting came up in June twenty twenty-three, December twenty twenty-three, July twenty twenty-four, as five marks, and June twenty twenty-five.
> 1 S: badges "Jun 2023 · Dec 2023 · Jul 2024 (5 marks) · Jun 2025"

N010 · All three are the same idea. The bank pays her now, and collects from Hamburg later.
> 1 S: the counter; rupees go to her now; an arrow to Hamburg marked "later"

N010a · Has the bank bought the risk too? No. If Hamburg doesn't pay, she owes the bank those dollars.
> 1 C: card "purchase / discount = an advance to her · Hamburg doesn't pay → she owes the bank the dollars" [F9]

N011 · Her bill is payable sixty days after sight, not under an LC. Which word fits?
> 1 S: the bill card · H: 3 s

N012 · Discounted. It's a usance bill, not under an LC.
> 1 B: underline "60 days after sight"; tick "discounted"

N013 · Which rate does the bank use? Think back to the counter. The bank receives dollars, so it buys them.
> 1 S: the counter; green side "bank buys" lights · H: 3 s

N014 · The bill buying rate. Or, if she booked a forward contract, that contracted rate.
> 1 C: card "purchase / discount / negotiation → bill buying rate, or the contracted rate" [F2]

N015 · Let's build it, as we did before. Spot buying, eighty-five fifty. The bill's sixty days, plus twenty-five in transit: eighty-five days. So two completed months of premium.
> 1 S: sum card "spot bid ₹85.5000 · 85 days → 2 completed months (A05) · illustrative"

N015a · Premium forty-three point seven five paise, taking it to eighty-five point nine three seven five. Less a margin of point one six per cent, so multiply by zero point nine nine eight four. Work it out.
> 1 S: keys "85.5 + 0.4375 = 85.9375" · 2 N: "margin 0.16% → × 0.9984" · H: 10 s

N015b · Eighty-five rupees eighty paise, exact. That's the bank's bill buying rate.
> 1 S: keys "85.9375 × 0.9984 = 85.8" · 2 B: box "bill buying ₹85.8000" [numericals Q1]

N016 · Her rupee value? A hundred thousand times eighty-five rupees eighty paise.
> 1 S: sum card "USD 100,000 × ₹85.80" · H: 6 s

N017 · Eighty-five lakh eighty thousand rupees. Hold on to that number. It's what the bank pays out.
> 1 S: keys "100000 × 85.8 = 8580000" · 2 B: box "₹85,80,000" [numericals Q1]

N015c · Watch how the examiner frames these rate sums. You are usually given a two-way interbank quote, such as eighty-four seventy, eighty-four eighty, and a percentage exchange margin.
> 1 S: quote card "84.70 / 84.80 · margin %"

N015d · Because the bank is buying dollars from the exporter, always pick the lower, buying side of the quote, and subtract the exchange margin rather than adding it.
> 1 N: circle the lower side "bank buys → left side, minus margin"

N015e · For a demand or sight bill there is no forward premium: spot buying minus the margin. For a usance bill, add the premium for the completed months first. Some papers loosely call that the ready rate plus premium.
> 1 N: two rows "demand: spot buy − margin" | "usance: spot buy + premium (completed months) − margin"

N015f · And if the question asks for it, round the rate to the nearest zero point zero zero two five.
> 1 N: small tag "round to 0.0025 only if asked"

N017a · On bills not under an LC, many banks also hold back a margin. That's bank practice; the case will say. Here, none.
> 1 C: card "margin on bills not under LC: bank practice, stated in the case · commission / charges: the bank's own schedule, added only if the case gives them · here: none" [Leads, F23]

N018 · The three words, tested. One. A bill under an LC: purchased, discounted, or negotiated?
> 1 S: card "under LC?" · H: 3 s

N019 · Negotiated. Two, she hedged. She had booked a forward purchase contract with the bank at eighty-six rupees, illustrative. Which rate now?
> 1 N: "negotiated ✓" · H: 4 s

N019a · Eighty-six, the contracted rate. So: bank receives dollars, bill buying rate, unless there's a forward.
> 1 N: "contracted rate ✓" · 2 S: the counter; chapter-one parts dim to grey

## Chapter 2 · Interest up front

N020 · Now the discount sum. First: which rate for discounting, if there's no forward?
> 1 S: chapter title "2 · Interest up front" · H: 3 s

N021 · Bill buying. Now, the bank pays today but gets the dollars later. So it charges interest, and it takes it up front.
> 1 C: card "interest for the transit and usance period: recovered up front, at once" [F3]

N022 · For how many days? Sixty days after sight. But sight happens only when the bill reaches Hamburg.
> 1 S: the bill travels; a "sight" stamp waits at Hamburg

N023 · So we add the normal transit period, NTP, twenty-five days for a foreign currency bill. Sixty plus twenty-five: eighty-five days.
> 1 N: "NTP 25 + usance 60 (+ grace, if any) = 85 days" [F4] · 2 B: circle "85"

N023a · Nobody knows when Hamburg will see the bill, so the bank assumes a date: eighty-five days on. That assumed date is the notional due date.
> 1 N: "notional = assumed · notional due date = 1 Mar + 85 days" [F4]

N024 · A bill due a fixed date after shipment needs no transit period. Its due date is already known. Write one clean rule beside it: after sight adds transit, fixed date skips it.
> 1 C: card "fixed due date (from shipment, from bill date) → NTP not applicable · due date never changed after discount" [F4]

N024a · As last class: under RBI directions, post-shipment credit on a usance bill cannot exceed three hundred and sixty-five days from the date of shipment, including the normal transit period and any grace period.
> 1 N: tag "usance post-shipment ≤ 365 days from shipment, transit + grace in"

N025 · Interest at seven point three per cent a year, illustrative, on eighty-five lakh eighty thousand, for eighty-five days. Try it on the calculator; stop the video if you need longer.
> 1 S: sum card "₹85,80,000 × 7.3% × 85 ÷ 365 (illustrative)" · H: 12 s

N025a · Eighty-five lakh eighty thousand, at seven point three per cent, so times zero point zero seven three, times eighty-five, divided by three sixty-five: one lakh forty-five thousand eight hundred sixty rupees.
> 1 S: keys "8580000 × 7.3 % = 626340 × 85 = 53238900 ÷ 365 = 145860" · 2 B: box "interest ₹1,45,860" [numericals Q2]

N025b · So she gets eighty-five lakh eighty thousand, less the interest. Eighty-four lakh thirty-four thousand one hundred forty rupees.
> 1 S: keys "8580000 − 145860 = 8434140" · 2 B: box "credit ₹84,34,140" [numericals Q2] · 3 N: "credit → first repays any PC (A11b)"

N026 · Your turn. A sight bill for sixty thousand dollars, bought at eighty-five rupees fifty paise. First, its rupee value?
> 1 S: sum card "USD 60,000 sight · not under LC · ₹85.50 (illustrative)" · H: 6 s

N026a · Fifty-one lakh thirty thousand. Now interest at seven point three per cent, for the transit period. How many days, and how much?
> 1 S: keys "60000 × 85.5 = 5130000" [numericals V] · H: 10 s

N027 · Twenty-five days: twenty-five thousand six hundred fifty rupees. Her credit, fifty-one lakh four thousand three hundred fifty.
> 1 S: keys "5130000 × 7.3 % = 374490 × 25 = 9362250 ÷ 365 = 25650 · 5130000 − 25650 = 5104350" · 2 B: box "credit ₹51,04,350" [numericals V]

N028 · It's easy to forget the transit period for a sight bill. It's paid at sight, but the bill still takes time to reach the buyer.
> 1 C: trap card "sight bill: interest 0 days ✗ · NTP 25 days ✓" [F4]

N029 · What if Hamburg pays early? The bank refunds interest for the days it didn't need.
> 1 S: calendar strip; payment arrives before the due-date pin

N030 · Ten days early, on the eighty-five lakh eighty thousand the bank paid her: seventeen thousand one hundred sixty rupees back.
> 1 C: card "early payment → refund interest for unexpired days · ± notional swap cost (the cost of shifting the bank's own dollar deal earlier, as for early delivery, A06)" [F8] · 2 N: "8580000 × 7.3 % × 10 ÷ 365 = 17160" [numericals early]

N031 · Check the interest logic. One. Interest on a discounted bill is taken when?
> 1 S: card "interest: when?" · H: 3 s

N031a · Up front. Two, a fixed-date bill. Payable ninety days from shipment. Do we add the transit period?
> 1 N: "up front ✓" · H: 3 s

N032 · No. Its due date is fixed. Say that short rule back: after sight adds transit, fixed date skips it.
> 1 N: "no: fixed due date ✓" · 2 S: the calendar strip; chapter-two parts dim to grey

## Chapter 3 · Unpaid: crystallisation

N033 · Then Hamburg goes silent. Her bill's notional due date was how many days after discounting?
> 1 S: chapter title "3 · Unpaid: crystallisation" · H: 3 s

N034 · Eighty-five. From the first of March, that's the twenty-fifth of May. Hamburg doesn't pay. From that day, the bill is overdue.
> 1 S: pin "Tue 25 May 2027 · due" turns red [numericals Q3]

N034a · That's the rule for a usance bill: not paid on the due date. A sight bill is overdue if not paid within the transit period, plus any grace.
> 1 C: card "overdue: usance → not paid on the due date · sight (demand) → not paid within NTP + grace" [F6, F7] · H: 3 s

N035 · Remember, she owes the bank those hundred thousand dollars. The bank paid rupees for dollars it still doesn't have. And the rate keeps moving.
> 1 S: the counter; an unfilled dollar slot on the bank's side; a rate needle wobbles

N036 · So the bank moves that risk to her. It turns her dollar debt into a fixed rupee debt. The exam word is crystallisation.
> 1 C: card "crystallisation = her foreign-currency liability → a fixed rupee liability; exchange risk moves to the exporter" [F9] · 2 B: underline "crystallisation"

N037 · On which day? Today, FEDAI sets no day. Each bank makes its own policy, and keeps it open to customers.
> 1 C: card "day: the bank's own policy · transparently available to customers (FEDAI 2.1(b))" [F9]

N038 · Older books gave a fixed day: thirty days after the transit period for sight bills, after the due date for usance bills.
> 1 C: trap card "'FEDAI says 30th day' ✗ (old rule: sight → 30th day after NTP · usance → 30th day after due date · holiday → next working day) · today: bank's policy; the case gives the day ✓" [Leads]

N038a · A holiday moved it to the next working day. In the exam, the case tells you the day.
> 1 B: circle "the case gives the day"

N038b · What if the buyer's country faces externalisation problems, meaning the buyer's country blocks foreign-currency remittances? Under FEDAI rules, the bill is still crystallised as per the bank's policy, even if a local-currency payment advice has arrived.
> 1 N: tag "externalisation problem → still crystallised per policy (FEDAI 2.1(b)(v))"

N039 · Her bank's policy: thirty days after the due date. Twenty-fifth of May plus thirty. Which date?
> 1 S: calendar strip; pin "crystallisation?" · H: 4 s

N040 · The twenty-fourth of June. Now the big question. Which rate does your branch apply? Think about which side of the counter the bank is on.
> 1 S: pin "Thu 24 Jun 2027 · crystallise" [numericals Q3] · 2 S: the counter, both sides lit · H: 4 s

N041 · Bill buying again? No. The dollars never came, and she owes them. So the bank sells her the dollars.
> 1 B: arrow OUT, red side "bank sells" · 2 C: trap card "bill buying again ✗ · bill selling ✗ · TT selling ✓" [F10, F15]

N042 · The TT selling rate on that day. Say it in one short line: unpaid turns to rupees on TT selling. Here, eighty-six rupees forty paise, illustrative. On her hundred thousand dollars, what's her rupee debt?
> 1 C: card "crystallisation → TT selling rate (FEDAI 2.1(b)(iii)) · even if a forward was used at discount" [F10] · 2 S: sum card "USD 100,000 × ₹86.40" · H: 6 s

N042a · Eighty-six lakh forty thousand rupees. Crystallisation cases came up in July twenty twenty-four, and December twenty twenty-five asked the rate from a two-way spot quote and a selling margin.
> 1 S: badges "crystallisation cases: Jul 2024 · Dec 2025 (two-way quote + margin)"

N042b · The favourite trap is the side of the counter. On crystallisation day the bank sells dollars to the exporter, so pick the higher, selling side, and add the margin.
> 1 N: circle the higher side "bank sells → right side, plus margin"

N043 · With that eighty-six lakh forty thousand rupee debt against the bank's advance of eighty-five lakh eighty thousand, that sixty thousand gap is her exchange loss, for now.
> 1 S: keys "100000 × 86.4 = 8640000" · 2 B: box "rupee debt ₹86,40,000" · 3 N: "8640000 − 8580000 = 60000: exchange loss so far" [numericals Q4]

N044 · And interest for the overdue days. The bank takes it on the crystallisation day, from the due date.
> 1 C: card "on crystallisation day: interest for the overdue period · then on the crystallised amount till she pays" [F11]

N045 · Overdue rate ten point nine five per cent, illustrative. Till today the advance was eighty-five lakh eighty thousand. Thirty days. Multiply by zero point one zero nine five, times thirty, divided by three sixty-five. Pause the video and work it out.
> 1 S: sum card "₹85,80,000 × 10.95% × 30 ÷ 365" · H: 10 s

N046 · Seventy-seven thousand two hundred twenty rupees, paid that day. The eighty-six lakh forty thousand stays as her rupee debt.
> 1 S: keys "8580000 × 10.95 % = 939510 × 30 = 28185300 ÷ 365 = 77220" · 2 B: box "overdue interest ₹77,220 (paid 24 Jun)" · 3 N: "still owed: ₹86,40,000" [numericals Q4]

N046a · So on that day, her total dues are eighty-seven lakh seventeen thousand two hundred twenty rupees.
> 1 S: keys "8640000 + 77220 = 8717220" · 2 N: "total due on crystallisation day ₹87,17,220" [numericals Q4]

N047 · So our opening question. The bank doesn't simply wait. Unpaid turns to rupees on TT selling, plus overdue interest.
> 1 G: "bank waits" dims; "makes her owe it in rupees" lights with "at TT selling + interest"

N048 · Then Hamburg pays. The dollars land in the bank's Nostro account abroad on the fourteenth of July. Which rate converts them?
> 1 S: pin "Wed 14 Jul 2027 · credited in the bank's Nostro"; dollars arrive at the counter · H: 4 s

N049 · TT buying. At eighty-five rupees ninety-five paise, illustrative: eighty-five lakh ninety-five thousand.
> 1 C: card "proceeds after crystallisation → TT buying (or a contract booked for them)" [F13] · 2 S: keys "100000 × 85.95 = 8595000" [numericals Q5]

N049a · Remember that landing date: it's when her bill is realised. Count interest to it, even if the advice reaches the branch later. Keep this line with you: late dollars land on TT buying, value date stops the clock.
> 1 C: card "realised = the day the proceeds are credited in the bank's Nostro (value date) · not the day the advice reaches the branch" [F24] · 2 N: "advice on 16 Jul? interest still to 14 Jul" [numericals Q5a]

N049b · Contrast this with a bill sent purely for collection, where the bank made no advance. Because nothing was paid up front, nothing is crystallised; the bank simply converts the proceeds at TT buying, or the contract rate, only after the funds credit its Nostro account.
> 1 N: contrast box "collection: no advance → nothing to crystallise · TT buying after Nostro credit"

N050 · Her debt is now in rupees, so overdue interest at the same ten point nine five per cent runs on eighty-six lakh forty thousand. Twenty days from the twenty-fourth of June to the fourteenth of July: fifty-one thousand eight hundred forty rupees.
> 1 S: keys "8640000 × 10.95 % = 946080 × 20 = 18921600 ÷ 365 = 51840" [numericals Q5]

N050a · Debt eighty-six lakh forty thousand, dollars bring eighty-five lakh ninety-five thousand, plus fifty-one thousand eight hundred forty in interest. What does she still pay?
> 1 S: sum card "8640000 − 8595000 + 51840" · H: 10 s

N051 · Forty-five thousand short, plus fifty-one thousand eight hundred forty. Ninety-six thousand eight hundred forty rupees.
> 1 S: keys "8640000 − 8595000 = 45000 + 51840 = 96840" · 2 B: box "she pays ₹96,840" [numericals Q5]

N052 · One more case: the bill comes back dishonoured before crystallisation. The bank recovers the bill, plus foreign charges, at TT selling.
> 1 C: card "dishonoured before crystallisation → bill + foreign charges at TT selling + interest, rupee charges" [F14] · 2 N: "bill only sent for collection, not bought → nothing to crystallise; TT buying when paid" [F20]

N052a · And her export entry in EDPMS stays open till Hamburg pays. Paying the bank isn't the same as the export being paid for.
> 1 N: "EDF / EDPMS stays open till realised" [F17]

N052b · EDPMS stands for Export Data Processing and Monitoring System. Under RBI rules, an exporter may extinguish an overdue rupee post-shipment advance from her own rupee resources to stop interest, yet the EDPMS entry stays open until actual foreign-exchange proceeds are realised.
> 1 N: "EDPMS = Export Data Processing and Monitoring System" · "rupee payoff stops interest · entry stays open"

N052c · One more branch situation from December twenty twenty-five: export proceeds arrive after the same customer has defaulted on a performance guarantee the bank issued.
> 1 S: badge "Dec 2025" · card "proceeds arrive · guarantee invoked"

N052d · The proceeds first realise her export bill, so its EDPMS entry can close. What she owes the bank on the invoked guarantee, the bank can then recover from those funds under its right of set-off, and it credits her the balance.
> 1 N: arrows "proceeds → realise bill (EDPMS closes) → set-off guarantee dues → balance to exporter"

N053 · Unpaid bills, tested. One. Crystallisation uses which rate?
> 1 S: card "crystallisation rate?" · H: 3 s

N053a · TT selling. Two, the money turns up late. After crystallisation, the dollars arrive. Which rate?
> 1 N: "TT selling ✓" · H: 3 s

N053b · TT buying. Unpaid turns to rupees on TT selling; late dollars land on TT buying, value date stops the clock.
> 1 N: "TT buying ✓" · 2 S: the counter; chapter-three parts dim to grey

N053c · Now a full branch case in today's style, where you derive every middle number yourself.
> 1 S: title "Branch case · usance bill to crystallisation"

N053d · A Pune engineering exporter hands South Bank's Pune branch a sixty-day after-sight bill for two hundred thousand US dollars on the first of April, not under an LC and with no forward cover.
> 1 S: case card "$200,000 · 60 days after sight · not under LC · no cover · 1 Apr"

N053e · Interbank spot is eighty-four point seven zero, eighty-four point eight zero. Two-month forward premium is thirty paise, or zero point three zero. Bank exchange margin is zero point two zero per cent for buying, and zero point two five per cent for selling.
> 1 N: "spot 84.70 / 84.80 · premium 0.30 · margin buy 0.20 % · sell 0.25 %"

N053f · Post-shipment interest is seven point three per cent a year on a three-sixty-five-day year, normal transit period is twenty-five days, and overdue interest is ten point nine five per cent.
> 1 N: "interest 7.3 % · NTP 25 days · overdue 10.95 % · 365-day year"

N053g · Step one: the bill buying rate and the rupee value. Your calculator, your pace; pause whenever you need to.
> 1 S: "Step 1: buying rate? rupees?" · H: 12 s

N053h · The bank receives dollars, so it buys. Eighty-four point seven zero, plus the thirty paise premium, is eighty-five. Times zero point nine nine eight: eighty-four point eight three, exactly. Times two hundred thousand: one crore sixty-nine lakh sixty-six thousand.
> 1 N: keys "84.70 + 0.30 = 85 × 0.998 = 84.83 × 200000 = 1,69,66,000"

N053i · Step two: find the upfront interest and net credit. Sixty days after sight plus twenty-five days normal transit period is eighty-five days. One crore sixty-nine lakh sixty-six thousand, at seven point three percent, so times zero point zero seven three, times eighty-five, divided by three sixty-five. Pause the video and subtract it from the rupee value.
> 1 S: "Step 2: 60 + 25 = 85 days · interest? net?" · keys "16966000 × 7.3 % × 85 ÷ 365 =" · H: 12 s

N053j · Interest: two lakh eighty-eight thousand four hundred and twenty-two rupees. Net credit: one crore sixty-six lakh seventy-seven thousand five hundred and seventy-eight.
> 1 N: "interest ₹2,88,422 · net ₹1,66,77,578"

N053k · Now the bill goes unpaid on its notional due date. Under bank policy, you crystallise it thirty days later, when interbank spot is eighty-five point nine zero, eighty-six point zero zero.
> 1 N: calendar "due date unpaid → +30 days crystallise · spot 85.90 / 86.00"

N053l · Step three: the crystallisation rate and her rupee debt. Press it through yourself first, and pause me if you're mid-way.
> 1 S: "Step 3: crystallisation rate? debt?" · H: 12 s

N053m · The dollars never came, so the bank sells dollars to her: the selling side, eighty-six, plus zero point two five per cent. Eighty-six, times one point zero zero two five: eighty-six point two one five. Her crystallised debt: one crore seventy-two lakh forty-three thousand.
> 1 N: keys "86 × 1.0025 = 86.215 × 200000 = 1,72,43,000"

N053n · Step four: find her exchange loss and the thirty-day overdue interest payable on crystallisation day. Subtract the original advance from the crystallised debt, and run ten point nine five per cent for thirty days on the original advance of one crore sixty-nine lakh sixty-six thousand: times zero point one zero nine five, times thirty, divided by three sixty-five. Run the keys once on your own; I can wait if you pause.
> 1 S: "Step 4: exchange loss? overdue interest?" · keys "16966000 × 10.95 % × 30 ÷ 365 =" · H: 15 s

N053o · Exchange loss: two lakh seventy-seven thousand. Overdue interest: one lakh fifty-two thousand six hundred and ninety-four. Total dues on crystallisation day: one crore seventy-three lakh ninety-five thousand six hundred and ninety-four rupees.
> 1 N: "loss ₹2,77,000 · interest ₹1,52,694 · total ₹1,73,95,694"

## Chapter 4 · The packing-credit statements

N054 · Now the exam case, start to finish. First: who decides the crystallisation day today?
> 1 S: chapter title "4 · The packing-credit statements" · H: 3 s

N055 · The bank's own policy. Now the second case the exam likes: five statements on packing credit. True or false? Say it before I do.
> 1 S: five statement cards, face down

N056 · One. Packing credit not closed by export documents in three hundred and sixty days stops being export credit from the start. True or false?
> 1 C: statement 1 flips · H: 4 s

N057 · True. Ab initio. Two. If the export never happens, the bank keeps charging the export credit rate. True or false?
> 1 N: "1 true ✓ [A11b F3]" · 2 C: statement 2 flips · H: 4 s

N058 · False. Domestic lending rate, plus penal charges. Three. Packing credit is normally repaid by the export bill's proceeds. True or false?
> 1 N: "2 false: domestic rate + penal [A11b F4]" · 2 C: statement 3 flips · H: 3 s

N059 · True. That's liquidation. Four. Any exporter may have a running account, with no order in hand. True or false?
> 1 N: "3 true ✓ [A11b F6]" · 2 C: statement 4 flips · H: 4 s

N060 · False. Only exporters with a good track record, or EOU and SEZ units. Five. RBI fixes the limit as the lower of FOB and cost. True or false?
> 1 N: "4 false: good track record, or EOU / SEZ [A11b F8]" · 2 C: statement 5 flips · H: 4 s

N061 · False, and it's a sharp one. RBI says need-based. The lower of the two is bank practice, and how exam sums are set.
> 1 N: "5 false: RBI = need-based; 'lower of FOB and cost' = bank practice [A11b F24]"

N063 · Two from across the module. One. The outer limit for packing credit, in days?
> 1 S: card "PC outer limit?" · H: 3 s

N063a · Three sixty. Two, the dollar loan that never shipped. A PCFC where export never happens: which rate settles it?
> 1 N: "360 ✓" · H: 4 s

N064 · TT selling, as she must buy dollars. And in case questions, read every word of a statement.
> 1 N: "TT selling ✓ [A11b F22]" · 2 S: chapter-four parts dim to grey

N064a · Before our closing map, five past-exam questions with fresh numbers, mixed forms.
> 1 S: title "Past-exam round · 5 questions"

N064b · Question one, no options: a demand export bill for fifty thousand US dollars arrives when interbank spot is eighty-three point four zero, eighty-three point five zero and bank buying margin is zero point one zero per cent. Find the buying rate rounded to the nearest zero point zero zero two five.
> 1 S: Q1 card "demand bill $50,000 · 83.40 / 83.50 · margin 0.10 % · round 0.0025" · H: 10 s

N064c · Eighty-three point three one seven five. A demand bill adds no forward premium; spot buying eighty-three point four zero less zero point one zero per cent gives eighty-three point three one six six, which rounds to eighty-three point three one seven five.
> 1 N: "83.40 × 0.999 = 83.3166 → 83.3175"

N064d · Question two, no options: a negotiated export bill for eighty thousand US dollars remains unpaid and is crystallised when spot is eighty-four point nine zero, eighty-five point zero zero and selling margin is zero point two five per cent. How many rupees does the customer owe the bank now? Stop the video if you want a few more seconds.
> 1 S: Q2 card "$80,000 crystallised · 84.90 / 85.00 · sell margin 0.25 %" · H: 12 s

N064e · Sixty-eight lakh seventeen thousand rupees. Crystallisation uses TT selling, so take eighty-five point zero zero plus zero point two five per cent to get eighty-five point two one two five, times eighty thousand.
> 1 N: "85 × 1.0025 = 85.2125 · × 80,000 = ₹68,17,000"

N064f · Question three, statements one, two, and three. Statement one: export bill discounting gives the exporter immediate liquidity before the buyer pays. Statement two: a fixed-date usance bill requires adding twenty-five days of normal transit period. Statement three: paying off an overdue rupee export advance from the exporter's own rupee funds closes the EDPMS entry. Which statements are correct?
> 1 S: Q3 card three statements · H: 6 s

N064g · Only statement one. Fixed-date bills need no transit period, and extinguishing a rupee advance from rupee resources still leaves EDPMS open until export proceeds are realised.
> 1 N: ✓ 1, ✗ 2, ✗ 3

N064h · Question four, pick the one that is not true about crystallisation. A: each bank sets its own published crystallisation policy. B: crystallisation converts the foreign-currency debt at TT selling. C: bills sent purely for collection are crystallised on the thirtieth day if unpaid. D: proceeds arriving after crystallisation are converted at TT buying.
> 1 S: Q4 card A–D on crystallisation · H: 6 s

N064i · C. Collection bills involve no bank advance, so nothing is crystallised.
> 1 N: C ✗ "collection: nothing advanced"

N064j · Question five, rate sum: a ninety-day export bill is presented when spot is eighty-two point six zero, eighty-two point seven zero, three-month forward premium is forty paise, and exchange margin is zero point one five per cent. Find the buying rate rounded to the nearest zero point zero zero two five. Stop the video here if you'd like to press the keys yourself.
> 1 S: Q5 card "90-day bill · 82.60 / 82.70 · premium 0.40 · margin 0.15 %" · H: 12 s

N064k · Eighty-two point eight seven five zero. Spot buying eighty-two point six zero plus zero point four zero is eighty-three point zero zero; less zero point one five per cent gives eighty-two point eight seven five five, which rounds to the nearest zero point zero zero two five tick, eighty-two point eight seven five zero.
> 1 N: "83.00 × 0.9985 = 82.8755 → 82.8750"

## Close

N068 · Now trace her bill back off the board. First node: discounting?
> 1 N: "moves exchange risk to the exporter ✓" · 2 M: branch "Exporters: finance", new nodes "discounting · interest up front · overdue · crystallisation · after crystallisation" empty (amber) · H: 4 s

N069 · Sight is purchased, usance discounted, LC negotiated, at bill buying or the forward rate. Second node: interest up front?
> 1 M: node "discounting" fills · H: 4 s

N070 · After sight adds transit, fixed date skips it; early payment, a refund. Third node: overdue?
> 1 M: node "interest up front" fills · H: 4 s

N071 · Usance, not paid on the due date; sight, not paid within transit and grace. Fourth node: crystallisation?
> 1 M: node "overdue" fills · H: 4 s

N072 · Bank's policy for the day; unpaid turns to rupees on TT selling, plus overdue interest. Fifth node: after crystallisation?
> 1 M: node "crystallisation" fills (amber) · H: 4 s

N073 · Late dollars land on TT buying, value date stops the clock; dishonour at TT selling; EDPMS open till paid. That's the whole board.
> 1 M: node "after crystallisation" fills; branch completes

N074 · Homework. Change the TT selling rate to eighty-seven, and work out her crystallised debt and her exchange loss.
> 1 S: notebook page; the sum card with "₹87.00" blank

N075 · Next class, we cross the counter: an importer's bill arrives, the bank must pay out dollars, and we see which rate applies.
> 1 S: the counter turns; the red side lights; card face down "A13"

N076 · That's the full case, start to finish. Breathe out; you've just walked through the hardest sum in exports, and OfficerOS will have the importer's side ready next.
> 1 S: the money lane settles; lights dim
