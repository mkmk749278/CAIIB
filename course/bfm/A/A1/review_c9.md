# Review c9 · A01 "Which side of the counter?" · class edition c9.1 (content review)

Reviewer: independent agent, fresh context, 2026-12-12. Read: `script_class.md` (c9.1), `script_class_c4.md` (last
content-reviewed), `review_c4.md`, fact sheet `research/bfm/facts/A1.6-A1.7_A01.md`,
`research/bfm/sources/fedai_rules_cutoff.md` (FEDAI 10th ed. rule table), `numericals.md`, A00 `script_class.md`
(closing N169), A02 `script_class.md` (c4, locked) and `script_class_c5_draft.md`, `course/bfm/greetings.md`.
Ran `tools/check/fx_merchant_rates.py` (all OK) and recomputed every sum by hand. The FEDAI PDF was not re-fetched:
every rate assignment below matches the fact sheet rows, which were read from FEDAI's own 10th-edition PDF
(updated to 20 Aug 2026) on 2026-11-21, and the rule table in `fedai_rules_cutoff.md`.

## Verdict: **ADOPT WITH FIXES**

0 High, 0 Medium, 5 Low. Every rule, rate and number is correct; nothing testable from c4 is lost. The Lows are
header bookkeeping, one retrieval gap, one continuity dependency on A02, and one optional c4 Low still open.

## 1. Rules and rate assignments against the fact sheet (FEDAI)

