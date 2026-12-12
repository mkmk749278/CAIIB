# A00 class edition · content review of c11

Reviewer: independent agent, fresh context, 2026-12-12. Read: `script_class.md` (c11), `script_class_c10.md`,
`review_c10.md`, fact sheet `research/bfm/facts/A1.1-A1.3_A00.md`, `numericals.md`, `map_nodes.md`,
`course/spec/lesson_spec.md`.

## Verdict: ADOPT WITH FIXES

0 High, 2 Medium, 6 Low. Every new or moved claim matches the fact sheet. The interest rate parity sum is right, it runs
in the right direction, and "forward discount", "buys fewer dollars forward" and "more rupees per dollar" agree. FERA is
right. Nothing testable is lost against c10. review_c10 M1 and L1–L4, L6 are handled; L5 stays a freeze note. The two
Mediums are a count that contradicts itself (N130 / N137b) and a new worked number that the lesson's numericals file
and fact sheet do not carry yet.

## 1. New and changed claims

| Line | Claim | Check | OK |
|---|---|---|---|
| N018 | FERA = Foreign Exchange Regulation Act, 1973; "Regulation became management" | F5 (FEMA in force 1 Jun 2000, replacing FERA 1973). FERA 1973 is the right Act (in force 1 Jan 1974) | Yes |
| N020 | currency covers cheques, drafts, TCs, cards, LCs, bills; "currency notes" = notes and coins; LC / bill explained "in a minute" | F1; the promise is kept at N024 | Yes |
| N057 | simple = two centres or two currencies; compound = three or more | F14 | Yes |
| N079a | Saturday not a forex working day; a few individual deals; never in the working-day count | F9 (FEDAI 1.1, 1.3) | Yes |
| N108 | technical = controls, capital-flow limits, the day's balance of buyers and sellers | F17 ("demand and supply position at the time") | Yes (review_c10 L6 fixed) |
| N112a–c | ₹85 spot, ₹ 7 %, $ 4 %, one-year forward ≈ ₹87.45 | see the sum below | Yes |
| N112d | higher-interest currency at a forward discount; the other at a premium | F20 | Yes |
| N112e | higher rate lifts today's rate, forward at a discount; both true | F20, F21, N107 | Yes |
| N134 | "the nineteen ninety-one cut", no hint word | — | Yes |
| N137b–c | Aug 1994, current account convertible, IMF Article VIII; a few items banned / approval / capped; capital limits | F29, F29a | Yes |
| N143a–c | FBIL since July 2018; real deals; random 15-minute slice 11.30–12.30; about 1.30 p.m.; benchmark, not imposed | F32, F33, F35 | Yes |
| N152 | "The market rate moved since yesterday" | — | Yes (grammar, L4) |

### The interest rate parity sum, recomputed

- 85 × 1.07 = 90.95; 90.95 ÷ 1.04 = 87.4519… ≈ ₹87.45. Keys on the IIBF calculator: `85 × 1.07 = ÷ 1.04 =` (12 digits,
  no memory needed). Second method: forward ÷ spot = 1.07 ÷ 1.04 = 1.028846…; 85 × 1.028846 = 87.4519. Both agree.
- Round-trip check at ₹87.45: $1 → ₹85 → ₹90.95 after a year → ÷ 87.4519 = $1.0400, the same as keeping the dollar at
  4 %. The gain is gone, as N112c says.
- "Three percent extra" at a forward of ₹85 (N112b): $1 → ₹90.95 → $1.07 against $1.04 held, so 3 cents per dollar of
  principal, which is 3 % of the starting sum. Correct as spoken.
