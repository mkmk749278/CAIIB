# BRBL_SWEEP_LT r1 — Section-by-Section Law Sweep (Units D23 & D24)

**Completed:** 2026-12-24 08:48 IST (Gemini 3)  
**Scope:** Limited Liability Partnership Act, 2008 (`D23.1`–`D23.7`) and Transfer of Property Act, 1882, Sections 54–137 (`D24.1`–`D24.7`), rules in force as at **31 December 2026**.  
**Repository notice:** Public repository output — contains zero exam questions.

## 1. File Boundary Verification (All 5 Input Files Read in Full)

1. **`law_llp_1.txt`** (LLP Act, 2008, Sections 1–65): Confirmed exact last words: `"inding up and dissolution of limited liability partnerships."`
2. **`law_llp_2.txt`** (LLP Act, 2008, Sections 66–80 & First–Fourth Schedules): Confirmed exact last words: `"y day after the first day after which the default continues."`
3. **`law_tpa_1.txt`** (Transfer of Property Act, 1882, Sections 1–64): Confirmed exact last words: `"t by him to the contrary, have the benefit of the new lease."`
4. **`law_tpa_2.txt`** (Transfer of Property Act, 1882, Sections 65–137 & Schedule): Confirmed exact last words: `"nt of debts; interest; Mortgagees in possession - Section 15"`
5. **`facts_LT_1.csv`** (85 rows, `D23.1f5` to `D24.7f7`): Confirmed exact last row: `D24.7f7` (`"When a debt is transferred to secure an existing/future debt, proceeds apply first to recovery costs, second to secured debt, and residue to transferor."`).

**Source-text notes:**
- `law_llp_1.txt` and `law_llp_2.txt` already incorporate the LLP (Amendment) Act, 2021 (effective 1 April 2022); no subsequent statutory amendment to these sections up to 31 December 2026 was found. `Sec 73` and `Sec 81` are absent from `law_llp_2.txt`; Fourth Schedule Para 1(c) still cites `SEBI (DIP) Guidelines, 2000` (flagged in `trap`).
- In `law_tpa_1.txt`, `Sec 58` is pasted twice in place of `Sec 59` (existing facts `D24.2f2`, `D24.2f7`, `D24.3f8` already cover `Sec 59`). In `law_tpa_2.txt`, `Sec 107` is omitted between `Sec 106` and `Sec 108` (existing fact `D24.6f5` already covers `Sec 107`).

**Summary counts:** `175` section/schedule entries audited | **`141`** missing points (`H`: `89`, `M`: `42`, `L`: `10`) | **`7`** flagged `fid`s.

## 2. Section-by-Section Audit Table

