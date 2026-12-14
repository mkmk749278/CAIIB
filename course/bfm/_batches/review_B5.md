# Content review · batch B5 (B07 c1) · 2026-12-14

Independent content review of `course/bfm/B/B07/script_class.md` c1 ("The risk in the bank's own bonds: market-risk
capital", B3.9 and D2.2 market part). The script is new, so this is a full review, not a diff. Rules as at the 31 Dec 2026
cut-off. Read: the fact sheet `research/bfm/facts/B3.9-D2.2_B07.md`; the session's source extract `b07_sources.md`; the
primary text copies CA25 (Capital Adequacy Directions 2025 as updated 7 Oct 2026, Section D paras 182–212, Tables 30–36,
43, 45, and para 85 on counterparty credit risk), MR26 (Market Risk Directions, 21 Sep 2026, in force 1 Apr 2027), CVA26
(7 Oct 2026, in force 1 Apr 2027), the Tenth Amendment (RBI/2026-27/155, 24 Jun 2026, new para 199 from 1 Apr 2027),
press release 2026-2027/1158 ("transition scalars in effect since April 1, 2024"), the Basel I Master Circular (1 Jul 2013,
× 100/9) and BCBS 1996 (A.1 paras 12–14, Tables 2–3, Annex C.2). Also the 11 B07 recall rows plus the NOOPL / market
RWA / duration rows in `bank_mapped.csv`, `plans_B.md` §B07, the lesson spec, B06 (homework N108), B01–B06 openers,
C01b, C06, C07 / C07b and `greetings.md`.

Tools: `check_b07.py` all 28 checks OK, and every sum recomputed by hand agrees (0.9; 2.8; ladder 0.15 + 0.24 + 0.20 +
0.20 = 0.79, net 1.0 − 0.6 − 0.2 = 0.2; 0.09; 8.1; 7.2; 55; case 2.5 / 4.05 / 9 → 3 + 8.1 + 9.9 = 21 → 262.5; Q6 100;
Q7 6.75; homework 360). Calculator keys all run left to right, one operation at a time (N071 and N080 need interim figures
written down, which is fine without memory keys). `template_lines.py` nothing; `sameness.py --lesson B07` 0 phrases;
`voice_lint.py --fresh` 0 failing (2 parts); no digits in spoken lines; no caret / "Hmm" cues. `plain_check.py` flags
R-W-A in N004 (the known false positive: the full form comes first) and line lengths (hints only; N072 at 104 words is
worth splitting, L8).

## Verdict
**B07 c1: ADOPT WITH FIXES** (1 High · 5 Medium · 14 Low; plus one cross-module Medium for C01b)

Every market-risk rule and number checked is right against CA25: scope (para 182: rate instruments and equities in the
trading book, forex and gold across the whole bank), the HFT-only trading book (para 4(34); RBI/2023-24/128), close of
each business day and daily marking (paras 183, 186), matured-unpaid securities credit-risk only and NPA-like after 90
days (para 184), × 12.5 and the 1.2 / 2.0 / 1.1 scalars with the 1.3 / 3.5 / 1.2 note (para 185), shorts only in
derivatives and Central Government securities (para 187 Note), Table 30 (Central and State Government securities 0;
State-guaranteed 0.28 / 1.13 / 1.80; foreign sovereigns 0 / steps / 9 / 13.5 / 13.5), Table 32 (AAA–BBB steps, BB and
below 13.5, unrated 9), security receipts 13.5 (para 197), the four components (para 192), one ladder per currency with
no offsetting (para 193), the five steps and the 5 % vertical disallowance (para 194), Table 35 (15 bands, 4 + 3 + 8,
1.00 / 0.90 / 0.80 / 0.75 / 0.75 / 0.70 / 0.65 / 0.60 × 5; 5 years in 4.3–5.7 at 0.70), Table 36 (40 / 30 / 30; 40
adjacent; 100 for zones 1 and 3), equity 11.25 % + 9 % on gross positions (para 196), subsidiaries / JVs / unlisted in
the banking book (para 195 Explanation), forex and gold 100 % risk weight, 9 % of "limits or actual, whichever is higher",
in addition to credit-risk capital (para 199). The coming card matches MR26 (SSA, 0.25 / 1.00 / 1.60, duration ladder
kept, 1 Apr 2027) and the Tenth Amendment (9 % of the actual shorthand NOP, structural positions excludable, 1 Apr 2027).
The offsetting order and "matched = the lesser of the absolute values" follow BCBS 1996 Annex C.2, and the ladder
example is a correct application (vertical in the box, then within zones, then adjacent zones, then zones 1–3, residual
net position in full; zones 2 and 3 are both short, so nothing to match there). The maturity-method 10 % trap is right
(BCBS 1996 A.1 para 12). The × 100/9 trap is right for the Basel I Master Circular (para 2.5.6.2). The warm-up answers
B06's homework N108 exactly (HFT G-secs: credit RW 0 but a market-risk charge). Homework N099 (gross income average
₹360 cr) sets up B07b.

