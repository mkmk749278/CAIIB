# Content review: past-question pass, batch pastq3 (A13, A14, A15, A15b, A16, A16b)

Reviewer: independent agent, fresh context, 2026-12-14. Scope: every added or changed spoken line and cue in
`git diff 4219f45 HEAD -- course/bfm/A/{A13,A14,A15,A15b,A16,A16b}/script_class.md`, read against the full scripts,
the fact sheets (A4.6-A5.10_A13, A5.2-A5.4-A5.6_A14, A7.1-A7.5_A15, A7.6-A8.1_A15b, A2.1-A2.6_A16, A2.2-A2.7-A2.9_A16b)
and `research/bfm/recalls/bank_mapped.csv` (lesson or lesson2).

## Verdict: ADOPT WITH FIXES

**0 High · 11 Medium · 11 Low.**

The facts in the new lines are almost all right. The main fault, as in pastq2, is placement: in five of the six
lessons the inserted trap lines, past-exam tags or the new branch case answer a quiz, quick mix or past-exam round
question that follows a few minutes later. Two factual-wording faults need fixing (A15b supplier's credit, A16b cash
per journey), and one exam rule was lost from a cue (A14 DDA two-year track record).

What was checked and is right:
- **Every number recomputed in Python**, all on the 8-function calculator. A13: 84.55 × 1.0015 × 1.002 = 84.84618
  → 84.8462, × 40,000 = ₹33,93,848 (adding margins would give 84.8459, so the trap is real); 7.70 > 4.50 + 3.00 =
  7.50 ✗, 9.05 < 6.80 + 2.50 = 9.30 ✓; 4.85 + 3.00 = 7.85 %; 45 m ≤ 50 m. A14: (2.4 + 3.1 + 3.8) ÷ 3 = 3.1 cr ✓;
  5 − 4 = 1; 5 − 3 = 2. A15: 3,600 ÷ 2,50,000 = 1.44 %; 2,400 × 25 % = 600; 1,200 × 25 % × 25 % = 75; total ₹675 cr;
  8,000 ÷ 2,50,000 = 3.2 %, home country nil; 2,400 ÷ 1,50,000 = 1.6 %, × 5 % = ₹120 cr; 60,000 × 95 % = 57,000.
  A15b: 40 × 85 % = ₹34 cr; 40 × 75 % = ₹30 cr; 15,00,00,000 ÷ 100 × 0.12 = ₹1,80,000; 12 × 2 ÷ 3 = 8; (3 − 0.3) × 2 ÷ 3
  = 1.8, bank 0.9; 8 × 75 % = 6; Report of Default 20 Sep (one month from 20 Aug recall) before 10 Oct (four months
  from 10 Jun). A16: 2,50,000 − 1,80,000 = 70,000; 4 × 2,50,000 = 10,00,000; 10,000 × 84.50 = ₹8,45,000 (sell side ✓);
  16,90,000 − 10,00,000 = 6,90,000 × 20 % = ₹1,38,000 (aggregate threshold, as F53(c)); 4,00,000 × 2 % = ₹8,000;
  3 × 2,50,000 = 7,50,000; 2,50,000 − 1,90,000 = 60,000. A16b: 34,00,000 ÷ 85 = 40,000; 85,000 + 40,000 + 70,000 +
  6,500 = 2,01,500, left 48,500; 2,900 + 450 − 2,000 = 1,350; 2,750 + 650 − 2,000 = 1,400.
- **Side of the counter**: A13 import bills from the selling side ✓; A16 N053b / N061c outward remittance at the bank's
  selling rate ✓.
