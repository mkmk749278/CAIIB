# A00 class edition, review c6 (content half)

Reviewer: independent agent, fresh context, 2026-12-12. Read: `script_class.md` (c6), `script_class_c5.md` (c5),
fact sheet `research/bfm/facts/A1.1-A1.3_A00.md`, `course/spec/lesson_spec.md` ("Plain words for a non-banker",
"Heard, not read"), FEDAI notes `research/bfm/sources/fedai_rules_cutoff.md`. Spoken lines diffed by id (c5 → c6:
8 ids removed N030, N031, N043, N050, N051, N077, N091, N129; 2 added N033a, N115a; most others reworded). Length
not judged (owner, 2026-12-12). `plain_check.py` lists only long-line hints (no unexplained short form);
`template_lines.py` lists nothing; `sameness.py --lesson A00` 0 phrases.

## Verdict: ADOPT WITH FIXES

0 High, 3 Medium, 9 Low. No fact or number in c6 is wrong. The c6 restructuring (price before the importer question,
forward counted from spot with a worked example, six road posts, IRP reason, "Neither" with its reason) is an
improvement. The Mediums are one practice gap, one testable figure moved off the ear with a loose paraphrase, and one
word in the new IRP reason that the lesson itself uses with the opposite sense.

## 1. Diff c6 vs c5: anything testable lost?

| Item | c5 | c6 | Lost? |
|---|---|---|---|
| FEMA s. 2(m), 2(h) wide "currency", 2(i) "currency notes" | N019–N021 | N019–N021 | No (N020 spoken list drops "letters of credit, bills"; cue keeps them; L3) |
| FEMA s. 2(n) three pockets | N022–N025 | N022–N025 | No |
| Pocket two **practised** | N038–N039 (rupee TC payable in USD → pocket two) | replaced by the Chennai draft (not forex) | **Practice lost** (M1) |
| FEMA 1 Jun 2000, FERA | N018 | N018 | No |
| Direct quote, more ₹ per $ = weaker | N033, N101–N102 | N033, N033a, N101–N102 | No (now named "direct quote", gain) |
| OTC, round the clock, 9–5 IST, Saturday | N045–N048 | N045–N048 | No |
| Six players, five motives, hedging vs speculation | N049–N055 | N049–N055 | No (broker recall N051 cut; fine) |
| Simple / compound arbitrage, prices converge | N056–N057 | N056–N057 | No |
| Interbank / merchant, merchant = interbank + margin | N058–N059 | N058–N059 | No |
| Cash / tom / spot / forward, forward from spot | N068–N075a | N068–N075a | No (cash check N089 cut; cash still in N070, N075a, N076, N081, map) |
| Spot = default quote (Dec 2025 recall) | N078 | N078 | No |
| Weekend / holiday skipping; merchant-forward holiday rule | N079–N092 | N079–N092 | No |
| BoP refresher | N103–N104 | N103–N104 | No |
| Three factor groups and members | N105–N109 | N105–N109 | No |
| PPP, inflation trap | N110–N112 | N110–N112 | No |
| IRP: higher interest → forward discount; ₹ discount ⇄ $ premium | N113–N116 | N113–N116, N115a | No (gain: reason added) |
| "Higher rates strengthen today" checked as a question | N121–N122 | only explained in N116 | Check lost, idea kept (L8) |
| Technical factor check | mixed round Q4 | ch. 4 Q3 (N121) | No (moved) |
| Speculative factor check | none | mixed round Q4 | Gain |
| Fixed / floating / managed float | N126–N127 | N126–N127 | No |
| Devaluation / depreciation / appreciation | N128–N129 | N128 | No (merged) |
| Road: par value, 1971 £, Sep 1975 basket, Jul 1991 ≈ 18 % in two steps, Mar 1992 LERMS 40/60, Mar 1993 unified | N130–N137a | N130–N137a | No (1991 is now a post; notebook line adds it) |
| Aug 1994 current-account convertibility, IMF Art. VIII; restrictions remain | N138–N139 | N138–N139 | No (IMF full form added, gain) |
| RBI: orderly market, contain excessive volatility, buys/sells from reserves | N142–N143 | N142–N143 | No |
| FBIL since July 2018; ≈ 1.30 p.m.; benchmark not imposed | N144–N148 | N144–N148 | No |
| FBIL slot: random 15 minutes between 11.30 and 12.30 | **spoken** N145 | screen only; spoken "that late morning" | **Off the ear, and the paraphrase is loose** (M2) |

