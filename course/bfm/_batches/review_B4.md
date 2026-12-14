# Content review · batch B4 (B06 c1) · 2026-12-14

Independent content review of `course/bfm/B/B06/script_class.md` c1 ("Weighing one customer: credit risk-weighted
assets"). The script is new, so this is a full review, not a diff. Rules as at the 31 Dec 2026 cut-off. Read: the fact
sheet `research/bfm/facts/B2.4-B3.7-B3.8-B5.7-D2.2_B06.md`; the session's source extract `b06_sources.md` (CA25 as
updated 7 Oct 2026, Chapter IV paras 30–181 and Tables 5–29; Amendments 2nd (Revised), 3rd, 8th, 9th, 12th; SA26; the
Nov 2023 and Feb 2025 circulars); re-checked on the RBI HTML for this review: the 9th Amendment (ECLGS 5.0, Id=13503:
0 % on the guaranteed portion settled within thirty days, i.e. 75 %, "with immediate effect", 16 Jun 2026), SA26 Table 19
(id=13399: commitments 40 %, with a three-year phase-in of 30 % for commitments up to one year and 5 % for
unconditionally cancellable ones) and the housing circular of 8 Apr 2022 (Id=12286). Also the 94 B06 recall rows in
`research/bfm/recalls/bank_mapped.csv`, `plans_B.md` §B06 and §B07, the lesson spec, B05 (homework N109) and B04 / B04b /
B05 for openers and continuity; C07 / C07b for the trading-book rule.
Tools: `check_b06.py` all 33 checks OK (every sum recomputed by hand agrees: 11.5 / 5.75; 60 / 5.4; 21 lakh; 7; 1.5; 20;
41.2; 47.2; 23 / 11.5; 36 vs 75; 18.67; case 35 + 5 + 10 = 50, 4.5, 5.75; Q1 4.5, Q6 60 lakh, Q8 160 lakh). Calculator
keys all run left to right, one operation at a time (N076 and N079 need one interim figure noted down, which is fine).
`sameness.py --lesson B06` 0 phrases; `template_lines.py` nothing; `voice_lint.py --fresh` 0 failing; no digits in spoken
lines; no caret / "Hmm" cues; `plain_check.py` flags N-B-F-C (a false positive: the full form comes first in N017) and
I-C-R-A (a name), plus line lengths (a hint only).

## Verdict
**B06 c1: ADOPT WITH FIXES** (0 High · 9 Medium · 13 Low)

Every risk weight, CCF, haircut, formula and date checked is right against CA25 and the amendments: sovereign 0 %,
State loans / securities 0 % and State-guaranteed 20 % (paras 31–32), CGTMSE 0 % on the guaranteed part and ECGC 20 %
(paras 33–34), Indian banks by CET1 + CCB (Table 7: 20 / 50 / 100 / 150 / 625), foreign banks unrated 50 % (Table 8),
corporates 20 / 30 / 50 / 100 / 150 / 100 (Table 9.1), the ₹200 cr / ₹100 cr unrated rules (para 47 Explanation),
multiple ratings (para 151), +/− (para 142), the NBFC add-on reversal (RBI/2024-25/120), the seven + four agencies
(paras 131–132), regulatory retail four tests (para 52), consumer credit 125 % and cards 150 % (para 71), housing
Table 12, CRE 100 / CRE-RH 75 / third house = CRE, REITs from 1 Oct 2026 (8th Amdt), NPA 150 / 100 / 50 (para 63), AIF /
CME / staff / other assets (paras 69, 72, 79–81), CCFs 100 / 50 / 20 and undrawn 20 / 50 / 0 with the ₹150 cr rule
(Table 15 and footnote; para 84(7)), the clearing-corporation payment commitment (2nd Amdt Revised), CEM (para 85),
comprehensive approach, account by account, correlation bar (para 158), eligible list and equity not on it (para 161),
E* formula with He = 0 for loans (paras 160, 162), Table 27 haircuts and Hfx 8 % (para 163), substitution and the four
guarantee conditions and NPA cut-off (paras 167–172), maturity mismatch (paras 177–180), ECLGS 5.0 and QCCP 2 % (9th and
12th Amdts). The dollar-bond example (AAA foreign corporate bond, 1–5 years, 4 % from Table 28, plus Hfx 8 %) follows the
pattern of para 162(3) case 4. The warm-up answers B05's homework N109 exactly. The four past-exam mentions all name
cycles that are in the recalls (Jun 2026 AAA capital sum; Jul 2024 "not a domestic agency" with S&P; Dec 2025 and Jun
2026 bid-bond CCF; Dec 2023 and Jul 2024 currency-mismatch haircut). Coverage of the recalls is strong: every fact and
case row that belongs to B06 (AAA 20 %, personal 125 %, housing 25 lakh at 85 % LTV, DPG 100 %, bid bond 50 %, QCCP 2 %,
retail 80 lakh, the three-line book, the 590 cr portfolio, haircut on the exposure 0 %, maturity-mismatch case,
"for capital adequacy", S&P) can be answered from the lesson. The 12.5 multiplier, CRAR formula and RWA-growth rows
mapped to B06 belong to B05 / B07 / B08.

