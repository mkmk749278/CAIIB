# ABFM_SCRIPT_A03 r1 (Part 2 of 2): Proof, Coverage Tables, Listening Pass & Notes

## 1. Machine Check Output (`script_check.py`)

```text
85 lines, 3179 spoken words, average 37 a line, 0 lines over 60 words
PASS
```

## 2. Past Question Coverage (`qid,line` — 47 of 47 answered in spoken lines)

```csv
qid,line
A1.7-19,N013
A1.7-20,N013 N014
A1.7-21,N013 N014
A1.7-22,N013 N016
A1.7-23,N013 N014
A1.7-33,N013 N014 N016 N017
A1.7-34,N007 N009
A1.7-39,N013 N014 N016 N017
A1.7-42,N008 N010 N011 N012 N073 N074 N075 N076
A1.7-45,N013 N014
A1.7-50,N013 N014
A1.7-55,N015 N059 N060
A2.6-8,N013 N014
A2.6-9,N013 N016
A1.7-3,N020 N021 N027 N028 N029 N030
A1.7-8,N021 N027 N028 N029
A1.7-13,N006 N013 N016 N017 N021 N027 N028 N029 N035
A1.7-16,N021 N027 N028 N029 N032 N069 N070
A1.7-17,N021 N027 N028 N029
A1.7-26,N006
A1.7-27,N025 N026 N077 N078
A1.7-28,N021 N022 N027 N028 N029
A1.7-29,N021 N027 N028 N029 N070 N082
A1.7-30,N021 N027 N028 N029
A1.7-31,N013 N021 N025 N035 N043 N047 N056
A1.7-44,N032 N069 N070
A1.7-47,N021 N027 N028 N029
A1.7-51,N021 N027 N028 N029 N082
A2.3-5,N032 N069 N070
A1.6-1,N036 N037 N038
A1.7-1,N035 N036 N037 N038
A1.7-7,N024 N036 N037 N038
A1.7-9,N036 N037 N038
A1.7-12,N036 N067 N068
A1.7-38,N040 N071 N072
A1.7-40,N035 N036 N037 N038 N039 N040
A1.7-43,N040 N071 N072
A1.7-46,N035 N039 N040 N072
A1.7-48,N040 N071 N072
A1.7-52,N035 N036 N037 N038 N039
A1.7-53,N036 N037 N038
A2.3-3,N040 N071 N072
A3.2-2,N040 N071 N072
A1.7-2,N043 N045 N046 N050 N051 N052 N053
A1.7-25,N036 N043 N045 N046 N050 N051 N052 N053
A1.7-32,N036 N037 N038 N045 N046 N047 N048 N049 N050 N051 N052 N053
A2.1-12,N013 N014 N016
```

## 3. Fact Coverage (`fid,line` — 18 of 18 Steps 1–4 facts spoken; 2 A03b facts noted)

```csv
fid,line
"A1.6f9","left out: belongs to A03b (Step 8, 11 Business Models); this class covers plan Steps 1 to 4 only"
A1.7f3,N013 N014 N016
A1.7f5,N017
A1.7f14,N009
A1.7f27,N007 N013 N016 N017
A1.7f30,N008
A1.7f31,N010 N011 N012
A1.7f33,N014 N015
A1.7f1,N021 N027 N028 N029
A1.7f4,N030
A1.7f15,N022 N023
A1.7f18,N025 N026
A1.7f25,N021 N027 N028 N029 N031
A1.7f2,N035 N036 N037 N038 N040
A1.7f6,N037
A1.7f7,N038
A1.7f16,N043 N044 N045 N046 N050 N053
A1.7f22,N047 N048 N049
A1.7f26,N045 N046 N051 N052 N053
"A1.7f32","left out: belongs to A03b (Step 7, McKinsey 7-S Framework); this class covers plan Steps 1 to 4 only"
```

## 4. Listening Pass as the Tired Bank Officer (Issues Found & Fixed)

1. **Banned word & verbal stumble (`N008`)**: First draft included a banned word ("crisp") and a clumsy self-correction inside the spoken line for Carpenter and Sanders. Rewrote `N008` into one clean, calm sentence.
2. **Comma-heavy lists that strain the ear (`N011`, `N023`, `N030`, `N034`, `N036`, `N051`, `N081`)**: `script_check.py` flagged seven spoken lines with 7 or more commas, plus the mind-map line at 82 words and 20 commas. Split the five Strategy Diamond elements across two short lines (`N011` and `N012`), separated the SWOT external-threat warning (`N023`) from the PESTLE external-scope line (`N024`), separated Fred David's three-stage model (`N031`) from the "Strategic Foundation" distractor (`N032`), tightened comma density in the Corporate, Functional, and Combination lines (`N036`, `N038`, `N053`), and trimmed the spoken mind-map recap (`N083`) to four brisk memory anchors while keeping the full structured map in the `M:` cue.
3. **Test-maker phrasing in voice (`N060`)**: Replaced "The near miss is Mission statement" with natural teacher language ("People often mix it up with a Mission statement") to comply with the Dec 24 rule against test-maker jargon in spoken lines.
4. **Scope & homework bridge**: Kept Steps 5–8 (BCG, GE-McKinsey, Porter's Generic Strategies/Value Chain, McKinsey 7-S, and 11 Business Models) strictly out of A03 per `status.md` (they belong to `A03b`), and rewrote the closing homework (`N084`–`N085`) to bridge directly into `A03b` ("which business gets the money?") instead of `A04`.
5. **Fresh case & zero-repeat verification**: Checked `Chitravati Commercial Bank`, `Anantapur`, `Padmaja`, `Maheshwar`, `Nalini`, and `Rayalaseema` against `greetings.md` (all fresh), and verified that none of the 4 in-chapter checks, 5 case questions, and 6 closing questions repeat the same answer for the same reason.

## 5. What I Am Unsure Of

- **`A1.6f9` (Profit Multiplier Model) and `A1.7f32` (McKinsey 7-S Framework) in `facts.csv`**: Both appeared in the folder's `facts.csv`, but per `status.md` and `to_gemini.md` ("Only steps 1 to 4: the other steps are the neighbour class"), both belong to `A03b` (Steps 7 and 8). They are intentionally left out of A03's spoken lines and documented in the `fid,line` table above so `A03` stays cleanly scoped to Steps 1–4.
- **`A1.7-7` (PESTLE internal labour/machine distractor)**: Since `A1.7-7` sits in `A03`'s `questions.csv` while full PESTLE teaching sits in `A04`, I added one concise spoken line (`N024`) clarifying that PESTLE scans external macro forces and is never used for internal factory labour or machine audits, so all 47 questions in `questions.csv` are strictly answerable from spoken words without duplicating `A04`.