- **Facts confirmed against the sheets**: A13 F18 shipyard 3-year exception, F16 USD 150 m sector wording, F20 Form TC
  by the 10th, suppliers' credit > 180 days, FCY → FCY / INR free, INR → FCY ✗, LoU / LoC ✗, F23 FEDAI 5.4(iii),
  F24 non-EDI 5 working days and services only for non-individual importers > ₹10 lakh. A14 F11 Kalyanasundaram 1988,
  F24 old 10 % / 5 % superseded and ₹10 lakh declaration, F30 EEFC (any resident, 100 %, non-interest-bearing, no
  credit, convert by end of next month, ECGC rupee claims not eligible), F32 DDA (3 years, average ₹3 cr over three
  licensing years, 5 in all, USD current, CRR / SLR, EEFC only). A15 F2 transport / shipping risk to the marine
  insurer by Incoterm, F18 diversion outside India = political, F10 country risk inside credit risk, F11 domestic +
  overseas branches, F13 grades, 1 % net funded, < 180 days at 25 % of the requirement, India nil, F25 ECGC extras,
  F28 SCR terms, F29 SEP terms, F35 IT-Enabled Services Policy. A15b F4 / F13 old "export performance guarantee" →
  surety cover, F41 expenses first then pro rata, F44 BC-NEIA 85 % to a government entity, F53 IDEAS 75 % India
  sourcing, F7 12 paise on the highest outstanding, F8 IN-PS 75 % with a whole-turnover policy, F34 Report of Default,
  F49 deposits ≥ 12 months, F50 EDF vs EMF, F52 marketing advisory, F59 ECGC vs EXIM Bank ministries. A16 F1 contingent
  liabilities, F8 full Schedule I, F12 extra bars, F16 residents only, F17 proprietor one jar, F29 clubbing, F35 rupee
  gift to NRO, F36 medical on estimate (none needed up to USD 250,000) and emigration limits, F38 attendant, F40
  relative list, F45 / F48 / F50 / F52 TCS rates, no double collection, no-PAN rate. A16b F13 / F16 / F21 ODI, F35–F38
  daily R010 return on CIMS, monthly R089 ended Sep 2024, AD-II / FFMC direct from 1 Jan 2026, F51 notes limits and
  Haj, F54–F57 180 days, keep USD 2,000, coins unlimited, rupee cash up to USD 1,000 when selling back.
- **"Came up in" cycles**: every dated claim matches the lesson's rows. A13 Jun 2026 (rows 64, 1084, 1130), Dec 2023
  (1708, 205, 207), Jul 2024 five-mark case (2178), Dec 2025 ×2 bill of entry (1197, 2491). A14 Dec 2023 (216, 222…),
  Dec 2024 (515, 525, 2443), Jun 2025 (1281–1283), Dec 2026 (16, 285, 329…). A15 Dec 2025 / Jun 2026 shipping (1218,
  1077), Dec 2024 Greece (1362, 2466), Jul 2024 all three shifts (2376). A15b Jun 2026 four to five EXIM questions (960,
  1177), Dec 2026 (615), Jul 2024 who governs ECGC (507), Jul 2024 EVDLP (1543, 1652, 2199), Jun 2026 EMF (1150). A16
  Dec 2023 proprietor (241, 2527), Dec 2023 attendant (244, 2530), Dec 2025 USD 315,000 (126, 1191, 1261), Jun 2025 /
  Dec 2026 TCS (1284, 1332; 2, 43…). A16b Jul 2024 shares / no credit (2264, 2265), Jul 2024 XBRL (1535, 1644, 2105,
  2191), Dec 2024 Iraq / Haj (514, 1344, 1340), Jul 2024 Russia (2146, 2181), Jun 2026 180 days (60, 1076). Each lesson
  has three or four dated lines: within the limit.
- **Known decisions**: A16b XBRL as an old answer and "today daily on CIMS" is supported by F35 / F38 (R010 on CIMS,
  R089 monthly return discontinued from reporting month Sep 2024). A15b's Export Vendor Development Lending Programme
  line is framed as a name from the recalls only: acceptable (L9). A15b supplier's credit: see M7.
- **Nothing testable lost** except M3. No duplicate ids, no "(cue to write", map prompts moved with their H: 4 s
  (A14 N076l, A15 N077n, A15b N078, A16b N082l); A13's map prompt N074 untouched. South Bank or no bank name
  throughout; "Bank X / Y / Z" and "a Tokyo bank" are generic.

## Medium

### A13

**M1 · A13 N057a–k (case) and N070j–m (round Q5, Q6) · the case answers the quiz N058–N059, and the round repeats
both.** The case's check one (sheets, 150-day cycle → 150 days) and check four (Letter of Comfort ✗) come one line
before N058 "Raw material, a ninety-day operating cycle. The longest trade credit?" and N058a "May the bank issue a
letter of comfort?". Round Q5 (210-day cycle → 210 days) then asks the same rule a third time, and Q6 (benchmark +
300) repeats case check three.
Fix: move N057a–k to after N070 (before N070a); N057a → "Before the round, a branch case: trade credit ran as a
five-mark case in July twenty twenty-four. Four checks." Replace Q5 and Q6 with the two points the case does not test:
- N070j → "Five, short scenario. A shipbuilder imports steel plates, a non-capital good, on supplier's credit. The
  longest trade credit from the date of shipment?" (cue `1 S: Q5 card "shipbuilder · steel plates (non-capital)" · H: 6 s`);
  N070k → "Up to three years. Shipyards and shipbuilders are the one exception to a year or the operating cycle."
  (cue `1 N: "shipbuilder: non-capital up to 3 years ✓"`).