## 2. New or changed claims checked

- **N033a direct quote**: "the home currency's price for one unit of the foreign one" is the standard definition (home
  currency variable, foreign fixed; FEDAI 5.7 rupees per 1 or 100 units). Correct. The "100 units" case (yen) is on no
  spoken line; acceptable for A00 (A04 covers it).
- **N048 Saturday**: "Saturday is not a working day for forex, except for some deals with individual customers"
  matches FEDAI 1.3 as in our notes (line 45: "except individual transactions"). Correct.
- **N115 / N116 IRP reason**: the economics is right (covered interest arbitrage: borrow the low-interest currency,
  change it spot into the high-interest one, invest, sell it forward; if the forward were not at a discount the gain
  is riskless, so arbitrage pushes the forward down). N116's "both are true … different questions" is correct and
  well placed. But N115 calls the high-interest currency "the dear one" and leaves out the spot conversion (M3).
- **N133 "India ran short of dollars"**: correct (1991 balance of payments crisis; reserves fell to a few weeks of
  imports). Fine as a plain line.
- **N136 LERMS**: "Anyone earning foreign exchange, like an exporter, had to sell forty percent of it at an official
  rate set by RBI; the other sixty percent at the market rate" agrees with the RBI text on the fact sheet ("40 per cent
  of exchange earnings had to be surrendered at an official rate determined by the Reserve Bank"). Strictly it covered
  current-account receipts (exports, remittances) and the 40 % went to RBI through the authorised dealer; "anyone
  earning foreign exchange" is a fair simplification for the ear. Correct enough; optional L9.
- **N145 FBIL "real deals done in the market that late morning"**: "real deals" is right (actual spot USD/INR trades
  on electronic platforms, FBIL §4). "Late morning" is loose: the window is 11.30 to 12.30, half of it after noon, and
  the slice is a random 15 minutes. See M2.
- **N075 one-month forward = one month after the spot Wednesday**: correct per FEDAI 5.2 (period from spot date).
- **N150 "a bank can't pick any rate"**: correct in substance (merchant rates are each bank's own but are built on the
  interbank rate plus a margin, F10). Wording issue only (L6).
- **Counts**: six players (6 named), five motives / "the other three" (3), four value dates (4), six posts (6, and
  N137a lists 6), 3 / 2 / 2 / 3 / 5 question sets: all match. N014's "four things" (what · where · when · why) map to
  chapters 1–4 with chapter 5 as the answer; fine.
- **Sums**: N074, N079–N084, N090–N092, N155 (Thu deal, Fri holiday → Tue) all re-counted: correct.

## 3. Term before meaning, counts, untaught questions

- "spot deal" (N066) is heard before spot is defined (N072); the story promises the answer in N068, so it works, but
  see L5. "letter of credit", "bill" (N024) and "reserves" (N143) get no plain line (L4).
- No question tests anything not taught. N065's Singapore draft and N154's Dubai draft repeat the London draft
  (pocket three asked four times, pocket two never: M1).

## 4. Exam coverage A1.1–A1.3 (fact sheet blueprint)

Define (FEMA forex incl. clause (iii), spot, arbitrage): yes. Who / when (FBIL 2018, LERMS 1992, unified 1993,
convertibility 1994, spot T+2): yes, each asked at least once. Purpose (RBI: volatility, not level): yes. Compare
(regimes; interbank vs merchant; simple vs compound; cash / tom / spot / forward): yes. Exception (holiday: known →
back, sudden → forward): yes, with a check. Apply (which factor strengthens / weakens; spot the irrelevant one): yes
(N117–N122). The learner is equipped for every listed kind. Only the pocket-two definition item lacks practice (M1).

