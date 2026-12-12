# A02 · content review of c7.1 (independent, 2026-12-12)

Reviewed: `script_class.md` c7.1 against the fact sheet `research/bfm/facts/A3.1-A3.3_A02.md` (F1–F38), the last
locked version `script_class_c4.md` (reviews `review_c2.md`, `c4_changes.md`), `research/bfm/regulatory_updates.md`,
A01 c9.2 (`A/A1/script_class.md`) and A03 (`A/A03/script_class.md`), `course/bfm/greetings.md`.
Tools: `sameness.py --lesson A02` (only the date phrase "October twenty twenty-six", not a template line);
`template_lines.py` (nothing).

## Verdict: ADOPT WITH FIXES (1 H, 4 M, 9 L)

The new c5–c7 lines are almost all right: SWIFT, RTGS, NEFT, SFMS, IDRBT and INFINET full forms; shell bank
definition (F9); FATF R.13 (F35); MT103 → pacs.008 / 22 Nov 2025 (F27); T2 replaced TARGET2 in March 2023 (F31);
RTGS 24x7 since 14 Dec 2020, ₹2 lakh minimum, no maximum, 30 min / 1 hour, repo + 2 % automatic (F32); RTGS live
March 2004 (F34); inward-payment rules in force since Oct 2026, inform at once / next business day, reconcile at
least hourly, same-day aim (F16); FEDAI two working days and the minimum export-credit rate (F17); SRVA no RBI
approval, freely repatriable, extra current account (F19–F22); ordinary Vostro exceptions Pakistani banks' branches
and Exchange Houses (F36–F37); Nostro abroad needs no approval (F38). One new line states a wrong rule (H1), and a
few points the locked c4 taught were lost or loosened (M1, M2).

## High

**H1 · N061 (and N066) · "The S-R-V-A exists only to settle trade in rupees" is wrong, and contradicts N062.**
SRVA circular para 4 and SRVA-FAQ Q10, Q19 (F20): the SRVA is an additional arrangement for exports and imports in
INR, and **all permissible current and capital account transactions** under FEMA may also be settled through it.
N062 then says the balance can be "used for any permitted current or capital account deal", so the listener hears
"only trade" and then "any deal" within twenty seconds; an exam option "SRVA can be used only for trade
settlement" would look right to them. N066 repeats it ("its own arrangement, only for trade in rupees").
Fix:
- N061, last two sentences: "An ordinary Vostro is a correspondent's everyday rupee account. The S-R-V-A was made
  for trade in rupees under R-B-I's special arrangement, and it is kept separate so those payments can be tracked."
  (keep "and its spare balance has its own permitted uses" only if N062 follows as is).
- N066: "No. An S-R-V-A is a separate arrangement, made for trade in rupees. An old Vostro can't be turned into one;
  a new S-R-V-A is opened." [F24]

## Medium

**M1 · N059 · lost from c4: FEDAI 2.5(c) exchange compensation.** c4 N059 spoke "And any exchange loss, as its
policy sets out" (review_c2 M2 fixed the wording). c7.1 drops it from speech while the cue still shows
"+ exchange loss per policy", so card and voice disagree. The c5 header says it is "left to the export bills class",
but A12 (`A/A12/script_class.md`) does not teach 2.5(c) compensation (its "exchange loss" is the crystallisation
loss, N043). Testable (F17: two parts of the late-credit compensation). Fix: N059 last sentence: "If the bank is
late, it pays the exporter interest at its lowest export-credit rate, and makes good any exchange loss as its own
policy sets out." Or, if it stays out, delete "+ exchange loss per policy" from the card and add it to A12 at its
next revision (record where).

**M2 · N061 · regression of review_c2 L3 (whose bank holds a branch's SRVA).** SRVA para 3 (F19): an AD bank may
open SRVAs of **its own** branch outside India or of a non-resident bank. "A foreign bank, or an Indian bank's own
branch abroad, opens this special rupee account with an authorised bank in India" can be heard as the branch
opening with any authorised bank (c4 said "with the bank in India"; c2 asked for "with its parent bank"). Fix,
first sentence: "A foreign bank opens this special rupee account with an authorised bank in India, meaning a bank
R-B-I allows to deal in foreign exchange. An Indian bank's own branch abroad can open one too, with its own bank
back home."

**M3 · N032a · "pay eighteen thousand dollars to the university's bank" blurs MT103 vs MT202.** N031 has just
taught MT103 = a customer's payment, MT202 = between banks (F27). Labelling an instruction "pay … to the
university's bank" as MT103 invites the reverse in the exam. Fix: "…the kind the exam still calls an M-T
one-oh-three: pay eighteen thousand dollars to the university, at its bank. The New York bank takes the money out
of the Nostro, and pays the university's bank." Cue unchanged.

**M4 · N062 cue and F23 · SRVA surplus investment cites repealed directions.** F23 rests on the RBI
(Non-resident Investment in Debt Instruments) Directions, 2025. Those were repealed by the 2026 Directions and
A.P. (DIR) 31 of 4 Dec 2026 (`regulatory_updates.md` row 121: Single Access Route for corporate debt **except
money-market instruments**, VRR withdrawn), before the 31 Dec 2026 cut-off. The card lists "G-secs, T-bills,
bonds, CP"; whether CP (a money-market instrument) and the earlier "no FPI licence" note still hold for SRVA
balances is unchecked. Spoken N062 ("Indian government and corporate debt") is safe. Fix: re-read SRVA para 6 /
Annex row 9 against the 2026 Directions; update F23; until then card "invest: G-secs, T-bills, corporate debt (NR
Debt Directions 2026)"; add the 2026 Directions to the rule-version card and to `regulatory_updates.md` row 121's
"Fix in" list (A02).

