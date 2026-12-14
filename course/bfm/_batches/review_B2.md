# Content review · batch B2 (B04 c1, B04b c1) · 2026-12-14

Independent content review. Both scripts were written new by Claude, so this is a full review, not a diff. Rules as at the
31 Dec 2026 cut-off. Primary texts read: Basel I (July 1988; local extract `b88.txt`), the 1996 market-risk amendment
(`b96.txt`), Basel II comprehensive version (June 2006; `b2.txt`), CPSS *Settlement risk in FX transactions* (1996; `s.txt`),
the RBI (Commercial Banks – Prudential Norms on Capital Adequacy) Directions 2025 as updated 7 Oct 2026 (HTML
https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13159, quotes in `b04b_sources.md`), the RBI operational-risk
Master Direction listing (https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12520), recalls
`research/bfm/recalls/bank_mapped.csv` (B04, B04b), syllabus, `depth/B.md`, `plans_B.md`, B01–B03 for continuity.
Tools: `check_b04.py` and `check_b04b.py` all OK; `sameness.py --lesson` 0 phrases for both; `template_lines.py` nothing.

## Verdicts
- **B04 c1: ADOPT WITH FIXES** (0 High · 6 Medium · 8 Low)
- **B04b c1: ADOPT WITH FIXES** (0 High · 2 Medium · 5 Low)

Both scripts get the facts right on almost every line. Each check below names the paragraph it was checked against. No
fact rests only on a coaching key. The fixes cover one wrong revision date, a present-tense scope line that is now out of
date, one give-away inside the round, a wrong exam cycle in one past-exam line, too many past-exam lines in B04, and the
same round wording used in B01 to B04b.

---

## B04 · findings

**M1 · N027 (and cue; fact sheet F8): wrong year for 29 Core Principles.** The script says "twenty-nine since the April
twenty twenty-four revision". The Core Principles went from 25 to **29 in the September 2012 revision**. The April 2024
revision kept 29. As written, the line teaches that 2024 raised the count. Source: BCBS history
https://www.bis.org/bcbs/history.htm (1997: 25 principles; 2012 revision: 29; 2024 revision). Fix:
"And in nineteen ninety-seven, the Core Principles for Effective Banking Supervision: twenty-five principles then, and
twenty-nine since the twenty twelve revision, a number the April twenty twenty-four update kept. These are the rules
for supervisors, not for banks."
Cue: "Core Principles · 1997: 25 · 2012: 29 · Apr 2024 update: still 29". Correct F8 in the same way.

**M2 · N090 (and N094/N095 cue): Basel III scope in the present tense is out of date.** "It covers all scheduled
commercial banks, except local area banks and regional rural banks" is the 2013–2015 wording (MC15 cover letter), and it
is still right as history. Today CA25 para 3 also leaves out Small Finance Banks and Payments Banks: "'Commercial
Banks' means banking companies (other than Small Finance Banks, Payment Banks, and Local Area Banks)…". SFBs, PBs, LABs,
RRBs and co-operative banks each have their own 2025 capital Directions (fact sheet B04b F33). A present-tense option
"Basel III applies to SFBs as to other SCBs" would be marked wrong under today's rule. Fix N090:
"In India, Basel Three applies from the first of April, twenty thirteen, phased in over the years after. It began with
all scheduled commercial banks except local area banks and regional rural banks. Today small finance banks and payments
banks follow their own capital rules too."
Cue card: "from 1 Apr 2013, phased · 2013: all SCBs except L-A-Bs, R-R-Bs · today: SFBs, payments banks under their own
rules". Add CA25 para 3 to F29. N094/N095 (RRBs: no) stay correct.

**M3 · N110: Q5's answer gives away Q8.** N110 says "Tier Three was for market risk alone, **and it's gone now**", and
two questions later Q8 (N112) asks which item is not part of Basel III, with the answer Tier Three. Fix N110:
"One and two only. Tier Three was for market risk alone. Six. From which date did Basel Three apply in India?"