**Housing: is Table 12 right for loans sanctioned after 31 Mar 2023?** Yes. Table 12's own scope is "sanctioned on or
after 7 Jun 2017"; Table 13 (16 Oct 2020 circular) was a time-bound carve-out, extended once by the 8 Apr 2022 circular
(Id=12286: "continue with the risk weights … for all new individual housing loans sanctioned up to March 31, 2023"), and
no later extension exists. So a loan sanctioned from 1 Apr 2023 falls back under Table 12, which is what N029 teaches.
What is missing is the Table 13 trap for loans sanctioned in the window (M5).

No High: no wrong fact or wrong answer was found. The Mediums are one rule detail made misleading (gold loans), one
coming-rule figure that ignores the phase-in, one homework that has no single right answer under the course's own
trading-book rule, two exam-relevant gaps (short-term ratings; the Table 13 window), an undefined formula symbol, and
three rule breaches (round items that repeat the lesson's own try / look-back, template openers copied from B03–B05).

---

## Medium

**M1 · N027: "Housing, education, vehicle and gold loans are not in that higher group" is misleading for gold.**
CA25 para 71: consumer credit at 125 % excludes "loans secured by gold and gold jewellery", but then: "the counterparty
exposure in respect of personal loans secured by gold and gold jewellery shall be worked out under the comprehensive
approach … The 'exposure value after risk mitigation' shall attract the risk weight of 125 per cent." So a gold personal
loan *is* at 125 %, on what is left after the gold (15 % haircut). A student who hears "gold loans are not in that
group" will answer 75 % or 100 % for a gold personal loan.
Fix N027 spoken: "…both since November twenty twenty-three. Housing, education and vehicle loans are not in that
group. A personal loan against gold is, but only on the part the gold doesn't cover after its haircut." Cue: "not:
housing, education, vehicle · gold personal loan: E* after gold (haircut 15 %) × 125 %" [F14].

**M2 · N081 (spoken and cue): "most undrawn limits to forty" ignores SA26's phase-in.**
SA26 Table 19 (re-read on id=13399): other commitments 40 % "regardless of the maturity", but "till 3 years from the
date of implementation": commitments up to one year **30 %**, over one year 40 %, unconditionally cancellable **5 %**
(10 % after). From 1 Apr 2027 a one-year cash-credit limit's undrawn part is 30 %, not 40 %.
Fix N081: "…most undrawn limits to forty, starting at thirty for one-year limits in the first three years, and the gold
haircut to twenty." Cue: "commitments 40 % (≤ 1 year: 30 % for the first 3 years) · cancellable 10 % (5 % first 3
years)" [F33].

**M3 · N108 homework: as worded it has no single right answer under the course's own rule.**
The homework asks whether ₹100 cr of G-secs (credit RW 0 %) "need no capital at all", pointing at price risk. But
market-risk capital on bonds is charged only on the trading book, which is HFT alone since 1 Apr 2024 (C07b N076–N077;
RBI/2023-24/128). G-secs in HTM or AFS carry no Pillar 1 capital at all, so "yes, no capital" is a right answer for most
of a bank's G-secs. B07's warm-up then has to answer an ambiguous question.
Fix N108: "Homework. Your bank's trading desk holds a hundred crore of Government of India bonds, held for trading.
Their credit risk weight is zero. Does that mean they need no capital at all? Think about what happens to their price if
interest rates rise." Cue: "₹100 cr G-secs in HFT · credit RW 0 % → no capital at all? · rates rise → price?". Note in
the B07 plan: the warm-up answers "no: HFT bonds carry a market-risk charge".

**M4 · Chapter 1: short-term ratings and "cash credit counts as long-term" are not taught.**
Fact sheet F8 and F10 list Table 9.2 (A1+ 20 · A1 30 · A2 50 · A3 100 · A4 & D 150 · unrated 100), para 148 (A1+ is its
own grade) and para 139 ("Cash credit exposure, even though sanctioned for period of one year or less, shall be reckoned
as long-term"). CCF and RWA case questions often give a short-term (A1+) rating for a one-year facility, and N050 quietly
uses the long-term A rating for a cash credit without saying why.
Fix: after N014 add N014a: "Facilities of a year or less use short-term ratings, on their own ladder: A one plus,
twenty; A one, thirty; A two, fifty; A three, a hundred; below that, a hundred and fifty. One exception: cash credit
always uses the long-term rating, even though it's renewed every year." Cue: ladder "A1+ 20 · A1 30 · A2 50 · A3 100 ·
A4 & D 150 · unrated 100 · cash credit → long-term rating" [F8, F10].

**M5 · N029: the Table 13 window is missing, and it is the commonest housing trap.**
CA25 para 56 / Table 13: loans sanctioned 16 Oct 2020 to 31 Mar 2023 carry 35 % (LTV ≤ 80) / 50 % (> 80–90) "irrespective
of the loan amount", and those loans are still on banks' books. Many coaching notes still print this as the current
table, so an option "35 % for any amount up to 80 % LTV" will appear. The lesson never says which table applies when.
Fix: after N029 add N029a: "One date to watch. Loans sanctioned between October twenty twenty and March twenty
twenty-three took thirty-five or fifty by L-T-V alone, whatever the size, and they keep it. A new loan today goes by the
size table." Cue: card "16 Oct 2020 – 31 Mar 2023 sanctions: LTV ≤ 80 → 35 %, 80–90 → 50 %, any size · sanctioned from
1 Apr 2023 → the size table" + trap "'35 % for any size' for a new loan ✗" [F15].

**M6 · N078–N079: "P" is never said in words.**
N078 defines small t and capital T but not P or P a, then N079 uses "forty crore" as P. A listener cannot tell what is
being scaled.
Fix N078: "…P a equals P, times t minus a quarter, divided by T minus a quarter. P is the protection, the security or
guarantee amount; P a is the part we can count. Small t is…".

**M7 · Past-exam round Q1 (N093–N094) repeats the chapter try N015; Q5 (N097–N098) repeats the look-back N040; Q2
(N094–N095) repeats the past-exam mention N020.**
Rule: round questions must not repeat chapter checks, tries or the case. Q1 (₹250 cr AAA → RWA → capital at 9 %) is the
N015 try (₹200 cr AA → RWA → capital at 9 %) with new numbers; N040 already asked "A personal loan's weight?" and N027
taught 125 / 150; Q2 is N020's question with Fitch in place of S&P.
Fix: Q1 → "One. A company has three ratings: double A, single A and triple B. Its risk weight?" (answer: "Fifty
percent: the weights are thirty, fifty and a hundred; take the second lowest." [F10]). Q2 → "Two. For what purpose has
R-B-I accredited the rating agencies?" (answer: "For capital adequacy: their ratings set the risk weights." This is the
Dec 2023 recall; N019 teaches it but no check asks it). Q5 → "Five. A borrower has working-capital limits of two hundred
crore from banks. The undrawn part of its cash credit, which the bank can cancel any time: the conversion factor?"
(answer: "Twenty percent. Above a hundred and fifty crore, cancellable or not." [F23]). Update the ✓ cues.

**M8 · Openers copied from earlier slots: "Check." (N021, N037, N055, N082), "Try one." / "Try it." (N015, N030,
N051, N070), "One look back first" / "Quick look back" / "First, a look back" (N024, N040, N058).**
"Check." opens every chapter check in B04 (N047, N066, N082, N093) and B04b (N019, N038, N048, N063); "Try one." / "Try
it." are B05 N016 / N071 and B03 N061; "One look back" is B05 N065. Inside B06 the same three openers recur 3–4 times
each, which is the named-slot sameness the lesson spec forbids.
Fix (one way): N021 "An unrated company owes the banking system…" (no opener); N037 "Back to the bad loans. An N-P-A
with…"; N055 "Quick one on the funnel. The factor for…"; N082 "So, can equity shares cut…"; N015 "Your turn: a loan of
two hundred crore…"; N030 "Sixty lakh now, L-T-V seventy-eight…"; N051 "A performance guarantee of forty crore for an
unrated company. Work it out."; N070 "Put numbers on it. A loan of…"; N024 "Before people and small firms: a company
rated single A. Its weight?"; N040 "Before the papers that never touch the books: a personal loan's weight?"; N058
"Before the collateral: the factor for a performance guarantee?".

**M9 · N093 and N101: round opener and score line echo B04 / B05.**
N093 "Eight more, in the shapes the papers have used" ≈ B04 N105 "each in a shape the papers have really used" and B05
N094 "The papers have put the capital stack in a few set shapes"; N101 "Tally them" ≈ B04 "Tally as you go", B05 "keep a
tally". The round-closing phrase was varied across B01–B04b in review_B2 for this reason.
Fix N093: "Now the paper's turn: eight questions built the way recent exams build them. Jot each answer. One…". Fix
N101: "…one hundred and sixty lakh. Count your right ones. A miss tells you which tray to go back to: the weights, the
conversion or the collateral." Cue 2 N: "each miss → that tray → replay it".

---

## Low

**L1 · N029: "From thirty lakh to seventy-five lakh"** leaves ₹30 lakh exactly in two bands. Say "Above thirty lakh, up
to seventy-five lakh" (Table 12). Optional: add why there's no 80–90 row above ₹30 lakh: the LTV ceiling for those
loans is 80 % (75 % above ₹75 lakh), Table 12 note (i).

**L2 · N028: LTV defined as "how much of the house's value the loan covers"**. Para 55 uses the total outstanding
(principal + interest + charges) over the realisable value. Add to the cue: "LTV = total outstanding (incl. interest,
charges) ÷ realisable value" [F15].

**L3 · N035: the N-P-A example doesn't say "unsecured".** Para 63 weights the unsecured portion. Say "An unsecured N-P-A
of ten crore, with three crore provided."

**L4 · N033: housing N-P-As use 100 / 75 / 50 (para 68).** One cue line on the N-P-A card avoids a wrong carry-over:
"housing N-P-A: 100 · ≥ 20 % → 75 · ≥ 50 % → 50" [F17].

**L5 · N017: the 2023 add-on applied only where the rating weight was below 100 %, and CICs stay at 100 %.** Cue: "+25
points only where the rating weight < 100 % · CICs 100 %" (RBI/2023-24/85 para 2.B; CA25 para 47).

**L6 · N087: the currency-haircut mention interrupts the step-one answer** (the case uses rupees, so the 8 % is not in
play). Move "That eight percent currency haircut … was asked in December twenty twenty-three and July twenty
twenty-four" to the end of N072, where the 8 % is used, and move the past-exam tag cue with it.

**L7 · N072: the dollar-bond sum stops at E*.** Add "Triple B, a hundred percent: forty-seven point two crore of
risk-weighted assets, six crore more than with the Government security." so the currency cost is seen in capital.

**L8 · N076: the "other twenty" appears without its step.** Say "The other twenty, fifty minus thirty, at a hundred and
fifty: thirty." and add "50 − 30 = 20" to the calculator cue.

**L9 · N078: the second maturity-mismatch bar is missing**: protection with an original maturity under one year is not
recognised when there is a mismatch (paras 177–178). Add to the cue: "original maturity < 1 year → ignored".

**L10 · N063: KVP and NSC count only with no lock-in running** (para 161(iv)); unrated senior listed bank bonds are
also eligible (161(vii)). Cue-only: "KVP, NSC (no lock-in) · unrated senior bank bonds (listed)".

**L11 · N054: "we keep that method for there"** points to the treasury module, but C08–C09b are locked and do not
teach the current exposure method. Say instead: "That's the current exposure method; the exam rarely goes past its
name and its two parts."

**L12 · Plain words for a non-banker:** "marked to market" (N068), "acceptance" and "deferred payment guarantee"
(N044), "earnest-money" and "retention money" (N045) are used without a gloss. Suggested: N068 "…because a loan isn't
re-priced every day like a bond"; N044 "…an acceptance, where the bank signs to pay a bill on its due date, a deferred
payment guarantee, where it guarantees instalments for equipment bought on credit…"; N045 "…earnest money for a tender,
money held back till a job is finished…".

**L13 · N109 and N110 say the same thing twice** ("the risk in the bank's own bonds … and the capital it needs" then
"next class we look at the risk sitting in the bank's own bonds"). Keep the goodbye (it is in greetings.md) and change
N109 to the part the goodbye leaves out: "Coming up: bonds and currency positions whose price can move against the bank
in a single day, and how R-B-I turns that into capital." Optional link card under N036 or N049: unhedged foreign
currency exposure adds twenty-five points to a borrower's weight above 75 % potential loss / EBID (para 77; taught in
D03).
