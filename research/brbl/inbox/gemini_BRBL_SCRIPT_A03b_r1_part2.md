# BRBL_SCRIPT_A03b r1 — Part 2: Proof, Machine-Check Tables & Listening Notes

## 1. `script_check.py` Output

```text
71 lines, 2616 spoken words, average 37 a line, 0 lines over 60 words
PASS
```

## 2. Machine-Check Tables

### Past Questions (`qid,line`) — 2 of 2 covered in spoken lines

```csv
qid,line
A1.5-1,N006 N009 N010 N011 N012 N022 N031
A1.5-2,N006 N007 N013 N014
```

### Facts (`fid,line`) — 14 of 14 covered

```csv
fid,line
A1.5f1,N016 N062
A1.5f2,N017 N018 N019 N025
A1.5f3,N021 N025 N048
A1.5f4,N037 N038 N066
A1.5f5,N039 N040 N056
A1.5f6,N009 N010 N060
A1.5f7,N031 N032 N033 N042
A1.5f8,N022 N023
A1.5f9,N011 N012 N014 N058
A1.5f10,N029 N030 N052
A1.5f11,N034 N042 N054
A1.5f12,N028 N050
A1.5f13,N035 N036 N064
A1.5f14,N006 N007 N014
```

*(Note on `A1.5f1`: Tamilnadu Industrial Investment Corporation Ltd being explicitly deemed not a banking company for Chapter IIIB is placed on `card N016` so the spoken line stays clean.)*

## 3. Tired-Officer Listening Notes (Found & Fixed Before Sending)

1. **List read aloud in `N016` and `N062` (7 commas):**
   - *Found:* Listing every single excluded bank category one by one ("State Bank of India, banking companies, corresponding new banks, Regional Rural Banks, co-operative banks, or primary agricultural credit societies") sounded like a statutory laundry list by ear and triggered `script_check.py`'s comma-list guard.
   - *Fixed:* Grouped the spoken line cleanly ("State Bank of India and all commercial, rural, and co-operative banks, along with primary agricultural credit societies") while keeping the full statutory wording on the card `N016`.
2. **Overlong calculation answer in `N056` (61 words):**
   - *Found:* Case Question 5's answer combined the `2 × ₹8 lakh = ₹16 lakh` comparison, daily continuing fine, 30-day payment deadline, and court-complaint bar into 61 words—too breathless on a phone.
   - *Fixed:* Tightened to 49 spoken words with clean pauses between the fine calculation and the 30-day / court-complaint rule.
3. **Keeping `A03b` strictly to Steps 5–7 without spilling into `A03`:**
   - *Checked:* Opened directly on the closed 1949 Act and Anasuya's blue folder for Kumaradhara Finance, avoiding any repetition of Steps 1–4 (substantial interest, 4 nominees, s. 14/14A charges, SLR) while still giving one crisp side-by-side comparison on board supersession (`s. 45-IE` 5 years vs bank `s. 36ACA` 6–12 months) and binding directions (`s. 45JA` vs `s. 35A`).
4. **Fresh case study check against `greetings.md` and `status.md`:**
   - *Checked:* Replaced the plan's `Kaveri` (flagged as overused in `status.md`) with **Bharathapuzha FinServe Limited** in **Thrissur, Kerala**, with officers **Sreekumar**, **Deepthi**, and **Jayasree**—all verified unused in `greetings.md`.

## 4. What I Am Unsure Of / Notes

- **No `[FACT?]` gaps:** Every section number, year, rupee threshold, day limit, and statutory distinction comes strictly from `facts.csv` (14 rows).
- **One minor note on `A1.5-2`:** `questions.csv` notes that the raw recall had an appended phrase `'and question on RRB'` with no specific RRB question stated. RRBs are explicitly covered under `s. 45H` exclusions (`N016`, `N061`, `N062`) and full RRB law is scheduled for Class A20 per `story.md`.
- **Single-class fit:** With 14 facts and 2 past questions across Steps 5–7 (71 lines, 2,616 spoken words), this fits cleanly as a single crisp class without padding or squeezing.