## Low

- **L1 · N057 cue** says "normally within 1 hour", speech says "at least once an hour" (F16: intervals normally not
  over one hour). Card: "reconcile mirror account with Nostro statement: at least hourly (near real time)".
- **L2 · N058** "And they should try…" after N056–N057's singular "a bank… It must". Use "And it should try to
  credit…".
- **L3 · N008** lost "confirming" letters of credit from speech (c4 spoke "Advising and confirming letters of
  credit"; F3; still on the tile). Add "advise and confirm its letters of credit" to the N008 list. Also "invest its
  spare dollars": say "invest your bank's spare dollars" (whose dollars).
- **L4 · N008a cue** puts "FX deals" and "guarantees" in the "SWIFT link only" column. FX deals settle through the
  Nostro (F3 lists only message-based services such as LC advising there). Move "FX deals" out, or write "FX deal
  confirmations".
- **L5 · N009** "Latin for 'ours'": nostro / vostro / loro are Italian forms (Latin roots; "loro" has no Latin
  form). Safer: "from the Italian, 'ours'". Was the same in c4.
- **L6 · N040** "T-two, the euro system run by the Eurosystem" sounds circular to the ear. "T-two, the euro
  payment system, run by the Eurosystem, that is…".
- **L7 · N034 cue** shows the frame card "who runs it? gross or net?" before N034a says it; move it to N034a (which
  already has the same note) and drop it from N034.
- **L8 · N075–N076 vs A01 N080a–N081**: near-identical closing pair ("You can now…; if one … made you pause…" /
  "Small homework. Tonight, draw … Two minutes."). `sameness.py` misses it; reword one of them in this lesson's
  words (e.g. "Before the next class, sketch three banks…").
- **L9 · header** stray fragment "(~3.5 min) · close (~1.5 min)." under "Length"; delete. N032 card "ISO 20022 since
  22 Nov 2025" reads as if ISO started then: "ISO 20022 only, since 22 Nov 2025 (end of MT coexistence)".

## Diff against c4 (locked)

Lost (testable): FEDAI exchange-loss compensation spoken (M1); "confirming" an LC in the services list (L3);
c2-fixed "branch with its parent bank" precision (M2). Not lost, only moved or cut as repeats: exam-weight line
(N003a → N005); correspondent = giver recall (c4 N027–N028; still N007–N008); CHAPS recall (c4 N051–N052; still
N040, N040a, N069); full-system summary (c4 N043b → N040a + N043b + card); "why it matters" (c4 N063 → N062);
c4 N067 (answered at N055).

New in c7.1 and not in the fact sheet: the full forms (standard names; correct: Society for Worldwide Interbank
Financial Telecommunication, Real Time Gross Settlement, National Electronic Funds Transfer, Structured Financial
Messaging System, Institute for Development and Research in Banking Technology, Indian Financial Network, Financial
Action Task Force); "reimbursing = paying back another bank that has paid under your letter of credit" (sound
concept, F3); "authorised bank = a bank RBI allows to deal in foreign exchange" (AD bank, sound); Eurosystem = ECB
+ euro-area central banks (sound); FEDAI "the dealers' association that frames the forex rules" (sound); father's
$18,000 (A01 N004). Mirror account tied to reconciliation (F13 + F16, sound). No unsupported number.

## Cue sheet

Cards match the spoken lines and F-ids except M1 (N059 card speaks more than the voice), L1, L4, L7, and M4 (card
content to re-check). F-ids present on every rule line checked.

## Continuity

- N002 answers A01 N082 ("we follow the father's dollars across the sea, into the Nostro account. What actually
  happens there when the money goes out?") and promises the step-by-step answer; N032a delivers it (one SWIFT
  message, Nostro debited, payee's bank credited); the T-T puzzle is answered at N053–N055. Good.
- N077 ("T-T, bill buying and bill selling, in full sums. Which one … trips people most?") is answered by A03 N002
  ("Last time I asked which sum trips people most. Many learners find bill selling the hardest"). A03 N004's "the
  ladder from two classes ago" fits A01 → A02 → A03. Good.
- Greeting and goodbye appear once in `greetings.md` (A02 row) and in no other script.