- N070l → "Six, no options. An airline imports engines worth one hundred and twenty million dollars on trade credit.
  Within the automatic route?" (cue `1 S: Q6 card "airline · USD 120 m" · H: 5 s`); N070m → "Yes. Oil and gas refining
  and marketing, airline and shipping companies may go up to one hundred and fifty million dollars per import
  transaction; others fifty." (cue `1 N: "≤ USD 150 m for airlines ✓"`).

### A14

**M2 · A14 N066b, N068e, round Q2–Q3 (N076d–g) · give-aways and a duplicate.** N066b says exactly what round Q3 asks
("pair who can open it with the hundred per cent rule, and slip in savings interest as the false one"). N068e lists the
case's traps ("interest-bearing… how many more accounts… yearly turnovers in place of the average") two minutes before
the case asks them. Round Q2 (holds 3 DDAs, how many more?) is the same form as case step 2 (holds 4, how many more?).
Fix: delete N066b. N068e → "Diamond Dollar Account questions came up in June twenty twenty-five and again and again in
December twenty twenty-six." (cue: badges only). Replace Q2:
N076d → "Two, no options. An exporter's foreign currency account is with a bank in GIFT City, an I-F-S-C. Unused export
money must be used or brought home within how long?" (cue `1 S: Q2 card "exporter's FCA in an IFSC: repatriate by?" · H: 5 s`);
N076e → "Three months. With a bank elsewhere abroad, by the end of the next month." (cue `1 N: "IFSC: 3 months ✓ · elsewhere: end of next month"`) [F31].

**M3 · A14 N068b and its cue · the exam rule for the two-year figure was dropped.** The old N068 cue said "2 years still
printed in CF para 338 and older books: if only 2 is offered, pick it" (F32: re-check at the freeze). The new trap card
marks "2-year track record ✗" outright, and recall row 1480 gives "at least 2 years" as an answer. A learner told
"two years is wrong" will miss that question.
Fix: N068b second sentence → "And the date trap: older books say a two-year track record; the foreign-exchange rules
made it three years in April twenty twenty-five. Answer three; if the options offer only two, that question was set on
the old rule, so pick two." Cue → `trap card "2-year track record: old (FEMA text 3 years since 29 Apr 2025) · only 2 offered → pick it" · underline "average"` [F32].

### A15

**M4 · A15 N014b–e and N016a–b · answer round Q1–Q3 word for word.** N014c states Q1's false statement ("a statement
claiming it is always solely the importer's responsibility is false"); N014d tells Q2's scenario and answer (war,
diversion, damage → shipping risk); N016a–b give Q3's answer (confirmed LC shields buyer, issuing-bank, country risk;
exchange risk stays).
Fix: N014c → "Who bears shipping risk? Whoever carries the risk of loss under the agreed Incoterm." (drop the
statement clause; cue: underline "agreed Incoterm" only). Delete N016a–b (Q3's answer N077g teaches it in full).
Turn Q2 to the other half of N014d so it tests, not repeats:
N077d → "Two, a scenario. War closes a sea lane. The ship diverts outside India, and the exporter pays extra freight he
cannot recover from the buyer. Which risk, and who covers it?" (cue `1 N: "Q2 · diversion · extra freight" · H: 6 s`);
N077e → "Political risk, under E-C-G-C's policy. Damage or delay to the cargo itself would be shipping risk, for the
marine insurer." (cue `1 N: "extra freight → political (ECGC) ✓ · cargo damage → marine insurer"`) [F18].

**M5 · A15 N047e · case step one has no hold.** N047e asks "which figure… and what percentage of total assets is it?"
and N047f answers at once; the cue has no H. It is the core of the case (strip out the non-funded exposure).
Fix: cue `1 B: write "India: net funded ₹8,000 cr" · 2 N: "Step 1: which figure? what %?" · H: 10 s`.

### A15b

**M6 · A15b N070b · gives away round Q2 and Q3.** "A NOT question that slips in export credit insurance or a six-month
deposit as the odd one out" is precisely Q2's false statement (insurance) and Q3's answer (six-month deposits).
Fix: delete N070b.

**M7 · A15b N065b–c and round Q4 (N077h–i) · supplier's-credit wording clashes with the recall answer.** Recall row 1209
(Dec 2025): "Under EXIM Bank's Supplier Credit scheme, to whom is credit primarily extended?" → **overseas buyer**. The
lesson says "the borrower… the Indian supplier in supplier's credit" and Q4 asks "who is being financed?" with the
answer "the Indian exporter". A learner trained on Q4 picks the exporter and loses the mark. No fact-sheet row covers
supplier's credit for exports; keep it as the concept and say both halves.
Fix: N065b → "In buyer's credit, EXIM Bank lends to the overseas buyer, and our exporter is paid in cash. In supplier's
credit, the Indian exporter, the supplier, extends the credit himself: the overseas buyer gets time to pay, and the
exporter may then raise finance from his bank or EXIM Bank against that deferred receivable." N065c → "So the credit
goes to the overseas buyer either way. What changes is who extends it: a bank in buyer's credit, the supplier in
supplier's credit." (cue `card "credit to: overseas buyer (both) · extended by: bank (buyer's credit) · supplier (supplier's credit)"`).
N077h → "Four, spot the parties. An Indian pump maker gives a Kenyan buyer two years to pay, on supplier's credit. To
whom is the credit extended, and by whom?" N077i → "To the Kenyan buyer, by the Indian supplier. In buyer's credit, a
bank lends to the buyer instead. A question like this came up in December twenty twenty-five." (cue `1 N: "to: Kenyan buyer · by: Indian supplier ✓" · badge "Dec 2025"`).

### A16

**M8 · A16 N024c, N028b, N032c, N043b · four inserts answer four of the six round questions.** N024c = Q1 (NRI from
NRE, no LRS); N028b "NOT-correct questions love swapping N-R-O for N-R-E" = Q2; N032c = Q4 (emigration, never for
points); N043b (club jars, minors count) = Q5.
Fix: delete N024c, N032c and N043b (each round answer already carries the rule and its source row; N024 already has
the guardian line). N028b → "Relative here means the Companies Act list: spouse, parents, children, son's wife,
daughter's husband, brothers and sisters, and H-U-F members." (cue: drop the "NRE ✗ · NRO ✓" trap card; N028a's card
already shows NRO). Put the date on Q2's answer: N065e → "Three. It goes to the N-R-O account. December twenty
twenty-three asked exactly this." (only if a dated line is removed elsewhere, to stay at four).