**M4 · N042: the 55 % discount is stated more widely than Basel I says, and the June 2026 recall is left hanging.**
Basel I applies the 55 % discount only to **latent** revaluation reserves, the gap between historic cost and market
value of securities held at old cost (B88 para 17 and Annex 1 B(b); "A discount of 55% on the difference between the
historic cost book value and market value"). Property revaluation reserves were allowed if prudently valued, with no 55 %
figure. The June 2026 recall ("discount applied to revaluation reserves under Basel III: 55 %") refers to RBI's present
rule for property revaluation reserves (B05's topic). As written, a learner could take Basel I's rule for the present
one, or the other way round. Fix N042, last sentence:
"And unrealised gains on securities held at old cost, the latent revaluation reserves, counted only after a fifty-five
percent discount. You'll meet that fifty-five percent again in today's Indian rules, in a later class."
Cue: "latent revaluation reserves −55%". **B05 must teach RBI's 55 % discount on property revaluation reserves today
(check the CA25 paragraph at B05).**

**M5 · N023 + N052 + N072 + N076 + N078: five past-exam lines (limit 2–4).** N023 ("Papers have asked simply where the
B-I-S has its head office") is a fifth past-exam mention. The round's Q1 asks the same question again, after the
warm-up (N006–N007) has already answered it. Fix N023, dropping the exam framing:
"Basel, Switzerland. Link the name to the town once, and that mark is yours."
Also replace round Q1 (see L6) so the BIS question is not asked a third time.

**M6 · N105 / N113 (and B04b N074 / N082): the same round wording in four lessons in a row.** B01 N157, B02 N147, B04
N113 and B04b N082 all close the round with "Count your score. … you're ready. Fewer, …". B04 and B04b also open it with
the same "Now eight questions in the forms past papers have used. Keep score." This is the lesson_spec "Natural, not a
template" fault the owner calls the main problem (`sameness.py` misses it because the wording shifts a little). Fix in
words that belong to this lesson:
- N105: "Eight questions now, each in a shape the papers have really used. Tally as you go. One. …" (or: "Let's see
  how much of the road stayed with you. Eight questions. One. …")
- N113: "C. Basel Three removed Tier Three. Six or more right, and the Basel road is yours. Fewer, and the chapter you
  slipped on is the one to replay."
- B04b N074 / N082: see B04b M2.

**L1 · N058: "So between three and four" is narrower than the rule.** The supervisor sets the factor at "an absolute
minimum of 3" according to the quality of risk management, and the back-testing plus of 0–1 is added to it (B96 B.4(j)).
So the total can go above 4. Fix: "…if back-testing shows the model has been missing too often. So never below three."
Cue: "factor ≥ 3 (supervisor) + plus 0 to 1 (back-testing)".

**L2 · N081: "R-B-I set the minimum C-R-A-R at nine percent".** This sounds as if 9 % came with Basel II. RBI's 9 % has
applied since 31 March 2000, and the Basel II guidelines kept it (RBI08A: "one percentage point above the Basel II
requirement"). Fix: "And R-B-I kept its minimum C-R-A-R at nine percent, one point above Basel's eight."

**L3 · N036: "Short claims on other banks, twenty percent."** Basel I gives 20 % to all claims on OECD-incorporated banks
whatever their maturity, and to claims of up to one year on non-OECD banks (B88 paras 37, Annex 2). As a simplification
for an Indian learner it is acceptable, and the cue says "simplified". Optional: "Claims on other banks, the short ones
at least, twenty percent."

**L4 · N078: "several shifts asked".** The recall rows for the home–host question are December 2023, Shift 1 (four rows)
plus rows with no shift given. Fix: "In December twenty twenty-three the paper asked which accord demanded that."
The content itself is confirmed. Basel II para 8 says "home country supervisors have an important role in leading the
enhanced cooperation between home and host country supervisors", and paras 780–782 ("Enhanced cross-border communication
and cooperation") say the same. Add paras 780–782 to F23 and close F23's "settle at the content review" note: the
primary text gives Basel II. The coaching key "Basel III" is a lead only, and the script's "if Basel Two is an option,
pick it" stands.

**L5 · N086: "Banks that met Basel Two still failed".** Many banks that failed in 2007–09 were still on Basel I (the US
never moved its banks to Basel II before the crisis). Fix: "Banks that met the capital rules of the day still failed."

**L6 · Round Q1 (N105–N106) repeats N006–N007 and N023.** Replace it with a recall the lesson teaches but does not test
anywhere else, for example (June 2026 recall on the discount; uses M4's wording):
"One. Under Basel One, at what discount did latent revaluation reserves count in Tier Two?" → N106 opens "Fifty-five
percent. Two. …". Update the cue ✓ Q1 to "55%".

**L7 · N122 / N123: "next class" said twice in a row.** N122 "Next class, we open Pillar Two" and N123 "next class we
open Pillars Two and Three". Fix N122: "Here's the question to carry till then. If the bank checks its own capital, who
checks the bank's check?" (delete "Next class, we open Pillar Two.").

**L8 · N073 (optional): operational-risk definition recalls.** Four or more mapped rows (July 2024, December 2024) ask
which risks the BCBS operational-risk definition leaves out. B01 N097–N099 already teaches this (Basel II para 644), so
it is not a gap. A one-line callback where operational risk enters Pillar One would earn the recall here too: "the risk
from failed processes, people, systems or outside events, which, as you saw in our first class, leaves out strategic and
reputational risk."

### B04 checks that passed
- Herstatt, N009–N013: CPSS96 §2.2.1. 26 June 1974, Cologne, DM paid in, USD due in New York, 10.30 a.m. NY = 3.30 p.m.
  Frankfurt, correspondent stopped payments. §1.1.2: the G-10 response.
- BCBS end-1974, G10, aim, 45 / 28, non-binding, Concordat 1975 (HIST). BIS in Basel.
- Basel I, N033–N042: 8 %, Tier 1 ≥ 4 %, end-1992, credit risk only (B88 paras 44, 50). Weights 0 / 20 / 50 / 100
  (Annex 2; INR G-secs at 0 % under para 36, national currency funded in national currency). Tier 1 / Tier 2 make-up,
  Tier 2 ≤ Tier 1, subordinated debt ≤ 50 %, general provisions 1.25 points (Annex 1 lines 746–756).
- 1996, N051–N065: end-1997, first internal models, daily, 99 % one-tailed, 10 days, ≥ 1 year, ≥ quarterly update
  (B.4(a)–(f)). Higher of previous day's VaR and 60-day average × factor ≥ 3 (B.4(i)–(j)). × 12.5 (A.(b)3). Tier 3: ≥ 2
  years, unsecured, fully paid, market risk only, ≤ 250 % of the Tier 1 for market risk (A.(a)1–2).
- Basel II, N070–N079: pillars; SA / IRB with supervisor approval (paras 50–51). FIRB: bank PD only; AIRB: PD, LGD, EAD
  and M (paras 245–247). BIA / TSA / AMA (para 645). Consolidated, stand-alone, insurance deducted (paras 20–23, 30).
- India Basel II 31 Mar 2008 / 31 Mar 2009, LABs and RRBs out, SA + BIA (RBI08A / P / R). Basel III from 1 Apr 2013
  (MC15).
- N092 "issued, coming April 2027": credit-risk SA (regulatory_updates row 53) and market risk (row 66) are dated. For
  operational risk, RBI's June 2023 Master Direction (id 12520) says "the effective date … shall be communicated
  separately", which is consistent with the repo's row 107 (1 Apr 2027). Re-check at the freeze.
- Sums: every figure re-computed (`check_b04.py`). Key presses work left to right on a basic calculator ("80 × 50 %" →
  40; "28 ÷ 256.25" → 0.1093).
- Give-aways: no pause answered before its hold, apart from M3. The case (Basel I + 1996 charge) does not answer any
  round question (Q7 uses different numbers).
- Spoken text: years and numbers in words; acronyms hyphenated with the full form the first time (B-I-S, B-C-B-S,
  C-R-A-R, I-R-B, P-D, L-G-D, E-A-D, L-C-R, N-S-F-R); no stage tags in spoken lines. Cues match the spoken figures.
- Greeting and goodbye are unique (`greetings.md` row B04).

### B04 coverage
| Sub-topic | Status |
|---|---|
| B3.1 Regulation: necessities and goals | COVERED (N016–N019) |
| B3.2 Need for risk-based regulation | COVERED (N020–N021) |
| B3.3 Basel I | COVERED (N032–N049) |
| B3.4 1996 amendment | COVERED (N050–N068) |
| B3.5 Basel II | COVERED (N069–N084) |
| B3.6 Towards Basel III | COVERED here at overview depth; the stack and buffers are in B05 as planned |
| D2.1 Scope of application | PARTLY (solo / consolidated and the Basel scope are taught; RBI's "consolidated bank" paragraph waits for the freeze read of CA25; finish in B05) |

Mapped recalls: BIS HQ, 1996 market risk, FIRB / AIRB, India 2013, three pillars, CRAR / Cooke formula, home–host are
COVERED. The 55 % discount is PARTLY covered (M4 / L6). Operational-risk exclusions are COVERED in B01 (L8). Credit
rating agencies, NOOP and the Core Principles "10th principle" (no cycle, unverifiable mapping) belong to other lessons
or are dropped.

---

## B04b · findings

**M1 · N016: wrong cycle for the "which is not a principle" question.** The line says both forms came up in December
2023. In the recalls, "how many principles" is December 2023 (Shift 1 and Shift 2), but "which statement is not one of
the principles of SRP" is **June 2023** (row cycle 2023-06). Fix:
"The four principles have come up in two forms: 'how many principles', in December twenty twenty-three, and 'which of
these is not one of them', in June twenty twenty-three."
Cue: "Dec 2023 · how many? · Jun 2023 · which is NOT?". The past-exam line count stays at 4.

**M2 · N074 / N082: the same round wording as B04 and B01–B02 (see B04 M6).** Fix in this lesson's own words:
- N074: "Eight questions now, the way the papers have put Pillars Two and Three. Mark each one. One. Give the full form
  of I-C-A-A-P."
- N082: "The reverse stress test: start from capital wiped out and work back to what could cause it. Six or more right,
  and both mirrors and the window are clear to you. Fewer, and the chapter you slipped on is the one to replay."

**L1 · N036: "By when?" is asked with no hold.** Either add a hold ("By when? … H: 3 s" and move the answer to a new
N036a) or make it a statement: "Then the paper. The I-C-A-A-P document, approved by the Board, goes to R-B-I every year,
and it must reach R-B-I by the end of the first quarter of the financial year, that is, by the end of June."

**L2 · N072: "so it needs more capital or less risk".** At exactly its new line the bank still meets the requirement.
What it lacks is room. Fix: "None. The add-on takes the whole one point. The bank sits exactly on its new line, with no
room to grow, so to lend more it needs more capital or less risk. The bank found the risk; R-B-I set the add-on."

**L3 · N062: the proprietary-items exception.** It is correctly framed as "Basel allows" (Basel II para 819; not in the
CA25 body, Annex III unread). Keep the wording. At the freeze, read Annex III. If RBI carries the provision, change it to
"Basel and R-B-I allow".

**L4 · Plan item not carried: revised Pillar 3 "issued, coming".** plans_B §B04 v3 (12) and regulatory_updates row 109
name a revised Pillar 3 framework effective 1 Apr 2027. That row's source is IIBF Vision (a lead only), and the
Board-approved disclosure policy the plan mentions is already in CA25 para 6(iii) / 245(1), which the script teaches
(N055). Do not add a line until the RBI text is found. Record this in the fact sheet as a freeze item.

**L5 · N090 / greeting: openers shared with other lessons.** "Welcome back, everyone." also opens A11 and B11. The rest
of the greeting is unique, so this is acceptable. Optional: "Welcome back, all."

### B04b checks that passed
- Four principles: wording and the 1+3 bank / 2+4 supervisor split are CA25 para 226(1)–(2), word for word. Purpose,
  three kinds of gap, "capital not the only answer" and early tools are Basel II paras 720–724, 757–760 and CA25 paras
  220–221. The fifteen-risk list (CA25 para 222, counted: 15) and currency-induced credit risk (para 223) match.
- ICAAP: every bank, solo at every tier plus consolidated, foreign branches (para 228(2)). Board ultimately responsible,
  CEO for a branch-mode foreign bank (228(4)(i)). CRO independent, reporting to CEO / MD and Board (228(4)(ii)). Board
  approves the structure (6(i)), assesses at least once a year (7, 229(1)). Document reaches RBI "latest by end of the
  first quarter (i.e., April–June)" (228(8)(iii)). Eight sections (238). Proportionality, independent review, forward
  looking, stress tests (230–235).
- Stress groups A > ₹2,000 bn (full + reverse, regularly), B ₹500–2,000 bn, C < ₹500 bn (Annex IV paras 10–13, 53).
- SREP is RBI's, inside RBS, uses returns + the ICAAP document, no reconciliation, add-on above CCB / CCyB (227(2)–(12)).
  Pillar 2 add-on (para 9).
- Pillar 3: complements (B2 809). Penalty including financial (241). Not externally audited unless specified (243(3)).
  User test (244). Board-approved policy (245(1)). Top consolidated level, stand-alone if not the top (246(1)–(2)).
  Half-yearly, DF-2 / DF-3 / DF-4 quarterly (246(3)). Results or website (246(4)). Unlisted banks too (246 note).
  Regulatory Disclosures Section, home-page link, 3-year archive (247). Five principles (DIS10.13–10.20).
- Pillar 2 trap "credit, market and operational ✗ / all material risks ✓" is supported by B2 para 720, CA25 paras 220,
  222, 227(2). The December 2023 coaching key is rightly treated as a lead.
- Past-exam lines N016, N025, N057, N061 (4). N025 (July 2024 all shifts; December 2026 Board / document), N057
  (December 2026 DF-2/3/4) and N061 (December 2023 five principles) each match a recall row. N016: see M1.
- Case: crore to billion ÷ 100 = 1,800 bn → Group B; 12.5 %; room 1 point = ₹1,800 cr; add-on leaves 0
  (`check_b04b.py`). Key presses work. The case does not answer a round question. The round's Q3 statement 1 echoes the
  N009 trap, which is fine for a trap item.
- Give-aways: none found. ICAAP is not named before N022–N023. SREP is named early (N007) on purpose and recalled at
  N041.
- Continuity: the warm-up answers B04's homework (three risks + one uncovered). The homework (which Tier 1 part Basel III
  wants most) must be answered in B05's warm-up. 11.5 % is recalled from B02, the CRO from B02, stress tests from B02.
- Spoken text: numbers in words, acronyms hyphenated with full forms (I-C-A-A-P, S-R-E-P, C-R-O, M-I-S), no stage tags.
  Cues match the spoken figures.

### B04b coverage
| Sub-topic | Status |
|---|---|
| B3.11 / D2.3 Pillar 2: supervisory review process | COVERED (principles, ICAAP, SREP, stress groups, add-on) |
| B3.12 / D2.4 Pillar 3: market discipline | COVERED (purpose, materiality, policy, audit, frequency, level, where, principles, penalty, proprietary) |

Mapped recalls: ICAAP full form / purpose / Board / document, four principles (how many / which not), Pillar 2 risks,
Pillar 3 meaning, five guiding principles and DF-2/3/4 quarterly are all COVERED. The "CCF case, VaR theory, RWA case"
row (December 2026) is mapped to B04b but belongs to B06 / B09.

---

## Fix list for the author (in order)
B04: M1 N027 · M2 N090 · M3 N110 · M4 N042 (+ B05 note) · M5 N023 · M6 N105 / N113 · L1 N058 · L2 N081 · L4 N078 + F23 ·
L5 N086 · L6 round Q1 · L7 N122 · (L3, L8 optional).
B04b: M1 N016 · M2 N074 / N082 · L1 N036 · L2 N072 · L3 / L4 freeze notes in the fact sheet.
After the fixes: lint, rebuild both voice pages, then lock. No re-review needed if the fixes are applied as worded.