## Findings

### Medium

- **M1 · N038–N039 (and N154): pocket two is taught but never practised.** c5 checked it (rupee TC payable in
  dollars); c6 replaced that item with the Chennai draft, and N024 now tells the learner they "will rarely meet this
  one". Definition questions on FEMA s. 2(n) list all three clauses as options, so pocket two must be recognised.
  Fix: keep the Chennai draft in N038–N039, and make mixed-round Q1 (N154–N155) pocket two instead of a third
  pocket-three draft: "A travellers cheque written in rupees, but paid out in dollars. Foreign exchange? Which
  pocket?" → "Yes. Pocket two: rupee paper, foreign pay." (Or add it as a fourth chapter-1 question.)
- **M2 · N145: the FBIL window left the ear, and "that late morning" is loose.** The 11.30–12.30 window and the random
  15-minute slice (F33) were spoken in c5; under "Heard, not read" the cue does not reach a tired listener, and
  "late morning" misdescribes a window that runs to half past twelve. Fix: "F-B-I-L builds the dollar rate from real
  deals done in a random fifteen-minute slice between half past eleven and half past twelve, and publishes it at about
  half past one." (Keep the cue.)
- **M3 · N115: "hold the dear one" is heard as "the expensive currency".** The lesson uses "dear" for price three
  times (N056 "sell where it is dear", N096 "the dollar dearer", N099), and the arbitrage leaves out the step of
  changing the money. Fix: "If its forward price were not lower, everyone would borrow the low-interest currency,
  change it into the high-interest one, earn the extra interest, and sell it forward at a fixed price: a sure profit.
  The lower forward price takes that free profit away."

### Low

- **L1 · header**: "Length: 3,424 spoken words, about 20,000 characters … about 27 minutes" is c5's; c6 counts about
  4,000 spoken words. Update or drop (no length rule now).
- **L2 · header**: "No fact, number or rule changed; nothing testable dropped" should note that the FBIL window
  moved to screen only (until M2 is applied) and that N020's spoken list dropped LCs and bills.
- **L3 · N020**: spoken list now "cheques, drafts, travellers cheques and even cards"; s. 2(h) also names letters of
  credit and bills of exchange (cue has them). Add "letters of credit, bills" back to the spoken line or accept it as
  card-only.
- **L4 · N024, N143**: "letter of credit", "bill" and "reserves" have no plain meaning (plain-words rule). One clause
  each: "a letter of credit, a bank's promise to pay a seller"; "a bill, a written demand for payment"; "its reserves,
  the dollars RBI keeps for the country".
- **L5 · N066**: "books a spot deal" before spot is defined. Optional: "books a deal at today's normal market rate,
  what dealers call a spot deal; we'll see what spot means in a minute."
- **L6 · N150**: "its board has to start from the interbank market rate" can be heard as the bank's Board of
  Directors. Fix: "the rate on its board" or "its counter rate".
- **L7 · N068**: "counted from the day of the deal" holds for cash, tom and spot but not forward (counted from spot,
  N075). Fix: "Each one names the day the money moves."
- **L8 · N116–N122**: the "higher rates strengthen today vs forward discount" contrast is explained but no longer
  checked (c5 N121–N122 did). Optional: fold it into mixed-round Q5 ("…and does that higher rate lift the rupee today?").
- **L9 · "Heard, not read" limits**: exam-mention lines appear in N005, N033a, N064, N119, N140, N154 (spec: at most
  one); the rule date is not spoken once ("Your exam follows the rules in force on 31 December 2026"); N032, N075a,
  N137a read lists for the notebook (spec: no "write this down" read as a list; these are short mnemonics, so keep
  if the owner prefers, but trim the exam mentions to one or two and add the one rule-date line).
