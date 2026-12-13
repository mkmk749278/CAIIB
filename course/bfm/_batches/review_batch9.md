# Batch 9 content review (D01, D01b, D02, D03, D04)

Reviewer: independent content agent, 2026-12-13. Scope: `diff -B` of each new `script_class.md` against the locked
`script_class_c3.md`, every changed line checked against the fact sheets (D1.1_D01, D1.2-D1.3_D01b, D3.1_D02, D3.2_D03,
D3.1-D3.2_D04) and the sums re-run, then a listener skim of each whole script. No stage tags inside spoken lines beyond
the existing `[warmly]` / `[seriously]` voice tags; `tools/voice/template_lines.py` lists nothing for any of the five;
`sameness.py --lesson` lists no template phrase for any of the five. Every announced question count matches the
questions asked (D01 N110 three; D01b N050 three, N066 two; D02 N113 two, N118 three; D03 N037 three, N090 three).

**Totals: 0 High, 1 Medium, 5 Low.**

## Spot checks asked for

| Line | Check | Result |
|---|---|---|
| D03 N033–N034 | UFCE bands | ✓ F15 (IRACP25 para 84; CRM25 para 58(3) Table 1): ≤15 % 0; >15–30 % 20 bps; >30–50 % 40; >50–75 % 60; >75 % 80 bps + 25 pp RW. Cue matches |
| D03 N096 | homework now solvable | ✓ CRE standard 1 % × ₹50 cr = ₹0.50 cr; 40 % of EBID → 30–50 % band → 40 bps = ₹0.20 cr; total ₹0.70 cr (D04 warm-up figure) |
| D03 N038 / N038a | split question | ✓ `H: 3 s` then `H: 5 s`; card shows questions only; N039 answers all three |
| D03 N071 | accelerated D1 / D2 | ✓ F34 (IRACP25 para 118(2)): D1 secured 40 % (normal 25 %), D2 100 % both parts. Not a give-away: N072 needs the 40 % rate; the answer ₹64 L comes only in N073–N073a. Box cue still shows D2 only (L4) |
| D03 N068 | Ongole 5 % | ✓ N011 loan ₹120 L; F33 (para 118(1)) 5 % on a standard loan to a company with a director listed more than once; 120 × 5 % = ₹6 L ✓ |
| D03 N090a / N090b | split question | ✓ answers in N091 (1 %, 15 %, never) |
| D02 N068a | crop date | ✓ 31 Mar − 7 months = 31 Aug; long-duration crop NPA after one crop season overdue (F22); 18-month season → 31 Aug + 18 m. Consistent with N012, N063, N068 |
| D02 N025 | consortium | ✓ F11 (para 53): lead bank pools receipts and withholds a member's share → that member marks NPA. "that bank" is ambiguous by ear (L3) |
| D02 N110 | ECL dates | ✓ F38: issued 27 Apr 2026, in force 1 Apr 2027 |
| D01b N005 | ALCO expansion | ✓ Asset Liability Management Committee (F19); N037 then expands it again (folded into L2) |
| D01b N034a–N038 | four layers | ✓ F16 (ALM25 para 21): Board, RMC, ALCO, ALM Support Group; N038 "and fourth" reads clumsily (L2) |
| D01b N050–N053, N066–N068 | counts | ✓ three and two questions, each answered |
| D01 N066d / N066e | right shelf | ✓ 2,000 + 1,500 + 12,000 + 28,000 + 800 + 1,700 = 46,000 = left shelf 500 + 1,500 + 40,000 + 3,000 + 1,000. Hold too short for a six-number sum (L1) |
| D01 N050b | Sch 5 | ✓ F17: Others (IV) include standard asset provisions and net tax provision |
| D04 N058 | 10 % test base | **"gross" is not in the text (M1)** |

## D01: ADOPT WITH FIXES (0 H / 0 M / 1 L)

1. **L1 · N066d cue** six figures to add in 3 s; N066b gives 8 s for a five-figure sum. Cue:
   `> 1 N: "2000 + 1500 + 12000 + 28000 + 800 + 1700 = ?" · H: 8 s`

## D01b: ADOPT WITH FIXES (0 H / 0 M / 1 L)

1. **L2 · N038** "members are … research; and fourth, an A-L-M support group helps them" joins the fourth layer onto
   ALCO's member list. Replace with:
   "Its members are the heads of investment, credit, treasury, international banking, risk and economic research. Fourth, an A-L-M support group prepares the reports and forecasts that ALCO works from."
   Polish, same item: N037 can now drop the second expansion: "Third is ALCO, headed by the chief executive, the chairman and managing director, or an executive director."

## D02: ADOPT WITH FIXES (0 H / 0 M / 1 L)

1. **L3 · N025** "that bank" can be heard as the lead bank. Replace with:
   "When several banks lend together, a consortium, each goes by the money it actually received. If the lead bank collects the borrower's money but holds back another bank's share, that other bank marks the loan N-P-A in its own books."

## D03: ADOPT WITH FIXES (0 H / 0 M / 1 L)

1. **L4 · N071 cue** the spoken line now gives D1 secured 40 % too; the box shows only D2. Cue:
   `> 1 B: box "Accelerated: D1 secured 25 → 40% · D2: 100% secured AND unsecured" [F34]`

## D04: ADOPT WITH FIXES (0 H / 1 M / 1 L)

1. **M1 · N058** IRACP25 para 68(2) (F8, F38) compares realisable value with "the outstanding in the borrowal
   accounts"; it does not say gross, and the word sits awkwardly right after N049 taught "take suspense off first".
   The result is the same on either base (10 % of 60 = 6; of 56 = 5.6; 4 is below both), so say so rather than add a
   word the text lacks. Replace with:
   "The rule compares that with the amount outstanding in the account, sixty lakh. Ten per cent of sixty is six lakh, and four is below it; even on the net fifty-six, the line is five point six, so the answer is the same."
   Cue: `> 1 S: keys "60 × 10 % = 6 · 56 × 10 % = 5.6" · 2 N: "₹4 L < both (10 % of the outstanding, IRACP 68(2))" [F8, F38]`
2. **L5 · N094** "Pause five seconds" is a stage direction in the voice; the cue already holds 5 s. Replace with:
   "Now explain today to Sahana as if she missed it: the case steps, then the three roads. Say it aloud before I recap."

## Pre-existing

None found in the changed regions or on the skim (D04 N045c 16 × 15 % = 2.4 ✓; N053–N056 16.1 ✓; N060 14 ✓;
D03 N073a 64 vs 55 ✓; D02 N105 / N109 ✓; D01b N003–N004 3.80 ✓).

## Verdict

D01 ADOPT WITH FIXES · D01b ADOPT WITH FIXES · D02 ADOPT WITH FIXES · D03 ADOPT WITH FIXES ·
D04 ADOPT WITH FIXES (fix M1 before lock).
**Totals: 0 High, 1 Medium, 5 Low.**
