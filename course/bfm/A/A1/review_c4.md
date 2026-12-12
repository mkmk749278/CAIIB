# Review c4 · A01 "Which side of the counter?" · class edition (content review)

Reviewer: independent agent, fresh context, 2026-12-12. Read: `script_class.md` (c4), `script_class_c3.md` (c3,
locked), fact sheet `research/bfm/facts/A1.6-A1.7_A01.md`, `research/bfm/sources/fedai_rules_cutoff.md`,
`numericals.md`, `listener_A01_c3.md`, `course/spec/lesson_spec.md` ("Plain words for a non-banker", "Heard, not
read"), A00 `script_class.md` (closing question N169, definitions of bill / LC in N024). Ran
`tools/check/fx_merchant_rates.py` (all OK), `tools/voice/plain_check.py` (only long-line hints, which are not a gate
since 2026-12-12; no short-form finding), `tools/voice/template_lines.py` (nothing), `tools/voice/sameness.py
--lesson A01` (0 phrases), `tools/voice/voice_lint.py --fresh` (0 failing; `voice_class.md` already carries c4 text).
Length not judged (owner, 2026-12-12).

## Verdict: **ADOPT WITH FIXES**

No fact, rate, number or trap lost; every new explanation is correct against the fact sheet and FEDAI. One Medium
(spec: the plain-words header line), the rest Low.

## 1. Diff c4 vs c3: anything testable lost?

Nothing testable lost. Every rule, rate-per-deal, number and trap of c3 is still spoken:

| c3 content | c4 location | Status |
|---|---|---|
| Rate = bank's price; in = buy, out = sell; buying = lower (F1–F4) | N008–N014, N020 | kept |
| Bid / ask / spread, 85.40 / 85.42, two paise (F6–F7) | N023–N025 | kept |
| Margins set by the bank, not FEDAI / RBI; given in the sum (F8) | N027, N046–N047 | kept (FEDAI now expanded) |
| Ladder of five, TT near market, bill rates further out, interest separate (F10–F11) | N026, N028–N034 | kept |
| Four sums 85.5054 / 85.3573 / 85.2719 / 85.6337; trap 85.5481; multiplier tip | N035–N043 | kept; margins now spoken (N035) |
| Deals: inward TT buying, outward TT selling, bill bought bill buying, collection TT buying, retirement bill selling, contract overrides (F13–F17, F26) | N051–N061 | kept |
| Crystallisation export = TT selling, bank's own policy; later proceeds TT buying (F18–F19) | N062–N066 | kept ("stated" → "published" policy; consistent with "made transparently available", F18) |
| Forward purchase cancelled TT selling, sale TT buying, before due date forward rate (F22–F24) | N067, N067a | kept, now with exporter / importer examples |
| Import LC crystallisation = same as retirement, no flip (F21) | N069–N070 | kept |
| Mixed check (advance by wire, sale contract cancelled, contract rate 85.30) | N071–N073a | kept |
| Father ₹15,39,097.20; exporter ₹34,10,876.00 before interest | N075a, N076a | kept |
| Map from memory, homework, next-class question | N077–N082 | kept; N082 is a new question |

Teaching moves removed (not facts): c3 N021–N022 (recall "exporter's dollars in: buying or selling?") and c3
N049–N050 (recall "bill selling margin on the ask or on TT selling?"). The first was the listener's "warm-up in the
middle" complaint and its removal is right. The second was the only retrieval of the N041 trap before the deal list;
the trap is still taught (N041–N042, trap card) but is never asked again. See L1.

## 2. New or changed claims against the sources

All correct:
- **N027 FEDAI** = Foreign Exchange Dealers' Association of India, the banks' body that frames forex-dealing rules;
  it does not fix margins (FEDAI General Guideline 1, F8). Correct.
- **N028 Nostro** = the bank's own account abroad. Correct.
- **N031** bill buying = exporter paid now, dollars weeks later; bill selling = importer's documents; interest
  separate (F11, FEDAI 2.1(a)). Correct.
- **N055** purchase / discount / negotiation of an export bill all at bill buying (F15, 2.1(a)). "For our purpose, all
  three mean the bank pays him now" is accurate for the rate question (see L4).
- **N057 on collection**: bank only collects, pays rupees after the Nostro credit, TT buying (F16, 2.5(a)). Correct.
- **N059 retiring** an import bill = the importer pays the bank for it; bill selling without a hedge (F17, 3.1(a)).
  Correct.
- **N061 forward contract** = a rate booked with the bank in advance; the booked (contracted) rate overrides the card
  rate (F26). Correct.
- **N065 crystallisation** = turning an unpaid foreign-currency bill into a rupee debt, at TT selling; timing = the
  bank's own published policy (F18, 2.1(b)). Correct.
- **N067** exporter's contract to sell dollars to the bank = **purchase contract** for the bank; cancelled → bank
  "sells them back" → **TT selling** (F22, FEDAI 6.4(ii)(a)). Correct.
- **N067a** importer's contract to buy dollars = **sale contract** for the bank; cancelled → bank buys back → **TT
  buying** (F23, 6.4(ii)(b)); before the due date → a forward rate (F24, 6.4(ii)(c)). Correct. ("a forward rate"
  for "the appropriate forward TT rate" is acceptable at this stage; A06 does the sums.)
- **N069 letter of credit** = the bank's promise to pay the supplier; same as A00 N024 ("a bank's promise to pay a
  seller"). Acceptable (see L5).
- **N070** import crystallisation = the rate he would have paid on retiring: bill selling or contract rate (F21, 3.1(b)).
  Correct.
- **N073** "the bank had agreed to sell, so undoing it means the bank buys back" (F23). Correct.

Numbers: every spoken figure matches the checker: 85.40 / 85.42; ×1.001 → 85.50542 → 85.5054; ×0.9995 → 85.3573;
×0.9985 → 85.2719; 85.50542 × 1.0015 → 85.6337; trap 85.42 × 1.0015 → 85.5481; 18,000 × 85.5054 = ₹15,39,097.20;
40,000 × 85.2719 = ₹34,10,876.00. N003 "two higher, two lower" matches the board (85.6337, 85.5054 above the market;
85.3573, 85.2719 below). N035's spoken margins match the cue card and the sums.

## 3. Terms before meaning, counts, untaught questions

- Every term is now explained on first use (Nostro, FEDAI, bid / ask / spread, merchant market, TT, bill rates, bill
  bought / discounted / negotiated, on collection, retiring, forward contract, crystallisation, purchase / sale
  contract, letter of credit). One gap: "bill" itself (L2).
- Counts match: "four different dollar rates, two higher, two lower" (N003, N021, N043); "four margins" (N035, four
  given); "five rungs" (N032, N033, N081); "three quick ones" (N016–N019), "Three questions" (N044–N047), "Three more
  counter cases" (N071–N073a); deals One–Five then "above all five" (N051–N061).
- No question tests anything untaught: N072 (forward sale contract cancelled) rests on N067a; N073 (contract rate)
  on N061.
- The listener's c3 points are answered: ladder introduced as a picture (N026) before "rungs"; empty pause after
  the quote replaced by a real question (N023); margins spoken (N035); "same four rates" now points back to N003;
  retirement, on collection, FEDAI, discount / negotiate explained; purchase / sale contract taught from the bank's
  side with a customer example; N082 a fresh question; "Keep the full figure on your calculator" removes the
  five-decimal memory load.

## 4. Exam coverage A1.6–A1.7 (fact-sheet blueprint)

define (direct quote N012; bid / ask / spread N024–N025; TT vs bill N029–N031) · who (bank's side N008; who sets
margins N027, N046) · compare (TT vs bill N045; buying vs selling N010–N012; collection vs purchase N055–N058) ·
exception (contract overrides N061, N073a; import crystallisation no flip N069–N070) · calculate (four rates
N035–N042; rupee amounts N075–N076a) · apply (deal list N051–N074). All covered. Rows not taught (5 rounding, 9 card
display, 12 note spread, 20 dishonour before crystallisation, 25 notes / cards) are assigned elsewhere by the fact
sheet (A12, A16) or are minor; same as c3.

## Findings

### High
None.

### Medium
**M1 · Header · plain-words header line missing.** lesson_spec "Plain words for a non-banker" requires each header
to list 3–5 confusion points (as C07, C07b, C08 and D01–D05 now do), and this c4 is the plain-words pass. Fix: add a
header line, e.g. `* Confusion points: (1) whose side decides the rate, the father's "buying" trap (N005–N019);
(2) TT vs bill rung by timing (N028–N034); (3) bill selling on TT selling, not on the ask (N041–N042); (4) collection
vs bill bought (N055–N058); (5) what flips when a deal goes wrong: crystallisation, contract cancellation, the
import-bill exception (N062–N074).` Check that each point has its picture, example, wrong answer and a second
question (all five already do in the body).

### Low
**L1 · N048/N049 · trap never retrieved.** The c3 recall "bill selling margin on the ask or on TT selling?" is gone,
so the N041 trap is taught once and not asked again. Fix: add it as a fourth quick question at N044–N047 or as one
step of the N077–N080 map ("Bill selling: on the ask, or on T-T selling?").

**L2 · N004 · "bill" not re-explained.** A00 N024 defines a bill ("a written demand for payment"), but a viewer who
lands on this video from search hears "an exporter with a bill" cold. Fix: "an exporter with a bill, his written
demand for payment, for forty thousand dollars."

**L3 · N012 cue · stale hold anchor.** The cue says `H: 3 s after "quote the dollar?"`, but c4 turned that question
into a statement. Fix: drop the hold, or move it (e.g. after "the direct quote from last class").

**L4 · N055 · three words, one meaning.** "All three mean the bank pays him now" is right for the rate, but an
examiner may ask the difference. Optional: "Discounting is used for a bill payable later, negotiating for a bill under
a letter of credit; the rate is the same." (Then N069's LC line becomes a recall.) Leave to A12 if preferred.

**L5 · N069 · LC definition.** Add "against the right documents": "the bank's promise to pay that supplier, once the
right documents arrive". It also explains why the bank sold dollars before the importer paid.

**L6 · greetings.md registry.** `course/bfm/greetings.md` row A01 still holds the c3 greeting ("…is the bank buying,
or selling?"); N001 and the header now say "…the rate on the board: is it the bank buying, or the bank selling?". Fix:
update the A01 row (Module A owns it) so the sameness checks see the live text.

**L7 · N067 / N067a · "on or after" vs "on".** N067 says "on or after its due date", N067a "on its due date". Make
N067a "on or after its due date" too, so the two halves match.
