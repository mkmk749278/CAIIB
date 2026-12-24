# BRBL_SCRIPT_A02b r1 — Part 2 (Machine Check & Audit Notes)

## 1. `script_check.py` Output

```
78 lines, 2967 spoken words, average 38 a line, 0 lines over 60 words
PASS
```

## 2. Past Questions Mapping (`qid,line`) — 12 of 12

```
qid,line
A1.3-8,N004 N005
A1.3-19,N004 N005 N008
A1.3-23,N004 N006
A1.3-1,N032 N034 N041 N042
A1.3-14,N028 N063
A1.3-17,N035
A1.3-20,N032 N033 N046 N047
A1.3-22,N028 N063
A1.3-26,N028 N029 N030
A1.3-28,N072 N073
A1.3-29,N028 N063
A1.3-27,N048 N049 N050 N051
```

## 3. Facts Mapping (`fid,line`) — 21 of 21

```
fid,line
A1.3f4,N004 N005
A1.3f6,N010 N011
A1.3f17,N008 N009
A1.3f26,N012 N013
A1.3f27,N014
A1.3f28,N015 N069
A1.3f29,N016 N017 N065
A1.3f30,N018 N019 N022
A1.3f33,N020
A1.3f31,N024 N025 N067
A1.3f32,N026
A1.3f1,N041
A1.3f2,N042 N059
A1.3f7,N032 N034 N041 N042
A1.3f34,N043 N071
A1.3f35,N044 N055
A1.3f36,N028 N029 N030 N063
A1.3f39,N035 N036 N037
A1.3f41,N036 N037 N073
A1.3f12,N046 N061
A1.3f13,N047 N048 N050 N051 N061
```

## 4. Self-Listening as the Tired Bank Officer

- **N001**: Caught and removed the banned word `"crisp"` in the opening line; kept the image of the faded ₹1 note beside the ₹500 note.
- **N029, N044, N055, N075**: Shortened comma-heavy lists so they sound spoken rather than read off a slide; full lists remain on each line's `> 1 C:` cue card.
- **N051**: Trimmed slightly to 56 words so zero lines exceed 60 words.
- **Transitions & clarity**: Moving from Chapter III currency issue → Minimum Reserve System → Second Schedule → CRR calendar/rates → zero interest & penalties → Sharavathi Commercial Bank (Shivamogga) case → 5 exam-style questions → mind map (`M:` cue) flows cleanly on a phone without abrupt jumps.
- **Calculation overrides checked**: Used **Bank Rate = 6.25%** per `status.md` (since 4 Dec 2026) in both Sum 2 (`9.25%` → `₹19.01 lakh`, `11.25%` → `₹23.12 lakh` on ₹50 cr × 15/365) and the Shivamogga case (`9.25%` → `₹7.60 lakh` on ₹20 cr × 15/365). Current CRR = **3.00%**, daily minimum = **90%** (w.e.f. 1 Dec 2026).

## 5. Notes / Uncertainties

- **No `[FACT?]` markers needed**: every statutory rule, section number, rate, and date comes directly from `facts.csv` and `status.md`.
- **Fresh case details verified against `greetings.md`**: *Sharavathi Commercial Bank, Shivamogga, Karnataka* — *Padmaja, Raghuram, Nikhil* (none previously used).
- **Note on `A1.3-27`**: The historical recalled question used `Bank Rate = 6%` (giving `₹14.79 lakh`), whereas `status.md` directs using `Bank Rate = 6.25%` in our sums (`9.25%` and `11.25%`). Both the formula (`Bank Rate + 3%` / `Bank Rate + 5%`) and the live worked sums (`6.25%`) are taught cleanly in spoken audio.
