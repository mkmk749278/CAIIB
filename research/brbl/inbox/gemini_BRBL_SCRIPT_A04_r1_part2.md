# BRBL_SCRIPT_A04 r1 — Part 2 (Checks, Coverage Tables & Self-Listening)

## 1. Output of `script_check.py`

```text
92 lines, 3403 spoken words, average 37 a line, 1 lines over 60 words
Hint, not a fault: long lines, read them aloud once: N065 (72)
PASS
```

## 2. Past Question Coverage (`qid,line` — 13/13)

```csv
qid,line
A1.6-1,N007 N009 N033 N034 N035 N036
A1.6-2,N007 N009 N037 N051 N052
A1.6-3,N015 N016 N086 N087
A1.6-4,N007 N009 N035 N037 N051 N052
A1.6-6,N008 N009 N017 N018 N076 N077
A1.7-1,N039 N082 N083
A1.7-2,N033 N035 N036 N049 N050 N068 N069
A1.7-3,N036 N050 N069
A1.7-4,N007 N018 N033 N037
A1.8-1,N057 N058 N080 N081
A1.8-2,N054 N055 N056 N078 N079
A4.3-8,N054 N055 N056 N078 N079
A4.3-9,N054 N055 N056 N078 N079
```

## 3. Fact Coverage (`fid,line` — 35/35)

```csv
fid,line
A1.6f6,N011 N084 N085
A1.6f7,N012 N023
A1.6f17,N009 N010 N017 N018 N076 N077
A1.6f18,N013 N084 N085
A1.6f19,N014 N015 N016 N086 N087
A1.6f1,N020
A1.6f2,N021
A1.6f4,N022 N023
A1.6f5,N024
A1.6f10,N026 N030 N031
A1.6f11,N027 N030 N031
A1.6f12,N028 N030 N031
A1.6f14,N022
A1.6f15,N025
A1.6f16,N029
A1.6f3,N039 N040 N082 N083
A1.6f9,N033 N034 N035 N036 N037 N049 N050 N068 N069
A1.7f2,N045
A1.7f3,N046 N070 N071
A1.7f4,N041
A1.7f5,N042
A1.7f6,N043 N044
A1.7f7,N047 N048
A1.6f13,N060 N072 N073
A1.8f5,N057 N058 N080 N081
A1.8f6,N054 N055 N056 N078 N079
A1.8f7,N051 N052 N053 N072 N073
A1.8f9,N060 N072 N073
A1.8f1,N064
A1.8f2,N063
A1.8f3,N062
A1.8f4,N062
A1.8f8,N064 N074 N075
A1.6f8,N009 N017 N018 N076 N077
A1.7f1,N043 N044 N070 N071
```

## 4. Self-Listening Review (as a tired bank officer on a phone)

- **Case bank/town/people check against `status.md` and `greetings.md`:** `plan.md` used Sahyadri and Deccan (flagged as overused in `status.md` Rule 9). Replaced with completely fresh banks, towns, and people (**Chapora Multi-State Co-operative Bank**, Margao, Goa — Dattatreya, Mohan; **Gosthani Commercial Bank Limited**, Bhimavaram, Andhra Pradesh — Vasanti), verified absent from `greetings.md`.
- **Comma-heavy lists broken up for spoken clarity:** Initial draft packed too many regulator names and statutory grounds into single lines (`N005`, `N039`, `N047`, `N059`, `N065`). Split DICGC s. 13D winding-up grounds (`N047`) from the 5-year supersession rule (`N048`), split the Gosthani case setup across `N066`–`N067`, and split the closing mind-map sweep across `N088`–`N089` so every line reads smoothly in one breath.
- **Dialogue questions vs. learner checks:** Converted rhetorical dialogue questions (`N002`, `N006`, `N008`, `N014`, `N019`, `N032`, `N038`, `N054`, `N057`, `N059`, `N061`) into reported speech so the listener only hears a question mark when it is their turn to pause and answer (`H: 6 s` to `H: 8 s`).
- **Look-alike contrasts spoken side by side:** Contrasted RBI Act s. 58 (previous sanction of Central Government) vs. BR Act s. 52 (Central Government makes rules after RBI consultation) in `N023`, BR Act s. 4(1) 60-day Central Government suspension vs. s. 4(2) 30-day RBI Governor emergency suspension in `N026`–`N031`, and co-operative bank director 10-year cap vs. commercial bank 8-year cap in `N043`–`N044`.

## 5. Notes & Uncertainties

- **Constitutional detention rule (`A1.6f19` / `A1.6-3`):** Article 22(2) (24 hours excluding journey time; enemy aliens and preventive detention carved out under Art. 22(3)) is constitutional law rather than a bank regulator rule, but it is placed cleanly in Step 1 (`N014`–`N016`) and tested in Quick Check Q5 (`N086`–`N087`) via Vikrant's exam pad so zero recalled exam questions are dropped.
- **SEBI LODR Regulation 33 filing window (`A1.8f6` / `A1.8-2`):** `questions.csv` mentions 45 days for quarterly results and 60 days for annual audited results, but `facts.csv` (`A1.8f6`) only states quarterly reporting under Regulation 33 of SEBI (LODR) Regulations, 2015 (replacing historical Clause 41; no Section 41 in SEBI Act, 1992). Following the strict rule ("No rule, number, name or date that is not in the facts"), the spoken script teaches quarterly reporting under Regulation 33 without adding the unverified 45/60-day figures.