**M9 · A16 N061a–g · the case answers the quiz that follows it.** Step three ("loan-funded tuition: nil") comes
one line before N062 "T-C-S on fees paid from a bank education loan?".
Fix: move N061a–g to after N065 (before N065a); N065a → "Now the past-exam round: six, in mixed forms." No other change.

### A16b

**M10 · A16b N078g–h · the cash rule is applied to one part instead of the whole journey.** "Six hundred times
eighty-five is fifty-one thousand… fifty thousand or more, so no cash" implies a smaller part (say USD 500, ₹42,500)
could be paid in cash. F52: ₹50,000 and above "for a single drawal or several drawals for one journey" must be
non-cash, and splitting into cash bits below ₹50,000 is the structuring auditors check.
Fix: N078g → "Step two. Of the six thousand five hundred for Baghdad, how much can you give in notes? And can he pay you
in cash for any part of it?" N078h → "Iraq allows five thousand in notes, so one thousand five hundred goes on a forex
card or traveller's cheques. The whole trip's forex is six thousand five hundred times eighty-five, five lakh fifty-two
thousand five hundred rupees: fifty thousand or more for one journey, so no cash at all, not even for a part. A cheque,
transfer, draft or his own card." (cue keys `"6500 × 85 = 552500"` · `"≥ ₹50,000 per journey → no cash, no splitting ✓"`) [F52].

**M11 · A16b round and case · the round re-asks what the inserts and the case just answered.** Q1 (notes + TCs − 2,000)
is case step 3 with new numbers; Q3's Moscow bait is stated in N063a ("A Russia question may name Moscow and offer three
thousand dollars as the bait. The answer is the full amount"); Q2's first two statements are N027b's "Capital, and no".
The case's Iraq step also answers quick-mix N081 "Notes for a trip to Libya?" one minute later.
Fix: move N078a–k to after N082 (before N082a). N063a → "These limits are asked often: Iraq, Libya and Haj in December
twenty twenty-four, Russia in July twenty twenty-four." N027b → "July twenty twenty-four asked both: is buying a
foreign company's shares capital account, and can a bank lend for it?" (keep the answers on N027's card and in Q2).
Replace Q1 with the loan recall (rows 127 Dec 2025; 1529, 1638, 2185 Jul 2024):
N082b → "One, a direct fact. A resident lends his N-R-I sister five lakh rupees under L-R-S. What interest may he
charge, and what is the shortest maturity?" (cue `1 N: "Q1 · rupee loan to NRI relative: interest? maturity?" · H: 5 s`);
N082c → "None: it must be interest-free, for at least one year, paid into her N-R-O account." (cue `1 N: "interest-free · minimum 1 year · NRO ✓"`) [F27].

