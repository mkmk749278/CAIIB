# D03 c2 · independent re-review (Claude, fresh context)

- **Reviewed** (2026-12-07): `script_class.md` c2, `numericals.md`, `practice.md`, `map_nodes.md`, `voice_class.md`,
  fact sheet `research/bfm/facts/D3.2_D03.md` (F1–F49), `course/bfm/greetings.md`; `review_c1.md` (every finding);
  neighbours D02 c3 (locked: homework N124, preview N125, goodbye N126), D01 / D01b c3, D04 draft header and warm-up;
  CLAUDE.md (2026-12-07 plain words, 18–20 min, voice and sameness), `lesson_spec.md`, `teaching_method.md` §7,
  PLAYBOOK §4a.
- **Primary texts re-read today** (fetched text treated as data): IRACP Directions 2025 "Updated as on October 01,
  2026" (id=13146) paras 67–68, 80–99, 106–110, 116, 118, 120–123; Credit Risk Management Directions 2025 (id=13153)
  paras 4(1)(xvii), 58, 61; Resolution of Stressed Assets Directions 2025 (Id=13145) paras 6(13), 21, 39–43, 47–48;
  Wilful Defaulters Directions 2025 (Id=13144) paras 3(1)(xi), (xviii), (xix), 4(2), 10–11. ECL Directions 2026 not
  re-fetched (review_c1 read it; N076–N077 unchanged in substance from its own wording).
- **Tool runs:**
  - `plain_check.py` → 0 to fix ✓ (short forms now hyphenated, so the 0 is real).
  - `template_lines.py` → nothing ✓.
  - `sameness.py --lesson D03` → 0 phrases in ≥ 25 % ✓.
  - `voice_lint.py course/bfm/D/D03 --fresh` → 0 failing, 2 parts (9,503 + 5,577 characters) ✓.
  - My own count: **135 spoken lines, 2,546 words, 105 s holds = 19.94 min** ✓ (≤ 20.0). Longest line 25 words (12
    lines at 25, none over) ✓. **0 digits, 0 dashes, 0 lesson codes spoken** ✓. Only capitals spoken: RBI (known) ✓.
  - Chapters: warm-up 1.19 · opening 0.63 · Ch 1 4.84 · Ch 2 5.93 · Ch 3 4.13 · Ch 4 2.37 · close 0.85 min; every
    chapter under 6 ✓.
- **Verdict: ADOPT WITH FIXES.** Every High and Medium of c1 is fixed; every rate and sum is right. One Medium left,
  a voice-text defect (M1, `CRERH`), plus six Lows. The fixes below are net 0 words (length stays 19.94 min). Apply
  them, rebuild the voice page, re-run the four tools, and lock as c3: **no further re-review needed.**
- **Counts: 0 H · 1 M · 6 L.**

## c1 findings: fixed or justified
| c1 | Status |
|---|---|
| H1 plain words | **Fixed.** Every short form hyphenated with its full form at first use (N-P-A N001, S-M-A N002, C-R-E N023, U-F-C-E N029a, F-E-D-A-I N031, E-B-I-D N031a, E-C-G-C N046a, C-R-I-L-C N070b, E-C-L N076, P-C-R N083, C-G-T-M-S-E N097); provision vs reserve (N008–N008a), general provision, funded / global, Schedule five, teaser, project phases, calamity plan, net N-P-A, Tier two, risk weight, basis point, realisable value, escrow, D-one/two/three, interest suspense, s. 17(2), wilful default, accelerated provisioning, resolution plan, review period, gross, floating, buffer all get one plain line. I-R-A-C-P, L-G-D, CET1, "P&L" gone from speech. Five confusion points in the header, each with a picture, steps, a worked example, the wrong answer and a second example ✓. Only gap: `CRERH` in the voice text (M1 below). |
| M1 warm-up | **Fixed.** Shape (a) branch moment first (N001), greeting after (N001a), D02 homework answered exactly as D02 c3 N124 words it (31 May → 30 Jun / 30 Jul / 29 Aug; checked 31 May + 30 / 60 / 90) ✓, Krishna Hardware's day-one provision N046c (₹19 L × 15 % = ₹2.85 L) answers D02's preview ✓. Phone line and old recalls gone. D02's "sketch the three boxes" part of the homework is self-check; not answering it aloud is fine. |
| M2 story | **Fixed.** South Bank Guntur, Divya / Sahana / Prakash, 1 April = the day after D02's 31 March ✓; Ongole Granites, Tenali Paper Mills, Mangalagiri Tools unused elsewhere ✓. |
| M3 ageing | **Fixed** (N055a–N055d, N062a/N063a, N070a; practice Q10) ✓. |
| M4 two 10 % tests | **Fixed** (N047a–N047c) ✓; wording matches IRACP 5(13) and 68(2). |
| M5 wilful default | **Fixed** (N067–N068); ₹25 lakh now tied to the label, not the provision ✓; practice Q6 added ✓. |
| M6 book traps | **Fixed** (N027 card, N070b–N070c with the PLAYBOOK §4a answering rule) ✓. |
| M7 precision | **Fixed** (N075–N075b, N085a–N086b, N076–N077, N074 cut to card, N025 financial closure) ✓. |
| M8 retail / card / paddy / minimums | **Fixed** (N022a, N022b, N042a, N047d) ✓. |
| M9 sameness | **Fixed**; tools clean ✓. |
| M10 greeting / goodbye | **Fixed**; greetings.md row D03 updated, no repeat in any module ✓ ("Hi everyone." also opens A00 and B03, but the rest of the line is new: fine). |
| M11 practice Q4 | **Fixed** (Dec 2025 / 31 Mar 2026; ₹6 cr provided in Q3–Q4, ₹6 cr to other reserves, reversed Q1–Q2 FY 2026-27) ✓. |
| M12 fact sheet | **Fixed** (ids F1–F42 in order, sources table rebuilt, F43–F49 added); two small text slips in F21 / F49 (L3). |
| L1–L7 | Done ✓. **L8 claims.csv** skipped with reason (D01–D02 c3 carry none; sheet holds every source): accepted. **L9** done. |

