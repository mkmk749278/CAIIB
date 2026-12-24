# CAIIB · BRBL · A06 · Script Companion (Part 2)

## 1. Script Check Output

```
73 lines, 2895 spoken words, average 40 a line, 0 lines over 60 words
PASS
```

## 2. Past-Question Coverage (`qid,line`)

```
qid,line
A2.2-8,N008 N009
A2.2-10,N013 N014 N016 N017
A2.2-11,N010 N011
A2.2-14,N005
A2.2-27,N005 N006 N008 N009 N012 N013 N014 N015
A2.2-28,N005 N008 N012 N013 N014 N015 N018 N020 N025 N026 N027
A2.2-29,N005 N006 N007 N008 N010 N011 N012 N013
A2.2-30,N005 N006 N008 N013 N014
A2.2-31,N005
A2.2-37,N013 N014 N016 N017
A4.1-35,N014 N016 N017
A2.1-3,N020 N021 N060 N061 N066 N067
A2.1-10,N018 N019
A2.1-11,N020 N021
A2.1-18,N018 N019
A2.1-21,N020 N021
A2.1-22,N020 N021
A2.1-28,N018 N019 N066 N067
A2.1-29,N020 N021 N022
A2.1-31,N020 N021 N023 N024
A2.1-35,N018 N019
A2.1-38,N020 N021 N023 N024
A2.2-7,N020 N021
A2.2-21,N008 N018 N019
A2.2-1,N026 N027 N029 N030 N046 N047
A2.2-2,N026 N027 N028
A2.2-4,N026 N027 N029 N030
A2.2-5,N025 N026 N064 N065
A2.2-9,N026 N027 N067 N068
A2.2-20,N026 N027 N029 N030
A2.2-25,N026 N027 N067 N068
A2.2-26,N026 N028
A2.2-32,N031 N032 N048 N049 N068 N069
A2.2-33,N029 N030
A2.2-35,N031 N032 N048 N049
A2.2-38,N026 N028
A2.3-4,N031 N032
A2.2-3,N038 N039 N052 N053
A2.2-6,N037 N038 N042 N043
A2.2-12,N036 N037 N038 N043
A2.2-13,N037 N038 N039
A2.2-15,N037 N038 N039
A2.2-16,N036
A2.2-17,N034 N050 N051
A2.2-18,N037 N038 N039 N069 N070
A2.2-19,N043 N054 N055
A2.2-22,N037 N038 N039 N052 N053
A2.2-23,N037 N038 N039
A2.2-24,N037 N038 N039
A2.2-36,N034 N035 N036
A4.1-21,N037 N038 N042
A4.1-25,N037 N038 N039
A4.1-32,N014 N037 N038 N042
A4.1-33,N034 N035 N036
A4.1-41,N040 N041
A2.3-5,N028
```

## 3. Fact Coverage (`fid,line`)

```
fid,line
A2.2f1,N013 N014 N016 N017
A2.2f7,N008 N009 N010 N011
A2.2f10,N005 N006 N007 N008 N009 N010 N011 N013 N014
A2.2f13,N014
A2.2f14,N012 N056 N057
A2.2f15,N015 N058 N059
A2.2f16,N012
A2.2f5,N018 N019 N066 N067
A2.2f6,N020 N021 N022 N023 N024 N060 N061 N066 N067
A2.2f2,N026 N027 N028 N029 N030 N046 N047 N067 N068
A2.2f3,N031 N032 N048 N049 N068 N069
A2.2f11,N025 N026 N028 N064 N065
A2.2f4,N037 N040 N041 N043 N069 N070
A2.2f8,N038 N039 N040 N041 N052 N053 N069 N070
A2.2f9,N034 N050 N051
A2.2f12,N042 N062 N063
A2.2f17,N035 N036
A2.2f18,N043 N054 N055
```

## 4. Listening Audit as the Tired Officer

- **Banned / cliché phrases cleaned (`N003`, `N012`, `N038`)**: Replaced `"lock down"` with `"cover"` (`N003`), `"crisp"` with `"short"` (`N012`), and `"biggest trap"` with `"sharpest trap"` (`N038`).
- **Over-60-word lines tightened (`N021`, `N032`, `N071`)**: Trimmed all three lines cleanly to <= 58 words so every one of the 73 spoken lines stays under 60 words with zero hints from `script_check.py`.
- **Fresh case-study bank and cast**: Checked `greetings.md` across all courses and set the 5-mark case at **Varada Commercial Bank, Haveri** with completely fresh people (**Chaitra**, **Dhanesh**, **Harini**).
- **Split-class hygiene**: Obeyed `status.md` strictly — covered only Plan Steps 1 to 4 (`A06`), leaving Steps 5 to 8 (promoters, 5% s. 12B, 26% voting cap, s. 19 subsidiaries) for `A06b`, and respecting `status.md` Rule 5 (dividend payout ratio table belongs to `A13`).

## 5. What I Am Unsure Of

- **`A2.2-16` / `A2.2-36` / `A4.1-33` (2026 Dividend Directions CRAR/Adjusted PAT/75% cap)**: Per `status.md` Rule 5 (`"A06 step 4: the dividend table belongs to A13. A06 names only the rule that comes first, the reserve fund."`), `A3.10f7` and `A3.10f8` are not in `A06`'s `facts.csv`. Covered `s. 15(1)`–`(2)` and `s. 17` fully in `N034`–`N043` and signposted in `N036` that RBI's dividend-payout ratio rules belong to `A13`.
- **`A2.3-5` (preference share voting cap — `A2.3f4`)**: `A2.3f4` belongs to `A06b` (Step 7) and is not in `A06`'s `facts.csv`. Noted in `N028` that share capital under `s. 12(1)` consists of ordinary shares or RBI-permitted preference shares, leaving the detailed preference-share voting cap to `A06b`.
- **`A2.1-29` (Payments Bank ₹100 cr & LAB ₹5 cr)**: Mentioned briefly in `N022` alongside SFB ₹300 crore for comparison (`A2.1-29` asks all three together), though `A5.8f4`/`A5.9f2` sit in later lessons rather than `A06`'s `facts.csv`.
