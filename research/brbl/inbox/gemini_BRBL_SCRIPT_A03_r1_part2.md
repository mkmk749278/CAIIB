# BRBL_SCRIPT_A03 r1 — Part 2 (Checks, Coverage Tables, Blind Listening & Notes)

## 1. `script_check.py` Output

```
80 lines, 3199 spoken words, average 40 a line, 5 lines over 60 words
Hint, not a fault: long lines, read them aloud once: N021 (70), N024 (68), N044 (63), N050 (77), N054 (64)
PASS
```

## 2. Machine-Checked Question Coverage (`qid,line` — 5 of 5)

```csv
qid,line
A1.4-1,N006 N007 N019 N025 N067
A1.4-9,N006 N007 N008 N017 N019 N025 N027 N029 N030 N034 N035 N037 N038 N042 N044
A1.4-11,N018 N019 N020 N024
A2.3-8,N018 N019 N020 N024
A2.5-14,N018 N019 N020 N024
```

## 3. Machine-Checked Fact Coverage (`fid,line` — 28 of 28)

```csv
fid,line
A1.4f2,N010
A1.4f11,N006 N007 N067
A1.4f12,N008 N063
A1.4f16,N012 N015
A1.4f17,N013 N015
A1.4f24,N009 N065
A1.4f25,N011 N075
A1.4f1,N017
A1.4f4,N025 N057
A1.4f5,N026 N032
A1.4f6,N027 N057
A1.4f7,N028
A1.4f9,N029 N069
A1.4f10,N030 N069
A1.4f18,N018 N019 N020
A1.4f14,N035 N059
A1.4f15,N034 N071
A1.4f19,N036 N040
A1.4f26,N037
A1.4f27,N037 N059
A1.4f28,N038 N040
A1.4f8,N044 N048 N061
A1.4f13,N042 N044 N073
A1.4f20,N043 N052
A1.4f21,N045 N061
A1.4f22,N046 N061
A1.4f23,N045 N052
A1.4f3,N018 N019 N020
```

## 4. Own Blind Listening as a Tired Officer (Found and Fixed)

1. **Comma-heavy lists read aloud (`N019`, `N043`, `N078`):** First draft triggered 3 comma faults on substantial interest aggregation (`N019`), excluded DFI liabilities (`N043`), and the 4-branch closing summary (`N078`). Tightened phrasing so every spoken line stays under 7 commas while keeping all statutory exclusions and rules clear.
2. **Sums read aloud cleanly on a basic calculator (`N021–N024`, `N047–N050`):** Split both sums into two parts (ask, pause, answer, then next part) with both calculation methods spoken cleanly and calculator key presses placed on the cards. Used the updated **6.25% Bank Rate** from `status.md` #3 in Sum 2 (giving **11.25%** penal rate and **₹13,86,986.30 ≈ ₹13.87 lakh** over 15 days on ₹30 crore), overriding the older 6.00% figure in `plan.md`.
3. **Strict Steps 1 to 4 scope (leaving Steps 5 to 7 for A03b):** Kept RBI retail banking, Lender of Last Resort, Trend and Progress report, and NBFC Chapter IIIB out of the teaching chapters, case, and exam round, and used Anasuya's NBFC and citizen-account question cleanly as the homework bridge (`N079–N080`) into A03b.
4. **Section-number discipline (`status.md` #6):** Stated what each rule protects first and placed section numbers last in spoken lines only where past questions ask for them (`s. 2`, `s. 5(ne)`, `s. 5A`, `s. 14`, `s. 14A`, `s. 24`, `s. 49B`, `s. 49C`, `s. 50`, `s. 56`), keeping supporting section numbers (`s. 3`, `s. 5(a)`, `s. 5(ca)`, `s. 18`, `s. 45ZA`, `s. 45ZC`, `s. 45ZE`, `s. 45ZG`, `s. 49`, `s. 49A`, `ss. 15–20 of 2025 Act`) on the cards.
5. **Fresh case identity & zero question overlap:** Verified against `greetings.md` that **Netravathi Mercantile Bank Limited**, **Thrissur**, **Salma**, **Ramnath**, and **Irshad** have never been used before. Confirmed zero overlap between chapter checks (`N014`, `N031`, `N039`, `N051`), the 5-mark Thrissur case (`N056–N065`), and the 5 untouched exam questions (`N066–N075`).

## 5. What I Am Unsure Of / Notes

- **`status.md` Correction #3 applied:** Used **Bank Rate = 6.25%** (since 4 Dec 2026) in Sum 2 (`N047–N050`), giving `6.25% + 5% = 11.25%` and `₹13,86,986.30` (`≈ ₹13.87 lakh`) rather than `plan.md`'s 6.00% (`₹13.56 lakh`).
- **No `[FACT?]` gaps:** All 28 facts and 5 past questions were grounded directly in `facts.csv`, `questions.csv`, and `status.md`.
- **Single-class fit:** Steps 1 to 4 run 80 lines (~3,199 spoken words) and fit cleanly as one well-paced class.
