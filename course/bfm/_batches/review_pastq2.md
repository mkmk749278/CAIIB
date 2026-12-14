# Content review: past-question pass, batch pastq2 (A08, A09, A10, A11, A11b, A12)

Reviewer: independent agent, fresh context, 2026-12-14. Scope: every added or changed spoken line and cue in
`git diff afcd66d 0a6a95c -- course/bfm/A/*/script_class.md research/bfm/facts`, checked against the fact sheets
(A4.1-A4.8_A08, A4.4-A4.10_A09, A4.12_A10 with its A08/A09 pointers, A5.1-A5.5_A11, A5.3_A11b, A5.11-A5.3_A12),
`research/bfm/recalls/bank_mapped.csv` (lesson or lesson2), `lessons_catalog.md`, and the primary texts as recorded
in those sheets (UCP 600 Arts. 1, 3, 5, 6(c), 9, 10(a), 14, 16, 28, 29, 33, 34, 36, 37, 38(d), 39; UCP 500 Art. 8;
URC 522; URR 725 Art. 11; ISP98 3.14, 5.01; FEDAI 10th ed. 2.1(b); CF Directions 2025 ch. XV paras 234–396;
FEM (EIGS) Regulations 2026 regs 3–7, 13, 18, 19).

## Verdict: ADOPT WITH FIXES

**0 High · 10 Medium · 12 Low.**

What was checked and is right:
- **Every number recomputed in Python**, all on an 8-function calculator: A08 6,000 × 12 = 72,000, 4,000 × 11.5 =
  46,000, 118,000, margin 32,000; 90,000 × 15 % = 13,500. A09 200,000 × 1.1 = 220,000; 150,000 × 1.1 = 165,000.
  A10 50,000 × 1.1 = 55,000, 120,000 − 50,000 = 70,000, 77,000 = 110 % of 70,000; 90,000 × 1.1 = 99,000. A11
  4,000 × 2.5 × 85 = ₹8,50,000; 20,000 × 600 = ₹1,20,00,000. A11b 160,000 − 6,500 − 3,500 = 150,000 × 84 =
  ₹1,26,00,000, lower = ₹1.25 cr, 15 % = 18.75, limit 106.25 lakh, 106.25 − 80 = 26.25; 84.30 − 0.10 = 84.20 ×
  160,000 = ₹1,34,72,000, − 108.40 lakh = 26.32 lakh; 75,000 × 82 = 61.50 lakh, − 20 % = 49.20; 54 − 42 = 12;
  50,000 × 84.35 = ₹42,17,500. A12 (84.70 + 0.30) × 0.998 = 84.83, × 200,000 = ₹1,69,66,000; × 7.3 % × 85 ÷ 365 =
  ₹2,88,422.00 exactly, net ₹1,66,77,578; 86 × 1.0025 = 86.215, ₹1,72,43,000, loss ₹2,77,000; × 10.95 % × 30 ÷ 365 =
  ₹1,52,694.00 exactly, total ₹1,73,95,694; 83.40 × 0.999 = 83.3166 → 83.3175 (nearest 0.0025); 85 × 1.0025 × 80,000 =
  ₹68,17,000; 83.00 × 0.9985 = 82.8755 → 82.8750.
- **Calendar**: 2 Sep is a Monday (2019, 2024); 6 Oct 2025 Mon, 26 Oct Sun, 27 Oct Mon, 28 Oct Tue, 31 Oct Fri,
  3 Nov Mon, 4 Nov Tue, 6 Nov Thu, 13 Nov Thu; 6 + 21 = 27 Oct. A10 case and round weekdays are real **2026**
  weekdays (20 Aug Thu, 4 Sep Fri, 4 Aug Tue, 24 Aug Mon, 19 Aug Wed, 7 Sep Mon, 14 Sep Mon, 3 Nov Tue, 5 Nov Thu,
  10 Nov Tue, 12 Oct Mon, 28 Oct Wed). All five-banking-day counts correct (A09 N026a, N075g, N089k; A10 N040m, N060i).
