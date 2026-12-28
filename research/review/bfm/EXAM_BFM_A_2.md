Listener: Gemini 2 · Model: not known

```csv
no,answer,class and line,how sure,what was missing
17,"Not taught in A01 or A02",—,NOT TAUGHT,"Define transaction risk, translation risk, and economic risk (not covered in A01 or A02)."
1812,"Direct quote = INR per 1 unit of foreign currency; spread = ask minus bid (e.g., 85.42 - 85.40 = 0.02); buying from bid, selling from ask",A01 N012,SURE,
132,"Society for Worldwide Interbank Financial Telecommunication",A02 N029,SURE,
139,"9 ACU members are Bangladesh, Bhutan, India, Iran, Maldives, Myanmar, Nepal, Pakistan, and Sri Lanka; any other listed country (e.g., Afghanistan, China, Singapore, Thailand) is not a member",A02 N062f-N062g,SURE,
423,"SWIFT = Society for Worldwide Interbank Financial Telecommunication; RAROC, PCR, PCA, RADIX, and other name of Market Risk are not taught in A01 or A02",A02 N029,HALF,"Full forms of RAROC, PCR, PCA, RADIX, and the alternative name of Market Risk are not taught in A01 or A02."
817,"Same correspondent account seen from two sides: Nostro = our account with you (Indian bank's FCY account abroad); Vostro = your account with us",A02 N009-N011,SURE,
1048,"MT 700 is the SWIFT message sent by the issuing bank to the advising bank to issue a letter of credit with its full terms (amendments use MT 707)",A02 N031,SURE,
1178,"TT buying rate (funds are already credited in the Nostro account; bank buys from customer at bid minus TT buying margin)",A02 N059a-N059c,SURE,
1579,"Society for Worldwide Interbank Financial Telecommunication",A02 N029,SURE,
1593,"Issuing bank sends MT 700 to advising bank to issue an LC (not to amend it—that is MT 707; SWIFT sends messages only and does not debit Nostro)",A02 N071c-N071d,SURE,
1706,"Issue of a Letter of Credit (sent by issuing bank to advising bank with full terms)",A02 N032b,SURE,
1882,"Nostro = our account with you; Vostro = your account with us; Loro = their account (third bank referring to another bank's account); Mirror = bank's own shadow copy of its Nostro in its own books",A02 N009-N018,SURE,
1905,"Vostro account (or Special Rupee Vostro Account / SRVA when opened specifically for rupee trade under RBI's arrangement)",A02 N010,SURE,
2011,"Belgium (incorporated in Belgium in 1973; headquarters in La Hulpe, Belgium)",A02 N029,SURE,
2026,"Vostro account",A02 N010,SURE,
2359,"Correspondent banking is one bank providing banking services to another; the foreign bank is the correspondent acting as agent abroad on behalf of the Indian respondent bank",A02 N007-N008,SURE,
2361,"Germany's former hybrid euro real-time gross settlement system run by Deutsche Bundesbank (Europe/Eurozone; later replaced by TARGET2 and then T2 in March 2023)",A02 N040c,SURE,
```

### Five questions where the class could mislead me
1. **Q1905 & Q2026 (Account opened by a foreign bank with an Indian bank — Vostro vs SRVA)**: `A02 N060-N062` introduces the Special Rupee Vostro Account (SRVA) right after ordinary rupee Vostro accounts (`N061`, `N062b`). If an exam question asks generally for an account opened by a foreign bank with an Indian bank without specifying rupee-trade settlement, a student could pick SRVA instead of Vostro (or vice versa).
2. **Q1048 & Q1593 (SWIFT MT codes vs ISO 20022)**: `A02 N032` explains that MT 103 and MT 202 migrated to `pacs.008` and `pacs.009` in November 2025, then `A02 N032b` discusses MT 700/707 for trade. A student might mistakenly assume MT 700 was also retired for ISO 20022 if they read N032 broadly.
3. **Q1178 (Rate for inward remittance vs export bill on collection)**: `A01 N057-N058` and `A02 N059a-N059c` both assign TT buying once dollars are in Nostro, but `A01 N031` and `A02 N054-N055` emphasize that "export bills" use bill buying. A student who focuses on "export" rather than "already credited to Nostro" could pick bill buying.
4. **Q2361 (RTGSplus region/operator)**: `A02 N040c` calls RTGSplus "Germany's former hybrid euro real-time gross settlement system run by the Deutsche Bundesbank" before TARGET2 and T2. If an exam option asks whether it is operated by "Germany" or "Europe/Eurosystem", the dual mention of Germany/Bundesbank and Europe/euro could cause hesitation.
5. **Q1812 (Bill selling base in a rate case)**: `A01 N041-N042a` builds bill selling on top of unrounded TT selling, while noting "if an exam question names a different base, simply follow the question." A student applying the default two-step rule when a question explicitly specifies margin on the interbank ask could miss the fourth decimal.

### Three topics where I would lose most marks
1. **Types of foreign exchange risk (Q17)**: Transaction, translation, and economic risk are completely absent from A01 and A02.
2. **Cross-module banking acronyms and market-risk terms (Q423)**: Only SWIFT is taught here; RAROC, PCR, PCA, RADIX, and the alternative name of Market Risk are not covered in A01 or A02.
3. **Interbank-to-merchant rate rounding and two-step bill selling (Q1812 / A01 cases)**: Without careful attention to keeping unrounded TT selling before applying the bill selling margin (`A01 N041-N042a`), typed-answer forex questions lose full marks on a 1-digit fourth-decimal error.
