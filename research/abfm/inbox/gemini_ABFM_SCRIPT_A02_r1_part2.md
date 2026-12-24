# A02 · Part 2 — Script Check, Coverage Tables, and Listening Audit (`from_gemini_ABFM_SCRIPT_A02_r1_part2.md`)

Companion file to `from_gemini_ABFM_SCRIPT_A02_r1.md` (CAIIB ABFM · A02 · Management thoughts and approaches; challenges and opportunities).

## 1. Exact Output of `script_check.py`

```
103 lines, 3895 spoken words, average 38 a line, 0 lines over 60 words
PASS
```

## 2. Past Questions Coverage (`qid,line` — 28 of 28 answered in spoken words)

```
qid,line
A1.5-16,N052 N053 N054 N089 N090
A1.5-22,N009 N015 N025 N026
A1.5-25,N009 N015 N025 N026
A1.5-1,N005 N008 N009 N015 N021 N022
A1.5-4,N009 N015 N021 N023 N024 N029 N031 N047 N048
A1.5-6,N006 N028 N038 N044 N099 N100
A1.5-7,N008 N009 N015 N021 N029 N031 N044 N049
A1.5-8,N005 N008 N009 N015 N021 N022
A1.5-10,N006 N007 N087 N088
A1.5-11,N006 N028 N038 N044
A1.5-12,N006 N007 N087 N088
A1.5-13,N006 N009 N011 N015 N019 N021 N029 N031 N033 N038 N039 N045 N046 N048 N049 N050 N051 N054
A1.5-14,N008 N009 N015 N025 N026
A1.5-15,N006 N087 N088
A1.5-20,N006 N007 N087 N088
A1.5-21,N006 N087 N088
A1.5-23,N006 N087 N088
A1.5-24,N006 N028 N038 N044
A1.5-27,N009 N010 N074 N077 N078
A1.1-2,N037 N038 N039 N040
A1.2-4,N038 N040 N041 N042
A1.5-9,N037 N038 N039 N040
A1.5-17,N037 N038 N039 N040
A1.5-2,N044 N045 N047
A1.5-18,N044 N045 N046 N095 N096
A1.5-3,N008 N027 N037 N044 N049 N050 N051 N100
A1.5-5,N044 N049 N050 N051 N097 N098
A1.8-37,N051 N097 N098
```

## 3. Facts Coverage (`fid,line` — 42 of 42 placed in spoken words)

```
fid,line
A1.5f31,N052 N053 N054 N089 N090
A1.5f1,N008 N009 N011 N015 N021
A1.5f2,N015 N016 N017 N018
A1.5f6,N008
A1.5f7,N011 N012 N013 N014
A1.5f8,N010
A1.5f9,N017 N018 N091 N092
A1.5f10,N019 N074 N079 N080
A1.5f11,N015 N016
A1.5f12,N021
A1.5f17,N023
A1.5f18,N024
A1.5f26,N020 N091 N092
A1.5f30,N006 N007 N028 N038 N087 N088
A1.5f3,N028 N031
A1.5f13,N029 N030 N093 N094
A1.5f14,N029 N093 N094
A1.5f27,N032 N033 N034 N035 N036
A1.5f24,N037 N038 N039 N040 N041 N042
A1.5f4,N044 N045
A1.5f15,N044
A1.5f28,N046 N055 N056
A1.5f29,N047 N048 N075 N081 N082
A1.5f32,N045 N046 N095 N096
A1.5f5,N049 N076 N083 N084
A1.5f16,N002 N049 N083 N084
A1.5f25,N050 N051 N097 N098
A1.6f1,N058 N059
A1.6f2,N069 N076 N085 N086
A1.6f3,N062
A1.6f4,N065
A1.6f5,N068
A1.6f6,N066
A1.6f7,N070
A1.6f8,N067
A1.6f10,N060 N061 N071 N072 N100
A1.6f11,N063 N064 N097 N098
A1.5f19,N015 N016 N017 N018 N019
A1.5f20,N009 N010 N011 N074 N077 N078
A1.5f21,N021 N022
A1.5f22,N031 N032 N033 N034
A1.5f23,N047 N048 N075 N081 N082
```

## 4. Listening Audit (as the Tired Bank Officer)

I read the first draft through by ear and ran `script_check.py`, catching and fixing the following bumps before finalising r1:

1. **Eleven comma-heavy list lines cut and split (`script_check.py` 11 faults -> 0 faults):** The first draft tried to read too many items aloud in a single breath — notably Fayol's 14 principles (`N016`), Weber's hallmarks (`N020`), TQM + Peter Senge's 5 disciplines (`N045`), modern challenges (`N051`, `N055`, `N056`, `N057`), the Satpura case setup (`N062`), and the closing mind-map overview (`N087`). I moved the full 14 Fayol principles cleanly onto the cue card while speaking the first five and summarising what the other nine share, and split Weber, Follett, Hawthorne, Contemporary approaches, VUCA, Hofstede, Technology/Demographics, Ethics/Sustainability, Triple Bottom Line/CSR, and the Satpura case into short, breathable lines.
2. **Fifteen long lines (> 60 words) trimmed to 0 lines over 60 words:** Average line length dropped from 44 words to 38 words (103 spoken lines total, 3,895 spoken words), giving a tired officer natural breathing room between concepts without rushing.
3. **Clunky acronym dropped per `status.md`:** Per `status.md` rule 7, I dropped `"T-F-W, M-M-D-H-M"` completely and taught the chronological milestones across three crisp decade-based lines (`N052`–`N054`) anchored in Ketan's story, keeping the Maslow (1943) vs. Herzberg (1959) exam trap explicit.
4. **Zero repeated quiz points across chapters, case, and exam check:** Verified that every check tests a distinct concept:
   - Chapter checks: Fayol vs. Taylor book/author (`N025`), Bank Wiring Room informal norms (`N035`), Quantitative School non-component (`N041`), Negative entropy (`N055`), VUCA expansion (`N071`).
   - 5-mark case (Satpura Commercial Bank, Ratlam — Savita, Varun, Mohan; all unused in `greetings.md`): Scientific Management (`N077`), Gang Plank (`N079`), Barnard's Acceptance Theory & Zone of Indifference (`N081`), Contingency School (`N083`), Triple Bottom Line (`N085`). Used *"The near miss is"* once (`N078`) and varied phrasing on the other four.
   - 6 untouched quick exam questions: Classical machine-parts/accounting/error-rectification view (`N087`), Chronological order (`N089`), Unity of Direction vs. Esprit de Corps (`N091`), Follett's conflict methods (`N093`), Katz & Kahn open systems (`N095`), Peter Senge's Learning Organisation + Hofstede distractor (`N097`).
5. **Differential piece-rate sum worked in two ways (`N012`–`N014`):** Kept every step in spoken words with no digits, verified both direct multiplication (`95 × 4 = 380`, `105 × 6 = 630`) and the 100-slip baseline check (`400 − 20 = 380`, `600 + 30 = 630`).

## 5. What I Am Unsure Of

- **`A1.5-23` phrasing note:** In `questions.csv`, recalled question `A1.5-23` asks *"Which management technique improves employee concentration and reduces rectification errors?"* and explicitly notes that the verified facts do not contain the exact phrase *"improves employee concentration"* verbatim — only efficiency, technology, rules, and error detection/rectification (`A1.5f30`). I stayed strictly grounded in `A1.5f30` (`N006`, `N087`–`N088`) without inventing an unsupported claim about concentration. No `[FACT?]` markers were needed.
