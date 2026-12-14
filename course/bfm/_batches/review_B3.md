# Content review · batch B3 (B05 c1) · 2026-12-14

Independent content review of `course/bfm/B/B05/script_class.md` c1 ("The capital stack"). The script is new, so this is
a full review, not a diff. Rules as at the 31 Dec 2026 cut-off. Read: the fact sheet
`research/bfm/facts/B3.13-B3.16-D2.1-D2.2_B05.md`, the session's source extract `b05_sources.md` (CA25 as updated 7 Oct
2026, Amendments 4, 5, 6 and 11, IFR para 105, CCyB press release 18 May 2026, D-SIB lists 2023 and 2026), BCBS Basel III
text (`b3.txt`), and the RBI Dividend Directions 2026 HTML
(https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13319; paras 7–8 and Table 1 re-read for this review). Also the
191 B05 recall rows in `research/bfm/recalls/bank_mapped.csv`, `plans_B.md` §B05 and §B06, the lesson spec, and B04 /
B04b for continuity.
Tools: `check_b05.py` all 41 checks OK (the sums recomputed by hand agree); `sameness.py --lesson B05` 0 phrases;
`template_lines.py` nothing; no digits in spoken lines; `plain_check.py` flags only P-N-C-P-S (spoken after its full
form), bank names and the plural D-S-I-Bs (all fine) plus line lengths (a hint only).

## Verdict
**B05 c1: ADOPT WITH FIXES** (1 High · 7 Medium · 10 Low)

Nearly every rule and figure is right and sourced: Table 1, Table 2, Table 46, the 251(5) zero-buffer example, the CCyB
range, thresholds and status, D-SIB buckets and the 2026 list with the 1 Apr 2025 trap, leverage minimums, the Eleventh
Amendment, IFR, quarterly profits, ECL provisions from 1 Apr 2027. The four past-exam mentions each name cycles that are
in the recalls (Dec 2026 revaluation; Jul 2024 and Jun 2026 CET1 + CCB; Dec 2023 and Dec 2026 D-SIB names; Jun 2023,
Dec 2023, Dec 2024 and Jun 2026 leverage). The High is a clash between the CCB payout table and the 2026 Dividend
Directions: the lesson tells a bank with CET1 7 % or 7.5 % that it may pay a dividend, which the Dividend Directions do
not allow.

---

## High

**H1 · N040, N089–N090, N093 (and N081–N082): a bank with CET1 at or below 8 % may pay no dividend under the 2026
Dividend Directions, but the lesson says it can pay 60 % / 40 %.**
The CCB table (CA25 para 251(4), Table 46) limits *distributions* as a whole (dividends, buybacks, AT1 coupons, staff
bonuses). The RBI (Commercial Banks – Prudential Norms on Declaration of Dividend and Remittance of Profits) Directions
2026 (10 Mar 2026, in force from FY 2026-27) add a separate rule for the dividend itself: Table 1, bucket B1, "CET 1 ratio
as at the end of previous FY: up to (8 + z)% → dividend allowed as % of adjusted PAT: 0". Para 7 also makes a bank eligible
only if it met "the applicable regulatory capital requirement" at the end of the previous year and stays compliant after
the payout. So:
- N040: bank 2 at 7.5 % "can pay out at most sixty percent of its earnings": as a *dividend*, it can pay nothing.
- N089: "It wants to pay a dividend. Free to pay, or limited?" N090: "pay out at most forty percent". For the dividend
  the answer is nil; 40 % is the cap on all distributions under the buffer.
- N093: "thinking a ten and a half percent ratio means no dividend limit" is right as a trap, but the real limit is
  harsher than the one taught.
- N082 says the dividend bands "start at eight" but never says what happens at eight or below, so the listener cannot
  join the two tables.
An exam question set on the 2026 rules ("Bank X has CET1 of 7.5 %; what dividend may it pay?") would be answered wrongly.
Fix (keep the CCB table as the teaching tool, but call its output "payouts", and add the dividend rule once):
- N036: "So here is the tap on the payout pipe: dividends, buybacks, staff bonuses, A-T one coupons. The lower the common
  equity ratio falls into the buffer, the more of its earnings the bank must keep."
