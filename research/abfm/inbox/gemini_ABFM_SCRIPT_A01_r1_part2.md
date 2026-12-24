# ABFM_SCRIPT_A01 r1 — Part 2 (Checks, Machine Tables, Listening Notes)

## 1. Output of `script_check.py`

```
105 lines, 3592 spoken words, average 34 a line, 1 lines over 60 words
Hint, not a fault: long lines, read them aloud once: N103 (78)
PASS
```

## 2. Past-Question Coverage (`qid,line`)

```
qid,line
A1.1-1,N009 N017 N018
A1.1-13,N045 N047 N048 N051 N052
A1.1-12,N028 N029 N030
A1.1-14,N035 N036 N037 N038 N039 N040 N041 N076 N077 N078 N079 N080 N081 N082 N085 N086
A1.1-15,N045 N047 N048 N051 N052
A1.2-1,N026 N027 N041 N042 N043 N087 N088
A1.2-2,N026 N027 N041 N042 N043 N087 N088
A1.3-1,N036 N037 N038 N039 N040
A1.3-2,N036 N037 N038 N076 N077 N079 N080 N081 N082
A1.1-16,N064 N065 N066 N067 N068 N069 N070 N071 N072 N073 N074 N075 N097 N098 N099 N100
```

## 3. Fact Coverage (`fid,line`)

```
fid,line
A1.1f1,N007 N009
A1.1f9,N012
A1.1f10,N011 N089 N090
A1.1f2,N014 N015 N016 N083 N084
A1.1f3,N015 N016
A1.4f1,N014 N015 N016
A1.1f4,N025 N026 N027 N028
A1.1f5,N021
A1.1f6,N022
A1.1f7,N023 N024
A1.2f2,N026
A1.2f3,N026
A1.2f4,N027 N041
A1.2f5,N025
A1.1f8,N031 N032
A1.3f10,N033 N034 N095 N096
A1.2f1,N041 N045 N047 N049
A1.2f6,N042 N043 N087 N088
A1.2f7,N056 N091 N092
A1.2f8,N035 N036 N037 N038 N039 N040
A1.3f1,N054 N055 N056 N057
A1.3f2,N057
A1.3f3,N045 N048
A1.3f4,N046
A1.3f5,N049 N050 N093 N094
A1.3f6,N041 N047
A1.3f7,N038
A1.3f8,N040 N085 N086
A1.3f11,N076 N077 N079 N080 N081 N082
A1.4f2,N059 N060 N061
A1.4f3,N062
A1.4f4,N062
A1.4f5,N028 N062
A1.4f6,N060 N062
A1.4f7,N061 N062
A1.1f11,N065 N066 N067 N068 N069 N070 N073 N074 N075 N099 N100
A1.1f12,N071 N072 N097 N098
A1.3f9,N049 N050
```

*(Note: `A1.3f9` duplicates `A1.3f5`, Luther Gulick's POSDCORB, and is covered on `N049` and `N050`. No `[FACT?]` markers were needed; every rule, number, name, and date comes strictly from `facts.csv`.)*

## 4. Listening as the Tired Officer (Jumps, Hard Words, and Clumsy Lines Found and Fixed)

1. **Banned phrase and stiff wording (`N020`)**: First draft had Ketan saying "exact same manual", which fails `script_check.py` and sounds padded. Tightened to "the same manual".
2. **Overloaded framework lines (`N045`–`N050`)**: First draft crammed Fayol's POCCC plus his six industrial groups into one 10-comma sentence, and Gulick's seven POSDCORB elements plus the R/B/C trap into another 9-comma sentence. By ear on a phone, a tired listener loses the thread halfway through. Split each into two short, single-idea lines (`N045` + `N046`, `N047` + `N048`, `N049` + `N050`), putting the full lists on the cue cards and keeping each spoken line to one idea.
3. **Dense statutory pay-cap lines (`N065`–`N072`)**: First draft packed the 11% total cap, Schedule Five, and the 12 September 2018 Central Government omission into one 65-word breath, and packed NED 1%/3% caps plus the secured-creditor default rule into an 82-word, 9-comma line. Split into one rule per line (`N066` general meeting + Schedule Five, `N067` 2018 CG removal, `N069` NED 1% vs 3%, `N070` creditor default rule) and trimmed `N071` (BR Act s. 35B) from 11 commas to 4 commas while keeping the full exact officer list on the cue card.
4. **Long case setup (`N077`–`N078`)**: First draft put all five events of Sharavathi Commercial Bank's digital banking unit into a single 73-word sentence. Split cleanly into two lines: setup (`N077`: target, desks, staffing) and outcome (`N078`: week-three error fix and year-end +35% overrun) so the officer can picture the timeline clearly before the five questions begin.
5. **Question count mismatch (`N089`)**: First draft announced "five quick questions" and then added a sixth bonus question. Fixed the heading and `N089` to announce "six quick questions" cleanly so the count matches what is asked.
6. **Heavy closing mind-map line (`N103`)**: First draft recited every sub-item with 12 commas in `N103`. Rewrote `N103` in the calm road-by-road cadence of the model script (6 short roads, zero comma overload) while preserving the complete mind map in the `> 1 M:` cue.
7. **Zero question overlap check**: Verified that chapter checks (`N017` Taylor, `N029` Dynamic nature, `N051` POLC/Fayol, `N073` Rs 400 crore s. 197 calculation), the 5-mark case (`N079` Organising, `N081` POSDC order Staffing after Organising, `N083` Effective vs Inefficient, `N085` Controlling, `N087` Coordination), and the 6 untouched exam questions (`N089` Follett, `N091` Mintzberg Informational, `N093` Gulick R & B, `N095` Katz Human skills, `N097` BR Act s. 35B, `N099` NED 3% + 2018 CG omission) test completely distinct points with zero repeated answers.
8. **Status overrides verified**: Dropped the "T-F-K" memory hook (`status.md` item 7), opened directly on the Hubballi empty-floor scene (`story.md`, `status.md` item 8), and tied Step 7 (pay caps) naturally to Mandovi Bank's Board reviewing its MD's pay (`status.md` item 2).

## 5. What I Am Unsure Of

- **Step 7 length vs. worked sum**: `status.md` notes Step 7 (remuneration caps) should take "two minutes at most, one card." Because `A1.1-16` was asked in Dec 2026 and covers both Companies Act s. 197 (total 11%, 5%/10%, 1%/3%, post-2018 CG omission, creditor default) and BR Act s. 35B, plus `plan.md` includes the Rs 400 crore two-method calculator sum, lines `N063`–`N075` run roughly 3 minutes of spoken time. If you want Step 7 strictly under 2 minutes, lines `N073`–`N075` (the worked Rs 400 crore calculation) can be trimmed or moved to a card while keeping every statutory rule in `N065`–`N072` spoken.
- **Line `N103` (78 words)**: `script_check.py` flags `N103` as a non-fault hint over 60 words. It reads smoothly as six short, rhythmic sentences naming the six mind-map branches, so I left it as one closing map line, but it can easily be split if preferred.
