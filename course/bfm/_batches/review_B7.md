# Content review · Module B batch 7 (B08 c1, B09 c1.1, with pqB7 Gemini edits) + check of the review_pastqB3 fixes (B09b, B10, B11, B11b) · 2026-12-15

Independent content review (fresh session). Rules as at the 31 Dec 2026 cut-off. Scripts not edited.
Part A checked B08 and B09 in full, including the Gemini edits in commit 74a49b2. Every fact was checked against its
fact sheet, and where the risk was real, against the primary text:
- CA25 local text: para 185 (× 12.5 for market risk), para 219 (× 12.5 for operational risk), para 222 (the "three
  specified risks" and the not-captured list), Annex IV (stress testing);
- Dividend Directions 2026: para 4(1) (adjusted PAT), para 7(3), Table 1;
- the Guidance Note on Market Risk Management of 28 Nov 2025 (GN25), full text: paras 1, 5–9, 13, 15, 17, 19–26, 28,
  30, 34.

Every sum was recomputed, and every key sequence checked left to right on a basic calculator. Every past-exam mention
was checked against `research/bfm/recalls/bank_mapped.csv`. Part B checked the diff of commit 91a6b2b against each
finding of `review_pastqB3.md`, and looked for new faults.

## Verdicts

| Lesson | Verdict | High | Medium | Low |
|---|---|---|---|---|
| B08 c1 | **ADOPT WITH FIXES** | 0 | 4 | 6 |
| B09 c1.1 | **ADOPT WITH FIXES** | 0 | 2 | 6 |
| B09b c2 (fix check) | **ADOPT WITH FIXES** | 0 | 0 | 3 |
| B10 (fix check) | **ADOPT WITH FIXES** | 0 | 0 | 2 |
| B11 c4 (fix check) | **ADOPT WITH FIXES** | 0 | 0 | 2 |
| B11b c2 (fix check) | **ADOPT WITH FIXES** | 0 | 3 | 3 |
| **All** | | **0** | **9** | **22** |

Verifications:
- **Numericals: all correct.**
  - B08 sums: N003–N004 (12,500; 8.8 %; short 25); N010 (12,500); N020–N030 (1,025 / 1,275 / 275 / 1,550; 8.2 /
    10.2 / 12.4 %); N034–N035 (2.7, 1.2); N038–N040 (140, 28, 150); N047–N050 (15,000; 6.83 / 8.5 / 10.33 %; gaps
    175 / 150 / 175); N051 (175 of CET1 gives 8 / 9.67 / 11.5 %); N055 (9.5 %); N057 (12.5); N062 (25); N068 (12,222
    and 490); N073–N078 (3.75 %; 31,875; 1,360; 85; 10.2).
  - B08 round Q1–Q8: 6.5 % → keep 80 %; 40; 200; 11,750; 3.5 %; band of 20 %; 1,080 and 15,000; 10,000.
  - B09 sums: N003 (11.65) and the homework (√10 × 2 = 6.32). Every key sequence works left to right; "÷ n %" is used
    as elsewhere in the course.
- **Charge to RWA**: B08 multiplies by 12.5 throughout (CA25 paras 185 and 219). The 100/9 method is taught only as a
  trap (N011, N068), but N011's label for it is wrong (B08-M1).
- **CCB, D-SIB, dividend, leverage** (B08 N031–N041, N052–N053, N060–N065, N074): these match F1, F9–F12, F14, F16
  and F17. Adjusted PAT is PAT less 50 % of net NPA (DIV para 4(1)). The bands run from 8 + z, with the 75 % of PAT
  overall cap.
- **GN25 (B09)**: confirmed.
  - The four-tier set-up is para 19, and the Board sets limits for liquidity, interest rate, FX and equity price risk
    (para 20). The RMC approves limits and stop-losses (para 21). Limit requests go to the RMC every year, and
    stop-losses are approved by Top Management (para 6). Rate reasonability is para 7, and stress tests are run
    "preferably on a quarterly basis" (para 9).
  - Model assumptions are reviewed every year (para 13), and validation is independent (para 15). The five report
    qualities are unranked (para 17). The middle office reports to ALCO, "independently of the treasury function"
    (para 22).
  - The RMC gives a discretionary proprietary limit (para 24). The dealing-room manual covers the FEDAI / FIMMDA
    codes, the broker rules, mandatory leave and rotation (para 25). The back office handles confirmations, nostro /
    vostro reconciliation, rates sourced independently of the dealing room, limit reporting and dual control
    (para 26).
  - Bank-wide VaR limits come from Top Management and include forex, gold and derivatives (para 30). The middle
    office watches PVBP daily (para 30). VaR may be adjusted for liquidity (para 34).
- **Homework chain: correct.** B07b's +25 % RWA → B08 warm-up 8.8 %. B08's ₹500 cr × 1 % × 2.33 → B09 warm-up
  ₹11.65 cr. B09's 1-day VaR ₹2 cr → B09b warm-up √10 → ₹6.32 cr. B09b's ₹50 cr at 1 % → B10 warm-up ₹1.165 cr and
  ₹2.33 cr. B10 → B11 was already checked in review_pastqB3. B09's goodbye ("a number on a bad day, three different
  ways") matches B09b's new greeting.
- **B09 ↔ B09b consistency**: the bank (Godavari), the dealer (Kiran) and the middle-office officer (Lata) match.
  The middle office reports to ALCO, independent of treasury, in both lessons (B09 N033, B09b N021a). Two small
  mismatches remain (B09-M2, B09b-L1).
- **Past-exam mentions**:
  - B08 (4): N010, N036 and N087 match their bank rows. N066 overstates its row (B08-M2).
  - B09 (4): N010 (2023-06 and 2024-12 rows), N064 (2026-06) and N080 (2023-06) match. N039 matches a 2026-12 row
    mapped to B09b (topic is B09's, fine), but it echoes a recall key that contradicts GN25 (B09-M2).
  - B10 (3), B11 (3 lines, 2 cycles) and B09b (4) are within the cap. **B11b has 5** (B11b-M3).
- **B11 FRM figure**: the RBI (Commercial Banks – Fraud Risk Management) Directions, 2026 exist (31 Jul 2026,
  RBI/DoS/2026-27/412). I could not open para 22 in this session. The fact-sheet row was re-checked by the author on
  2026-12-15. I accept it, with a freeze re-check (B11-L2).

---

## B08 · One bank, one page: the capital case: ADOPT WITH FIXES (0 H / 4 M / 6 L)

**M1 · N011: "the old Basel One way" is wrong.**
- Basel I had no operational-risk charge.
- Converting charges to RWA by 100/9 was RBI's own earlier Basel II-era method, tied to the 9 % minimum. F7 calls it
  only "the old rule".
- Fix: "And if a coaching key in front of you shows a smaller total? It probably divided by nine percent, the way
  R-B-I's older capital rules did it. Today's text multiplies by twelve point five; choose that when both are
  offered. And read every label: a table may mix ready R-W-A figures with capital charges, and only the charges are
  multiplied."

**M2 · N066: the past-exam claim overstates its row.**
- The only 2026-12 B08 row is an exam-analysis topic list: "D-SIB, RWA case study, CAR, Haircut case study". It does
  not show that a D-SIB sat *inside* the RWA case.
- Fix N066: "December twenty twenty-six asked about D-S-I-Bs in the same paper as an R-W-A and capital ratio case, so
  be ready to bring the two together on one page."
- Cue: "past-exam tag 'Dec 2026 · D-S-I-B and an R-W-A / C-A-R case'".

**M3 · N070: the cue shows the wrong answer.**
- The cue's answer box reads "no: C-E-T 1 only", copied from N043/N055. The spoken answer is growth ₹175 cr against
  ₹12.5 cr and ₹25 cr.
- Fix the cue: "1 S: answer box 'growth ₹175 cr C-E-T 1 · Pillar 2 ₹12.5 cr · D-S-I-B ₹25 cr' · 2 M: node 3 'push it:
  R-W-A growth · Pillar 2 add-on · D-S-I-B · largest gap in C-E-T 1' · H: 1 s".

**M4 · N079: the claim contradicts the lesson's own numbers.**
- The line says "A bank can look fine on one and fail the other, as Godavari just did in its D-S-I-B version."
- In that version Godavari also failed the CET1 bar (8.2 < 8.4, N061–N062), so it did not "look fine" on the
  capital ratio.
- Fix: "Why two rulers at all? The capital ratio trusts the risk weights. The leverage ratio trusts nothing: every
  rupee of exposure counts the same. A bank can look comfortable on one and fail the other: Godavari's twelve point
  four percent total capital looks healthy, yet as a D-S-I-B its leverage falls short."

**L1 · N025a cue tag.** The general-provisions list is F4, not F3. Fix: "[F4]".

**L2 · N058a cue tag.** Stress testing is not in F11. Its source is CA25 para 222 ff (ICAAP) and Annex IV.
- Fix: add a fact-sheet row "Pillar 2 / ICAAP stress tests: extreme but plausible scenarios (CA25 paras 223, 2xx;
  Annex IV)" and tag that row.
- The 2026-06 recall "Stress testing … extreme but plausible" (lesson2 B08) backs the line.

**L3 · N031a: the reason given for ignoring total assets is wrong.** "They belong to leverage" is loose: leverage
uses the exposure measure, not total assets.
- Fix the last sentence: "And if total assets are printed, leave them alone: they are not R-W-A, and they never enter
  this ratio."

**L4 · N071: the chapter-4 opener re-asks what N069–N070 answered seconds earlier.**
- Fix: "Recall first. Under the Pillar Two push, what was Godavari's new total-capital bar, and its shortfall?"
- Answer, N072 start: "Twelve and a half percent, twelve and a half crore short. Now the page's last line: …"

**L5 · N021: "the A-T 1" is not re-glossed.** It is the first time in the lesson that "A-T 1" is spoken.
- Fix: "Question two: the A-T 1, Additional Tier One. The perpetual non-cumulative preference shares are its classic
  instrument, so two hundred and fifty crore. Tier One is then?"

**L6 · N010a: one condition is missing.** The Basic Indicator Approach averages only the years with positive gross
income (CA25 paras 214–219; B07b).
- Fix: "…the page gives three years of gross income instead: average the years with positive income, take fifteen
  percent, as in the operational-risk class."

---

## B09 · Who watches the dealers: ADOPT WITH FIXES (0 H / 2 M / 6 L)

**M1 · Round Q2, Q3 and Q6 repeat the lesson's own pause questions.**
- Q2 (N082, "to whom does the middle office report") is N032's question and was answered again in the case (N070–N071)
  a minute earlier.
- Q3 (N083, confirmations) is N026's question and the chapter-2 check (N037).
- Q6 (N086, market liquidity risk's name) is N057's question.
- Replace each with a point the lesson teaches as a statement but never asks:
  - N082: "The Board. Two. Who may give the dealing room a discretionary limit for positions of its own?" Cue Q2
    "discretionary limit: who?". H: 3 s.
  - N083: "The Risk Management Committee. Three. Treasury payments run under at least how many people's control?"
    Cue ✓ Q2 "R-M-C"; Q3. H: 3 s.
  - N084 start: "Two: dual control, in the back office. Four. …" Cue ✓ Q3 "dual control".
  - N086: "… Six. The risk that a bank can't meet its payments as they fall due: its name?" Cue Q6. H: 4 s.
  - N087 start: "Funding liquidity risk; tonight's market liquidity is about selling a position. Seven. …" Cue ✓ Q6
    "funding liquidity".
  - N089's "Missed a who-does-what?" pointer stays as it is.

**M2 · N039: the past-exam line echoes a recall key that GN25 contradicts, and it sits after the chapter close.**
- The 2026-12 row's key lists "MTM valuation … reporting to CRO". N039 says "marking positions to market, stress
  tests". Neither appears in GN25's middle-office paragraph:
  - para 22: monitoring, measurement, analysis, simulations, reporting to ALCO;
  - para 26(iii): the back office sources the rates for valuation;
  - B09 N028 itself gives rates to the back office.
- N039 also follows the chapter-2 map node and the 1 s chapter-end hold (N038).
- Fix: move it to just before N037, and say:
  "The middle office's duties came up in December twenty twenty-six: independent monitoring and measurement, checking
  the use of every limit, the what-if simulations, and reporting to ALCO. An option that has it reporting to the
  treasury head, or confirming deals, is the planted wrong one."
- Cue: "Dec 2026 · middle-office functions".

**L1 · N010: "R-B-I's own note calls it that" overstates the source.** GN25 speaks of "Price Risk" for what its models
measure (paras 8, 28); it never says "also called".
- Fix: "Price risk. R-B-I's note itself speaks of price risk when it measures this. The paper asked …".

**L2 · N029a: an exception is missing.** GN25 para 25(iv)(c) says broker notes are due "before close of business each
day or exceptionally by beginning of the next business day".
- Fix: "…and the broker's notes reach the back office before close of business that day, or, exceptionally, first
  thing the next."

**L3 · N047: the breach procedure is unsourced.** "Cut back to the limit, or a higher authority signs off on keeping
it, in writing" is not in any text read. The fact-sheet flag allows only "reported upward by an independent office".
- Fix: "Lata's screen flags it, and she reports it upward, not to Kiran's own desk alone. Usually the position is cut,
  or someone above the desk decides on it. What never happens is Kiran quietly waiting for the market to come back."

**L4 · N095 cue.** "report order" contradicts N053 (no ranking today). Fix: "report qualities".

**L5 · N007a tag.** "On- and off-balance-sheet positions" (the BIS definition) is not in F2's text. Add it to F2
(Basel 1996 Amendment, Part A I.1).

**L6 · Stop-loss recall key.** Three 2025-12 rows (mapped to C01b) give "Mid Office" as the answer to "who sets and
deals with stop-loss limits".
- B09 teaches the correct split: the RMC approves, Top Management approves triggers, and the middle office monitors.
- Add a trap card to N047's cue: "middle office watches stop-losses ✓ · sets them ✗ (R-M-C / top management)".

---

## B09b · fixes from review_pastqB3: ADOPT WITH FIXES (0 H / 0 M / 3 L)

All fixes applied correctly:
- **H1**: N026 and N027 are clean, and N026a is gone.
- **M1**: N021a now reports "to ALCO … independent of the treasury", which matches B09 N033 and GN25 para 22. N021b
  is deleted, and round Q4 is replaced by the traffic-light item: 3 exceptions → green, multiplier 3 (correct per
  N090).
- **M2**: "VaR" everywhere; "RBI's" in N038; FRTB expanded in N094; BCBS expanded in N105i.
- **M3**: N004 no longer claims "6/7 cycles".
- **L1**: N092 red-zone wording fixed.
- **L2**: Q7 is now ρ = −1, and √(36 + 64 − 96) = 2 = 8 − 6 (correct).
- **L3**: N066j key presses spelled out (4,000,000 = 40 lakh).
- **L4**: coverage rows updated.
- **Story move**: Kiran, Lata and Godavari are in N008, N009, N046, N066a–b. No "Rohan", "South Bank" or "Farhan" is
  left in the spoken lines.

**L1 · N021a recalls things B09 never taught.**
- "Remember Lata's middle office from last class: it values the book daily … runs the stress tests". B09 gives
  valuation rates to the back office (N028) and never says who runs stress tests.
- Fix: "Remember Lata's middle office from last class: it measures the risk every day, watches VaR, the stop-loss and
  the other limits, prepares the what-if simulations, and reports to ALCO, the Asset Liability Committee, independent
  of the treasury."
- Cue: "Middle office: daily risk · VaR & limits · simulations → ALCO, not treasury".

**L2 · N021c duplicates B09's mention.** The 2026-12 middle-office row is now B09's past-exam mention (B09 N039).
Delete N021c; B09b then has 3 mentions.

**L3 · Stale header.** "Story: Illustrative Mumbai treasury dealing desk…" should read "Godavari Bank's trading floor
(Kiran, dealer; Lata, middle office), as in B09; figures illustrative".

---

## B10 · fixes from review_pastqB3: ADOPT WITH FIXES (0 H / 0 M / 2 L)

All fixes applied correctly:
- **H1**: N091a gives five ratios, a score for companies not individuals, and 95 % one year / 72 % two years before
  failure (Altman 1968; fact-sheet row updated). Round Q4 now asks this.
- **M1**: the duplicated UL check is gone.
- **M2**: the Q4 repeat is gone.
- **M3**: DSCR, EBIT and RAROC are expanded, and N076 points to Module D for the method.
- **L1**: N039 consultant wording fixed.
- **L2**: N086a now cites Jun 2023 and Jun 2026 (bank rows confirmed).
- "Zed-prime" and "Zed-double-prime" fixed. No new fact fault.

**L1 · N091a cue tag.** The accuracy figures were added to the zones row, which the script cites as F37, not F35.
Fix: "[F37]". Also move the parenthetical "(coaching keys say '12 months' …)" out of the cue line into a cue note, so
the cue parser does not show it.

**L2 · N109 near-repeats round Q1.** The new mixed check (recovery 80 % → LGD) tests the same step as round Q1
(N108a, recovery 75 % → LGD) about a minute earlier, and N068–N069.
- Fix N109: "Now mix them, the exam way. One. A credit conversion factor changes which of the three: P-D, L-G-D or
  E-A-D?"
- N110 start: "E-A-D: it turns the undrawn part into exposure. Two: …"
- Cue: "1. CCF changes PD, LGD or EAD?" / "1. EAD ✓".

---

## B11 · fixes from review_pastqB3: ADOPT WITH FIXES (0 H / 0 M / 2 L)

All fixes applied correctly:
- **M1**: any account can be red-flagged (N042). ₹3 cr is the CRILC RFA reporting threshold, with reporting within
  7 days (N043), and N048a / N056 say "reporting threshold". The new Q1 (₹2 cr account: red flag yes, no CRILC
  return) and the reworded Q7 statement are consistent with fact row 14.
- **M2**: N027a's pricing build-up is sourced, and the recall key is no longer taught as a rule.
- **M3**: N077b uses credit-equivalent exposure; the sums are unchanged (1,550; 1,850 against 1,750; 26.43 %).
- **L2**: Q4 is now a term loan 40 days overdue → SMA-1 (31–60 days), which is correct.
- **L1 / L3**: the header now names the 2026 Fraud Risk Directions; status reset.

**L1 · N027c and N027d cite December 2023 twice, back to back.**
- Merge them: "A December twenty twenty-three question listed pricing factors and slipped in operating income. It is
  not a pricing factor, because pricing looks at the borrower's risk and the bank's required return."
- Delete N027c, and keep its badge on N027d's cue.

**L2 · Freeze re-check.** Confirm FRM Directions 2026 (31 Jul 2026) para 22, the ₹3 crore RFA return to CRILC within
7 days, in the published text at the freeze. A web search here confirmed only that the Directions exist and define
red-flagged accounts.

---

## B11b · fixes from review_pastqB3: ADOPT WITH FIXES (0 H / 3 M / 3 L)

Fixes applied correctly:
- **H1**: the round now sits before N078, so the map recap is whole.
- **M1**: haircuts are recalled from B06 (N010a), and Q6 is replaced (net worth 600 → non-retail, correct per F18).
- **M2**: N024a gives both halves of the bullet rule; N023 adds cash credit; N027, N037b, N077c–d say "bullet
  principal".
- **M3**: N049 says the investor is the protection seller; N050b and N055–N056 say "investor".
- **M4**: practice Q2 and round Q4 replaced.
- **M5**: the short forms are expanded.
- **L1**: N029 gives the base and the exclusions.
- **L2**: "now" is dropped in N065.
- **L3**: "small table" in N081 and B12 N002.
- **L4**: N028c no longer mentions the tenor.
- **L5**: the CLN-issuance claim is dropped from the spoken lines; N057–N058 have a new recall pair.
- **L6**: header lines added; phone icon gone.
- **L7**: coverage row updated.
- The new round Q5 (spread widens, no default → CSO) is taught at N051 and is correct.

**M1 · N049 cue still carries the dropped claim.** The on-screen note reads "(Indian banks barred from issuing CLNs)".
The spoken line no longer says this, and the fact sheet now records that no primary line was found.
- Fix the cue: "1 N: 'Double risk: reference entity + note issuer · investor = protection seller' [F13]".

**M2 · N075 cue shows the old question.** The screen reads Practice Q2 "Can an SFB be a CDS market-maker?" while the
voice asks whether an individual can buy CDS protection.
- Fix: "2 S: Practice Q2 'Individual buys CDS to hedge her bond?' · H: 4 s".

**M3 · Five past-exam mention lines (cap is 4).** They are N010f, N028b, N028c, N047a and N050a. N028b and N028c are
both about MRR, back to back.
- Fix: fold N028c's examiner framing into N028b and drop N028c's year:
  "N028c · Watch how the examiner frames this: one of those papers asked for the MRR as a typed figure with no
  options, and an RMBS stem may name an NBFC originator to bait you into ten per cent instead of five."

**L1 · N057's recall comes too soon.** The recall ("what does the CDS protection buyer pay?") was stated in N043 and
again in N050b, about a minute before.
- Fix: "Now India's rules. But first: which instrument pays when a spread widens with no default?" Answer, N058
  start: "The credit spread option. Now RBI's Credit Derivatives Directions …".
- This clashes with round Q5. If the author keeps Q5, use instead: "But first: in a T-R-S, who absorbs a price drop
  on the bond?" Answer: "The total-return receiver."

**L2 · Round Q7 (N077m) recycles three in-lesson checks.** Its four options include the IO strip (N029), the liquidity
facility (N041 recall) and the 3-year MHP (N039 check). The pastqB3 M4 note on the IO strip was not acted on.
- Fix N077m: "Question seven: which statement is NOT true? Re-securitisation is prohibited; a cash-credit line can be
  securitised; RMBS takes five per cent MRR; the originator's total exposure is capped at twenty per cent."
- N077n: "A cash-credit line can't: revolving lines are barred from securitisation."

**L3 · N081 cue.** The cue still says "Draw 2×2 table". Fix: "Draw a small table: CDS vs TRS vs CLN vs CSO".

---

## Summary of what must change before lock
- **B08**:
  - M1: N011 "older R-B-I rules", not Basel One.
  - M2: N066 past-exam wording.
  - M3: N070 cue answer.
  - M4: N079 claim.
- **B09**:
  - M1: round Q2, Q3, Q6 replaced.
  - M2: N039 reworded to GN25 and moved before N037.
- **B11b**:
  - M1: N049 cue (CLN ban).
  - M2: N075 cue.
  - M3: merge N028b / N028c to keep 4 mentions.
- **Lows**: as listed. B09b-L1 and B09b-L2 keep B09 and B09b in step.