- **Side of the counter**: right in every sum (A11b N058g bank buys at the bid less margin; A11b N071m PCFC unwound
  at T-T selling; A12 N053g / N064c / N064k buying side minus margin, premium added for a usance bill; A12 N042b /
  N053l / N064e crystallisation at the ask plus margin).
- **Facts confirmed**: UCP 600 38(d) (no onward transfer, back to first beneficiary allowed), 39 (assign proceeds),
  10(a) (three must agree), 6(c) (no draft on the applicant; deferred payment has no draft), 3 / UCP 500 Art. 8
  (revocable could be cancelled without notice); URC 522 for D/P and D/A; Art. 9 advising bank (apparent authenticity,
  no duty to pay); Arts. 1, 5, 14(a)/(b), 16(d), 28 (110 %), 29, 33, 34, 36, 37; URR 725 three banking days; ISP98
  3.14 thirty calendar days after reopening, 5.01 three / seven business days. A11: 9 / 12 months, warehouse 9 months
  from sale, ₹10 lakh reduction and closure on declaration, group set-off, one-year self-acting rule, no penalty for
  regulatory delay, 5 working days for non-EDI and services EDFs, IEC for services only for FTP benefits, DTA →
  Commissioner of Customs / SEZ → Development Commissioner, old 9 → 15 → 9 history. A11b: CF 240 / 242 liquidation
  routes, running account not for sub-suppliers (CF 246, 249), 360 days ab initio, domestic rate + penal, usance 365
  from shipment, EBR 180 from shipment with recourse, PCFC at T-T selling, "180 + 180" correctly taught as an old-notes
  trap. A12: FEDAI 2.1(b)(v) externalisation, collection proceeds at T-T buying after the Nostro credit (F24),
  rupee payoff leaves EDPMS open (A11b F15), proceeds after an invoked guarantee by set-off (A12 F25, matches the
  Dec 2025 recall rows 121 / 1186), rounding to 0.0025 only when asked (rows 551 / 1485).
- **"Came up in" cycles**: all present in the lesson's rows (A08 MT700 Jun 2023 / Jul 2024 / Jun 2026; NOT-a-party
  Jul 2024 / Dec 2026; red / green Jun 2023 → Dec 2026. A09 Art. 16 Jul 2024; 21 + 5 + Art. 29 Dec 2026; URR 725
  no-options Dec 2023 / Dec 2026. A10 roles Dec 2025; expiry case Jun 2026; two shipments Dec 2026. A11 IEC Jul 2024;
  21 days Dec 2025; DGFT licence Dec 2023. A11b Jun 2023 / Dec 2023. A12 crystallisation Jul 2024 / Dec 2025;
  guarantee Dec 2025) except the "five-mark" label in A12 N009b (L8).
- **Nothing testable removed**: the only replaced lines are the map prompts (moved to A10 N060l, A11 N083p, A11b
  N071n) and A11b N004 (same content, now dated). No duplicate ids; no "(cue to write" left. New cases use South Bank
  or no bank name; no real bank names.

## Medium