- Direction: the dealer starts in dollars, changes into rupees, and books today a forward to change rupees back into
  dollars. This is the right leg (review_c10 L4's missing "change in" step is now there). The forward settles above
  spot, so more rupees per dollar. That is a rupee at a forward discount (₹1 buys $0.01143 forward against $0.01176
  today: "fewer dollars forward") and a dollar at a forward premium. The three phrasings agree.

## 2. Diff c11 against c10

| c10 item | c11 place | Lost? |
|---|---|---|
| N153b Saturday card | N079a, inside the count (N048 loses "Saturday never counts", N079a carries it) | No |
| N153c–f parity, premium / discount, reason, "two questions" | N112a–e, now with a worked round trip | No. The guess pause (c10 N153c, H: 4 s) is gone: L1 |
| N153g–h Aug 1994, Article VIII, CAT limits | N137b–c, post seven; N137a notebook adds it | No (count wording: M1) |
| N153i–k FBIL | N143a–c, word for word | No |
| N165 recap of the four cards | N164 "two traps: inflation, and the forward discount"; N165 "F-B-I-L publishes the reference rate" | Saturday and 1994 are no longer in the recap (taught, not lost; L2) |
| N064 "The third of our four things" | "Next comes a question…" | The ordinal signpost for thing three is gone (L3) |

### review_c10 findings

| Finding | c11 | Status |
|---|---|---|
| M1 FERA in full | N018 "the Foreign Exchange Regulation Act of nineteen seventy-three. Regulation became management." | Done |
| L1 exam-cards meta-talk | segment removed | Done (moot) |
| L2 spot in the mixed round | Friday tom kept | Accepted (optional in c10) |
| L3 Saturday wording | N079a "in your count of working days, it never appears" | Done |
| L4 parity reason's change-in step | N112b starts from dollars | Done |
| L5 FEDAI 1.4 reference point | fact sheet row 13 still "known at least 3 working days before (1.4)" | Freeze note, as allowed |
| L6 buyers vs sellers | N108 | Done |

## 3. Counts, terms, bridges, mixed round

- **Counts.** "four things" (N014): first N015, second N033, last N094; third no longer named (L3). "Six players",
  "five reasons", "four words" (N068), "two more" (N089), "five questions" (N154, Q1–Q5) and "five branches" (N160,
  N168) all match. "Seven posts" (N130) matches seven posts spoken and N137a's seven notebook items, but N137b says
  post seven comes "a year after the road ends" (M1).
- **Terms before meaning.** Forward rate (N075) comes before N112a, which points back to it. Forward discount is defined
  where first used (N112d). Forward premium is defined only as "the other side": acceptable. IMF, FBIL and FERA are
  expanded. LC and bill are promised at N020 and defined at N024.
- **Bridges.** N079a "Why not Saturday?" follows the count; N112a "Interest rates do one more thing" picks up N107;
  N137b follows post six; N143a "So is there no official rate at all?" follows N143 and N136 ("R-B-I sets no official
  rate"), and N143c keeps the reference rate apart from an official one. N117 after N112e: "Let's put the see-saw to
  work" returns from the forward aside to the see-saw without a turn word (L5).
- **Mixed round vs teaching.** Q1 pocket two (N024); Q2 Friday tom → Monday (N071, N079a); Q3 LERMS 1992 (N136);
  Q4 speculative (N109); Q5 forward discount and today's lift (N112d–e). All consistent with what was taught.

## Findings

### Medium

- **M1 · N130 / N137b: "the road to a market rate, in seven posts" and then "Post seven, a year after the road ends".**
  Heard aloud, the second line says the road had six posts, and it puts the convertibility post after the end of the
  road whose last post (1993) is the exam answer at N140. A listener can come away thinking the market rate started
  with the last post, 1994.
  **Fix (N130):** "Now India's road to a market rate, in six posts, and one more just after." **N137b:** "And one post
  after the road, post seven. In August nineteen ninety-four, the rupee became convertible on the current account. …"
  Keep N137a's seven items. (Or keep "seven posts" in N130 and change N137b to "Post seven, one year on. In August…",
  dropping "a year after the road ends".)

- **M2 · N112a–c: a new worked number (₹85, 7 % / 4 %, ≈ ₹87.45) that the lesson files do not carry.** `numericals.md`
  says A00 has no numericals and sends interest rate parity to A05, and fact sheet row 20 is "(idea) … Numbers taught
  in A05". The header says nothing is taught that is not on the sheet, and the hard lines want every numerical solved
  twice and checked.
  **Fix:** add fact sheet row 20a: "Illustration: forward = spot × (1 + home rate) ÷ (1 + foreign rate) for one year;
  85 × 1.07 ÷ 1.04 = 87.4519 ≈ 87.45; round trip $1 → ₹85 → ₹90.95 → $1.0400 (concept; formula and sums in A05)". Add
  a short entry to `numericals.md` ("A00 N112a–c: one illustrative parity round trip, solved two ways, keys
  `85 × 1.07 = ÷ 1.04 =`; the method is A05's"), and tag the N112c cue "(illustration)" as N112a's is. Also check that
  A05's first parity example does not clash with these figures.

### Low

- **L1 · N112e: the question gets no thinking time.** c10's parity block opened with a guess (N153c, H: 4 s); c11
  asks "stronger, or weaker?" and answers in the same line. **Fix:** end N112e's question line with a hold, by splitting:
  N112e "So does a higher rupee interest rate make the rupee stronger, or weaker? Think before I answer." (cue
  `H: 3 s`) / N112f "It depends on the question. Today's rate: stronger… Both are true."
- **L2 · N165: the recap no longer mentions 1994 or Saturday** (c10's N165 listed the cards). **Fix (N165):** "The
  market, since March nineteen ninety-three, and convertible on the current account since ninety-four. R-B-I steadies,
  it doesn't fix. F-B-I-L publishes the reference rate. That's the whole map." Saturday can stay out of the recap:
  N163 carries the working-day rule.
- **L3 · N064: thing three is no longer named as the third.** N015, N033 and N094 count first, second, last. **Fix:**
  "So far we have what foreign exchange is, its price, and where it's traded. The third thing is a question every
  exporter asks: when does the money actually move?"
- **L4 · N152: "The market rate moved since yesterday".** **Fix:** "The market rate has moved since yesterday, sir."
- **L5 · N117: the return from the forward aside to the see-saw.** **Fix:** "Back to today's rate and the see-saw. Which
  of these strengthens the rupee? …"
- **L6 · N112d: "The sums come in the class on forward rates" right after a sum.** **Fix:** "The full method and the
  sums come in the class on forward rates."

## What not to change

The round trip (N112a–c) is the clearest parity reason the lesson has had, and it runs the right way. Keep Saturday
inside the count (N079a), FBIL after RBI's role (N143a–c), FERA in full, and the N108 wording.