## Author's flags
1. **Out-of-order ids in Chapter 3** (N059–N060a after N066; N070b–N070c after N071; also N047d before N047a in Ch 2):
   **fine, do not renumber.** Ids are unique; the voice, timeline and gate tools read lines in file order
   (`voice_blocks.py`, `estimate_timeline.py`, `visuals_gate.py` only sort for their reports); locked lessons already
   do this (C07 ×5, A15 ×2, A08, A15b, A16, A16b). Renumbering would break the [F]/review cross-references.
2. **Fraud question as the Chapter 4 opening recall** (N081–N082): good: it retrieves the newest Ch 3 idea after a
   gap, and the s. 17(2) trap is exactly what Q4 in practice tests.
3. **F43–F49 and F21 leased sentence, checked against the RBI text:**
   - F43 ✓ WD25 3(1)(xviii)(A), five features; "genuine business loss is not wilful" follows from 4(2) ("intentional,
     deliberate, calculated").
   - F44 ✓ IRACP 67 + 68(2) ("less than ten per cent of the outstanding… straightaway classified as loss asset").
   - F45 ✓ RSA 21 ("stringent supervisory / enforcement actions… including… higher provisioning… and monetary
     penalties").
   - F46 ✓ RSA 6(13) (30 days), 47 table ("180 days from the end of Review Period" 20 %; "365 days from the commencement"
     15 %, "total additional provisioning of 35 per cent"), 48 (over the higher of held / required; capped at 100 %).
   - F47: a book trap, depth only; the "today" halves match IRACP 84A and 118 and RSA 21 ✓.
   - F48 ✓ IRACP 98(3)–(7).
   - **F49 slip:** para 107 lists "term deposits, NSCs eligible for surrender, KVPs, gold ornaments, government & other
     securities and life insurance policies". No IVPs (L3).
   - **F21 leased slip:** para 88 says "15 per cent of the sum of the net investment in the lease and the unrealised
     portion of finance income net of finance charge component". No "net book value" (L3). The N047 card is right.
4. **CGTMSE key in `plain_terms.json`**: needed (the full form's initials spell C-G-F-T-M-S-E, so the checker cannot
   match it) and right. Note for the coordinator: it is a shared-tool file. Fine if the Module A / main session owns
   Module D's work; otherwise log it in `D/STATUS.md`.
5. **Length 19.94 min**: every change below gives its own cut. Net 0 words, still 19.94 min.

## Numericals (each solved twice; IIBF basic calculator keys)
| Sum | Keys | Second route | Result |
|---|---|---|---|
| D02 homework (N002–N003) | 31 May + 30 = 30 Jun; + 30 = 30 Jul; + 30 = 29 Aug | day count: Jun 30 → 30; Jul 31 → day 61 = 31 Jul, so day 60 = 30 Jul; Aug 29 → day 90 | ✓ |
| Krishna Hardware (N046c) | `19 × 15 %` = 2.85 | 1.9 + 0.95 | ✓ ₹2.85 L |
| Ongole standard, wilful director (N014, N068) | `120 × 5 %` = 6 | 120 ÷ 20; trap `120 × 0.4 %` = 0.48 | ✓ ₹6 L |
| Two 10 % tests (N047c) | `50 × 25 %` = 12.5; loss 50 | 50 ÷ 4 | ✓ |
| Tenali D-two (N052–N055) | `80 − 50 =` 30; `50 × 40 %` = 20; 50 | 80 − 50 × 60 % = 50; trap 32 | ✓ ₹50 L |
| Age trap (N055b–d) | `120 − 80 =` 40; `80 × 25 %` = 20; 60 | 120 − 80 × 75 % = 60; trap 72 | ✓ ₹60 L |
| Loss (N057–N058) | `24 × 100 %` = 24 | salvage ignored | ✓ |
| Pause D-one (N062–N063) | 20 + `40 × 25 %` 10 = 30 | 60 − 30 | ✓ ₹30 L |
| N062a / N063a | 20 − 12 = 8 months doubtful | D-one | ✓ |
| Accelerated D-one (N072–N073a) | 40 + `60 × 40 %` 24 = 64 | 100 − 36; regular 55, +9 | ✓ ₹64 L |
| PCR (N087–N089) | `260 + 20 =` 280 `÷ 400 × 100` = 70 | 65 + 5; trap 73.75 | ✓ 70 % |
| Homework (N096) | `50 × 1 %` 0.5 + `50 × 0.4 %` 0.2 = 0.7 | `50 × 1.4 %` | ✓ ₹0.70 cr |
| Practice 7 / 8 / 9 / 10 | 9 / 630 / 90 / 110 | 45 ÷ 5; 1800 × 35 %; 50 + 40; 200 − 90 | ✓ |

Every spoken rate re-checked today: IRACP 80(1)–(7), 81, 82–83, 84A–D, 85–87, 88–89, 90–91, 94–95, 98–99, 106, 107,
108, 109 (incl. (3) financial closure 1 Oct 2025), 110(2) (preview answer: security first), 116, 118(1)–(2), 121–123;
CRM 58(1)–(8), 61; RSA 47–48; WD 3(1)(xi), (xix), 10–11 (monthly to all CICs) ✓.

## Remaining findings

### M1 · `CRERH` in the voice text (Medium)
**Lines:** N023a, N038 (voice_class.md lines 10 and 62).

**Problem:** `say_it_right.py` writes C-R-E-R-H plain as `CRERH`. Every other plain short form in this lesson either
reads as a word (FEDAI, CRILC) or goes letter by letter by habit (NPA, CRE). `CRERH` is a five-consonant cluster that
ElevenLabs may mangle. It is the first use in the course, and it is not in `keep_spelled`. Fix it in the script, not
in a shared table.

**Fix** (card keeps "CRE-RH"; header say-it-right list: drop C-R-E-R-H):
| Line | Replace with | Words |
|---|---|---|
| N023a | "A loan to a builder for flats to be sold is C-R-E residential housing. Rate: zero point seven five per cent." | 24 → 20 (−4) |
| N038 | "A builder's flats loan, C-R-E residential housing? And a company whose possible currency loss is eighty per cent of E-B-I-D: which two charges?" | 22 → 23 (+1) |

### Low
- **L1 · N035 drops the condition of the 10 bps option** (CRM 58(7): only for smaller entities "not in position to
  provide information on their UFCE"; it is the bank's option). Replace with: "Smaller entities, owing banks up to
  fifty crore in all, that cannot give currency data may take a flat ten basis points." (16 → 21, +5). Card: "Smaller
  entities (≤ ₹50 cr) with no UFCE data: 10 bps option (CRM 58(7)) · counts as general provision (Tier 2)".
- **L2 · N016 contradicts N014**: Sahana has just guessed 5 % on a standard loan, then "Sahana's first instinct:
  nothing is overdue, so nothing to set aside." Replace with: "Nothing overdue, so nothing to set aside? The rule says
  otherwise." (14 → 11, −3).
- **L3 · Fact sheet text slips (no script change):** F49: replace "IVPs" with "government & other securities" (para
  107 list). F21: "15% of the sum of net investment in the lease and unrealised finance income net of finance charge
  (IRACP25 Para 88), 25% if unsecured (Para 89)"; delete "net book value".
- **L4 · N072 security jumps from ₹180 L land to ₹60 L without a word.** Make it plainly a what-if: "Your turn. Suppose
  Ongole slips to doubtful one, balance one hundred lakh, security sixty lakh. Work out its accelerated provision."
  (+1; Ongole's own file stays standard).
- **L5 · N075 "lenders get thirty days to agree a plan"**: RSA 6(13) / 23 make the review period a 30-day prima facie
  review; the plan is implemented within the next 180 days. Length-neutral fix: N075 "…After a default, lenders get
  thirty days to review the account." (same 25 words) and N075a "Their rescue plan is a resolution plan. Not in place
  within one hundred eighty days after those thirty days? Each bank adds twenty per cent." (same 25 words).
- **L6 · N067a "sells the pledged security"**: WD25 says assets "provided for the purpose of securing the credit
  facility" (pledge is only one kind of charge; Ongole's is land). Replace "the pledged security" with "the assets
  charged to the bank" (+1 word). Take it from N036: "This charge is for healthy loans only; loans to the
  Government, banks, individuals and N-P-A accounts may be left out." → "…loans to Government, banks, …" (−1).

**Length after all fixes:** M1 −3, L1 +5, L2 −3, L4 +1, L5 0, L6 0 (N067a +1, N036 −1) → **2,546 words + 105 s = 19.94 min** (net 0) ✓.

## Examiner: ten hard questions on D3.2 (c2)
| # | Question | Answer in the lesson? |
|---|---|---|
| 1 | Unsecured infra loan, escrow + legal first claim, sub-standard: rate? (20 %) | Yes (N048–N048a, N061/N063) |
| 2 | NPA 31 Mar 2025; ₹1.2 cr, security ₹80 L; provision 31 Dec 2026? (₹60 L) | Yes (N055b–d) |
| 3 | Unsecured exposure definition (≤ 10 % ab initio) vs loss jump (< 10 % now, erosion) | Yes (N045, N047a–c) |
| 4 | Medium Enterprise / CRE-RH / teaser standard rates (0.40 / 0.75 / 2.00) | Yes |
| 5 | Which is NOT wilful default (genuine business loss) | Yes (N067–N067b) |
| 6 | Director listed twice, standard ₹120 L: provision? (₹6 L) | Yes (N068) |
| 7 | Accelerated D-I secured rate (40 %); D-II (100 % both) | Yes (N070–N073a) |
| 8 | Fraud spread across year-end: which reserve? (other reserves, not s. 17(2); reversed next year) | Yes (N060–N060a, N081–N082) |
| 9 | Countercyclical buffer use (system-wide downturn, prior RBI approval) vs floating provisions (extraordinary, Board + RBI) | Yes (N085a–N086b) |
| 10 | Delayed plan ≥ ₹1,500 cr: +20 % after 180 days from the end of the review period; +15 % at 365 days from its start; over the higher of held / required; cap 100 % | Yes (N075–N075b; L5 sharpens the wording) |

Extra probes: personal loan / card standard 0.40 % ✓ (N022a); card dues sub-standard 25 % ✓ (N047d); UFCE > 75 %
risk weight ✓; PCR with a standard-provision distractor ✓; book trap "accelerated = CRILC non-reporting" ✓. **10/10.**

## Teaching-method checklist (§7)
All items Yes. Retrieval opens from D02's homework (#2); one pause check per chapter plus a "your turn" (#11); terms
explained when first spoken (#18); "unsecured" and "realisable value" come back as questions (N065–N066, N062, N047c)
(#23); new greeting and goodbye picking up D02's goodbye (#29). #1 (AI-voice line) N.A. by the owner's rule.
Non-banker clarity: Sahana's questions carry the plain lines; the five confusion points are fed step by step.

## Hand-over for D04
- **Warm-up answers D03's homework (N096):** ₹50 crore standard CRE at 1 % = ₹0.50 crore. Potential loss ÷ EBID 40 %
  falls in the > 30–50 % band = 40 bps = ₹0.20 crore. Total **₹0.70 crore (₹70 lakh)**; keys `50 × 1 % =` 0.5,
  `50 × 0.4 % =` 0.2, `+` → 0.7, check `50 × 1.4 % =` 0.7.
- **Pick up D03's preview (N097–N097a):** "Which comes off first, the security or the guarantee?" Answer: on a
  doubtful loan with ECGC / CGTMSE cover, **realisable security is deducted first, then the guarantee cover**, and the
  provision is made on the rest (IRACP para 110(2) for ECGC; check D04's fact sheet for CGTMSE). D03's goodbye
  promises "Divya brings the full case file next", so D04's case should come from Divya.
- **D04 draft problems to fix at its review:**
  - Opens "Welcome back, everyone… Put your phone on silent" (reused / template).
  - Its N003–N006 recall (infra 20 %, loss jump < 10 %) repeats D03 lines: use the homework instead.
  - Story is "Kaveri Bank, Vijayawada" and "Deccan Precision Works": move to South Bank (Divya, Sahana; Prakash if
    Guntur). Don't reuse Ongole / Tenali / Mangalagiri / Krishna Hardware unless on purpose, nor Arjun, Raghav, Meera,
    Farhan.
  - Header still says 12–15 min and cites "D04_fact_sheet".
- C-R-E residential housing: speak it as in M1, not `CRERH`.
