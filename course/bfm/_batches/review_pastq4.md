# Content review: past-question pass, batch pastq4 (A17, A18, A19, A19b, A19c)

Reviewer: independent agent, fresh context, 2026-12-14. Scope: every added or changed spoken line and cue in
`git diff 8f8e35f HEAD -- course/bfm/A/{A17,A18,A19,A19b,A19c}/script_class.md`, read against the full scripts, the
fact sheets (A3.4-A3.6_A17, A3.4-A3.8_A18, A6.1-A6.4-A8.5_A19, A6.5-A6.12_A19b, A6.10-A6.14_A19c), C01 (for A19
N016a) and `research/bfm/recalls/bank_mapped.csv` (lesson or lesson2).

## Verdict: ADOPT WITH FIXES

**0 High · 5 Medium · 13 Low.**

The facts in the new lines are right, every sum checks, and every dated mention but one is backed by a bank row. The
faults are placement again: a trap line in A19c that answers the pause check two lines later, two round questions
answered by the case just before them, one hold left on an answer line, and one unsourced claim (A19b FPI horizon).

What was checked and is right:
- **Sums recomputed.** A17: 2,50,000 × 30 % = 75,000; × 4 % = 3,000; TDS 78,000 (31.2 %), net 1,72,000 ✓. FCNR(B)
  40,000 × 4.5 % × 180/360 = 900 → 40,900 × 4.5 % × 0.5 = 920.25 → 41,820.25 × 4.5 % × 5/360 = 26.138 → 26.14;
  maturity USD 41,846.39 ✓ (F22 method). A18: 9.5 + 11.5 = 21 > 15 → Deemed Resident → RNOR, Dubai salary out ✓
  (F9–F11); 45 + 50 + 40 = 135, 95 + 110 + 85 + 105 = 395 ≥ 365, income > 15 L → s. 6(5) 120-day test met, < 182 →
  RNOR ✓ (F8, F10); 68 × 80 % = 54.4, margin 13.6, + 4.76 = 18.36 L ✓ (F18, slab > 30–75 L); repatriation up to forex
  paid, NRE EMIs count, two homes, no lock-in ✓ (F27, F28); Rohan 195 days + NR 9 of 10 → RNOR ✓. A19: NW 120 + 180 =
  300; 300 × 300 % = 900 − 140 = 760; higher of 1,000 → USD 1,000 M ✓ (F5); 25 cr × 0.025 % × 0.25 = 15,625 + 7,500 =
  23,125 → 23,200 ✓ (F11). A19b: 40 + 10 = 50 L; 5.5 ÷ 50 = 11 % ✓; 4 L × 200 = ₹8 cr, 25 % = ₹2 cr, balance ₹6 cr in
  18 months ✓ (warrants row). A19c: 4 m 5 d → 5 months → 0.42; 3 cr × 0.025 % = 7,500 × 0.42 = 3,150 + 7,500 =
  10,650 → 10,700 ✓ (LSF rows).
- **Round answers**: A17 Q1 "2 and 3" (F9, F17: POA may remit to the holder himself) ✓; A18 Q4 "1 and 3" (F12, F17,
  F20) ✓; A19 Q2 "1 and 3" (F2, F3, F8), Q3 NPA repayment (Reg. 3A), Q4 no nil returns (F10), Q5 IDR rupees (F18) ✓;
  A19b Q2 OCPS = debt, Q3 chit fund non-rep ✓ / Bangladesh CN ✗, Q5 "1 and 3" ✓; A19c Q1 "2 and 3", Q2 FC-TRS (CN
  transfer is 30 days, taught N042), Q3 exempt, Q4 "1 and 3" (90 days) ✓.
- **Dated mentions** (bank rows found for each lesson and cycle): A17 N035b (Jun 23, Dec 23, Jun 26, Dec 26 NRE/NRO),
  N036a (Jun 26 overdrawing, three rows), N063a (Dec 24, Dec 25, Jun 26, Dec 26 FCNR(B) 1–5 years); A18 N011b (Dec 26
  son/daughter case), N028b (Jun 25 Deemed Resident), N031a (Dec 24, Jun 25 RNOR), N041a (Dec 23 FCNR overdraft);
  A19 N025a (Jul 24 MAMP), N032a (Dec 25 ECB + LC), N055a (Jun 23, Jun 26 GDR); A19b N058a (Jun 23), N066a (Jun 23,
  Jun 26). At most four dated lines per lesson. One weak date: A19 N017a (L3).