**M1 · A08 N047c · pre-answers the case step N055i–j.** N047c tells the exact case ("split between two mills… pass its
share on to a yarn supplier… The answer is no") about three minutes before N055i asks it, and it also wedges between
N047a and N047b, so "The transfer may cut the amount…" no longer follows the transfer rules it belongs to.
Fix: delete N047c. Put its one missing fact into the case answer:
- N055j → "No. Splitting between two second beneficiaries is allowed because partial shipments are permitted, but a
  second beneficiary can never transfer the credit onward to a third party. Mill A could only give it back to the
  trader, the first beneficiary." (cue: `1 N: two mills ✓ (partial shipments allowed) · onward ✗ · back to the trader ✓ (Art. 38(d))`)

**M2 · A09 N068a · gives away the quick-mix question N074–N075.** N068a ("expiry on a Sunday… would shift to Monday…
strike shuts the bank… cannot be honoured") is the same calendar N074 asks a few minutes later ("Expiry on Sunday,
Monday a holiday… on Tuesday a strike shuts the bank. More days?"). The learner hears the answer before the test.
The recall (rows 1331 2025-06, 1492) is better used as the dated tag on the answer.
Fix: delete N068a. N075 → "No. Tuesday's closure is force majeure, Article thirty-six. A version of this calendar came
up in June twenty twenty-five. So a holiday moves the date; force majeure doesn't." (cue: `1 N: "Art. 36: no extension ✓" · badge "Jun 2025" · 2 S: the calendar; finished parts dim to grey`)

**M3 · A09 N034a · pre-answers round question three (N089f–g).** N034a ends with the same scenario and answer ("Documents
one day after expiry, paid under reserve, and Hamburg refuses? The branch recovers from the exporter"), then N089f asks
it. Fix: N034a → "What if a negotiating bank pays against discrepant documents anyway? It carries the risk if the
issuing bank refuses. So in practice it pays under reserve, or against the exporter's indemnity: if the documents are
refused, the branch takes the money back from the exporter." (cue unchanged).

**M4 · A09 N075d and N089h · the 110 % test is given before the hold.** N075d dictates "two hundred thousand, times, one
point one, equals" in the question line; N089h's cue shows `150000 × 1.1 =` on screen during the hold. The only thing
both questions test is the 110 % rule.
Fix: N075d → "Step two: the insurance policy. The credit is silent on cover. What is the minimum insured amount in U-S
dollars?" (cue: `1 S: "Step 2: minimum cover?" · H: 5 s`). N075e → "U-S-D two hundred and twenty thousand: one hundred
and ten per cent of the C-I-F value. Two hundred thousand, times, one point one, equals. That's Article twenty-eight;
anything below it is a discrepancy." (cue: `1 N: keys "200000 × 1.1 = 220,000" · "110 % of CIF (Art. 28)"`).
N089h cue → `1 S: Q4 card "CIF USD 150,000 · cover silent" · H: 5 s`; N089i cue → `1 N: "150000 × 1.1 = USD 165,000"`.

**M5 · A10 N017b · clashes with the case facts, and the aside breaks N017 → N018.** "Say Mei ships on 1 June" contradicts
Mei's own credit (latest shipment 14 May; she shipped 12 May). And N018 "And Chennai got them on the third, after the
second" now follows a different date set, so "the second" (2 June, from N017) is lost.
Fix: move N017a–c to after N018 (before N019), and N017b → "Say another exporter ships on 1 June under an L-C expiring
on 15 June. Twenty-one days would reach 22 June, yet presenting on 18 June is still refused: the L-C died on 15 June."
(cue: `1 S: a new strip "another exporter": 1 Jun ship · 15 Jun expiry ✗ · 18 Jun present · 22 Jun (21 days)`)

**M6 · A10 N060f–g · round question duplicates A09's round (N089h–i) and A09's case step N075d.** Same rule, same form
(silent / 110 % C-I-F cover, no options) in consecutive lessons, and A10's own case step N040e–f tests it again; the
question also states "asks for insurance at one hundred and ten per cent", so nothing is left to test.
Fix: replace Q3 with the stop-payment point the case is built on (recall rows 489 / 2094 / 2408):
- N060f → "Question three, short case. A Ludhiana importer's goods arrive damaged. The documents complied, and the
  issuing bank has already accepted the usance draft. He asks the bank to stop payment at maturity. Can it, without a
  court order?" (cue: `1 S: Q3 card "documents complied · draft accepted · goods damaged · stop payment?" · H: 6 s`)
- N060g → "No. Once complying documents are taken up, the bank must pay at maturity. Only a court order on established
  fraud can stop it; the goods dispute stays between buyer and seller." (cue: `1 N: "pay at maturity ✓ · only a court stops it"`)
(If the A10 fact sheet's acceptance / maturity row is not explicit, keep the answer to "Only a court order on
established fraud can stop it; banks deal in documents, not goods" and cite [A08-F22].)

**M7 · A11 N072a, N083i · history claim not supported, and contradicted by a recall.** "Older books barred setting off
goods exports against service imports and insisted both bills fall in the same calendar year" has no source in the
fact sheet (F15 states it in a note but the expert review of the old MD C.26 records only the group change of
4 Dec 2020), and the Dec 2023 recall rows 217 / 2495 mark "goods cannot be set off against services" as the
**incorrect** statement, i.e. it was already allowed then. Teach the current rule only.
Fix: N072a → "And the set-off can match goods against services. Our exporter can ask her bank to set off her shirt
receivable against a design-service invoice payable to Hamburg's group company, as long as it falls inside her
nine-month window." (cue: `1 N: set-off arrows "shirt receivable ⇄ design-service payable (group company)" ✓ · "inside the realisation period"`).
N072b → "Watch for NOT-correct statements on set-off: one claiming goods can't be set off against services, or that
group companies are excluded. Both are wrong." N083i → "C is NOT correct. Goods may be set off against services, and
group and associate set-off is allowed, inside the realisation or extended period." (cue `1 N: C ✗ "goods vs services allowed"`).
Also strike "drops the MD's goods-vs-services and same-calendar-year conditions" from F15 unless the old MD C.26 text
is read and confirms it.

**M8 · A11 N079a–i · the branch case answers the quick mix that follows it.** File one (₹8.5 lakh, declaration),
file two (INR invoice, 12 months) and file three (unpaid a year, advance or LC only) are exactly quick-mix questions
N080–N082, asked one minute later.
Fix: move N079a–i to after N083 (before N083a), so the quick mix stays a recall check and the case becomes the
bridge into the past-exam round. N079a "Now a branch case in today's style" still fits there; N083a → "Now seven
past-exam questions, rewritten for the 2026 rules." No other change.

**M9 · A11 N023a–b, N036a–b, N070b–c · each old-rule trap is now said three times in a row.** N023 + N023a + N023b
(exempt list), N036 + N036a + N036b + N037 (21 days → AD policy), N070 + N070b + N070c (5 % / 10 % table) repeat the
same point back-to-back; heard, it sounds padded and the dated recall line gets lost. N023a's cue also names "GR /
PP / SDF" forms the fact sheet does not record.
Fix: delete N023a (fold "samples" into N023b, which stays); delete N036b (N037 already says it); delete N070c and cut
N070b to "Under that table, a regular exporter could write off up to five per cent of last calendar year's realised
exports, status holders ten, the A-D bank ten. Today it's reduction in value, decided by her bank." (cue: old table
greyed → "2026: reduction in value"). N036a stays (it carries the Dec 2025 date).

**M10 · A12 N053g, N053l · case steps state the method before the hold.** N053c promises "where you derive every middle
number yourself", then N053g says "the bank receives dollars, so it buys… plus the thirty paise premium is eighty-five…
times zero point nine nine eight", and N053l says "the bank sells dollars to her. Selling side, eighty-six, plus…".
The side of the counter is what the Dec 2025 recall tests (row 118).
Fix: N053g → "Step one: the bill buying rate and the rupee value." (cue `1 S: "Step 1: buying rate? rupees?" · H: 10 s`);
N053h → "The bank receives dollars, so it buys. Eighty-four point seven zero, plus the thirty paise premium, is
eighty-five. Times zero point nine nine eight: eighty-four point eight three, exactly. Times two hundred thousand:
one crore sixty-nine lakh sixty-six thousand." (cue `1 N: keys "84.70 + 0.30 = 85 × 0.998 = 84.83 × 200000 = 1,69,66,000"`).
N053l → "Step three: the crystallisation rate and her rupee debt." (cue `1 S: "Step 3: crystallisation rate? debt?" · H: 10 s`);
N053m → "The dollars never came, so the bank sells dollars to her: the selling side, eighty-six, plus zero point two
five per cent. Eighty-six, times one point zero zero two five: eighty-six point two one five. Her crystallised debt:
one crore seventy-two lakh forty-three thousand." (cue `1 N: keys "86 × 1.0025 = 86.215 × 200000 = 1,72,43,000"`).

## Low

**L1 · A08 N062h** · Q4 dictates "by entering ninety thousand, times, fifteen, percent" and the cue shows the keys.
Fix: end at "Name the credit type, and the maximum advance in dollars."; keys move to N062i's cue.

**L2 · A08 N062j–k** · Q5 (back-to-back) repeats N054–N055 and sits two lines before N063–N065 "name the L-C". Optional:
swap for the assignment-of-proceeds point (N048a, Art. 39): "A beneficiary's credit is not transferable. Can she still
let her supplier receive part of the money?" → "Yes, by assigning the proceeds, Article thirty-nine: money only, not
the right to ship."

**L3 · A09 N022a, N025a** · repeat N022 / N025 and their cards word for word. Delete both.

**L4 · A09 N026a** · switches to "only Sundays are holidays" two lines after N025 "hers shuts on weekends". Fine as
stated, but open it with "A different branch, a different week:" so the calendar change is heard.

**L5 · A09 N079a cue** · "URR 400 ✗": no such publication (400 was UCP 400); the rows show coaching presenters saying it.
Keep the trap but label it: `trap "URR 400 ✗ (a coaching slip; 400 was UCP) · URR 725 ✓"`.

**L6 · A10 header** · "dates… May–June 2027 (weekdays are real 2027 weekdays)": the new case (N040c–m) and round (N060h–j)
use 2026 weekdays. Add to the Money and dates line: "the pq2 case and round use real 2026 weekdays (year not spoken)."

**L7 · A10 N040m** · "or your branch is precluded from refusing": for a presentation after expiry the preclusion point
is arguable (row 1199: the bank may refuse for expiry). Soften: "State the late presentation in that one notice; a bank
that misses the notice risks being precluded."; and N053b repeats N052–N053a (cut to "The trap: options give a standby
only the next banking day on closure, or a hard limit. I-S-P ninety-eight gives neither.").

**L8 · A12 N009b** · "Five-mark cases… June 2023, December 2023 and June 2025": only July 2024 (row 2162) is labelled five
marks. Fix: "Cases on export bill rates and discounting came up in June 2023, December 2023, July 2024, as five marks,
and June 2025." (badge accordingly).

**L9 · A12 N015c–f** · inserted between N015b (rate ₹85.80) and N016 "Her rupee value?", so N016 follows a different
quote (84.70 / 84.80). Move N015c–f to after N017 (her rupee value answered). N030a repeats N030's card: delete.
N049b pre-answers round Q4 (N064h–i); acceptable, or drop "nothing is crystallised" from N049b.

**L10 · A12 N024a** · the 365-day usance cap is A11b's (F14); fine as a one-line reminder, but add "as last class" so it is
heard as a recall, not new teaching.

**L11 · A11b N063c, N034d** · N063c states the three ceilings two minutes before round Q5 asks them, and N034d already
contrasted 360 / 365. Delete N063c. Also N058h–i (no export → ab initio, domestic rate + penal) and round Q6 repeat
N062–N070 a fourth time; acceptable, but consider replacing Q6 with an EBR-with-recourse statement check (N063b).

**L12 · Map-prompt cues (A10 N060l, A11 N083p, A11b N071n)** · the "First node: …" prompt lost its recall hold (the
H: 4 s went to the quick-mix answer line instead) and the cue starts at "2 M". Fix each: cue `1 M: … · H: 4 s`, and
drop the H: 4 s from A10 N060, A11 N083 and A11b N071 (the round title follows at once). A11 N050a–b also sit between
project exports (N050) and extension (N051); move them to after N079 (EDPMS closing the loop), where "her bank…
closes E-D-P-M-S" belongs.
