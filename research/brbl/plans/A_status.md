# BRBL Module A plans: accepted (24 Dec 2026)

`../inbox/gemini_BRBL_PLAN_A1..A6_r1*.md`. **This file wins over the plans.** Machine check (`plan_jobs.py brbl --check A`): all 1,681 facts and past questions have their class, none lost or doubled. All 233 sums recalculated: right.

## Classes: 27 plans become 35 classes
A class with more than about 35 facts, or two different stories, is split. Steps are the plan's own.

| Class | Steps | What it is |
|---|---|---|
| A02 / **A02b** | 1–3 / 4–7 | Who the RBI is and what it may do / notes, reserves behind them, CRR and its penalty |
| A03 / **A03b** | 1–4 / 5–7 | The Banking Regulation Act, the 2025 changes, SLR / RBI over everyone, finance companies |
| A06 / **A06b** | 1–4 / 5–8 | Capital, the 4:2:1 ladder, reserve fund / who may own and vote, subsidiaries |
| A14 / **A14b** | 1–4 / 5–7 | Accounts, signatures, filing / auditors, special audit |
| A15 / **A15b** | 1–5 / 6–7 | Returns and records / the inspector |
| A16 / **A16b** | 1–3 / 4–7 | Government takes a bank over, compensation / mergers and the moratorium |
| A17 / **A17b** | 1–4 / 5–8 | Suspension, winding up, who is paid first / the fast High Court machinery |
| A25 / **A25b** | 1–5 / 6–7 | Capital, limits, fair practice / bank money for finance companies, lending together |

All others stay one class. **A19 (State Bank)** has 48 facts and no past question: short, cards for the plain sections, time only on the 2025 changes and what differs from A20 and A21. A20 steps 6 and 7, A17b and A26 steps 3 and 5: also cards.

## Corrections for the scripts
1. **A10 homework and A11 opening are not safe as written.** Substantial interest is above ₹2 crore **or 10 % of paid-up capital, whichever is less**. "₹1.5 crore is under ₹2 crore" is only half the test. Give the company's paid-up capital (₹50 crore: ten per cent is ₹5 crore, so ₹2 crore is the line) and say both halves.
2. A05 opens on the signboard again (A01 did it). Open on the application file instead: Mubina asks what the RBI will look for in it.
3. Bank Rate in our sums: **6.25 %** (since 4 Dec 2026), unless a recalled question gives its own. A02b sum 2 then reads 9.25 % and 11.25 %.
4. A09: the ten years of a fixed deposit run from the date it matures (proviso to s. 26): settled, no flag needed.
5. A06 step 4: the dividend table belongs to A13. A06 names only the rule that comes first, the reserve fund.
6. Section numbers: say what the rule protects first, the number last, and only the numbers past questions asked for. The rest stay on the card.
7. Punishments and time limits come in families (three kinds of 30 days, three auditor bars). Never read a list of them: one small case each, then one table to fill from memory.
8. No "last night", "tomorrow morning". The next class is "next time".
9. Case names repeat: Narmada (six times), Godavari (four), Vindhya, Kaveri, Sahyadri, Tapti, Deccan. Each script takes a new bank, town and people; check `course/brbl/greetings.md`.

## CHECK rows, decided
A2.3-5, A3.2-4, A4.1-4, A6.1-4 are bare topics: taught well enough for a case. A2.5-8: five years at a time (s. 10B; RBI caps in A08). A3.2-8: from maturity. A4.1-5: from profit, after the reserve fund; the 2026 test in A13. A5.2-14: a rural bank is created by a Central Government notification under s. 3 of the 1976 Act, not by its sponsor bank; the recall's options are lost, so teach who does what.

Heaviest in the exam: A06 (71 questions), A14 (64), A01, A05, A15, A02.
Next: scripts one class at a time, `script_job.py brbl "<paper>" A01 r1`.