- **Spoken text**: no digits, no digit years, no real bank names, no Meera / Arjun / Ramesh in new lines.
- **Nothing lost**: the only removed lines are A17 N004 (rephrased) and A19 N073 (split into N073 + N073u, map cue
  moved to N073u; see M1 for the hold).

## Medium

**M1 · A19 N073 / N073u: hold left on the answer line, map prompt has none.** The split kept `H: 4 s` on N073 ("No,
outside the sectoral cap…", an answer) and N073u ("Now say this bridge back to me… First: E-C-B.") has no hold, so
the learner gets no time to recall the ECB node. **Fix:** move `· H: 4 s` from the N073 cue to the end of the N073u
cue (`1 M: blank branch 'Borrowing from abroad' (4 empty nodes) · H: 4 s`).

**M2 · A19b N112k (round Q1, statement 3) is answered by the case two lines earlier.** Case step 4 (N112h–i) has
just said a foreign-owned company's downstream money must come "from overseas funds or internal accruals, never a
domestic loan"; Q1 statement 3 asks exactly that. **Fix:** replace statement 3 with another planted error from F33,
e.g. "Three: N-R-I money invested on a non-repatriation basis under Schedule Four counts as indirect foreign
investment." Answer stays "One and two only"; change N112l to "…Statement three is the planted error: Schedule Four
money is treated as domestic." and the N112k cue to `'3 Sch IV NRI money = indirect FI'`.

**M3 · A19b N058a: FPI investment horizon has no primary source** (fact sheet "Added at pq4" note: no paragraph
read). The line asserts a rule ("portfolio money is not limited to quick trades"). **Fix:** either read SEBI (FPI)
Regulations 2019 reg. 20 and RBI's debt directions for FPIs, add a fact row and cite it in the cue; or drop N058a
(the Jun 2023 tag is still carried by N066a). Do not voice it unsourced.

**M4 · A19c N027a gives away Pause Check 1 and the chapter-2 recall.** N027a names the three flips (overseas-bank
pledge for an Indian subsidiary ✗, s. 19(2) "whichever is less", creation-date rules) one line before N028 asks Q1
(overseas-bank pledge for an Indian subsidiary?) and N030 asks Q3 (creation or invocation date?), and before N032 asks
the s. 19(2) cap. **Fix:** move N027a (line and cue) to just after N033 (end of the s. 19(2) recall, before N034), and
start it "Now you know the pledge rules, here is how examiners twist them." No other change.

**M5 · A19c N096m (round Q2) is answered by the case just before it.** Case step 3 (N096g) ends "Form F-C-T-R-S…
within sixty days"; Q2 then asks which of four forms is not a 30-day form, with F-C-T-R-S as the answer. **Fix:**
swap F-C-T-R-S for Form L-L-P Two (60 days, F24; taught N047): N096m "…Form F-C-G-P-R, Form L-L-P One, Form C-N on a
convertible-note transfer, Form L-L-P Two. Which one?"; N096n "Form L-L-P Two. It is a sixty-day transfer form, filed
by the resident party."; cues `'EXCEPT: FC-GPR · LLP-I · CN transfer · LLP-II'` and `'LLP-II = 60 days' [F17, F22,
F23, F24]`. The CN-transfer distractor (30 days, N042) still tests the "transfer = 60 days" over-generalisation.

## Low

**L1 · A17 N054a: LIBOR-based ceilings not in the fact sheet.** True history, but F20/F21 do not mention LIBOR.
**Fix:** add one line to F21 ("pre-2022 FCNR(B) ceilings were LIBOR/swap-based; LIBOR ceased 30 Jun 2023 for USD")
with its RBI circular, or cite only F20 and say "older books quote L-I-B-O-R ceilings; today it is…" (as now) after
the row exists.

**L2 · A17 N004 cue no longer matches the line.** Spoken: "almost every recent paper, December twenty twenty-six most
of all"; cue badge still "6/7 cycles · 21 mentions". **Fix:** badge `"asked almost every cycle · most in Dec 2026"`.

**L3 · A19 N017a: "seven-fifty-million came up in July twenty twenty-four" is not backed.** The Jul 2024 rows ask
the borrowing limit with no answer; the USD 750 M answer is a Jun 2026 row (and undated rows). **Fix:** "the borrowing
limit was asked in July twenty twenty-four, the seven-fifty-million option in June twenty twenty-six, and the
seven-to-one ratio … in July twenty twenty-four." Cue `'Asked: limit (Jul 2024) · 750M/FY (Jun 2026) · 7:1 (Jul 2024)'`.

**L4 · A19 N025a implies the three-year MAMP is new.** Old rules already had three years as the general MAMP; only
the 5/7/10 purpose tiers and the one-year manufacturing option went (F6). **Fix:** "…All of that gave way: the general
three years stays, the purpose tiers went, and the manufacturer's option is now one to three years up to one hundred
fifty million outstanding."

**L5 · A19 N016a is categorical about an ambiguous recall.** The Dec 2026 row only says "how much ECB can be raised
given Tier 1 and Tier 2 capital". **Fix:** "…it is most likely asking the bank's own overseas borrowing limit…". The
figures match C01 N080 ✓.

**L6 · A19 N032a sits directly before Pause Check 1 Q2 (N033: can an Indian bank issue an ECB guarantee?).** N032
already says so, so the loss is small. **Fix (optional):** move N032a after N034 (the check's answer line).

**L7 · A18 N031b weakens the N040 warm-up.** N031b restates "seven-twenty-nine days or less" nine lines before N040
asks it as a recall. **Fix:** keep the first trap only and move the "less than seven hundred and thirty days" sentence
into N041 (after the answer): "Seven-twenty-nine days or less, the same as 'less than seven hundred and thirty'."

**L8 · A18 N072f skips the 365-day check.** It says the 120-day test is met without saying 395 clears 365. **Fix:**
"…three hundred and ninety-five, above three-sixty-five. His Indian income is above fifteen lakh, so the one-twenty-day
test applies, and he meets both parts: resident."

**L9 · A18 N073h statement 3 repeats the answer of Q5 (N071–N072) heard a minute earlier** (rent repays an NRI
housing loan). **Fix:** replace with "Three: housing-loan money may be credited to the borrower's N-R-E account"
(false, F19); answer N073i "One only. … and a housing loan is never credited to N-R-E." Cue `'1 only ✓'` [F12, F17, F19].

**L10 · A18 N073e cue cites `[F, s. 2(v)(i)(B)]`.** **Fix:** `[F3]`.

**L11 · Same mini-case in two lessons running.** A17 N093l (Kavita, two-year master's in Munich) and A18 N073b
(Priya, two-year master's in Munich, same answer). **Fix:** in A18 change to "Priya leaves for Toronto on a
one-year diploma" or replace Q1 with the returning case only; the student rule is already tested in A17.

**L12 · A19b round repeats.** Q3 (N112o) re-asks the chit-fund point already tested at N107; Q5 statement 3 says
"insurance companies" while N038 and the caps row say Indian insurance companies (LIC stays 20 %). **Fix:** Q5 "Three:
Indian insurance companies allow…"; Q3 cue cites `[F46…]` as the older lines do (F47 is not the chit-fund row).

**L13 · A19c id order and a repeated round item.** N051e sits before N051a (id out of sequence); rename to N050a or
keep and confirm the tools read file order. Round Q1 (N096k) is Pause Check 1 again in statement form; after M4's
move it is still close: optionally swap statement 3 for "an NBFC that breaches concentration norms on invocation gets
ninety days to sell" (false, 30 days, F10) with answer "Two only". Also note "Godavari Forgings" (A19) next to C02's
"Godavari Textiles", and "Deccan Mobility" (A19b) beside other Deccan names: fine, but vary if convenient.

## Fixes applied (Claude, 2026-12-14)
- M1 A19: hold moved from N073 to the map prompt N073u.
- M2 A19b: round Q1 statement 3 now "Schedule Four NRI money counts as indirect FI" (false); answer N112l reworded.
- M3 A19b: N058a (FPI horizon, no primary text) dropped.
- M4 A19c: trap line moved after the s. 19(2) recall and renamed N033a.
- M5 A19c: round Q2 answer is now Form LLP-II (60 days); FC-TRS named only as its pair.
- L1 fact row added (A17 sheet); L2 badge; L3 N017a reworded (limit Jul 2024, 750M option Jun 2026); L4 N025a; L5 "most likely"; L6 N032a moved after the check answer, renamed N034a; L7 N031b second trap cut; L8 N072f "clears 365"; L9 N073h statement 3 → loan credited to NRE (false), answer "Only one"; L10 cue [F3]; L11 Priya → Toronto one-year diploma; L12 Q3 convertible-note only, Q5 "Indian insurance companies"; L13 N051e → N050a, round Q1 → promoter ECB pledge co-terminus.
