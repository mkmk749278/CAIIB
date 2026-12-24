# ABFM_SCRIPT_A03b (r1, Part 2 of 2): Proof, Coverage Tables & Listening Review

## 1. Machine Check (`script_check.py`)

```
$ python3 script_check.py from_gemini_ABFM_SCRIPT_A03b_r1.md
106 lines, 3246 spoken words, average 31 a line, 0 lines over 60 words
PASS
```

Additional rule checks verified by script:

- Digits in spoken lines: `0`
- Exclamation marks: `0`
- Combined count of `exam` + `examiner` + `trap` + `remember` in spoken lines: `2` (limit: `<= 6`)
- Banned phrases, tags, or lists with 7+ commas: `0`
- Fresh case bank, town, and character names checked against `greetings.md`: **Kabini Commercial Bank, Tumakuru** (**Namrata**, **Srinath**, **Farhana**) — all unused.

---

## 2. Past-Question Coverage (`qid,line`) — 10 of 10 Answered in Spoken Words

```
qid,line
A1.7-6,N023 N026 N028 N030 N032
A1.7-35,N026 N028 N030 N032 N033 N034 N035 N036 N038 N039 N040
A1.7-37,N044 N045 N046 N047 N048 N049 N050 N051
A1.7-41,N046 N047 N048 N049 N050 N085 N086
A1.7-54,N046 N047 N048 N049 N050 N052 N053
A1.7-4,N060 N062 N063 N064 N067
A1.7-24,N055 N057 N058 N059 N060 N062 N063 N065 N067 N068 N070 N071
A1.7-36,N068 N069 N072 N073
C3.1-8,N068 N069 N072 N073
C3.2-19,N068 N069 N072 N073
```

---

## 3. Fact Coverage (`fid,line`) — 13 of 13 Placed in Spoken Words

```
fid,line
A1.7f12,N008 N010 N011 N013 N014 N015
A1.7f23,N007 N010 N011 N013 N014 N015 N075 N076 N077
A1.7f24,N017 N018 N019 N020 N021
A1.7f8,N025 N026 N090 N091
A1.7f9,N027 N028
A1.7f10,N029 N030 N041 N042
A1.7f11,N031 N032 N078 N079 N080
A1.7f13,N024
A1.7f28,N033 N034 N035 N036 N037 N038 N039 N040 N081 N082 N083 N092 N093
A1.7f29,N044 N045 N046 N047 N048 N049 N050 N051 N052 N053 N084 N085 N086 N094 N095
A1.7f17,N055 N060 N062 N063 N064 N065 N067 N087 N088 N089
A1.7f19,N068 N069 N072 N073
A1.7f21,N057 N058 N059 N060 N062 N063 N065 N067 N068 N070 N071 N096 N097 N098 N099 N100 N101
```

---

## 4. Listening Review (as a Tired Bank Officer on a Phone)

I read the full script aloud from `N001` to `N106` without looking at the cues and fixed six friction points before locking `r1`:

1. **Opening line (`N004`) felt like a roadmap and ran 66 words**: Trim removed the four-item preview list and shortened it to one calm outcome sentence.
2. **All four Value Chain Support Activities sat in one dense sentence (`N038`)**: Split into two short lines (`N038` for Firm Infrastructure and Human Resource Management; `N039` for Technology Development and Procurement) so an officer listening after work holds only two terms at a time.
3. **Unexpanded short forms in spoken lines (`IT` in `N048`, `QR` in `N087`)**: Replaced `IT` with `information technology` and `QR soundboxes` with `payment soundboxes` so every term sounds natural by ear.
4. **Coaching-style phrasing (`"past papers love"` in `N063`)**: Replaced with `"these two are often paired in past papers"` to keep a calm, non-hyped classroom tone.
5. **Closing mind-map line (`N104`) ran 63 words**: Tightened to four short, rhythmic phrases under 50 words while keeping the full structured mind map in the `M:` cue.
6. **Zero-overlap audit across checks, case, and quick exam questions**:
   - Chapter checks test: GE-McKinsey vs BCG axes (`N020`), Stuck in the middle (`N041`), McKinsey 7-S Hard elements (`N052`), and Multi-component vs Profit Multiplier (`N072`).
   - 5-mark case (`Kabini Commercial Bank, Tumakuru`) tests: Cash Cow & Dog divestment (`N076`), Differentiation Focus (`N079`), Support Activities (`N082`), the 4 Soft S's & centre (`N085`), and Efficiency vs Time Model (`N088`).
   - 6 quick questions test untouched points: Cost Leadership margin destruction (`N090`), Value Chain Margin formula (`N092`), 7-S authors & strictly internal scope (`N094`), De Facto Industry Standard (`N096`), Switchboard (`N098`), and Blockbuster (`N100`).
   - Clarity: **9 / 10** · Flow: **9 / 10** · Exam readiness: **9 / 10**.

---

## 5. What I Am Unsure Of

- **`A1.7-35` (Porter's model)**: `questions.csv` lists Porter's Five Forces alongside Generic Strategies and Value Chain under `A1.7-35`, while `status.md` explicitly rules that **PESTEL and Five Forces stay in A04**. In `N033`, the script acknowledges Porter's Five Forces and hands it cleanly to `A04`, while covering Generic Strategies and Value Chain in full here.
- **No `[FACT?]` gaps**: All 13 facts in `facts.csv` and all 10 past questions in `questions.csv` were fully supported without inventing any outside rule, number, or date.