- N040: "Seven point five is above seven point three seven five and up to eight. Keep forty percent, so all its payouts
  together can be at most sixty percent of its earnings. Bank one, at ten, pays as it likes. Same capital ratio,
  different stack. And the dividend itself has a stricter rule, which we meet in chapter four."
- N081 add after "zero for other banks": "At eight percent or below, plus z, no dividend at all."
- N082: "Don't mix it up with the buffer's payout table. The buffer table runs from five point five to eight and says
  how much of all payouts to keep back. The dividend table starts where it ends: at eight or below, no dividend; above
  it, a growing share."
- N089: "Step two. It wants to make payouts this year: a dividend and staff bonuses. How much of its earnings must it
  keep back? Can it pay a dividend at all? And how much more common equity would lift the buffer limit?"
  Card: "2 · keep back? · dividend allowed? · extra C-E-T 1 to reach 8 %?"
- N090: "...keep sixty, so all payouts together at most forty percent. But the dividend itself? Common equity of seven,
  at eight or below: the twenty twenty-six dividend rules allow none. To fill the buffer it needs eight percent, one
  point more. One percent of fifty thousand is five hundred crore." (See also M2.)
  Answer box: "keep 60 % · payouts ≤ 40 % · dividend: nil (C-E-T 1 ≤ 8 %) · ₹500 cr more C-E-T 1 fills the buffer".
- N093: "...And thinking a ten and a half percent ratio means it can pay a dividend. It meets the nine, but its common
  equity is inside the buffer, and at that level the dividend rules allow nothing."
- Fact sheet F42: add "B1: CET1 up to (8 + z) % → 0 % dividend; para 7 eligibility needs the capital requirement met at
  the previous year-end and after the payout" with DIV paras 7–8.

## Medium

**M1 · N030: the answering rule for the two old caps is missing, though both are recalled.**
"Tier 2 at most what % of Tier 1? → 100 %" was asked in Dec 2024 (two rows), and "IPDI limit in Tier 1 → 15 %" in Jun 2023
and Jun 2026. The lesson says only "Neither is in today's RBI rules". PLAYBOOK §4a (2026-11-22) asks each topic to say
the answering rule aloud once: answer by today's rule, but if the options offer only the old figure, the item was set on
the old rule, so pick it. A student who meets "Tier 2 can be at most ___ of Tier 1" with options 50 / 100 / 150 / 200 %
has no guidance. Fix N030: "Two old rules you may still see in books. Tier Two no more than Tier One, that is a hundred
percent of it. And perpetual debt no more than fifteen percent of Tier One. Neither is in today's RBI rules; the caps
today are the one point five and the two. But papers have still asked both. If the question asks for them by name, and
the options offer only the old figure, it was set on the old rule: pick a hundred, or fifteen."
Cue: "Tier 2 ≤ 100 % of Tier 1 · perpetual debt ≤ 15 % of Tier 1 = old rules (asked Dec 2024, Jun 2026) · today: A-T 1
≤ 1.5 · Tier 2 ≤ 2". This is not a fifth past-exam mention if the cycles stay on the card only.

**M2 · N090 (and N089 card): eight percent exactly is still in the 40 % band.**
Table 46: "> 7.375 % – 8.0 % → 40 %; > 8.0 % → 0 %". At exactly 8.0 % the bank still keeps 40 %, so "To be free it needs
eight percent… five hundred crore" is off by a hair, and an examiner can use the boundary. (RBI's own D-SIB example,
para 255, speaks loosely of "8.2 per cent… if it does not want to have any restrictions", so N060–N061 can stay.) Fix
as in H1: "To fill the buffer it needs eight percent, one point more… five hundred crore; anything above that and the
buffer tap is fully open." N037 already says "Above eight, no limit", which is right.

