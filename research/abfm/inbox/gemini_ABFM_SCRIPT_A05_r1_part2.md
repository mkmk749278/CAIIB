# ABFM_SCRIPT_A05 r1 — Part 2: Proof, Machine Tables & Blind Listening

## 1. `script_check.py` Output

```
88 lines, 3072 spoken words, average 35 a line, 0 lines over 60 words
PASS
```

## 2. Machine-Checked Question Coverage (`qid,line`)

All 40 past questions from `questions.csv` are answerable directly from spoken lines:

```
qid,line
A2.1-1,N006 N007 N008 N009 N011
A2.1-2,N007 N009 N010 N018
A2.1-3,N006 N007 N008 N079
A2.1-4,N007 N029 N030
A2.1-9,N012 N013 N014 N073
A2.1-10,N015 N016 N018
A2.1-11,N007 N035 N079
A2.1-15,N008 N009 N023
A2.1-16,N009 N010 N023
A2.1-6,N020 N021 N063
A2.2-1,N022 N023 N024 N025 N026 N028 N029 N030 N031 N085
A2.2-2,N023 N075
C4.2-1,N026 N027 N033
A2.1-5,N035 N036 N037 N038 N039 N040
A2.3-1,N007 N035 N036 N040 N079
A2.3-2,N035 N037 N040 N043
A2.3-6,N035 N036 N037 N038 N039 N040
A2.3-7,N035 N036 N037 N038 N039 N040 N041
A2.3-8,N037 N040 N043
A2.4-1,N035 N036 N037 N038 N039 N040
A2.4-6,N035 N036 N037 N038 N039 N040
A2.4-7,N036 N037 N038
A2.4-8,N035 N036 N037 N038 N039 N040
A2.4-4,N045 N046 N047 N048
A2.4-5,N036 N048 N081
A2.4-9,N036 N048 N081
A2.4-10,N048 N049 N053 N054 N055 N056 N059
A2.4-11,N035 N036 N037 N048
A2.4-12,N048 N049 N081
A2.4-13,N038 N045 N046 N047 N048
A2.4-14,N035 N037 N040 N045 N046 N049
A2.4-20,N045 N050 N055 N067
A2.4-21,N031 N046 N048 N051 N059 N071
A2.5-3,N035 N036 N037 N038 N039 N040 N048
A2.1-13,N047 N053 N065
A2.4-2,N047 N053 N065
A2.4-3,N047 N053 N065
A2.4-16,N053
A2.4-17,N053 N055 N065
A2.4-18,N047 N053 N065
```

## 3. Machine-Checked Fact Coverage (`fid,line`)

All 39 facts from `facts.csv` are covered in spoken lines:

```
fid,line
A2.1f1,N007 N009
A2.1f2,N006
A2.1f3,N007 N079
A2.1f4,N008 N009
A2.1f5,N011
A2.1f6,N011
A2.1f7,N010 N018
A2.1f9,N012 N013 N014 N073
A2.1f10,N015 N016 N018
A2.1f8,N020 N021 N063
A2.2f1,N022 N024 N085
A2.2f2,N023 N075
A2.2f3,N024
A2.2f4,N025 N033
A2.2f5,N026 N027 N033
A2.2f6,N028
A2.2f7,N029
A2.2f8,N031 N071
A2.2f9,N026 N027 N033
A2.2f10,N030 N077
A2.3f1,N035 N036 N037 N038 N039 N040 N083
A2.3f2,N035 N079
A2.3f3,N036 N081
A2.3f4,N037 N043
A2.3f5,N038
A2.3f6,N039
A2.3f7,N040 N043 N083
A2.3f8,N041
A2.4f1,N045 N046 N047 N048 N053
A2.4f2,N045 N055 N067
A2.4f3,N046 N071
A2.4f4,N046
A2.4f5,N047
A2.4f6,N047 N053 N065
A2.4f7,N048
A2.4f8,N048
A2.4f9,N050 N051 N069
A2.4f10,N048 N049 N081
A2.4f11,N052 N053 N054 N055 N056 N058 N065 N067
```

## 4. Own Listening as the Tired Bank Officer (Fixes Made Before Submission)

- **Comma-heavy list lines broken up for ear clarity (`N011`, `N013`, `N015`, `N018`, `N026`, `N027`):** On first run, `script_check.py` flagged six lines with 7–10 commas where multiple attributes (scholar definitions, evaluation criteria, and core components) were packed into single sentences. Each was tightened and smoothed so a tired officer listening on a phone hears clean, short clauses without losing any fact or scholar phrasing.
- **Long lines trimmed (`N017`, `N086`):** Both lines exceeded 60 words in the first pass (`N017` at 61 words, `N086` at 70 words). Trimmed both below 60 words (`0 lines over 60 words` in final `script_check.py` run) while keeping the complete question and five-part mind-map verbal summary intact.
- **Status corrections applied (`status.md`):**
  - Dropped the clunky `"O-P-I-E-S-I-F"` acronym from `plan.md` and lived the 7 steps in exact order inside the Hubballi story (`N022`–`N031`), followed by the 15-second recall (`N084`–`N085`).
  - Rewrote the fifth quick exam question (`N080`–`N081`) cleanly to test the false claim (*"always results in trustworthy data while eliminating all business risk"*) instead of the poorly worded original.
  - Placed the entire opening inside the single Mandovi Bank Hubballi story (`Ranjani`, `Harsha`, `Ketan`) per `story.md` and used a fresh, unused case bank, town, and cast (`Hemavathi Commercial Bank, Chikkamagaluru`: `Suhasini`, `Dhananjay`, `Rizwan`), checked against `greetings.md`.
- **Zero quiz overlap verified:** Chapter checks test (1) Executing the plan ≠ component + tactical 3-year level, (2) step after Developing Premises + SWOT Strengths ≠ alternative evaluation criterion, (3) milestones vs confusion two-statement check, and (4) Lack of Concern vs Hinders Innovativeness. The 5-mark case tests cross-functional delayed execution, Forestalls Activity ("death by plan"), Forestalls Adaptability, External limitation (RBI circular), and periodic review/flexibility. The 6 quick exam questions test untouched points: Koontz & O'Donnell, Step 1 (Setting Objectives + Koontz Awareness), Derivative plans, Primacy of planning, Untrustworthy data / eliminating risk, and Inseparable twins (Planning & Controlling).

## 5. What I Am Unsure Of

- None. All 39 facts and 40 past questions fit comfortably in one balanced class (88 lines, 3,072 spoken words, average 35 words per line) with no `[FACT?]` gaps and no need to split into a lesson `b`.
