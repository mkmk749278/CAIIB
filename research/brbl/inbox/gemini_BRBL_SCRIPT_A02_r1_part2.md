# BRBL Class A02 (r1) — Part 2: Machine Checks, Coverage Tables, Listening Review & Uncertainties

## 1. `script_check.py` Output

```
87 lines, 3528 spoken words, average 41 a line, 0 lines over 60 words
PASS
```

- `exam` / `examiner` / `trap` / `remember` combined count in spoken lines: **1** (limit ≤ 6).
- Freshness check against `greetings.md`: case bank **Sharavathi Commercial Bank**, town **Sagar**, and officers **Kishore**, **Deepthi**, **Srinath** — zero collisions.

## 2. Past-Question Coverage (`qid,line` — 16/16 covered)

```
qid,line
A1.3-2,N006
A1.3-3,N015-N019
A1.3-5,N015-N018
A1.3-6,N006
A1.3-7,N015-N019
A1.3-10,N009-N010
A1.3-12,N006-N007
A1.3-18,N015-N017
A1.3-25,N009-N010
A1.3-4,N023-N032
A1.3-9,N025
A1.3-21,N023-N027
A1.3-24,N025
A1.3-13,N015-N018;N056
A1.3-15,N015-N019;N047-N059
A1.3-30,N027;N048;N062-N063;N083-N084
```

## 3. Fact Coverage (`fid,line` — 20/20 covered)

```
fid,line
A1.3f5,N006
A1.3f9,N015-N018
A1.3f10,N009-N010
A1.3f37,N012-N013
A1.3f8,N023-N032
A1.3f15,N033
A1.3f18,N029-N030
A1.3f19,N035-N036
A1.3f20,N038-N039
A1.3f21,N041-N042
A1.3f40,N023-N027
A1.3f11,N056
A1.3f14,N046-N048
A1.3f22,N053-N054
A1.3f23,N059
A1.3f24,N049-N051
A1.3f25,N057
A1.3f38,N060-N061
A1.3f3,N059
A1.3f16,N029
```

## 4. Listening Review (as a tired bank officer after work)

Issues caught on the first read-aloud pass and fixed before final `PASS`:

1. **Comma-heavy lists read aloud (`N012`, `N027`, `N035`, `N085`)**:
   - `N012` initially rattled off too many section 47 provision types in one breath (7 commas). Shortened the spoken clause to three familiar items and moved the full list onto the cue card.
   - `N027` listed the three Non-Official Director groups in one comma-stuffed sentence (7 commas). Split into three short, separate sentences so a tired listener can count `10 + 4 + 2` without losing track.
   - `N035` named both the four areas and all four cities aloud (10 commas). Moved the four city names onto the card and kept the spoken line to the four areas, five members, and tenure.
   - `N085` (mind map) was 110 words with 15 commas—way too dense at the end of a class. Cut it down to 51 words naming the centre and the three roads cleanly while the `M:` card holds the full branch labels.
2. **Breath-length trims (`N048`, `N063`, `N072`, `N084`, `N086`)**:
   - All five lines exceeded 60 words in the first pass. Tightened each one to ≤ 57 words so the whole script now averages 41 words a line with zero lines over 60 words.
3. **Question pacing (`N014`, `N022`, `N026`, `N034`, `N037`, `N052`, `N062`)**:
   - Seven in-story character questions ended with `?` without a learner hold (`H:`), which would make the voice pause awkwardly when no learner answer is expected. Rewrote those character prompts as natural reported speech (`she asks.`, `he repeats, looking up for the catch.`) and reserved `?` + `H: 4 s` to `H: 8 s` strictly for genuine learner prompts.
4. **Scope discipline (Steps 1–3 only)**:
   - Because `plan.md` originally held Steps 1–7 (with a CRR-based case study and an A03 homework hook), replaced the case study with a brand-new 5-mark case (`Sharavathi Commercial Bank, Sagar`) testing only Steps 1–3, and pointed the homework/closing line cleanly to **A02b** (bank notes, reserves, and CRR) instead of A03.

## 5. Uncertainties

- **Cross-class pointers in broad past questions (`A1.3-3`, `A1.3-7`, `A1.3-12`, `A1.3-15`, `A1.3-30`)**: Several past questions in `questions.csv` bundle Step 1–3 facts with brief references to later chapters—specifically MPC (`Chapter IIIF`), currency notes (`s. 22`), CRR (`s. 42`), NBFC board supersession (`s. 45-IE`, 2019 amendment), penalties (`ss. 58B/58E`), and bank chairmen (`BR Act`). To keep A02 strictly within Steps 1–3 while ensuring every single one of the 16 past questions is 100% answerable from the spoken script, I added concise one-line pointers at `N007`, `N019`, and `N062–N063` (and tested `A1.3-30` in `N083–N084`) without teaching Steps 4–7 early.
- **Original A01 homework handoff**: `plan.md` noted that A01's homework asked whether the RBI pays interest on cash parked with it. I answered the general rule (`s. 19(6)` no interest on deposits/current accounts) and the `s. 17(1A)` SDF carve-out in A02, while deferring the detailed CRR zero-interest & penalty calculation (`s. 42`) to A02b as planned.
