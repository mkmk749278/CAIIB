# Batch 1 content review: A03 A04 A05 A06 A08 (listener-flow edits)

Reviewer: independent content review agent, 2026-12-12. Scope: only the lines changed against the last locked copy
(diffs `diff_A0x.txt`), checked against the fact sheets and the surrounding sums. Every number in a changed or new
line was recomputed in Python (all match: A03 85.5315 / 85.4716 / 85.7227 / 85.8513 / ₹21,36,790 / ₹17,14,454;
A04 1.1682 / 1.1680, 92.8760 / 92.9405, 108.2840 / 108.3949, 57.2193 / 57.2709, 108.6649, ₹11,45,418;
A05 85.96 / 86.01, 86.0232, 1.98 %, 0.4 % → 83.8340, 3m bid 86.14, 85.8311 × 20,000 = ₹17,16,622, homework 1m
85.36 / 85.42; A06 86.5037, ₹45,370, ₹41,000, 0.35 × 1,00,000 = ₹35,000, 85.82 + 0.20 = 86.02 × 1.0012 = 86.1232).
Lone and paired dashes in the new lines go through `say_it_right.dashes()` as a colon / commas, which reads correctly.
`template_lines.py` and `sameness.py --lesson` list nothing new (A06's one hit, "October twenty twenty six", is old).

## Verdicts

| Lesson | Verdict | High | Medium | Low |
|---|---|---|---|---|
| A03 | ADOPT WITH FIXES | 0 | 1 | 3 |
| A04 | ADOPT WITH FIXES | 0 | 0 | 3 |
| A05 | ADOPT | 0 | 0 | 2 |
| A06 | ADOPT WITH FIXES | 0 | 0 | 2 |
| A08 | ADOPT | 0 | 0 | 1 |

No fact, rate or rule was changed wrongly; no new line gives away the answer of a quiz that follows. Removed recall
questions are all still taught elsewhere (checked below).

## A03

1. **Medium · N050 (stale callback).** N003 no longer asks for guesses ("Just guess for now" was removed; it now says
   "Later in this class, we'll run through eight… deals"), but N050 still says "How did your guesses from the start
   do?". A first-time listener made no guesses. Fix N050:
   `N050 · How many did you call before I said them? If you got six or more, well done.`
2. **Low · N036 cue.** The line is now a statement, but the cue keeps "H: 3 s" (made for the removed "bid or ask?"
   question). Keep a 1–2 s beat for the chapter title or drop the hold: `… the quiz board returns · H: 1 s`.
3. **Low · N052c cue.** The line now asks "Which rate…", while the cue shows the sum 1 boxes with "(TT selling
   85.7227)" singled out. Show all four boxes equally so the screen does not answer the "which rate" part:
   `> 1 S: card "returned bill USD 20,000"; all four sum 1 answer boxes on screen, none highlighted · H: 15 s`.
4. **Low · N030.** The new wording names the base and the margin ("bid eighty-five point six zero, bill buying margin
   point one five percent"), so "Rate first" is now only keying, and N040's later "export bill bought at sight?"
   is answered twice before it is asked (N031 already did this in c4, so not a new break). Acceptable for a
   "quickly" sum; if the author wants the learner to pick the rate, say only "on sum one's quote: eighty-five point
   six zero, eighty-five point six two. Which rate, then rupees? Pause."

Removed and still taught: the N011 warm-up (× 1.0012) is N009–N010 just before; the N036 "bid or ask for bill
buying" recall is N013–N015 and the close N054–N055; N052's "returned bill → TT selling" recall is now asked in
N052c and answered in N052d; dropping "A-one point seven" from N057 loses nothing testable.

## A04

1. **Low · N009b.** The new explanation is correct (bank buys USD: gives ₹100, wants the most dollars, 1.1682; sells
   USD: gives the fewest, 1.1680; F12), but it drops "Here the rupee is the base", which tied the line to N010 (bid =
   bank buys the base). Suggest: `N009b · Careful. Here the rupee is the base: the price is in dollars for a hundred
   rupees. When the bank buys dollars, it wants the most dollars for its hundred rupees, the higher figure, one point
   one six eight two. When it sells dollars, it gives the fewest, the lower figure. So an indirect quote reads "buy
   high, sell low."`
2. **Low · N036 cue.** Statement now ("Longer chains next."), hold "H: 3 s" left from the removed question: reduce to
   1 s or drop. Same note for the chapter rhythm: chapter 3 still has its own checks (N040c, N041, N042b–N042d), so
   nothing lost.
3. **Low · id N040f.** It sits between N040 and N040a, out of letter order. Harmless if the tools keep file order;
   rename to N040_0 style only if any tool sorts by id (none seen).

Removed and still taught: "bid times bid" recall (N036–N037) is N017, N021 ("Bid goes with bid") and map N048.
N041 and N046a now speak the rate they use (108.6649; 57.2193 / 57.2709): not a give-away, the question is the
division / the side, and both sides are given. "As we did in our last class" (N045) is right: A03 is the previous
class in course order v4.

## A05

1. **Low · N025 cue.** Hold "H: 5 s" after the ask; the header says press-along holds are 6–12 s. Use `H: 6 s`.
2. **Low · N031c / N031d.** Fine. Note only: N031c now holds 6 s after "times two, equals" and N031d says "Point four
   percent" at once, correct (2.4 ÷ 12 × 2 = 0.4; 83.50 × 1.004 = 83.8340).

Removed and still taught: old N035 ("0.36 / 0.39: add or take away?") and N036's "Add ✓" are covered by N023,
N025, N033–N034 and map N062–N063. N045 now speaks both bids (2m 85.96, 3m 86.14 = 85.60 + 0.54): the learner must
still choose the date, and N047's trap (86.0711 = 86.14 × 0.9992) still works. N052 now speaks USD 20,000, which
N057 uses: consistent. N066 homework now gives spot: answer (first date, 85.62 − 0.20 = 85.42) matches A06 N002.

## A06

1. **Low · header line 12.** The goodbye in the header still reads "Go easy tonight, and we'll pick up the next one
   together", while N067 and `greetings.md` now say "Well done on the sums today; we'll pick up the next one
   together." Update the header to match.
2. **Low · N052 cue.** Statement now ("Last case: the customer goes quiet."), hold "H: 3 s" from the removed
   question: reduce to 1 s or drop.

Removed and still taught: N040–N041 recall ("swap cost + interest on the outlay") is N028–N034, N039 and map N062;
N052–N053 recall ("rollover on maturity") is N042, N044 and map N063. N013 "our point one two percent margin"
matches the data card (TT selling +0.12 %). N032 now speaks ₹35,000 (0.35 × 1,00,000), which N033 uses: correct.
N042c "one-month premium of point two zero" is right (1m points 0.18 / 0.20, small then big, ask side).

## A08

1. **Low · N030 order.** "…That's the reimbursing bank. More next class. That's the whole cast of banks." reads as
   two endings. Suggest: `N030 · Sometimes a third bank pays the nominated bank, for the issuing bank. That's the
   reimbursing bank; more on it next class. And that's the whole cast of banks.`

Checked and correct: ICC = International Chamber of Commerce (N012); ISP98 = International Standby Practices
(N050a; F18); "negotiates, buys her documents early" (N027) matches F4 and N029, and does not give away N042 (that
question comes much later and asks the name, which N027 does not stress). N059 "Third, disputes over bad goods"
matches the risk card's row 3. Removed N018 recall ("goods or documents?") is still taught in N016–N017 and N061a.
Map holds 4 → 6 s are within the header's range.