| section | our fids | missing points (number) | skipped and why |
| --- | --- | --- | --- |
| LLP Act 2008, Sec 1 | — | 1 | — |
| LLP Act 2008, Sec 2 | D23.1f1, D23.1f2, D23.1f3, D23.1f4, D23.1f5, D23.1f6 | 5 | — |
| LLP Act 2008, Sec 3 | D23.2f1 | 0 | — |
| LLP Act 2008, Sec 4 | D23.2f2 | 0 | — |
| LLP Act 2008, Sec 5 | D23.3f2, D23.3f7 | 0 | — |
| LLP Act 2008, Sec 6 | D23.3f2 | 1 | — |
| LLP Act 2008, Sec 7 | D23.3f1, D23.3f3, D23.3f4, D23.3f5, D23.3f6, D23.3f7, D23.4f1, D23.4f2 | 1 | — |
| LLP Act 2008, Sec 8 | D23.4f2 | 0 | — |
| LLP Act 2008, Sec 9 | D23.4f3 | 0 | — |
| LLP Act 2008, Sec 10 | D23.4f4 | 2 | — |
| LLP Act 2008, Sec 11 | D23.5f1, D23.5f4 | 2 | — |
| LLP Act 2008, Sec 12 | D23.5f2 | 1 | — |
| LLP Act 2008, Sec 13 | — | 3 | — |
| LLP Act 2008, Sec 14 | D23.2f3 | 0 | — |
| LLP Act 2008, Sec 15 | D23.5f3 | 1 | — |
| LLP Act 2008, Sec 16 | D23.5f5 | 0 | — |
| LLP Act 2008, Sec 17 | D23.5f3, D23.5f5 | 2 | — |
| LLP Act 2008, Sec 18 | — | 0 | Omitted by LLP (Amendment) Act, 2021 (not present in file) |
| LLP Act 2008, Sec 19 | — | 1 | — |
| LLP Act 2008, Sec 20 | — | 1 | — |
| LLP Act 2008, Sec 21 | — | 1 | — |
| LLP Act 2008, Sec 22 | — | 1 | — |
| LLP Act 2008, Sec 23 | D23.6f1, D23.6f7, D23.6f8, D23.6f9 | 2 | — |
| LLP Act 2008, Sec 24 | D23.6f2, D23.6f11 | 2 | — |
| LLP Act 2008, Sec 25 | D23.6f3 | 3 | — |
| LLP Act 2008, Sec 26 | D23.6f4 | 0 | — |
| LLP Act 2008, Sec 27 | D23.6f10 | 1 | — |
| LLP Act 2008, Sec 28 | D23.6f5, D23.6f10 | 0 | — |
| LLP Act 2008, Sec 29 | D23.6f11 | 2 | — |
| LLP Act 2008, Sec 30 | D23.6f6, D23.6f11 | 1 | — |
| LLP Act 2008, Sec 31 | D23.6f11 | 1 | — |
| LLP Act 2008, Sec 32 | — | 1 | — |
| LLP Act 2008, Sec 33 | — | 1 | — |
| LLP Act 2008, Sec 34 | — | 5 | — |
| LLP Act 2008, Sec 34A | — | 1 | — |
| LLP Act 2008, Sec 35 | — | 1 | — |
| LLP Act 2008, Sec 36 | — | 1 | — |
| LLP Act 2008, Sec 37 | — | 1 | — |
| LLP Act 2008, Sec 38 | — | 1 | — |
| LLP Act 2008, Sec 39 | — | 3 | — |
| LLP Act 2008, Sec 40 | — | 1 | — |
| LLP Act 2008, Sec 41 | — | 1 | — |
| LLP Act 2008, Sec 42 | — | 2 | — |
| LLP Act 2008, Sec 43 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 44 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 45 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 46 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 47 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 48 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 49 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 50 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 51 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 52 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 53 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 54 | — | 0 | Outside D23.1–D23.7 syllabus scope (Investigation) |
| LLP Act 2008, Sec 55 | D23.7f1 | 0 | — |
| LLP Act 2008, Sec 56 | D23.7f2 | 0 | — |
| LLP Act 2008, Sec 57 | D23.7f2 | 0 | — |
| LLP Act 2008, Sec 58 | D23.7f3 | 0 | — |
| LLP Act 2008, Sec 59 | — | 0 | Outside D23.1–D23.7 syllabus scope (Foreign LLPs) |
| LLP Act 2008, Sec 60 | — | 0 | Outside D23.1–D23.7 syllabus scope (Compromise/Arrangement) |
| LLP Act 2008, Sec 61 | — | 0 | Outside D23.1–D23.7 syllabus scope (Compromise/Arrangement) |
| LLP Act 2008, Sec 62 | — | 0 | Outside D23.1–D23.7 syllabus scope (Compromise/Arrangement) |
| LLP Act 2008, Sec 63 | — | 0 | Outside D23.1–D23.7 syllabus scope (Winding up/Dissolution) |
| LLP Act 2008, Sec 64 | — | 0 | Outside D23.1–D23.7 syllabus scope (Winding up/Dissolution) |
| LLP Act 2008, Sec 65 | — | 0 | Outside D23.1–D23.7 syllabus scope (Winding up/Dissolution) |
| LLP Act 2008, Sec 66 | — | 1 | — |
| LLP Act 2008, Sec 67 | — | 0 | Outside D23.1–D23.7 syllabus scope (power to apply Companies Act provisions) |
| LLP Act 2008, Sec 67A | — | 0 | Outside D23.1–D23.7 syllabus scope (establishment of Special Courts) |
| LLP Act 2008, Sec 67B | — | 0 | Outside D23.1–D23.7 syllabus scope (procedure and powers of Special Court) |
| LLP Act 2008, Sec 67C | — | 0 | Outside D23.1–D23.7 syllabus scope (appeal and revision to High Court) |
| LLP Act 2008, Sec 68 | — | 0 | Outside D23.1–D23.7 syllabus scope (electronic filing mechanics) |
| LLP Act 2008, Sec 68A | — | 0 | Outside D23.1–D23.7 syllabus scope (registration offices setup) |
| LLP Act 2008, Sec 69 | — | 1 | — |
| LLP Act 2008, Sec 70 | — | 0 | Outside D23.1–D23.7 syllabus scope (enhanced punishment for repeat offence) |
| LLP Act 2008, Sec 71 | — | 0 | Outside D23.1–D23.7 syllabus scope (application of other laws not barred) |
| LLP Act 2008, Sec 72 | — | 0 | Outside D23.1–D23.7 syllabus scope (Tribunal and Appellate Tribunal jurisdiction) |
| LLP Act 2008, Sec 73 | — | 0 | Not present in sweep_law_llp_2.txt |
| LLP Act 2008, Sec 74 | — | 1 | — |
| LLP Act 2008, Sec 75 | — | 0 | Outside D23.1–D23.7 syllabus scope (strike off defunct LLP) |
| LLP Act 2008, Sec 76 | — | 1 | — |
| LLP Act 2008, Sec 76A | D23.1f3 (trap only) | 4 | — |
| LLP Act 2008, Sec 77 | — | 0 | Outside D23.1–D23.7 syllabus scope (jurisdiction of Court) |
| LLP Act 2008, Sec 77A | — | 0 | Outside D23.1–D23.7 syllabus scope (cognizance of offences) |
| LLP Act 2008, Sec 78 | — | 0 | Outside D23.1–D23.7 syllabus scope (power to alter Schedules) |
| LLP Act 2008, Sec 79 | — | 0 | Outside D23.1–D23.7 syllabus scope (power to make rules) |
| LLP Act 2008, Sec 80 | — | 0 | Outside D23.1–D23.7 syllabus scope (power to remove difficulties) |
| LLP Act 2008, Sec 81 | — | 0 | Not present in sweep_law_llp_2.txt |
| LLP Act 2008, First Schedule | D23.6f1, D23.6f7, D23.6f8, D23.6f9 | 9 | — |
| LLP Act 2008, Second Schedule | D23.7f1, D23.7f3 | 5 | — |
| LLP Act 2008, Third Schedule | D23.7f2, D23.7f3, D23.7f4 | 2 | — |
| LLP Act 2008, Fourth Schedule | D23.7f2, D23.7f3, D23.7f4 | 2 | — |
| TPA 1882, Sec 1-2 | — | 0 | Outside Sections 54-137 / D24.1-D24.7 scope (preliminary title, extent, repeals). |
| TPA 1882, Sec 3 | D24.1f3, D24.7f4 | 2 | Only key definitions linked to D24 checked (immoveable property, actionable claim, attested, notice); other general definitions outside core D24 scope. |
| TPA 1882, Sec 4-53A | — | 0 | Outside Sections 54-137 / D24.1-D24.7 scope (general transfer rules, election, ostensible owner, lis pendens, fraudulent transfer, part performance). |
| TPA 1882, Sec 54 | D24.1f1, D24.1f2 | 0 | — |
| TPA 1882, Sec 55 | D24.1f4, D24.1f5 | 3 | — |
| TPA 1882, Sec 56 | — | 1 | — |
| TPA 1882, Sec 57 | — | 2 | — |
| TPA 1882, Sec 58 | D24.2f1, D24.3f1, D24.3f2, D24.3f3, D24.3f4, D24.3f5, D24.3f6, D24.3f7, D24.3f9, D24.3f10 | 1 | — |
| TPA 1882, Sec 59 | D24.2f2, D24.2f7, D24.3f8 | 0 | Sec 59 text is missing in sweep_law_tpa_1.txt (Sec 58 is duplicated twice in source file); existing facts cover Sec 59. |
| TPA 1882, Sec 59A | — | 1 | — |
| TPA 1882, Sec 60 | D24.2f3 | 1 | — |
| TPA 1882, Sec 60A | D24.2f8 | 1 | — |
| TPA 1882, Sec 60B | — | 1 | — |
| TPA 1882, Sec 61 | D24.2f5 | 0 | — |
| TPA 1882, Sec 62 | — | 1 | — |
| TPA 1882, Sec 63 | D24.2f8 (flagged in wrong.csv) | 1 | — |
| TPA 1882, Sec 63A | — | 1 | — |
| TPA 1882, Sec 64 | — | 1 | — |
| TPA 1882, Sec 65 | D24.2f1 | 2 | — |
| TPA 1882, Sec 65A | D24.2f8 | 1 | — |
| TPA 1882, Sec 66 | — | 1 | — |
| TPA 1882, Sec 67 | D24.5f1;D24.5f3 | 1 | — |
| TPA 1882, Sec 67A | — | 1 | — |
| TPA 1882, Sec 68 | D24.5f2 | 1 | — |
| TPA 1882, Sec 69 | D24.4f1;D24.4f2;D24.4f4 | 1 | — |
| TPA 1882, Sec 69A | D24.4f3 | 2 | — |
| TPA 1882, Sec 70 | — | 0 | Covered concept in D24.2f8 (though D24.2f8 mis-cites Sec 63; flagged in part_4_wrong.csv) |
| TPA 1882, Sec 71 | — | 1 | — |
| TPA 1882, Sec 72 | — | 2 | — |
| TPA 1882, Sec 73 | — | 1 | — |
| TPA 1882, Sec 74 | — | 0 | Repealed in text |
| TPA 1882, Sec 75 | — | 0 | Repealed in text |
| TPA 1882, Sec 76 | — | 1 | — |
| TPA 1882, Sec 77 | — | 1 | — |
| TPA 1882, Sec 78 | D24.2f4 | 0 | — |
| TPA 1882, Sec 79 | — | 1 | — |
| TPA 1882, Sec 80 | — | 0 | Repealed in text |
| TPA 1882, Sec 81 | D24.2f8 | 0 | — |
| TPA 1882, Sec 82 | — | 1 | — |
| TPA 1882, Sec 83 | — | 0 | Paired with Sec 84 missing row |
| TPA 1882, Sec 84 | — | 1 | — |
| TPA 1882, 85-90 | — | 0 | Repealed in text |
| TPA 1882, Sec 91 | — | 1 | — |
| TPA 1882, Sec 92 | — | 1 | — |
| TPA 1882, Sec 93 | — | 1 | — |
| TPA 1882, Sec 94 | — | 1 | — |
| TPA 1882, Sec 95 | — | 1 | — |
| TPA 1882, Sec 96 | — | 1 | — |
| TPA 1882, Sec 97 | — | 0 | Repealed in text |
| TPA 1882, Sec 98 | D24.3f6 | 1 | — |
| TPA 1882, Sec 99 | — | 0 | Repealed in text |
| TPA 1882, Sec 100 | — | 1 | — |
| TPA 1882, Sec 101 | — | 1 | — |
| TPA 1882, Sec 102 | — | 1 | — |
| TPA 1882, Sec 103 | — | 1 | — |
| TPA 1882, Sec 104 | — | 1 | — |
| TPA 1882, Sec 105 | D24.6f1;D24.6f2;D24.6f3 | 0 | — |
| TPA 1882, Sec 106 | D24.6f4 | 1 | — |
| TPA 1882, Sec 107 | D24.6f5 | 0 | Section 107 text omitted/missing between Sec 106 and Sec 108 in sweep_law_tpa_2.txt; covered by D24.6f5 |
| TPA 1882, Sec 108 | D24.6f7 | 2 | — |
| TPA 1882, Sec 109 | — | 1 | — |
| TPA 1882, Sec 110 | — | 1 | — |
| TPA 1882, Sec 111 | D24.6f6 | 0 | — |
| TPA 1882, Sec 112 | — | 1 | — |
| TPA 1882, Sec 113 | — | 1 | — |
| TPA 1882, Sec 114 | — | 1 | — |
| TPA 1882, Sec 114A | — | 1 | — |
| TPA 1882, Sec 115 | — | 1 | — |
| TPA 1882, Sec 116 | D24.6f7 | 0 | — |
| TPA 1882, Sec 117 | — | 1 | — |
| TPA 1882, 118-121 | — | 0 | Outside D24.1-D24.7 scope: Exchanges |
| TPA 1882, 122-129 | — | 0 | Outside D24.1-D24.7 scope: Gifts |
| TPA 1882, Sec 130 | D24.7f1;D24.7f2;D24.7f3;D24.7f4;D24.7f5 | 0 | — |
| TPA 1882, Sec 130A | — | 0 | Repealed in text |
| TPA 1882, Sec 131 | D24.7f6 | 0 | — |
| TPA 1882, Sec 132 | D24.7f6 | 0 | — |
| TPA 1882, Sec 133 | D24.7f8 | 0 | — |
| TPA 1882, Sec 134 | D24.7f7 | 0 | — |
| TPA 1882, Sec 135 | — | 1 | — |
| TPA 1882, Sec 135A | — | 0 | Repealed in text |
| TPA 1882, Sec 136 | D24.7f8 | 0 | — |
| TPA 1882, Sec 137 | D24.7f8 | 1 | — |
| TPA 1882, Schedule | — | 0 | Outside D24.1-D24.7 scope: Repealed enactments |

## 3. Missing Points CSV