## Low

**L1 · A13 N034b–c** · N034b's "adding the two margins together" repeats N030 two minutes earlier, and N034c repeats
N028 ("Keep the full figure… multiply"). Delete N034c; N034b → "With no options to eliminate, the trap that costs
marks is starting from the lower buying rate instead of the higher selling rate."

**L2 · Years and dates as digits in spoken lines** (the voice should hear words; A15b, A16, A16b already write them
out): A13 N034a, N052c, N057a, N062a; A14 N024b, N059, N060c ("1 October 2026"), N068b, N068e, N076b ("of 1988"),
N076j; A15 N014e, N023a, N056c. Write each as "June twenty twenty-six", "nineteen eighty-eight", etc.

**L3 · A14 N072a** · missing comma: "…two new Diamond Dollar Accounts with your bank, one of them as an interest-bearing
dollar deposit…".

**L4 · A14 N060 → N060b → N060c** · N060b ("Those old limits still turn up in multi-statement questions…") adds nothing
the learner can use; fold it into N060c: "They were superseded on 1 October… Today, the bank may allow a reduction
for good reasons, under its policy; the old percentages now appear only as wrong statements."

**L5 · A15 N077l–m (Q6)** · ECGC pays claims in rupees (A15b F39). "How many dollars does E-C-G-C pay?" → "How much does
E-C-G-C pay, in dollar terms?"

**L6 · A15 N058c** · now speaks the Exchange Fluctuation Risk Cover trap that c4 kept cue-only; fine, but N058a's cue 2
shows the same card. Drop N058a cue 2 so the card is not drawn twice.

**L7 · A15 round Q4 (N077h–i)** · same form as case steps 1–2 a few minutes earlier (1 % test, then grade %); acceptable
as a recall, but a C2 or D grade would separate it from the case's C1. Optional.

**L8 · A15b N068e and round Q1 (N077b–c)** · N068e asks and answers the EMF question; Q1 asks it again. Delete N068e
and put the date on Q1's answer: N077c → "EXIM Bank: June twenty twenty-six asked exactly this. And it is not the same as
the Export Development Fund in EXIM Bank's Act." Also N009's cue still says "Jun 2026" only; add "· back in Dec 2026".

**L9 · A15b N068c (Export Vendor Development Lending Programme)** · no primary text; the line is safely framed as a name
from the July 2024 recalls. Keep, but make the cue say so: `card "EVDLP: name in Jul 2024 recalls → EXIM Bank (not on EXIM's 2026 product page)"`.
Case step 5, round Q5 and homework N083 all test recovery sharing; acceptable.

**L10 · A16 N053 / N054 and N061e** · N053 now ends its first sentence with "answer by the year the question names",
and N054 says it again; cut the clause from N053. N061e: "eight forty-five thousand plus eight forty-five thousand" →
"eight lakh forty-five thousand plus eight lakh forty-five thousand". Case step 2 is the homework's method (fees, then a
gift, add up first); consider making the homework a no-PAN tour package or a mixed fees-and-medical year.

**L11 · A16b N027a, N047a–b** · N027a: emigration goes above the limit on the country's prescribed amount, not an
estimate: "…can go above two lakh fifty thousand dollars: medical and studies on an estimate, emigration on what the
country prescribes." N047a–b now speak what N048's cue cards 3–4 show (CIMS / AD-II direct, monthly return dropped);
drop N048 cards 3–4.

## Fixes applied (Claude, 2026-12-14)
All 11 Medium fixed as proposed (M1 case moved before the round, Q5 shipbuilder / Q6 airline USD 150 m; M2 N066b deleted,
N068e trimmed, Q2 → IFSC 3 months; M3 two-year rule restored with "only 2 offered → pick it"; M4 N014c trimmed, N016a–b
deleted, Q2 → extra freight = political; M5 hold 10 s; M6 N070b deleted; M7 supplier's credit: credit to the buyer,
extended by the supplier, Q4 "to whom, by whom", Dec 2025 tag; M8 N024c, N032c, N043b deleted, N028b trimmed; M9 case
moved after N065; M10 cash rule on the whole journey, ₹5,52,500; M11 case moved after the quick mix, N063a and N027b
trimmed, Q1 → interest-free rupee loan). Low: L1, L2 (years in words), L3, L4, L5, L6, L8, L9, L10 (homework kept: A16b's
warm-up answers it), L11 done; L7 kept as a recall.
