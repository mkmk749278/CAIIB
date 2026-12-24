# ABFM_SCRIPT_A06 r1 — Part 2 (Proof, Verification & Listening Notes)

## 1. `script_check.py` Output
```text
103 lines, 2838 spoken words, average 28 a line, 0 lines over 60 words
PASS
```

## 2. Question Coverage (`qid,line` — 43/43 covered in spoken lines)
```csv
qid,line
A2.5-7,N005 N006 N079
A2.6-1,N005 N006 N008 N015 N079
A2.6-3,N013 N015
A2.6-4,N011 N013 N018 N029
A2.6-5,N009 N010 N092
A2.6-6,N010 N091 N092
A2.6-7,N010 N011 N013 N019 N020 N030 N032
A2.6-10,N010 N091 N092
A2.6-2,N006 N007 N010 N018 N029
A2.5-1,N038 N040 N041
A2.5-2,N038 N041 N042 N048 N059
A2.5-4,N038 N090
A2.5-8,N040 N049
A2.5-9,N040 N042 N044
A2.5-10,N038 N090
A2.5-12,N040 N042 N058 N066
A2.5-13,N038 N039 N040 N048 N052
A2.5-14,N038 N041 N048 N052
A2.5-15,N038 N040 N048 N052
A2.5-16,N038 N040 N041
A2.5-18,N039 N040 N058 N066
A2.5-19,N040 N067 N068
A2.5-22,N040 N041 N044
A2.5-23,N040 N059 N066
A2.5-27,N040 N041
A2.5-29,N039 N040
A2.5-31,N040 N041
A2.5-32,N040 N086 N087
A2.5-6,N048 N049 N050 N051 N052 N053
A2.5-17,N048 N049 N050 N051 N052 N054 N056
A2.5-20,N048 N049 N050 N051 N052 N054
A2.5-26,N038 N048 N049 N050 N051 N052 N053 N090
A2.1-17,N060 N061 N068
A2.4-15,N060 N068
A2.5-11,N059 N061 N062 N063
A2.5-21,N061 N062 N063 N096
A2.5-28,N060 N068
A2.5-30,N040 N059 N067 N068
A2.5-33,N067 N068 N086 N087
A2.5-34,N067 N068 N086 N087
A2.5-5,N040 N042 N058 N065 N070 N071
A2.5-24,N040 N048 N061 N064 N065 N072 N098
A2.5-25,N040 N048 N061 N064 N065 N072 N098
```

## 3. Fact Coverage (`fid,line` — 29/29 covered in spoken lines)
```csv
fid,line
A2.6f1,N005 N006 N007 N018 N029
A2.6f5,N009 N010 N092
A2.6f12,N006 N007 N008 N079
A2.6f13,N011 N013 N015
A2.6f3,N016 N017 N018
A2.6f6,N019 N023 N025 N081
A2.6f7,N020 N083
A2.6f8,N021 N083
A2.6f9,N022 N023 N025 N081
A2.6f2,N027 N028 N029 N034
A2.6f10,N030 N031 N085
A2.6f11,N032 N034 N085
A2.5f1,N038 N040 N046 N053
A2.5f2,N038 N039 N090
A2.5f3,N041 N094
A2.5f4,N042 N043 N046
A2.5f9,N044
A2.5f5,N053
A2.5f14,N048 N049 N050 N051 N052 N054 N056
A2.5f6,N058 N096
A2.5f7,N065 N066 N087
A2.5f8,N059 N060 N061
A2.5f15,N061 N062 N063 N096
A2.5f16,N064 N065 N066
A2.5f10,N070 N098
A2.5f11,N071 N098
A2.5f13,N072 N073 N098
A2.5f12,N040 N048 N052 N059
A2.6f4,N027 N028 N029
```

## 4. Own Listening as the Tired Officer (Fixes Made Before Saving)
1. **Long comma lists read aloud (`N011`, `N030`, `N100`)**: The first draft read 11-item and 7-item lists directly in the voice ("vision, mission, core values, objectives, policies..."), which sounds like a textbook glossary on a phone. Shortened all three spoken lines so the voice states what the items share while the full checklist sits on the cue card.
2. **Banned/clipped phrasing (`N059`)**: Replaced "crisp and verifiable" with "clear and verifiable" so the line sounds natural in plain Indian English and passes `script_check.py`.
3. **Deduplicating checks vs. case vs. exam round**: Verified that every check in Chapters 1–6 tests a distinct concept, the Davangere case (Hemavathi Commercial Bank — Pavithra, Lalitha, Sanjay; all unused in `greetings.md`) uses fresh examples and explains the near miss in varied wording, and the 5 closing exam questions cover points not touched by the case (Drucker/Schleh, Objectives as endpoint, 4 MBO elements, Doran 1981 A/R + 4 action-planning steps, and MBO limitations trap).
4. **No digits or visual dependency in voice**: Verified all years (`nineteen fifty-four`, `nineteen eighty-one`) and numbers (`seven point two`, `three`, `six`, `twelve`, `forty`) are written in words and every line makes complete sense by ear alone.

## 5. What I Am Unsure Of
- No missing `[FACT?]` items — every rule, year, name, and number in the script is directly grounded in `facts.csv`.
- Textbooks state the 5 MBO steps and the SMART acronym in slightly different wording across editions; both the classic 5-step exam sequence (`A2.5f14`) and the alternate phrasing (`A2.5f1`/`A2.5f5`), plus all three SMART variants (`A2.5f8`, `A2.5f15`), are explicitly spoken so a candidate is safe regardless of which edition an exam question quotes.