```csv
syllabus_id,point,source,quote,other,trap,weight
D23.1,"LLP Act, 2008 extends to the whole of India; different commencement dates may be appointed by Central Government notification for different provisions.","LLP Act 2008, Sec 1",different dates may be appointed for different provisions of this Act,,Assuming all provisions of the LLP Act commenced on a single date.,M
D23.1,"Under Sec 2(1)(c) and (u), Appellate Tribunal means NCLAT (Sec 410 Companies Act, 2013) and Tribunal means NCLT (Sec 408 Companies Act, 2013).","LLP Act 2008, Sec 2",means the National Company Law Appellate Tribunal constituted,Sec 2(1)(u): Tribunal = NCLT,"Note: indiankanoon text shows stale '(1 of 1956)' beside Companies Act, 2013 (correct Act is 18 of 2013).",H
D23.1,"Under Sec 2(1)(k), 'entity' means any body corporate and also includes a firm under the Indian Partnership Act, 1932 for investigation-related provisions (ss. 46-50, 52, 53).","LLP Act 2008, Sec 2","a firm set-up under the Indian Partnership Act, 1932",,Sec 2(1)(k) still cites omitted Sec 18 in the file.,M
D23.1,"Under Sec 2(1)(f)-(h), CA, CS, and Cost Accountant mean practitioners who hold a certificate of practice under their respective Acts.","LLP Act 2008, Sec 2",who has obtained a certificate of practice under sub-section (1),,Confusing a mere member with a practising professional holding a certificate of practice.,M
D23.1,"Under Sec 2(1)(ra) and (s), 'Regional Director' is appointed by Central Govt and 'Registrar' includes Additional, Joint, Deputy, or Assistant Registrar.","LLP Act 2008, Sec 2","an Additional Registrar, a Joint Registrar, a Deputy Registrar or an Assistant Registrar","Inserted/substituted by LLP (Amendment) Act, 2021",Treating only the principal Registrar as covered by 'Registrar'.,M
D23.1,"Under Sec 2(2), words and expressions used and not defined in LLP Act but defined in the Companies Act, 2013 carry the meanings assigned in that Act.","LLP Act 2008, Sec 2",shall have the meanings respectively assigned to them in that Act,,"Applying Indian Partnership Act, 1932 definitions by default instead of Companies Act, 2013.",M
D23.3,"Under Sec 6(2), when partners fall below two and business continues beyond six months, the sole partner is personally liable ONLY if he has knowledge of carrying on business alone, and only for obligations incurred after those six months.","LLP Act 2008, Sec 6",has the knowledge of the fact that it is carrying on business with him alone,,Missing the knowledge condition and assuming liability applies retroactively to the first six months.,H
D23.3,"Under Sec 7(6), every designated partner must obtain a DPIN from the Central Government, and Sections 153 to 159 (both inclusive) of the Companies Act, 2013 apply mutatis mutandis.","LLP Act 2008, Sec 7","sections 153 to 159 (both inclusive) of the Companies Act, 2013",,Confusing DPIN governing provisions with unrelated Companies Act sections.,M
D23.4,"Under Sec 10(2), contravention of Sec 7(4) (filing DP consent within 30 days) attracts penalty of Rs 5,000 + Rs 100/day after the first, capped at Rs 50,000 for LLP and Rs 25,000 per designated partner.","LLP Act 2008, Sec 10",penalty of five thousand rupees and in case of continuing contravention,,Confusing Sec 10(2) caps (Rs 50k/25k) with Sec 10(1) caps (Rs 1L/50k).,H
D23.4,"Under Sec 10(3), contravention of Sec 7(5) (DP eligibility) or Sec 9 (vacancy) attracts penalty of Rs 10,000 + Rs 100/day after the first, capped at Rs 1 lakh for LLP and Rs 50,000 per partner.","LLP Act 2008, Sec 10",contravenes the provisions of sub-section (5) of section 7 or section 9,,"Note: Sec 10(2) applies to 'every designated partner', whereas Sec 10(1) and (3) apply to 'every partner'.",H
D23.5,"Under Sec 11(1)(b), the incorporation document must be filed with the Registrar of the State in which the LLP's registered office is to be situated.","LLP Act 2008, Sec 11",Registrar of the State in which the registered office,,Thinking it can be filed with any Registrar regardless of registered office State.,M
D23.5,"Under Sec 11(3), making a false compliance statement (knowing it to be false or not believing it true) carries imprisonment up to 2 years and fine Rs 10,000 to Rs 5 lakh.","LLP Act 2008, Sec 11",imprisonment for a term which may extend to two years and with fine,"Fine: Rs 10,000 to Rs 5 lakh","Confusing Sec 11(3) min fine (Rs 10,000) with Sec 37 min fine (Rs 1 lakh).",H
D23.5,"Under Sec 12(2)-(3), the Registrar may accept the Sec 11(1)(c) compliance statement as sufficient evidence of Sec 11(1)(a) compliance; the Certificate of Incorporation is signed by the Registrar and authenticated by his official seal.","LLP Act 2008, Sec 12",signed by the Registrar and authenticated by his official seal,,Thinking the Registrar must independently verify partner intentions before accepting the compliance statement.,L
D23.5,"Under Sec 13(1)-(2), every LLP must have a registered office; documents may be served on the LLP/partner/DP by certificate of posting, registered post, or prescribed mode at the registered office or specifically declared address.","LLP Act 2008, Sec 13",sending it by post under a certificate of posting or by registered post,,Assuming service is valid only at the registered office and not at a declared alternate address.,M
D23.5,"Under Sec 13(3), an LLP may change its registered office by filing notice with the Registrar, and the change takes effect ONLY upon such filing.","LLP Act 2008, Sec 13",any such change shall take effect only upon such filing,,Thinking a registered office change takes effect immediately on passing a partners' resolution.,H
D23.5,"Under Sec 13(4), default in registered office compliance attracts penalty of Rs 500 per day of continuing default, capped at Rs 50,000 for the LLP and Rs 50,000 for every partner.","LLP Act 2008, Sec 13",penalty of five hundred rupees for each day during which the default continues,,Confusing Rs 500/day here with Rs 100/day under Sec 10/34/35.,H
D23.5,"Under Sec 15(2), no LLP shall be registered with a name considered undesirable by the Central Government, or identical/too nearly resembling another LLP, company, or registered trade mark under the Trade Marks Act, 1999.","LLP Act 2008, Sec 15","registered trade mark of any other person under the Trade Marks Act, 1999",,"Forgetting that a registered trade mark can block an LLP name, not just existing company/LLP names.",H
D23.5,"Under the proviso to Sec 17(1), an application by the proprietor of a registered trade mark for name rectification is maintainable within 3 years from the date of incorporation, registration, or change of name of the LLP.","LLP Act 2008, Sec 17",maintainable within a period of three years from the date of incorporation,,Confusing the 3-year trade mark application window with the 3-month compliance window for changing the name.,H
D23.5,"Under Sec 17(2), an LLP changing its name on Central Government direction must notify the Registrar within 15 days (with the order) and update its name in the LLP agreement within 30 days of the change in the Certificate of Incorporation.","LLP Act 2008, Sec 17",within thirty days of such change in the certificate of incorporation,Registrar notice: 15 days,Swapping 15 days (notice to Registrar) and 30 days (updating LLP agreement).,H
D23.5,"Under Sec 19, any LLP may voluntarily change its registered name by filing a notice of change with the Registrar in the prescribed form, manner, and fee.","LLP Act 2008, Sec 19",may change its name registered with the Registrar by filing with him a notice,,Assuming a Central Government order is always needed to change an LLP name.,L
D23.5,"Under Sec 20, carrying on business using 'Limited Liability Partnership', 'LLP', or any contraction/imitation as the last word(s) without being duly incorporated as an LLP is punishable with fine Rs 50,000 to Rs 5 lakh.","LLP Act 2008, Sec 20",not be less than fifty thousand rupees but which may extend to five lakh rupees,,"Note: this is a criminal fine (Rs 50,000 to Rs 5 lakh), not a small civil penalty.",H
D23.5,"Under Sec 21(1)-(2), every LLP's invoices, official correspondence, and publications must state its name, registered office address, registration number, and a statement that it is registered with limited liability; default attracts penalty of Rs 10,000 on the LLP.","LLP Act 2008, Sec 21",the limited liability partnership shall be liable to a penalty of ten thousand rupees,,Forgetting the registration number or the 'limited liability' statement requirement.,H
D23.6,"Under Sec 22, subscribers to the incorporation document become partners on incorporation; any other person may become a partner in accordance with the LLP agreement.","LLP Act 2008, Sec 22",the persons who subscribed their names to the incorporation document shall be its partners,,Thinking subscribers must separately sign a post-incorporation admission form to become partners.,L
D23.6,"Under Sec 23(2), the LLP agreement and any changes made therein must be filed with the Registrar in the prescribed form, manner, and fee.","LLP Act 2008, Sec 23","limited liability partnership agreement and any changes, if any, made therein shall be filed",,Assuming the LLP agreement is purely internal and need not be filed with the Registrar.,M
D23.6,"Under Sec 23(3), a pre-incorporation written agreement between subscribers may impose obligations on the LLP only if ratified by ALL partners after incorporation.","LLP Act 2008, Sec 23",provided such agreement is ratified by all the partners after the incorporation,,Assuming majority ratification suffices for a pre-incorporation agreement.,H
D23.6,"Under Sec 24(3), a former partner is still regarded as a partner by a third party dealing with the LLP unless that person has notice of cessation OR notice has been delivered to the Registrar.","LLP Act 2008, Sec 24",notice that the former partner has ceased to be a partner,,Assuming cessation alone automatically cuts off apparent status against third parties without notice.,H
D23.6,"Under Sec 24(4)-(6), cessation does not discharge pre-cessation obligations; absent contrary agreement, former partner (or estate) gets actual capital contribution plus share of accumulated profits less losses as at cessation date, with no right to interfere in management.","LLP Act 2008, Sec 24",shall not have any right to interfere in the management,,Confusing Sec 24(4) (pre-cessation liabilities) with Sec 24(5) (financial entitlements).,H
D23.6,"Under Sec 25(3)(c), a notice filed for an incoming partner must contain a signed and authenticated consent statement by that partner.","LLP Act 2008, Sec 25",contain a statement by such partner that he consents to becoming a partner,,Thinking only the designated partner's signature suffices when adding a new partner.,M
D23.6,"Under Sec 25(4)-(5), failure by the LLP to file partner changes within 30 days attracts Rs 10,000 penalty on the LLP and every designated partner; failure by a partner to notify name/address change within 15 days attracts Rs 10,000 penalty on that partner.","LLP Act 2008, Sec 25",such partner shall be liable to a penalty of ten thousand rupees,,Confusing LLP's liability (25(4)) with individual partner's liability (25(5)).,H
D23.6,"Under Sec 25(6) and proviso, a ceasing partner may himself file notice with the Registrar if he believes the LLP may not file; Registrar seeks confirmation from the LLP and registers the notice if no confirmation comes within 15 days.","LLP Act 2008, Sec 25",where no confirmation is given by the limited liability partnership within fifteen days,,Confusing the 15-day LLP confirmation window with the 30-day filing window.,H
D23.6,"Under Sec 27(3)-(4), an obligation of the LLP (whether in contract or otherwise) is solely the obligation of the LLP and must be met out of the property of the LLP.","LLP Act 2008, Sec 27",shall be met out of the property of the limited liability partnership,,Assuming partners' personal assets are directly available to satisfy ordinary LLP debts.,M
D23.6,"Under the proviso to Sec 29(1), where credit is received by the LLP due to holding out, the LLP itself is also liable to the extent of the credit received or financial benefit derived.","LLP Act 2008, Sec 29",be liable to the extent of credit received by it or any financial benefit,,Assuming only the person holding out is liable and never the LLP.,H
D23.6,"Under Sec 29(2), continued use of a deceased partner's name in the LLP's name after death does NOT make his legal representative or estate liable for acts done after death.","LLP Act 2008, Sec 29",shall not of itself make his legal representative or his estate liable,,Assuming retaining a deceased partner's name creates ongoing holding-out liability for his estate.,H
D23.6,"Under Sec 30(3) and proviso, where fraud is committed by the LLP, partner, DP, or employee, they are liable to pay compensation for loss/damage (without prejudice to criminal proceedings); the LLP is NOT liable if the person acted without the LLP's knowledge.","LLP Act 2008, Sec 30",liable to pay compensation to any person who has suffered any loss,,Overlooking civil compensation liability alongside criminal punishment under Sec 30(2).,H
D23.6,"Under Sec 31(2), no partner or employee may be discharged, demoted, suspended, threatened, harassed, or discriminated against merely for providing whistle-blowing information under Sec 31(1).","LLP Act 2008, Sec 31","discharged, demoted, suspended, threatened, harassed or in any other manner discriminated against",,Remembering penalty waiver under Sec 31(1) but forgetting anti-retaliation protection under Sec 31(2).,H
D23.6,"Under Sec 32(1)-(2), a partner's contribution may include tangible/intangible, movable/immovable property, money, promissory notes, agreements to contribute, and contracts for services performed or to be performed; monetary value must be accounted for and disclosed in accounts.","LLP Act 2008, Sec 32","promissory notes, other agreements to contribute cash or property, and contracts for services",,Assuming contribution can only be in cash or tangible assets.,H
D23.6,"Under Sec 33(2), a creditor who extends credit in reliance on a partner's contribution obligation without notice of any compromise between partners may enforce the original obligation against that partner.","LLP Act 2008, Sec 33","without notice of any compromise between partners, may enforce the original obligation",,Thinking partners can always waive an unpaid contribution obligation even against unaware creditors.,H
D23.6,"Under Sec 34(1), proper books of account must be maintained on cash basis or accrual basis and according to the double entry system of accounting at the registered office.","LLP Act 2008, Sec 34",on cash basis or accrual basis and according to double entry system of accounting,,Assuming LLPs (like companies) are restricted strictly to accrual basis only.,H
D23.6,"Under Sec 34(2)-(3), every LLP must prepare a Statement of Account and Solvency within 6 months from the end of each financial year, signed by designated partners, and file it annually with the Registrar.","LLP Act 2008, Sec 34",within a period of six months from the end of each financial year,,Confusing the 6-month Statement of Account and Solvency deadline with the 60-day Annual Return deadline (Sec 35).,H
D23.6,"Under Sec 34(4), LLP accounts must be audited per rules, but the Central Government may exempt any class or classes of LLPs by notification in the Official Gazette.","LLP Act 2008, Sec 34",exempt any class or classes of limited liability partnerships from the requirements,,Assuming mandatory audit applies to every LLP without exception.,M
D23.6,"Under Sec 34(5), failure to file Statement of Account and Solvency (Sec 34(3)) attracts penalty of Rs 100 per day of default, capped at Rs 1 lakh for the LLP and Rs 50,000 for every designated partner.","LLP Act 2008, Sec 34",penalty of one hundred rupees for each day during which such failure continues,,Confusing civil penalty under Sec 34(5) with criminal fine under Sec 34(6).,H
D23.6,"Under Sec 34(6), failure to maintain books, prepare Statement, or audit (Sec 34(1), (2), (4)) is punishable with fine Rs 25,000 to Rs 5 lakh for the LLP and Rs 10,000 to Rs 1 lakh for every designated partner.","LLP Act 2008, Sec 34","not be less than twenty-five thousand rupees, but may extend to five lakh rupees",,Swapping LLP fine (Rs 25k-5L) with designated partner fine (Rs 10k-1L).,H
D23.6,"Under Sec 34A (inserted by 2021 Amendment), the Central Government may, in consultation with NFRA (Sec 132 Companies Act, 2013), prescribe accounting and auditing standards recommended by ICAI for a class or classes of LLPs.","LLP Act 2008, Sec 34A",in consultation with the National Financial Reporting Authority constituted under section 132,Recommended by ICAI,Omitting NFRA consultation or assuming standards are set solely by ICAI.,H
D23.6,"Under Sec 35(1)-(2), every LLP must file an authenticated Annual Return with the Registrar within 60 days of closure of its financial year; failure attracts penalty of Rs 100/day capped at Rs 1 lakh for the LLP and Rs 50,000 for designated partners.","LLP Act 2008, Sec 35",annual return duly authenticated with the Registrar within sixty days of closure,,"Confusing 60 days (Annual Return, Sec 35) with 6 months (Statement of Account and Solvency, Sec 34(2)).",H
D23.6,"Under Sec 36, the incorporation document, names of partners and changes, Statement of Account and Solvency, and annual return filed with the Registrar are open for inspection by any person on payment of the prescribed fee.","LLP Act 2008, Sec 36",available for inspection by any person in such manner and on payment,,Assuming LLP filings are confidential and open only to partners/creditors.,M
D23.6,"Under Sec 37, knowingly making a false statement in any material particular or omitting a material fact in any return/statement/document is punishable with imprisonment up to 2 years AND fine Rs 1 lakh to Rs 5 lakh.","LLP Act 2008, Sec 37",extend to five lakh rupees but which shall not be less than one lakh rupees,Imprisonment up to 2 years,"Confusing Sec 37 minimum fine (Rs 1 lakh) with Sec 11(3) minimum fine (Rs 10,000).",H
D23.6,"Under Sec 38(1)-(3), Registrar may require written information/declarations and summon any present or former partner, DP, or employee; failure to comply without lawful excuse attracts fine Rs 2,000 to Rs 25,000.","LLP Act 2008, Sec 38",not be less than two thousand rupees but which may extend,,Assuming Registrar's information power excludes former partners or employees.,M
D23.6,"Under Sec 39(1), the Regional Director (or authorised officer not below RD rank) may compound any offence under the Act punishable with fine only, for a sum between the minimum and maximum fine.","LLP Act 2008, Sec 39",compound any offence under this Act which is punishable with fine only,,Assuming offences punishable with imprisonment can be compounded under Sec 39.,H
D23.6,"Under Sec 39(2) and Explanation, an offence committed within 3 years of compounding a similar offence cannot be compounded; any offence after 3 years is deemed a first offence.","LLP Act 2008, Sec 39",within a period of three years from the date on which similar offence,,Missing the 3-year bar on repeat compounding.,H
D23.6,"Under Sec 39(4) and (8), compounding must be intimated to the Registrar within 7 days; failure to comply with the RD's order directing filing of documents doubles the maximum fine for that offence.","LLP Act 2008, Sec 39","the maximum amount of fine for the offence, which was under consideration",7 days intimation to Registrar; fine becomes twice the amount,Overlooking the 7-day intimation deadline and the double-fine consequence under Sec 39(8).,H
D23.6,"Under Sec 40, the Registrar may destroy old physical or electronic documents filed or registered with him in accordance with prescribed rules.","LLP Act 2008, Sec 40",destroy any document filed or registered with him in physical form or in electronic form,,Assuming electronic records can never be destroyed by the Registrar.,L
D23.6,"Under Sec 41(1), if an LLP fails to cure a filing/amendment default within 14 days after service of Registrar's notice, the Tribunal may (on Registrar's application) order the LLP/DPs/partners to make good the default and pay costs.","LLP Act 2008, Sec 41",fails to make good the default within fourteen days after the service,,Confusing the 14-day cure period with 30 days or thinking the Registrar issues the enforcement order directly.,H
D23.6,"Under Sec 42(1)-(2), a partner's right to share profits/losses and distributions is transferable wholly or in part, and transfer does NOT by itself cause disassociation, dissolution, or winding up.","LLP Act 2008, Sec 42",does not by itself cause the disassociation of the partner or a dissolution,,Assuming transferring profit share automatically retires the partner or dissolves the LLP.,H
D23.6,"Under Sec 42(3), transfer of a partner's economic right does NOT by itself entitle the transferee/assignee to participate in management or access information about LLP transactions.","LLP Act 2008, Sec 42",participate in the management or conduct of the activities of the limited liability partnership,,Assuming an assignee of profit rights becomes a partner with voting/management/inspection rights.,H
D23.6,A partner may lend money to and transact other business with the LLP with the same rights and obligations as a non-partner.,"LLP Act 2008, Sec 66",lend money to and transact other business with the limited liability partnership,Same rights and obligations as a person who is not a partner,Assuming a partner loan is automatically treated as capital contribution.,M
D23.4,"Any document or return not filed on time with the Registrar may be filed late on payment of prescribed additional fee, without prejudice to any other action or liability.","LLP Act 2008, Sec 69",on payment of such additional fee as may be prescribed in addition,Without prejudice to any other action or liability under the Act,Assuming paying additional filing fee wipes out penalty liability.,M
D23.4,"General penalty where no specific penalty is provided: ₹5,000 plus ₹100 per day after the first for continuing contravention, subject to a maximum of ₹1 lakh.","LLP Act 2008, Sec 74",penalty of five thousand rupees and in case of a continuing contravention,"Further ₹100/day, capped at ₹1 lakh","Confusing general penalty (₹5,000 + ₹100/day, max ₹1 lakh) with Sec 7(1) DP penalty (₹10,000 + ₹100/day).",H
D23.4,"Where an offence by an LLP is committed with consent/connivance or attributable to neglect of any partner or designated partner, both that person and the LLP are guilty and punishable.","LLP Act 2008, Sec 76",committed with the consent or connivance of a partner or partners,Also applies to neglect by partner or designated partner,Assuming limited liability shields partners from criminal offences committed with their consent or neglect.,M
D23.4,Central Government appoints adjudicating officers not below the rank of Registrar; appeal against an adjudication order lies to the Regional Director within 60 days (extendable by up to 30 days).,"LLP Act 2008, Sec 76A(1),(5),(6)","not below the rank of Registrar, as adjudicating officers in such manner",Appeal to Regional Director within 60 days (+30 days max extension),"Confusing appeal forum (Regional Director, not Tribunal/NCLT) for Sec 76A penalty orders.",H
D23.4,No penalty is imposed for defaults under Sec 34(3) (Statement of Account and Solvency) or Sec 35(1) (Annual Return) if rectified prior to or within 30 days of notice from the adjudicating officer.,"LLP Act 2008, Sec 76A(3)(a) First Proviso",rectified either prior to or within thirty days of the issue of,Applies to Sec 34(3) and Sec 35(1) defaults only,Assuming the 30-day no-penalty grace window applies to every contravention under the Act.,H
D23.4,"For Small LLPs and start-up LLPs, any statutory penalty is halved, subject to a maximum of ₹1 lakh for the LLP and ₹50,000 for each partner, designated partner, or other person.","LLP Act 2008, Sec 76A(3)(a) Second Proviso",one-half of the penalty specified in such provisions subject to a maximum,"Capped at ₹1 lakh (LLP) and ₹50,000 (partner/DP/other)",Forgetting that start-up LLPs also receive the half-penalty concession alongside Small LLPs.,H
D23.4,"Non-compliance with an adjudication/RD order within 90 days attracts fine of ₹25,000 to ₹5 lakh on the LLP, and imprisonment up to 6 months or fine ₹25,000 to ₹1 lakh (or both) on defaulting partner/DP.","LLP Act 2008, Sec 76A(8),(9)",within a period of ninety days from the date of receipt of,"LLP fine ₹25,000–₹5L; partner/DP up to 6m jail or ₹25,000–₹1L fine",Confusing the 60-day appeal period with the 90-day compliance period.,H
D23.6,"Absent an LLP agreement, every partner may take part in the management of the LLP.","LLP Act 2008, First Schedule Para (5)",Every partner may take part in the management of the limited liability,Default rule under Sec 23(4),Assuming only designated partners are permitted to participate in management.,M
D23.6,"Absent an LLP agreement, no person may be introduced as a partner without the consent of all existing partners.","LLP Act 2008, First Schedule Para (7)",No person may be introduced as a partner without the consent of,Requires unanimous consent of all existing partners,Assuming a simple majority of partners can admit a new partner.,H
D23.6,"Absent an LLP agreement, matters are decided by majority in number (one vote per partner), but changing the nature of business requires consent of all partners.","LLP Act 2008, First Schedule Para (8)",decided by a resolution passed by a majority in number of the,Each partner has 1 vote; nature-of-business change requires unanimity,Assuming voting is proportional to capital contribution instead of one vote per partner.,H
D23.6,"Absent an LLP agreement, every LLP must record its decisions in minutes within 30 days and keep and maintain them at its registered office.","LLP Act 2008, First Schedule Para (9)",recorded in the minutes within thirty days of taking such decisions and,Maintained at the registered office,Confusing the 30-day minute-recording limit with 15 days or 60 days.,H
D23.6,"Absent an LLP agreement, each partner must render true accounts and full information of all things affecting the LLP to any partner or his legal representatives.","LLP Act 2008, First Schedule Para (10)",render true accounts and full information of all things affecting the limited,Owed to any partner or his legal representatives,Assuming full information is owed only to designated partners.,M
D23.6,"Absent an LLP agreement, a partner carrying on any competing business of the same nature without the LLP's consent must account for and pay over all profits made in that business.","LLP Act 2008, First Schedule Para (11)",must account for and pay over to the limited liability partnership all,Applies to competing business of same nature without consent,Assuming a partner may freely keep profits from a competing business.,M
D23.6,"Absent an LLP agreement, every partner must account to the LLP for any benefit derived without its consent from any LLP transaction or use of LLP property, name, or business connection.","LLP Act 2008, First Schedule Para (12)",benefit derived by him without the consent of the limited liability partnership,"Covers LLP transaction, property, name, or business connection",Confusing Para 12 (secret benefit) with Para 11 (competing business profits).,M
D23.6,"Absent an LLP agreement, no majority of partners can expel any partner unless power to do so is conferred by express agreement between the partners.","LLP Act 2008, First Schedule Para (13)",No majority of the partners can expel any partner unless a power,Requires express agreement empowering expulsion,Assuming a majority resolution under Para 8 can expel a partner.,H
D23.6,"Absent an LLP agreement, all unresolved disputes between partners arising out of the LLP agreement are referred to arbitration under the Arbitration and Conciliation Act, 1996.","LLP Act 2008, First Schedule Para (14)",referred for arbitra­ tion as per the provisions of the Arbitration and,"Governed by Arbitration and Conciliation Act, 1996",Assuming unresolved internal partner disputes go straight to NCLT.,M
D23.7,A partnership firm can convert into an LLP if and only if the LLP's partners comprise all partners of the firm and no one else.,"LLP Act 2008, Second Schedule Para (3)","comprise, all the partners of the firm and no one else.",No outside person may be added during conversion,Assuming new partners can join simultaneously during firm-to-LLP conversion.,H
D23.7,"Within 15 days of registration of conversion from a firm into an LLP, the LLP must inform the concerned Registrar of Firms about the conversion and its particulars.","LLP Act 2008, Second Schedule Para (5) Proviso","within fifteen days of the date of registration, inform, the concerned Registrar","Notifies Registrar of Firms under Indian Partnership Act, 1932",Confusing the 15-day post-conversion intimation window with 30 days.,H
D23.7,Registrar may refuse to register a firm-to-LLP conversion if not satisfied with the information furnished; appeal against refusal lies to the Tribunal (NCLT).,"LLP Act 2008, Second Schedule Para (6)(1)",appeal may be made before the Tribunal in case of refusal of,Same Tribunal appeal applies to Third Schedule Para (5) & Fourth Schedule Para (6),Assuming refusal of conversion registration is appealable to the Regional Director.,M
D23.7,"Every partner of a converted firm remains personally liable (jointly and severally with the LLP) for pre-conversion firm liabilities/contracts; if discharged, the partner is entitled to full indemnity from the LLP (unless agreed otherwise).","LLP Act 2008, Second Schedule Para (16)(1)",continue to be personally liable (jointly and severally with the limited liability,Para 16(2) grants right of full indemnity from the LLP,Assuming conversion wipes out partners' personal liability for pre-conversion firm debts.,H
D23.7,"For 12 months starting within 14 days of registration, every official correspondence of an LLP converted from a firm must state that it converted and give the old firm's name/registration number (fine: ₹10,000–₹1 lakh + ₹50–₹500/day).","LLP Act 2008, Second Schedule Para (17)(1),(2)",for a period of twelve months commencing not later than fourteen days,"Fine ₹10,000 to ₹1 lakh + ₹50 to ₹500 per day continuing",Confusing 12 months notice period with 6 months or 14 days start with 30 days.,H
D23.7,"Within 15 days of registration of conversion from a private company into an LLP, the LLP must inform the concerned Registrar of Companies (RoC) about the conversion.","LLP Act 2008, Third Schedule Para (4) Proviso","within fifteen days of the date of registration, inform the concerned Registrar",Applies to private companies registered with RoC,Forgetting the 15-day post-conversion RoC intimation deadline.,H
D23.7,"For 12 months starting within 14 days of registration, every official correspondence of an LLP converted from a private company must disclose the conversion and former company name/registration number (fine: ₹10,000–₹1 lakh + ₹50–₹500/day).","LLP Act 2008, Third Schedule Para (15)(1),(2)",converted from a company into a limited liability partnership; and (b) the,Period: 12 months commencing within 14 days of registration,Assuming only firm conversions (not company conversions) require the 12-month correspondence notice.,H
D23.7,"Within 15 days of registration of conversion from an unlisted public company into an LLP, the LLP must inform the concerned Registrar of Companies (RoC) about the conversion.","LLP Act 2008, Fourth Schedule Para (5) Proviso",inform the concerned Registrar of Companies with which it was registered under,Applies to unlisted public companies,Confusing Fourth Schedule (unlisted public company) with Third Schedule (private company).,M
D23.7,"For 12 months starting within 14 days of registration, every official correspondence of an LLP converted from an unlisted public company must disclose the conversion and former company name/registration number (fine: ₹10,000–₹1 lakh + ₹50–₹500/day).","LLP Act 2008, Fourth Schedule Para (16)(1),(2)",not be less than ten thousand rupees but which may extend to,Further fine ₹50 to ₹500/day for continuing default,"Note: Fourth Schedule Para 1(c) still references SEBI (DIP) Guidelines, 2000 (later replaced by SEBI ICDR Regulations).",H
D24.2,"""Attested"" under Sec 3 requires at least two witnesses, each of whom saw the executant sign/affix mark (or another sign in the executant's presence and direction), or received personal acknowledgement, and each signed in the executant's presence.","TPA 1882, Sec 3",attested by two or more witnesses each of whom has seen the executant sign,,Thinking both attesting witnesses must always sign in the presence of each other (only in the executant's presence is required).,H
D24.2,"Under Sec 3, a person is said to have ""notice"" of a fact when he actually knows it, or when, but for wilful abstention from an enquiry/search he ought to have made, or gross negligence, he would have known it.","TPA 1882, Sec 3",wilful abstention from an enquiry or search which he ought to have made,Also includes constructive notice via registration (Explanation I) and possession (Explanation II).,"Restricting ""notice"" strictly to actual personal knowledge and ignoring constructive notice.",M
D24.1,"Under Sec 55(3) proviso, where the seller retains part of the property covered by title deeds, he may retain all deeds; where sold to different buyers, the buyer of the lot of greatest value is entitled to the title deeds (with obligation to produce/furnish copies at requester's cost).","TPA 1882, Sec 55",where the seller retains any part of the property comprised in such documents,Applies only after whole purchase-money is paid.,"Note: source text has minor typo ""buve""/""buye"" in clause (b); quote taken from later line in Sec 55(3).",H
D24.1,"Under Sec 55(5)(a), the buyer must disclose to the seller any fact about the nature or extent of the seller's interest of which the buyer is aware, believes the seller is unaware, and which materially increases its value; omitting disclosure under Sec 55(1)(a) or 55(5)(a) is deemed fraudulent.","TPA 1882, Sec 55","paragraph (1), clause (a), and paragraph (5), clause (a), is fraudulent.",,Thinking only the seller (and not the buyer) has a statutory duty of material disclosure.,M
D24.1,"Under Sec 55(6)(b), when a buyer properly declines to accept delivery of the property, the buyer's statutory charge also covers earnest money (if any) and costs awarded in a suit for specific performance or rescission.","TPA 1882, Sec 55",also for the earnest (if any) and for the costs (if any) awarded,"D24.1f5 covers prepaid purchase-money and interest, not earnest/suit costs.",Assuming buyer's statutory charge excludes earnest money or litigation costs.,M
D24.1,"Marshalling by subsequent purchaser (Sec 56): if the owner of two or more properties mortgages them to one person and then sells one or more to another, the buyer (absent contrary contract) may have the mortgage-debt satisfied out of the unsold property/properties first, without prejudicing the mortgagee or any other person acquiring interest for consideration.","TPA 1882, Sec 56",entitled to have the mortgaged-debt satisfied out of the property or properties not sold,Compare with Sec 81 (marshalling by subsequent mortgagee).,Confusing Sec 56 (subsequent purchaser) with Sec 81 (subsequent mortgagee).,H
D24.1,"Under Sec 57(a), when immoveable property subject to an encumbrance is sold freed from it by payment into Court, the additional contingency deposit shall not exceed one-tenth part (10%) of the original amount unless the Court records special reasons for a larger sum.","TPA 1882, Sec 57",not exceeding one-tenth part of the original amount to be paid in,Excludes depreciation of investment.,Guessing the contingency deposit cap as 5% or 25% instead of one-tenth (10%).,H
D24.1,"Under Sec 57(d)-(e), any declaration, order, or direction under Sec 57 is appealable as if it were a decree, and ""Court"" means a High Court, a District Judge's Court, or any other Court notified by the State Government.","TPA 1882, Sec 57","An appeal shall lie from any declaration, order or direction under this section",,Assuming Sec 57 orders are non-appealable administrative directions.,M
D24.3,"Under Sec 58(f), a mortgage by deposit of title-deeds can be created in Calcutta, Madras, and Bombay, or in any other town notified in the Official Gazette by the State Government concerned.","TPA 1882, Sec 58","namely, the towns of Calcutta, Madras, and Bombay, and in any other town",Notifying authority is the State Government (not Central Government).,Thinking the Central Government or RBI notifies towns for equitable mortgages.,H
D24.2,"Under Sec 59A, unless otherwise expressly provided, references to ""mortgagors"" and ""mortgagees"" in Chapter IV include persons deriving title from them respectively (e.g., legal heirs, assignees).","TPA 1882, Sec 59A",deemed to include references to persons deriving title from them respectively.,,Restricting mortgage rights and obligations only to the original named contracting parties.,L
D24.2,"Under Sec 60 (last paragraph), a person interested in only a share of mortgaged property cannot redeem his own share proportionately, EXCEPT where the mortgagee (or all mortgagees) has acquired, in whole or in part, the share of a mortgagor.","TPA 1882, Sec 60","to redeem his own share only, on payment of a proportionate part",Partial redemption is barred to preserve indivisibility of mortgage security.,Thinking any co-owner can always redeem his fractional share separately.,H
D24.2,"Under Sec 60A(2), the right to require assignment of a mortgage-debt to a third party belongs to both the mortgagor and any encumbrancer; an encumbrancer's requisition prevails over the mortgagor's, and a prior encumbrancer's prevails over a subsequent encumbrancer's.","TPA 1882, Sec 60A",the requisition of any encumbrance shall prevail over a requisition of the mortgagor,Sec 60A does not apply to a mortgagee who is or has been in possession (sub-sec 3).,Assuming the mortgagor's requisition overrides an encumbrancer's requisition.,H
D24.2,"Under Sec 60B, while the right of redemption subsists, the mortgagor is entitled at all reasonable times (at his request and own cost, plus mortgagee's costs/expenses) to inspect and make copies/abstracts/extracts of documents of title in the mortgagee's custody.","TPA 1882, Sec 60B","to inspect and make copies or abstracts of, or extracts from, documents of title",,Believing a mortgagor cannot inspect title deeds held by the bank until full repayment.,M
D24.5,"Under Sec 62, a usufructuary mortgagor recovers possession with title deeds: (a) when mortgage-money is paid out of rents/profits (if whole debt covered), or (b) when the term expires and mortgagor pays/tenders/deposits the unpaid balance (if only part covered by rents/profits).","TPA 1882, Sec 62",the mortgagor has a right to recover possession of the property together with,,Confusing full-satisfaction usufructuary recovery (no extra payment) with partial-satisfaction recovery (balance payable).,M
D24.2,"Under Sec 63, an accession received by mortgaged property in mortgagee's possession belongs to the mortgagor on redemption; if acquired at mortgagee's expense to preserve property (or with mortgagor's assent) and inseparable, mortgagor pays proper cost plus interest at principal rate, or 9% per annum if no rate is fixed (profits credited to mortgagor).","TPA 1882, Sec 63",at the rate of nine per cent per annum.,"If separable without detriment, mortgagor pays expense only if desiring to take the accession.",Forgetting the statutory default interest rate of 9% per annum when no rate is fixed.,H
D24.2,"Under Sec 63A, improvements made during possession belong to the mortgagor on redemption without paying cost, EXCEPT where necessary to preserve property from destruction/deterioration, prevent security from becoming insufficient, or comply with a lawful public-authority order (then mortgagor pays cost + principal rate, or 9% p.a. if no rate fixed, with profits credited to mortgagor).","TPA 1882, Sec 63A",necessary to preserve the property from destruction or deterioration or was necessary,,Thinking a mortgagee can unilaterally renovate mortgaged property and charge the mortgagor on redemption.,H
D24.2,"Under Sec 64, where the mortgaged property is a lease and the mortgagee obtains a renewal of the lease, the mortgagor upon redemption (absent a contract to the contrary) is entitled to the benefit of the new lease.","TPA 1882, Sec 64",have the benefit of the new lease.,,Thinking a renewed lease obtained during mortgage stays solely with the mortgagee after redemption.,M
D24.2,"Under Sec 65(c), while the mortgagee is not in possession, the mortgagor is deemed to contract to pay all public charges accruing due in respect of the mortgaged property.","TPA 1882, Sec 65",pay all public charges accruing due in respect of the property,,Applies only when mortgagee is NOT in possession; absent contrary contract.,M
D24.2,"Under Sec 65(e), for a second or subsequent mortgage, the mortgagor is deemed to contract to pay interest on each prior encumbrance as due and discharge prior principal at the proper time.","TPA 1882, Sec 65",discharge the principal money due on such prior incumbrance,,,M
D24.2,"Under Sec 65A(2)(d)-(e), a mortgagor-in-possession lease must take effect within 6 months of making; building leases cannot exceed 3 years and must include rent payment covenant and re-entry condition.","TPA 1882, Sec 65A",take effect from a date not later than six months,,"Must also reserve best rent with no premium, no advance rent, and no renewal covenant.",H
D24.2,"Under Sec 66 Explanation, a mortgaged security is deemed insufficient unless its value exceeds the amount due by one-third (or by one-half if consisting of buildings).","TPA 1882, Sec 66","exceeds by one-third, or, if consisting of buildings, exceeds by one-half",,"Examiner favourite margin: 1/3 for land/other property, 1/2 for buildings.",H
D24.2,"Under Sec 71, when the mortgaged property is a lease and the mortgagor obtains a renewal of it, the mortgagee is entitled to the new lease for security absent contrary contract.","TPA 1882, Sec 71",entitled to the new lease,,,M
D24.2,"Under Sec 72, a mortgagee may add necessary preservation/title/renewal/fire-insurance expenditure to principal at the mortgage rate, or at 9% p.a. where no rate is fixed.","TPA 1882, Sec 72","where no such rate is fixed, at the rate of nine per cent.",,"Insurance cap under Sec 72: deed amount, else two-thirds of reinstatement cost.",H
D24.2,"Under Sec 72, fire insurance taken out by a mortgagee cannot exceed the amount specified in the deed, or two-thirds of the amount required to reinstate the property on total destruction.","TPA 1882, Sec 72",two-thirds of the amount that would be required in case of total destruction,,Not permitted if mortgagor already maintains adequate insurance.,H
D24.2,"Under Sec 73(1)-(3), if mortgaged property is sold for public revenue arrears (not due to mortgagee default) or compulsorily acquired, mortgagee may claim mortgage-money out of surplus/compensation even before due date, ranking after prior encumbrancers.","TPA 1882, Sec 73",prevail against all other claims except those of prior encumbrancers,,Substituted security doctrine; enforceable even before principal falls due.,H
D24.2,"Under Sec 76, a mortgagee in possession must manage as a person of ordinary prudence, collect rents/profits, pay public charges/rent, do necessary repairs out of surplus income, keep clear accounts, and debit net receipts against interest/principal.","TPA 1882, Sec 76",manage the property as a person of ordinary prudence would manage it,,Default makes mortgagee liable to be debited with resulting loss when accounts are taken.,M
D24.2,"Under Sec 77, clauses (b), (d), (g) and (h) of Sec 76 do not apply where parties contract that receipts in possession are taken in lieu of interest (or interest and defined principal portions).","TPA 1882, Sec 77","Nothing in section 76, clauses (b), (d), (g) and (h), applies",,Important exception for usufructuary-style contracts.,M
D24.2,"Under Sec 79, a mortgage securing uncertain future advances/running account balance with a stated maximum keeps priority over a subsequent mortgagee (with notice) for all advances up to that maximum, even after notice of the second mortgage.","TPA 1882, Sec 79",postponed to the prior mortgage in respect of all advances or debits,,Key bank rule for cash-credit/overdraft running account mortgages.,H
D24.2,"Under Sec 82, properties belonging to different owners and mortgaged for one debt contribute rateably based on their values at the mortgage date after deducting prior mortgages/charges; does not apply where Sec 81 marshalling applies.","TPA 1882, Sec 82",liable to contribute rateably to the debt secured by the mortgage,,"Valuation date is the date of the mortgage, NOT the date of suit/sale.",H
D24.2,"Under Sec 83-84, before redemption suit is barred, mortgagor may deposit balance due in Court; interest ceases from tender date or, for deposit without prior tender, once mortgagor enables withdrawal and notice is served (unless withdrawn or contract requires prior notice).","TPA 1882, Sec 84",interest on the principal money shall cease from the date of the tender,,Subsequent withdrawal revives interest from date of withdrawal.,H
D24.2,"Under Sec 91, besides the mortgagor, three classes may sue for redemption: (a) anyone with an interest in or charge upon the property/right to redeem (other than the mortgagee sought to be redeemed), (b) a surety for mortgage-debt, (c) a judgment-creditor of the mortgagor estate holding a sale decree.","TPA 1882, Sec 91",any surety for the payment of the mortgage-debt or any part thereof,,,H
D24.2,"Under Sec 92, legal subrogation applies to persons in Sec 91 (other than the mortgagor) and co-mortgagors; conventional subrogation for a lender advancing money to redeem requires a registered instrument; NO subrogation unless the mortgage is redeemed in full.","TPA 1882, Sec 92",unless the mortgage in respect of which the right is claimed has been redeemed,,Partial redemption NEVER confers subrogation.,H
D24.2,"Under Sec 93 (Prohibition of tacking), a mortgagee paying off a prior mortgage or making a subsequent advance (except under Sec 79) cannot gain priority over an intermediate mortgage, whether with or without notice.","TPA 1882, Sec 93","except in the case provided for by section 79, no mortgagee",,Only statutory exception to ban on tacking is Sec 79 (running account with stated max).,H
D24.2,"Under Sec 94, a mesne (intermediate) mortgagee has the same rights against mortgagees posterior to him as he has against the mortgagor.","TPA 1882, Sec 94",same rights against mortgagees posterior to himself as he has against the mortgagor,,"Summary rule: redeem up, foreclose down.",M
D24.2,"Under Sec 95, a co-mortgagor who redeems the whole property can add to the recoverable mortgage-money the proportionate redemption expenses attributable to the other co-mortgagors shares.","TPA 1882, Sec 95",add to the mortgage money recoverable from them such proportion of the expenses,,,L
D24.2,"Under Sec 96, provisions applicable to a simple mortgage apply, so far as may be, to a mortgage by deposit of title-deeds (equitable mortgage).","TPA 1882, Sec 96","apply to a simple mortgage shall, so far as may be, apply",,"Hence equitable mortgagee remedy is judicial sale under Sec 67, NOT foreclosure.",H
D24.2,"Under Sec 98, rights and liabilities in an anomalous mortgage are governed first by the contract in the mortgage-deed, and where silent, by local usage.","TPA 1882, Sec 98",determined by their contract as evidenced in the mortgage-deed,,,M
D24.2,"Under Sec 100, a charge arises by act of parties or operation of law (without amounting to a mortgage) and follows simple mortgage rules; exception: a charge cannot be enforced against a transferee for consideration without notice of the charge.","TPA 1882, Sec 100",transferred for consideration and without notice of the charge,,Also excludes a trustee charge on trust-property for execution expenses.,H
D24.2,"Under Sec 101, a mortgagee or charge-holder acquiring the mortgagor/owner rights does NOT merge the mortgage/charge against subsequent encumbrancers; the subsequent mortgagee cannot foreclose or sell without redeeming the prior mortgage/charge.","TPA 1882, Sec 101",without thereby causing the mortgage or charge to be merged,,Shield against subsequent encumbrancers.,M
D24.2,"Under Sec 102, where the recipient does not reside in the district where the mortgaged property sits, service/tender on an agent holding a general power-of-attorney or duly authorised agent is sufficient; if untraceable, apply to the redemption court.","TPA 1882, Sec 102",service or tender on or to an agent holding a general power-of-attorney,,,L
D24.2,"Under Sec 103, for a person incompetent to contract, notice/tender/deposit is handled by their legal curator, or failing one, a guardian ad litem appointed by court under Order XXXII, CPC 1908.","TPA 1882, Sec 103",appoint a guardian ad litem for the purpose of serving or receiving,,,L
D24.2,"Under Sec 104, the High Court is empowered to make rules consistent with the Act for carrying out Chapter IV mortgage provisions in itself and subordinate civil courts.","TPA 1882, Sec 104","The High Court may, from time to time, make rules consistent",,,L
D24.4,"Under Sec 69(5), neither Sec 69 nor Sec 69A applies to powers of sale conferred before 1 July 1882.","TPA 1882, Sec 69","powers conferred before the first day of July, 1882",,,L
D24.4,"Under Sec 69A(6), a receiver remuneration (covering all costs, charges, and expenses) cannot exceed 5% of gross money received; if no rate is specified, default is 5% (or court-approved rate).","TPA 1882, Sec 69A",a commission at such rate not exceeding five per cent,,"Applies to gross money received, not net profit.",H
D24.4,"Under Sec 69A(8), the receiver applies collected money in strict 5-step order: (i) rents/taxes/outgoings, (ii) prior annual sums & interest on prior mortgages, (iii) commission/insurance premiums/directed repairs, (iv) interest due under mortgage, (v) principal if directed in writing; residue to entitled person.","TPA 1882, Sec 69A","in discharge of all rents, taxes, land revenue, rates and outgoings",,,H
D24.5,"Under Sec 67(c)-(d), no foreclosure or sale suit lies by a mortgagee of a railway, canal, or public-interest work, nor by a part-mortgagee for part of the property unless interests were severed with mortgagor consent.","TPA 1882, Sec 67","mortgagee of a railway, canal, or other work in the maintenance",,,H
D24.5,"Under Sec 67A, a mortgagee holding two or more mortgages by the same mortgagor eligible for the same kind of decree under Sec 67 must, absent contrary contract, sue on ALL due mortgages in one suit.","TPA 1882, Sec 67A",bound to sue on all the mortgages in respect of which,,Prevents multiplicity of suits; applies only if same kind of decree is available.,H
D24.5,"Under Sec 68(1) proviso & (2), under clause (a) a transferee from the mortgagor is NOT personally liable for mortgage-money; and in clause (a)/(b) suits the Court may stay proceedings until remedies against the mortgaged property are exhausted.","TPA 1882, Sec 68",transferee from the mortgagor or from his legal representative shall not be liable,,,H
D24.6,"Under Sec 106(2)-(4) (2002 amendment), the 6-month/15-day notice period runs from receipt of notice; a short notice is not invalid if the suit is filed after expiry of the full statutory period; notice must be in writing and signed.","TPA 1882, Sec 106",shall commence from the date of receipt of notice,,Short-notice saving under Sec 106(3) is a classic exam trap.,H
D24.6,"Under Sec 108(m), on lessor inspection notice of a defect caused by the lessee, the lessee must make it good within 3 months.","TPA 1882, Sec 108",bound to make it good within three months after such notice,,,H
D24.6,"Under Sec 108(p), a lessee must not erect any permanent structure on leased property without lessor consent, except for agricultural purposes.","TPA 1882, Sec 108","erect on the property any permanent structure, except for agricultural purposes",,,M
D24.6,"Under Sec 109, on transfer by the lessor, the transferee is NOT entitled to arrears of rent due before transfer, and rent paid in good faith to the lessor without notice of transfer protects the lessee.","TPA 1882, Sec 109",transferee is not entitled to arrears of rent due before the transfer,,,H
D24.6,"Under Sec 110, where a lease is expressed as commencing from a particular day, that day is excluded in computing the term; if terminable early without naming whose option, the option belongs to the lessee, not the lessor.","TPA 1882, Sec 110","the lessee, and not the lessor, shall have such option",,Classic exam trap: silent early-termination option favours the lessee.,H
D24.6,"Under Sec 112, acceptance of post-forfeiture rent waives forfeiture only if the lessor was aware of the forfeiture; rent accepted after filing an ejectment suit for forfeiture is NOT a waiver.","TPA 1882, Sec 112",after the institution of a suit to eject the lessee,,,H
D24.6,"Under Sec 113, a notice to quit under Sec 111(h) is waived only with the express or implied consent of the recipient by an act showing intention to treat the lease as subsisting.","TPA 1882, Sec 113",with the express or implied consent of the person to whom,,"Unlike Sec 112 waiver of forfeiture, waiver of notice to quit requires bilateral consent.",H
D24.6,"Under Sec 114, the Court may grant relief against forfeiture for non-payment of rent if, at the hearing, the lessee pays/tenders arrears with interest and full suit costs, or gives security to pay within 15 days.","TPA 1882, Sec 114",sufficient for making such payment within fifteen days,,,H
D24.6,"Under Sec 114A, no ejectment suit for forfeiture of other express conditions lies unless written notice specifying the breach and reasonable time to remedy is served first; does NOT apply to covenants against assigning/sub-letting or non-payment of rent.","TPA 1882, Sec 114A",Nothing in this section shall apply to an express condition against the assigning,,,H
D24.6,"Under Sec 115, surrender of a lease does NOT prejudice prior under-leases on substantially similar terms, whereas forfeiture annuls under-leases (except where procured in fraud of under-lessees or relieved under Sec 114).","TPA 1882, Sec 115",The forfeiture of such a lease annuls all such under-leases,,,H
D24.6,"Under Sec 117, Chapter V (leases) does NOT apply to agricultural leases unless the State Government notifies it in the Official Gazette, and any such notification takes effect only after 6 months from publication.","TPA 1882, Sec 117",not take effect until the expiry of six months from the date,,,H
D24.7,"Under Sec 135, an assignee by endorsement/writing of a fire insurance policy in whom property in the insured subject is absolutely vested at assignment date acquires all rights of suit as if the contract were made with him.","TPA 1882, Sec 135",property in the subject insured shall be absolutely vested at the date,,,M
D24.7,"Under Sec 137 Explanation, mercantile documents of title to goods excluded from Chapter VIII include bills of lading, dock-warrants, warehouse-keeper certificates, railway receipts, and warrants/orders for delivery of goods.","TPA 1882, Sec 137","includes a bill of lading, dock-warrant, warehouse-keeper’s certificate, railway receipt",,,M
```

