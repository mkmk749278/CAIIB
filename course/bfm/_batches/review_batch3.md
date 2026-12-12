# Batch 3 content review: listener-flow edits in A13, A14, A15, A15b, A16

Date: 2026-12-12. Reviewer: independent content-review agent (fresh context).
Scope: only the lines changed since the last locked copy (diffs `diff3_<ID>.txt`: A13 and A14 against c3, A15, A15b and
A16 against c4). Every changed spoken line was checked against its fact sheet and the sums around it, and run through
`tools/voice/say_it_right.py` to hear what the voice will actually read. Untouched lines were not re-reviewed.

Sums recomputed (python): A13 bill selling 85.82 × 1.0012 × 1.0015 = 86.0519; A13 homework 50,000 × 86.20 =
₹43,10,000, interest × 10.95 % × 30 ÷ 365 = ₹38,790 (matches A14 N002–N003, total ₹43,48,790); A14 first note
200,000 × 6.4 % × 180 ÷ 360 = 6,400 → 193,600; A14 homework 540 days → 19,200 → 180,800 (matches A15 N003 keys).
All correct.

| Lesson | Verdict | High | Medium | Low |
|---|---|---|---|---|
| A13 | ADOPT | 0 | 0 | 2 |
| A14 | ADOPT | 0 | 0 | 1 |
| A15 | ADOPT | 0 | 0 | 1 |
| A15b | ADOPT WITH FIXES | 1 | 0 | 1 |
| A16 | ADOPT WITH FIXES | 0 | 1 | 2 |

## A13: ADOPT