| Deal / rule in c9.1 | Line | Fact sheet / FEDAI | Status |
|---|---|---|---|
| Rate = bank's price; in = buy, out = sell; buying = lower ₹ (direct quote) | N008–N014, N020 | F1–F4 | correct |
| Bid = lower, bank buys; ask / offer = higher, bank sells; spread | N023–N025 | F7 | correct |
| Margins set by each bank; FEDAI (and RBI) fix none; given in the sum | N027, N045–N046 | F8 (FEDAI Gen. Guideline 1) | correct |
| TT rates nearest the market (money moves together); bill rates further out (bank pays first / handles documents); interest separate | N028–N034 | F10–F11, FEDAI 2.1(a) | correct |
| Bill selling = TT selling + margin as **exam convention**; follow the question's base | N041–N042a, N049–N049a, cue C | F10 | correct, labelled as convention (card and N042a) |
| Inward remittance → TT buying | N051–N052 | F13, 4.4 | correct |
| Outward remittance (son's living expenses) → TT selling | N053–N054 | F14, 4.1 | correct |
| Export bill bought / discounted / negotiated → bill buying | N055–N056 | F15, 2.1(a) | correct |
| Export bill on collection → TT buying, after Nostro credit | N057–N058 | F16, 2.5(a) | correct |
| Import bill retired, no forward cover → bill selling | N059–N060 | F17, 3.1(a) | correct |
| Booked (forward) contract overrides the card rate | N061, N073–N073a | F26 | correct |
| Export bill crystallised → TT selling; timing = bank's own published policy; exam case gives the day | N062–N065 | F18, 2.1(b) | correct |
| Proceeds after crystallisation → TT buying, or contract rate | N066, N072–N073 | F19, 2.1(c) | correct |
| Forward purchase contract cancelled on / after due date → TT selling | N067 | F22, 6.4(ii)(a) | correct (bank's side stated first) |
| Forward sale contract cancelled on / after due date → TT buying | N067a | F23, 6.4(ii)(b) | correct |
| Cancelled before due date → a forward rate (A06) | N067a | F24, 6.4(ii)(c) | correct ("a rate for that future date… forward rate" is fine at this stage) |
| Import bill under LC crystallised → same as retirement: bill selling or contract rate; no flip | N069–N070, N074, N080 | F21, 3.1(b), 3.3 | correct |
| Importer's advance remittance → TT selling (not bill selling) | N071–N072 | F14, 4.1, trap row | correct |
| Rule-version card "FEDAI Rules, 10th edition (updated to 20 Aug 2026), as at 31 December 2026" | N001 cue | Sources row | correct; re-stamp at the freeze as usual |

## 2. Numbers (recomputed)

| Sum | Result | Spoken | Status |
|---|---|---|---|
| 85.42 × 1.001 | 85.50542 → 85.5054 | N037 "eighty-five point five zero five four two… five zero five four" | ✓ |
| 85.40 × 0.9995 | 85.3573 | N038a | ✓ |
| 85.40 × 0.9985 | 85.2719 | N040 | ✓ |
| 85.50542 × 1.0015 | 85.63367813 → 85.6337 | N042a | ✓ |
| 85.42 × 1.0015 (trap) | 85.54813 → 85.5481 | N042a | ✓ |
| 18,000 × 85.5054 | 15,39,097.20 | N075b "fifteen lakh, thirty-nine thousand, ninety-seven rupees, twenty paise" | ✓ |
| 40,000 × 85.2719 | 34,10,876.00 | N076b "thirty-four lakh, ten thousand, eight hundred seventy-six rupees" | ✓ |
| Multiplier rule "divide the percent by a hundred; add to / take from one" | 0.1 % → 1.001, 0.05 % → 0.9995, 0.15 % → 0.9985 / 1.0015 | N035 | ✓ |
| Board order "two higher, two lower" | 85.6337, 85.5054 above 85.42; 85.3573, 85.2719 below 85.40 | N003, N021, N043 | ✓ |
| Spread "two paise" | 0.02 | N025 | ✓ |
| Contract rate "eighty-five thirty" | 85.30 | N073–N073a, cue 85.30 | ✓ |

## 3. Diff against c4

**Testable content lost: none.** Every c4 rule, rate, number and trap is still spoken (table in §1). Changes in
teaching moves only:
- c4 N044 "which is the bid?" check dropped (it came right after N024 taught it; fine).
- c4 N072 quiz "forward sale contract cancelled on its due date → TT buying" replaced by a late-proceeds quiz (N072).
  The sale-contract rule is still taught (N067a) but is no longer retrieved anywhere: see L2.
- c4 N031 "interest… charged separately, on top" → c9.1 "recovered from the exporter separately" (still F11; now
  says whose interest, correct).

**New in c9.1, not in the fact sheet (all acceptable, none a new fact):**
- N032 "Your customer never sees the middle one; the board shows only the other four" — true for a card-rate board
  (F9 lists the card rates the bank displays; the interbank rate is not a card rate).
- N041 "think of an import bill as an outward payment with extra work on top" — our reason for the exam convention
  (F10 gives no reason). It is presented as the convention's logic, and N042a keeps "follow the question", so no
  claim that FEDAI requires it.
- N067 "he cancels, so those dollars never come" / "the bank undoes its purchase by doing the opposite" — our
  wording of fact-sheet §D; correct.
- N070 side-by-side export vs import crystallisation — restates F18 / F21; correct.

## 4. Cue sheet

F-ids match their lines (N008 F1, N009 F2, N012 F3/F4, N023 F6, N024–N025 F7, N026 F10, N027 F8, N029–N031 F11, N041
F10, N045 F11, N046 F8, N049a F10, N052 F13, N054 F14, N056 F15, N058 F16, N060 F17, N061 F26, N063/N065 F18, N066
F19, N067 F22, N067a F23/F24, N070 F18/F21, N072 F14/F19, N073a F26). Cards match the spoken lines (N041 trap card
"unless the question says otherwise" = N042a; N065 card "FEDAI 2.1(b) · exam: the case gives the day" = spoken). One
header mismatch: L1.

## 5. Continuity

- **Opening**: N001 repeats A00 N169 word for word ("At a forex counter, the rate on the board: is it the bank
  buying, or the bank selling?") and N008–N013 answer it (the bank's side; the father gets the higher, selling rate).
  `greetings.md` row A01 matches N001 and N083. ✓
- **Closing**: N082 asks "What actually happens [in the Nostro] when the money goes out?" A02's
  `script_class_c5_draft.md` N002 answers exactly that, but the **locked** A02 `script_class.md` (c4) N002 still
  opens with the older question ("why does money moving together get the better rate?"): see L3.

## Findings

### High
None.

### Medium
None.

### Low
**L1 · Header lines 10 and 27 · stale ids and hold rule.** Line 10 cites "(3) bill selling on TT selling, not on the
ask (N041–N047a)", but N047 / N047a no longer exist (trimmed in c9). Line 27 says "calculator turns hold 8–10 s",
but c9 set key-press holds of 6 s (N036, N038) and 5 s (N042). Fix: line 10 → "(N041–N042a, recalled N049–N049a)";
line 27 → "key-press holds 5–6 s before the answer; your-turn and rupee sums 12–15 s (N039, N075a, N076a)".

**L2 · N067a / N072 · sale-contract cancellation no longer retrieved.** c4 asked it (c4 N072); c9 replaced that quiz
with late proceeds, so the TT-buying half of 6.4(ii) is taught once and never asked. It is a classic exam pair
(purchase → TT selling, sale → TT buying). Fix (one short add to the map, no new quiz chapter): N079 → "…Step three.
What happens when a deal is undone? And an importer cancels his forward contract on the due date: which rate?"; N080
→ "Flip sides, on the T-T rung: his sale contract is undone at T-T buying. An unpaid import bill is not an undo, so it
doesn't flip. That's the whole lesson." (Hold 5 s stays on N079.)

**L3 · A02 continuity · depends on A02 c5.** A01 c9.1 N082 leads only into A02 c5 draft N002. If A01 is voiced or
published before A02 c5 replaces the locked c4, the two classes do not join. Fix: none in A01; record in A02's queue
that its c5 opening (N002) must lock before A01 is published (CLAUDE.md already lists A02 from c5 as next).

**L4 · N055 · purchase / discount / negotiate (open from review_c4 L4, optional).** "All three mean the bank pays him
now" is right for the rate, but an examiner may ask the difference. Optional: add "Discounting is for a bill payable
later, negotiating for a bill under a letter of credit; the rate is the same." Or leave to A12 and record that.

**L5 · N002 · exam-frequency claim.** "Forex rate sums came up in all seven recent exams we checked" is not in the
fact sheet; it rests on `research/bfm/items_tagged.csv` (7 cycles). It passed c4 unchanged; keep only if the tag file
still shows A1.6/A1.7 rate sums in all seven cycles at the freeze (A02 N005 uses the same "seven recent exams" frame
with "three of the seven"; consistent).