## 4. Flagged Existing Facts (`fid | what looks wrong | section`)

| fid | what looks wrong | section |
| --- | --- | --- |
| D23.1f5 | Omits that 'body corporate' under Sec 2(1)(d) primarily means a company as defined in the Companies Act, 2013, and also omits the third express exclusion in Sec 2(1)(d)(iii): any other body corporate notified by the Central Government in the Official Gazette. | LLP Act 2008, Sec 2(1)(d) |
| D23.6f11 | Mis-cites Sec 24(5) as preserving pre-cessation liabilities. Actually Sec 24(4) preserves pre-cessation obligations/liabilities; Sec 24(5) covers the former partner's entitlement to capital contribution actually made and share in accumulated profits less accumulated losses. | LLP Act 2008, Sec 24(4) & 24(5) |
| D23.7f3 | Mis-cites Sec 58(3) in the trap column for the 15-day requirement to inform the Registrar of Firms/Companies after conversion. Actually this is in the proviso to Sec 58(1); Sec 58(3) covers effects of conversion under the Second, Third, and Fourth Schedules. | LLP Act 2008, Sec 58(1) proviso & 58(3) |
| D24.2f8 | States 'Sec 63 gives mortgagee security over accessions' — inaccurate as to Sec 63. Under Sec 63, where mortgaged property in the mortgagee's possession receives an accession, the mortgagor upon redemption is entitled to it (absent contrary contract); mortgagee security over post-mortgage accessions is governed by Sec 70. | TPA 1882, Sec 63 & Sec 70 |
| D24.5f1 | Omits anomalous mortgage where the deed entitles the mortgagee to foreclose (Sec 67(a) permits foreclosure by a mortgagee by conditional sale OR an anomalous mortgagee whose terms entitle foreclosure). | TPA 1882, Sec 67(a) |
| D24.6f6 | Lists express and implied surrender together so the prose reads as 7 items while its trap correctly refers to 8 modes of determination under Sec 111(a)–(h). | TPA 1882, Sec 111 |
| D24.6f7 | States the lessee may 'deduct necessary repairs' generally; under Sec 108(f), the right applies only to repairs that the lessor is bound to make and neglects within a reasonable time after notice. | TPA 1882, Sec 108(f) |