Checked and correct: N008a (trade credit is Chapter 3, so the promise is kept); N024 (the hospital and its M-R-I machine
are set up in N007, so "spare coils for that M-R-I machine" follows); N028 (0.15 % margin, × 1.0015, matches the keys
card); N037 ("the last class" = A12, export bills; course order A12 → A13); N050 (IFSC expansion correct, F17);
N054a (INR trade credit = G-sec yield of matching maturity + 250 bps = 2.5 %, F19 / TC 14(vi)); N063 (IDPMS expansion
matches the card and F25); N063a (EDI port explained; non-EDI 5 working days unchanged, F24 reg 18(1)(c)); N067a hold
3 s sensible; N079 (homework now states the bill size and the rate; figures match A14's warm-up answer). No give-away:
N079's rate 10.95 % was already used in N040, and the answer comes in the next class.

1. **Low · N063.** Two asides in one sentence ("IDPMS, the Import Data Processing and Monitoring System, the import twin
   of EDPMS, puts…") read as a list of three names to the ear. Fix: "I-D-P-M-S: the Import Data Processing and
   Monitoring System. It's the import twin of E-D-P-M-S. It puts payments on one pan, bills of entry on the other."
2. **Low · N063a.** The voice text gets "EDI port" (plain; may be read as the name "Eddie") and then "non-E-D-I port"
   (spelled), so the same term is spoken two ways. Fix: add `EDI` to `keep_spelled` in `tools/voice/say_it_right.json`
   (shared tool, Module A session applies), so both read E-D-I.

## A14: ADOPT

Checked and correct: N008 (A12 is the export-bill discounting class; the cue card still names A12, fine on screen);
N016 (NBFC expansion; banks need no FRA registration, NBFC-Factors registered with RBI, F3); N034 (USD 200,000 matches
N028's "two hundred thousand each" and the sum card; first note at 180 days matches "every six months"); N054a / N060a
holds 3 s sensible; N076 ("from memory" keeps the retrieval move; the nodes still appear empty first); N079 (SAL now
said in full, matches F17 and N050); N082 (homework restates note size and rate; answer 180,800 in A15 N003). No
give-away: N034 states the question's inputs only.

3. **Low · N069 cue.** The hold on the four "old cards" fell from 5 s to 2 s. These cards carry a lot of text
   (agency commission, cash discount, 25 % cap, refund conditions). They are superseded rules, so 2 s is acceptable
   only if N070 keeps them visible while it says they are gone. Fix: keep `H: 2 s` but add to N070's cue "old cards stay
   on screen, then grey out", or restore `H: 4 s`.

## A15: ADOPT

Checked and correct: N004 (D-A = documents against acceptance); N035 ("Three requirements. First…" is matched by N037
"Second, the bank rates countries itself" and N038 "Third, provisions, by grade"; the two lines between, N035a and N036,
are part of the first requirement, so the count holds); N040, N058b, N066 holds 3 s sensible. Nothing testable lost.

4. **Low · N004.** The voice text becomes "or DA", which ElevenLabs may read as the word "da". Fix: write
   "documents against acceptance, D-A for short, ninety days" and add `DA` (and `DP`, used in A15b N036) to
   `keep_spelled`, or keep the hyphens by adding them there.

## A15b: ADOPT WITH FIXES

Checked and correct: N020 (bands on the card, F9, F10); N036 (D-P = documents against payment, D-A = documents against
acceptance; prior approval before DP → DA, F24, F36); N039 (ARC = Asset Reconstruction Company, F33; ARC is in
`keep_spelled`, so it reads A-R-C); N056 ("Quick recap" then the question; answer in N057 unchanged); N065 ("our imports
class" = A13; card still names A13); N066 hold sensible. No give-away: the N030a quiz ("why 75 % for one, 60 for
another?") is answered by N031 "her own policy"; N019a already taught the condition before the edit, and the added
"sixty otherwise" does not hand over the reason.

5. **High · N019a.** "Sixty per cent otherwise" is wrong for one of the three other cases. ECGC's IN-PS table (fact sheet
   A7.6-A8.1_A15b row 8): policyholder exporter → 75 % on non-associate buyers, 60 % on associate buyers; exporter
   **without** a whole-turnover policy → 60 %, and **no cover at all on associate buyers**. The cue card already says
   "no cover on associates without a policy"; the spoken line now contradicts it, and "no policy, associate buyer:
   cover?" is a natural exam twist. Fix text:
   "N019a · Individual post-shipment: seventy-five per cent, if she holds her own whole-turnover policy and the buyer
   isn't her associate. Otherwise sixty per cent, and nothing at all on an associate buyer if she has no policy."
6. **Low · N020.** "The bands stay on the card for revision" sounds like the bands are under revision. Fix: "The bands
   stay on the card; note them for your revision."

## A16: ADOPT WITH FIXES

Checked and correct: N024a (HUF = Hindu Undivided Family; companies, firms, HUFs, trusts outside LRS, F16); N030 and
N051a holds sensible; N028's fact (a resident may not gift foreign currency to another resident's account abroad under
LRS) is in the fact sheet (A2.1-A2.6_A16 row 12, LRS A.14) and on the trap card.

7. **Medium · N028.** The rewrite dropped the words that carry the rule: the bar is on gifting foreign currency **into
   another resident's account abroad**. "Can't use L-R-S to gift dollars to another resident" is broader than RBI's
   text and loses the "account abroad" trigger the exam uses. Fix text:
   "N028 · One gift that can't go. Her sister lives in Chennai, so she's a resident, and she holds a U-S bank account.
   Mrs Lakshmi can't use L-R-S to gift dollars into another resident's account abroad."
   (Also writes "U-S bank account" so the plain "U-S" before "account" is not misheard; U-S stays spelled per
   `keep_spelled`.)
8. **Low · N020a.** "A yearly limit you'll meet next" is followed by Nepal / Bhutan (N020e) and a three-item sorting
   quiz (N020b–d) before the limit arrives in N021a. Fix: "within a yearly limit you'll meet in a few minutes."
9. **Low · N024a.** The voice text becomes "HUFs", which may be read as the word "huffs". Fix: add `HUF` to
   `keep_spelled` in `say_it_right.json` (shared tool; Module A session applies) so it reads H-U-Fs.

## Rules check (all five)
Plain Indian English throughout; no human-teacher claim, no AI disclosure line, no "checked against the source" line;
every illustrative figure in the edited lines stays illustrative (no edit calls a deal real); no new template phrase
seen in the changed lines; no new term used before it is explained (each edit adds an explanation; none moves a term
earlier). Nothing testable from the previous locked copies is lost apart from finding 7.