Past-exam mentions: four, each naming a cycle in the recalls: Dec 2023 "Standardised Duration Approach" (six rows),
Dec 2024 vertical disallowance description, Jun 2023 "Case study on horizontal disallowance" (medium confidence), Dec
2026 NOOPL "risk weight" / "Basel III FX capital charge". Coverage of the recall rows is good: approach, formula (MD ×
assumed yield change), vertical description, horizontal case, NOOPL charge and risk weight, market RWA from the charge
(2024-12, FP1 Q99) can all be answered from the lesson.

The High is one wrong statement on the coming card: a CVA capital charge exists today. The Mediums are one
misleading classification (the investment categories), forward references presented as past learning (the treasury
module comes after B07), an unreconciled 100 % risk weight vs × 12.5, a round item that repeats a chapter check, and
template wording copied from earlier lessons (homework opener, round opener, goodbye).

---

## High

**H1 · N072 (spoken and cue): "A separate charge also starts then for C-V-A risk" is wrong. A CVA charge exists today.**
CA25 para 85(1): the total counterparty credit risk charge covers default risk "as well as credit migration risk …
(such losses being known as credit value adjustments or CVA)"; para 85(3) "CVA risk capital charge: (i) The banks are
also required to compute an additional capital charge towards CVA…", with a formula and a worked illustration
(₹3.86 crore). CVA26 para 29: "Upon coming into effect … on April 01, 2027, para 85(3) of [CA25] shall stand repealed."
So on 1 Apr 2027 the CVA charge moves to its own Directions and a new method (the basic approach, BA-CVA). It does not
start then. As written, a learner will answer "India has no CVA capital charge until 2027", which is wrong for an exam
on rules to 31 Dec 2026.
Fix N072 spoken, last part: "…The duration ladder stays. And the charge for C-V-A risk, credit valuation adjustment,
the fall in a derivative's value when the other side's credit weakens, moves to its own Directions, with a new basic
approach. Today it sits inside counterparty credit risk. For exams on rules up to December twenty twenty-six, answer
from today's rules." Cue: "… · C-V-A charge: today inside counterparty credit risk (CA25 para 85(3)) → from 1 Apr 2027
its own Directions, basic approach (BA-CVA) · …". Fix the fact sheet F33 too ("replaces CA25 para 85(3)", CVA26
para 29).

---

## Medium