**M3 · N004 / N039–N040: bank 2's answer depends on a split the lesson never gives.**
Bank 2 has CET1 7.5 % and "the rest is bonds and preference shares" (4.5 points). N042 then teaches that CET1 must first
fill any AT1 shortfall below 1.5 and any Tier 2 shortfall below 2 (CA25 para 251(1) Explanation). If bank 2's 4.5 points
were, say, AT1 1 + Tier 2 3.5, half a point of CET1 fills the AT1 gap (excess Tier 2 cannot fill AT1), leaving 7.0 → keep
60 %, not 40 %. A sharp listener meets the gap rule two lines later and is left unsure. Fix N004: "...In the second, only
seven and a half; the other four and a half are preference shares and bonds, enough to fill their own share of the
minimum." Cue: "bank 2: C-E-T 1 7.5 · A-T 1 ≥ 1.5 · Tier 2 ≥ 2".

**M4 · N066: "zero point eight zero percent of common equity" is the wrong base.**
The surcharge is 0.80 % of risk-weighted assets, held in CET1 (CA25 Table 47; DSIB release: "additional CET1 requirement
as a percentage of RWAs"). "Percent of common equity" teaches a fraction of CET1. Fix: "Zero point eight zero percent of
risk-weighted assets, all in common equity."

**M5 · N032: Tier 1 + CCB = 9.5 % is not taught, but it is recalled.**
Jun 2025: "minimum Tier 1 capital requirement including CCB → 9.5 % (7 % + 2.5 %)"; an undated row asks the same
("CET1 5.5 + AT1 1.5 + CCB 2.5 = 9.5"). The lesson gives 8 and 11.5 only. Since the CCB is CET1 and CET1 is part of
Tier 1, 7 + 2.5 = 9.5 follows from Table 1. Fix N032, after "eight": "Tier One plus the buffer: seven plus two point
five, nine point five." Cue rule card add "Tier 1 + C-C-B = 9.5". Also add 9.5 to N105's recap ("eight, nine and a half,
eleven point five").

**M6 · N081: "New dividend rules from this financial year" goes stale.**
The Directions apply "from Financial Year 2026-27" (DIV para 2). Learners watch for the May/June 2027 exam, when "this
financial year" is 2027-28; the start year is a testable fact. Fix: "Four. New dividend rules, in force from the
financial year twenty twenty-six to twenty-seven."

**M7 · N094, N102 and the "Check." openers: the same slot wording as B04 / B04b (sameness rule).**
- N094 "Eight questions now, the way the papers have put the capital stack. Mark each one." is B04b N074 word for word
  with the topic swapped ("Eight questions now, the way the papers have put Pillars Two and Three. Mark each one.").
- N102 "Six or more right, and the stack is solid in your head. Fewer, and replay the chapter…" repeats the B04 N113 /
  B04b N082 score line, which batch B2 already had to vary across B01–B04b.
- Every chapter check opens "Check." (N022, N044, N063, N083), as in B04 (four times) and B04b (four times): a named slot.
`sameness.py` misses these because each occurs in under 25 % of lessons. Fix examples:
- N094: "The papers have put the capital stack in a few set shapes. Here are eight of them; keep a tally. One. A bank
  revalues its premises…"
- N102: "The bank's D-S-I-B charge, zero if it isn't one. If most of those came easily, the stack is built. If the
  leverage or payout sums tripped you, go back to those two chapters and work them again."
- N022: "Quick one. Which layer is gone-concern capital?"; N044: "Your turn with the table. A bank's common equity ratio
  is six and a half percent…"; N063: "Before the ruler, two facts on the switch-on buffer. In which capital…"; N083:
  "Two quick ones to close. What is the minimum leverage ratio…".

## Low

**L1 · N037 vs N040 / N045 / N090: approximate band edges, then exact ones.** N037 says "about six point one" and "about
seven point four" and N038 says "you don't need the decimals by heart", but the answers then lean on "six point one two
five" and "seven point three seven five". Either keep the answers in the same rounded words ("Seven and a half is above
the seven-point-four step, up to eight") or speak the exact edges once in N037 and drop "about".

**L2 · N017: "Five hundred times forty, per cent" reads oddly aloud.** Fix: "Forty percent of five hundred: two hundred
crore." (Keys unchanged: 500 × 40 % = 200 works on the basic calculator.)

**L3 · N076: "sometimes as this exact working-back sum".** The recalled sums (Jun 2023, Dec 2024) give a ratio of 4.5 %
and Tier 1 of ₹11,500 / 11,550 cr and ask the exposure; ours divides by the minimum. Fix: "…sometimes as a sum that works
back from Tier One to the exposure." (Round Q5 already drills the recalled form.)

**L4 · N079: IFR not explained for a non-banker.** Add: "The investment fluctuation reserve, I-F-R, a reserve banks built
from bond profits to absorb a fall in bond prices, is gone."

**L5 · N080: "expected-loss" unexplained, and stage two is not "healthy".** Stage 2 = significant rise in credit risk, not
yet bad (Fourth Amendment: "standard assets (i.e Stage 1 or Stage 2 assets)"). Fix: "…become the provisions for losses
expected on loans that have not gone bad yet, called stage one and stage two. The one point two five percent cap stays."

**L6 · N077: "using gross values" unexplained.** Fix: "…Basel's twenty seventeen standard, counting assets gross, with
nothing netted off."

**L7 · N078: the old 25 % test paraphrased loosely.** The condition was that incremental NPA provisions in any of the four
quarters of the previous year had not deviated more than 25 % from the four-quarter average (prid=62705). Fix: "The old
test, that last year's quarterly provisions for bad loans hadn't strayed more than twenty-five percent from their
average, was dropped in May twenty twenty-six."

**L8 · N056: "kept empty, as a warning".** RBI's Table 47 only marks bucket 5 "(Empty)"; the reason is the BCBS one (to
discourage banks from growing more systemic). Fix: "Bucket five is kept empty, so a bank that grows even more important
has a higher step waiting for it."