**M1 · N006 (and the N006–N007 trays): "three groups: H-T-M, A-F-S and H-F-T" misstates the investment categories.**
Under the Investment Portfolio Directions 2025 (CA25 para 195 Explanation; para 197 Explanation) the three categories
are HTM, AFS and FVTPL, and HFT is a sub-category inside FVTPL; unlisted equity and security receipts can sit in
"FVTPL (non-HFT)", in the banking book. C07b teaches exactly that (N020, N061–N062: "the H-F-T drawer … belongs to
F-V-T-P-L"). B07's three groups contradict C07b and lose the point that FVTPL non-HFT is banking book.
Fix N006: "But not every bond the bank owns is charged for it. A bank sorts its investments into held to maturity,
H-T-M; available for sale, A-F-S; and fair value through profit and loss, F-V-T-P-L. Inside that last group is a
drawer called held for trading, H-F-T: the ones bought to sell soon at a profit. Which sits in the trading book?"
Fix N007, second sentence: "…the trading book means H-F-T and nothing else. H-T-M, A-F-S, and the rest of F-V-T-P-L
are the banking book…". Cue N006: "three trays H-T-M · A-F-S · F-V-T-P-L, with an H-F-T drawer inside the third";
N059 cue may add "unlisted → banking book (FVTPL non-HFT or AFS)".

**M2 · N033, N060, N066: the treasury module is spoken of as already met, but it comes after B07.**
Course order is A, B, C, D. Modified duration is taught in C06, the net open position and the shorthand method in C01b
(`plans_B.md` §B07 lists modified duration as a JAIIB prerequisite with "full lesson C06"). No Module A or B lesson
teaches the net open position or the shorthand method (grep: only an A00 card mentions open positions). N066 then
relies on "the shorthand method you know from the treasury module", which a learner in course order does not know.
Fixes:
- N033: "…A quick reminder from your JAIIB days: modified duration tells you roughly what percent a bond's price falls
  when its yield rises by one percentage point. The treasury module works it out in full." Cue "(C06)" → "(JAIIB · C06
  later)".
- N060: "Now currencies. The net open position is what the bank is left holding in each foreign currency at the end of
  the day, bought minus sold. The treasury module builds it in full. The Board sets a limit on it overnight, …".
- N066: "…nine percent of the actual open position only, worked out by the shorthand method: add up the currencies
  where the bank is long, add up those where it is short, and take the bigger total, plus gold. And a bank may leave
  out…". Cue as now.

**M3 · N061 / N068 / case: "a hundred percent risk weight" and "× scalar × 12.5" are never reconciled.**
Para 199 says forex and gold open positions "attract risk-weight of 100 per cent. Thus … capital charge at 9 per cent";
para 185 then scales the charge (× 1.1) and multiplies by 12.5. So the lesson's own method turns a ₹100 cr limit into
₹123.75 cr of R-W-A (N078–N082), not the ₹100 cr a learner expects from "100 % risk weight". The Dec 2026 recall asked
the NOOPL "risk weight", and coaching keys often answer forex RWA as the position itself. Without one line, a learner
cannot tell which number a question wants.
Fix: after N064 add N064a: "Where does the hundred percent come in? It's only where the nine percent comes from: nine
percent capital on a hundred percent weight. If a question asks the risk weight, say a hundred percent. If it asks for
the R-W-A, take the charge through the scaling and the twelve point five, as we'll do in a moment." Cue: card "risk
weight on NOOPL → 100 % · capital → 9 % of the higher · R-W-A → charge × 1.1 × 12.5" [F26, F28, F29].

**M4 · N084 Q1 repeats the chapter-one check word for word in substance.**
N017 asks "And an A-F-S bond?" and N018 answers "No market-risk charge; it's banking book, so credit risk." Q1 asks the
same thing. Meanwhile the most-recalled B07 question (Dec 2023, six rows: "which approach does RBI prescribe?") is
not in the round; it is only stated in N013, never asked.
Fix N084: "Eight more, the way the paper puts them. Say yours, then hear mine. One. The approach R-B-I prescribes for
the market-risk capital charge?" N085: "The standardised duration approach. Two. Under the duration method, …". Cue
✓ Q1 "standardised duration approach". (Also fixes the "Answer each before I do" copy, M5.)

**M5 · Template wording copied from earlier lessons (sameness rule).**
- N002 "First, the homework." is the exact opener of B04b N002 and B06 N002. Fix: "Last class ended on a puzzle. A
  hundred crore of Government of India bonds, held for trading, credit risk weight zero. So, no capital at all?"
- N084 "Answer each before I do." is in A00 N154, A07 N51, B01 N152 and B02 N142. Fix as in M4.
- N101 goodbye stitches B06's goodbye ("That's one customer weighed, line by line.") to B04's ("Let the timeline
  settle, and next class we…"). Fix N101 and the header: "And there's the bank's own desk, priced in capital, band by
  band. Keep that three-year average handy; next class it tells us what a slip by people or systems costs." Add the
  B07 row to `greetings.md` (Module B section) with the new goodbye.

---

## Cross-module (for the session that owns C01b)

**X1 (Medium for C01b) · C01b's capital line contradicts today's rule.** C01b's case charges "forty-nine times zero
point zero nine: four point four one crore" on the actual shorthand NOP, and its limits section says "from one April
twenty twenty-seven, RBI changes how the open position is worked out; the charge stays nine percent of it". Under CA25
para 199 today the charge is 9 % of the higher of the NOOPL and the actual position; 9 % of the actual shorthand NOP is
the Tenth Amendment rule from 1 Apr 2027. Once B07 locks, a learner meets two different answers for the same sum. C01b
fix: in the case step two, "…the nine per cent charge on today's rule is on the higher of the Board's limit and the
actual: here the case gives no limit, so on the actual, four point four one crore; from April twenty twenty-seven it is
always the actual". Already logged in `course/bfm/B/STATUS.md`; keep it there for the Module A/C session.

---

## Low

**L1 · N014, N042: "an older maturity method" / "The old maturity method".** In BCBS 1996 the maturity method is the
main standardised method and the duration method the alternative (A.1 para 14); neither is older. Fix N014 "…and a
second Basel method, the maturity method." N042 "Basel's other method, the maturity method, used ten percent here."

**L2 · N015: "banks could use a special Tier Three capital".** Basel allowed it; the line can be heard as Indian banks
having used it. Fix: "Basel's market-risk amendment of nineteen ninety-six let banks use a special Tier Three capital,
only for market risk." (Also drops "Basel One's", which reads as a separate accord.)

**L3 · N023 / node 2: "the same three steps" for company bonds.** Table 32 prints 1.14 for 6–24 months, not 1.13 (the
cue notes it, the map node says 1.13). An option set built from Table 32 will show 1.14. Fix the cue to "0.28 · 1.14 ·
1.80 (Table 32; sovereign tables 1.13)" and keep the spoken "same three steps"; never use that cell in a sum (none does).

**L4 · N048: "A case built on exactly this cross-zone step came up in June twenty twenty-three."** The recall row says
only "Case study on horizontal disallowance under market risk" (medium confidence). Fix: "A case on the horizontal
disallowance came up in June twenty twenty-three." Better placed after the answer (N049) than between the question and
its hold.

**L5 · N068: "one divided by eight percent".** India's minimum is nine (B05), so a learner may wonder. Fix: "It's one
divided by Basel's eight percent minimum, so that…".

**L6 · N057: the equity charge has two qualifiers left out.** Para 196: 11.25 % "or the charge warranted by the external
rating, whichever is higher"; Tables 37–39 set other figures for equity in banks, other financial entities and
non-financial holdings over 10 % (100 %). Cue only: "11.25 % or the rating-based figure if higher · bank / financial
entity equity: Tables 37–38".

**L7 · N033: "rises by one percent".** Say "one percentage point" (or "one percent, that is a hundred basis points"),
as C06 does; done in the M2 fix.

**L8 · N072 at 104 words carries six facts in one breath** (name, scalars, specific figures, ladder, CVA, answer rule).
Split after "…the simplified standardised approach;" into N072 and N072a, the CVA part (H1) as its own line.

**L9 · N041 "longs of four crore and shorts of three crore".** These are price sensitivities, not market values (the
header says so; the spoken line does not). Fix: "In one box, long sensitivities of four crore and short ones of three
crore."

**L10 · N055 "That's the shelf, box by box." and N101 "box by box".** Same phrase twice; vary N055: "The vertical, inside
each box, always first."

**L11 · N098 "So now you can…"** opens the close of every Module B lesson (B01–B07). Vary: "You can now name what's
charged…" is used in later lessons too; try "Today's toolkit: what's charged and where, the specific charge, …".

**L12 · N099 homework: "net interest income plus its other income".** RBI's gross income is net interest income plus
net non-interest income. Fix: "…roughly its net interest income plus its net other income…". B07b's warm-up should
answer ₹360 cr.

**L13 · Voice: "N-O-O-P-L" becomes plain "NOOPL"** in the voice text (as in C01b), which a voice may read as a word.
Consider adding NOOPL to `keep_spelled` in `say_it_right.json` (shared file: note in `course/bfm/B/STATUS.md` for the
Module A session; C01b's voice page would need a rebuild).

**L14 · Fact sheet:** F33 should cite CA25 para 85(3) as today's CVA charge and CVA26 para 29 (repeal); F3 should say
HFT is a sub-category of FVTPL (M1).

---

## Checked and fine (no change)
- Holds: every pause question has its hold before the answer (N002, N006, N011, N016, N019, N025, N029, N032, N037,
  N039, N046, N048, N050, N053, N056, N063, N070, N073, N077, N079, N081, round items).
- Round items Q2–Q8 do not repeat a chapter check or the case and are not answered by the lines just before them (N083's
  trap names "the limit is higher" but Q7 reverses it, actual higher, which is a fair twist).
- Ladder example matches BCBS 1996 Annex C.2's procedure; net position after all offsets equals the plain sum (0.2).
- Every short form spoken with its full form first (H-T-M, A-F-S, H-F-T, N-P-A, R-W-A, N-O-O-P-L, C-V-A, F-R-As as
  "forward rate agreements"); numbers and years in words throughout.
- The coming-rules card keeps today's figures as the exam answer and dates the new ones (MR26 para 2, CA10 para 3(ii),
  CVA26 para 2).