**L9 · N029: excess A-T one can also fill a Tier Two gap (CA25 paras 19(3), 20(3); F14).** Optional half-line: "And extra
A-T one can fill a Tier Two gap. Nothing can stand in for common equity."

**L10 · N087: 20 s for three divisions and two additions is tight on a basic calculator.** Suggest H: 30 s.

## Checked and correct (no change)
N007 CET1 items and AFS reserve (para 12); N008 quarterly profits, audited or limited review, dividend set aside (para
12(x) as substituted 8 May 2026); N009–N010 PNCPS / PDI, non-cumulative, call after five years with RBI approval (19(6),
19(8)); N011 1.25 % of credit RWA, Tier 2 debt min. five years (21(i)(a), 24(3)); N012 specific provisions excluded
(21(i)(c)); N013 going / gone concern (4(15)–(16)); N015 Table 2; N018 deductions (para 28); N019–N020 55 % discount, two
valuers every three years, CET1 or Tier 2 at the bank's choice (12(vi)); N021 Tier 3 eliminated (B3G intro); N027–N028
Table 1; N031–N033 CCB above the 9 %, 8 / 11.5, Basel 4.5 / 6 / 8 / 10.5 (B3G para 50, Annex 4); N041–N042 para 251(5);
N043 paras 251(6)–(8), 252; N047–N052 paras 258–260, thresholds 3 / 15 pp, four quarters, not activated (18 May 2026);
N054–N059 framework 2014, four indicators, Table 47, 2026 list, pre-1 Apr 2025 figures; N061 8.8 / 8.4 / 8.2 (para 255
example 8.2); N062 para 256; N068–N070 paras 262–265, 4 / 3.5, quarter-end disclosure, met at all times; N072–N075 and
the case sums; N077 Eleventh Amendment from 1 Apr 2027 with the G-SIB branch leverage buffer; N079 IFR para 105; N081
adjusted PAT = PAT − 50 % of net NPA, cap 75 % of PAT, z = D-SIB buffer; round answers Q1–Q8; homework 11.5 / 5.75 cr leads
into B06 (risk weights); warm-up answers B04b N089 (which part, and why).
