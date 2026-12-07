# D03 c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-07):
  - `script_class.md` c1: **105 spoken lines, 1,981 spoken words**, **18 holds = 82 s**. Longest line 25 words (N097);
    **0 lines over 25** ✓; 12 lines at 23–25 words. No exclamation marks ✓. **Em dashes in 10 lines** (N058, N062, N073a,
    N075a, N076, N077, N090, N091, N094, N097). **Digits in 6 N-lines**: "D1" / "D2" in N054, N062, N063, N073a, N080;
    "CET1" in N077. No lesson codes spoken ✓.
  - Other files: `numericals.md` (4 sums + pause sum + homework + 3 practice sums), `practice.md` (5 MCQ + 3 keyed-in),
    `map_nodes.md`, `review_pending.md`. `voice_class.md` / `voice_page_class.html` were built from this unreviewed draft:
    rebuild after the fixes. No `claims.csv`.
  - Fact sheet `research/bfm/facts/D3.2_D03.md` (42 rows).
  - Plan `plans_D.md` §D03 (line 170; all four v3 additions).
  - `syllabus_official.md` D3.2; `coverage.csv` row D3.2 → D03;D04 ✓.
  - `depth/D.md` D3.2 + "Add to our plan (D03)"; `book_check_B-C-D.md` (D-S1); book Unit 28 §28.3 in full
    (`book_unit.py D3`); `iibf_book.md` index.
  - `regulatory_updates.md` rows 52, 56, 57; `importance_map.md` (D-NPA: 6/7 cycles, Tier A); `items_tagged.csv` D-NPA
    provisioning rows (Dec 2023 ×2 case, Jul 2024 ×7, Jun 2025, Dec 2025 ×5, Jun 2026 ×2); `fullpaper_tagged.csv`
    (Oliveboard Dec 2025 Q18, Q20, Q55, Q56; undated Q47, Q48).
  - `greetings.md` (all modules).
  - Neighbours: D01 c3 and D01b c3 (locked); D02 c1 + `review_c1.md` (hand-over to D03) and the **D02 c2 working copy now
    in this tree** (homework N124, preview N125, goodbye N126; not edited); D04 draft (story names only).
  - CLAUDE.md (2026-12-07 items), `lesson_spec.md` ("Plain words for a non-banker", "Natural, not a template"),
    `teaching_method.md` §7, PLAYBOOK §4a, §5b, §5e.
- **Tool runs:**
  - `plain_check.py` → "0 to fix". **The 0 is false**: the draft writes short forms unhyphenated, which the checker
    cannot see. On a house-style copy (short forms hyphenated as in D01 c3 / D02 c2) it lists **13**: P-C-R (N009),
    I-R-A-C-P (N017), C-R-E-R-H (N023), N-P-As and R-W-As (N028), F-E-D-A-I and E-B-I-D (N031), N-P-A (N043),
    E-C-G-C (N046), F-I (N069), E-C-L (N074), L-G-D (N077), C-G-T-M-S-E (N097). Not counted by the tool but also
    unexplained: CET1 (N077), "P&L" spoken (N086, N091), "D1 / D2" (N054, N062, N080).
  - `template_lines.py` → **11 lines**: N002 "Put your phone on silent"; N014–N015 "Some of you think… Others…";
    "One thing to remember" ×4 (N040, N064, N080, N092); "Quick recall (from last chapter)" ×3 (N041, N065, N081);
    "Pause check" (N078). **It misses** the same slots worded slightly differently: "Pause now for three checks" (N037,
    N061), "Final mixed check" (N090), and the misconception lead-ins "many think" (N016), "Many officers mistakenly"
    (N049), "Many candidates still quote" (N084).
  - `sameness.py --lesson D03` → 41 lessons, 0 phrases in ≥ 25 % ✓.
  - `voice_lint.py --fresh`: not run (voice files must be rebuilt after the fixes anyway).
- **Verdict: ADOPT WITH FIXES** (fix in place; no re-draft).
  - **The rules are right.** I read the IRACP Directions 2025 ("Updated as on October 01, 2026") paras 5, 67–68, 73–123
    in full, the Credit Risk Management Directions 2025 Chapter VII (paras 56–62, UFCE), the Resolution of Stressed
    Assets Directions 2025 (paras 6, 21, 39–48), the Wilful Defaulters Directions 2025 (paras 3, 6, 7, 12) and the ECL
    Directions 2026 (paras 1–3, 25, fraud para, 82, 106–110). Every rate the draft speaks matches: the standard table by
    sector, Medium 0.40, teaser 2 % → 0.40, project finance 1.25 / 1.00 / 1.00 → 1.00 / 0.75 / 0.40, the calamity 5 %
    (84A–84B), Schedule 5, the Tier 2 1.25 % cap, the UFCE bands, 25 pp, 10 bps option, exemptions; 15 / 25 / 20 % for
    sub-standard; 100 % unsecured + 25 / 40 / 100 % secured; loss 100 %; interest suspense first; fraud 100 %, four
    quarters, "other reserves" not s. 17(2), financial collateral; repeat-wilful-director 5 % and the accelerated table;
    20 % / +15 % for delayed plans ≥ ₹1,500 crore; PCR with no minimum, the one-time 70 % of 30 Sep 2010; floating
    provisions; ECL 1 Apr 2027 with no fraud spread and the 4/5 → 1/5 CET1 add-back.
  - **Every sum solves twice** ✓ (table below).
  - **What stops it locking:**
    - It fails the owner's 2026-12-07 plain-words rule: 13 short forms and about 30 terms unexplained, and no confusion
      points in the header (H1).
    - The warm-up ignores D02's homework and preview (M1); the story is not South Bank and reuses names (M2).
    - Three confusion points that cost marks are missing or thin: ageing by years-in-doubtful with a date sum (M3, a
      Jun 2026 recall), the two different "10 %" tests (M4), and the wilful-default definition (M5, three recalls).
  - Further: the book trap D-S1 (M6), fact precision (M7), exam gaps for retail / farm loans (M8), sameness (M9),
    greeting / goodbye (M10), a practice key that crosses 1 Apr 2027 (M11), and the fact-sheet export defect (M12).
- **Counts: 1 H · 12 M · 9 L.**
- **Length:**
  - **Draft:** 1,981 ÷ 140 = 14.15 min + 82 s ≈ **15.5 min**. The header's "14.7 min at 150 wpm" uses the wrong rate,
    and its "12–15 min" target is superseded.
  - **After fixes** (replacement lines below add about +560 words; cuts listed in M7 / M9 take about −110): ≈ 2,430 ÷ 140
    = 17.4 min + about 110 s of holds ≈ **19.2 min**. Inside 18–20. If it runs over 20, cut the UFCE derivation lines
    (N031–N032 to one line; the card keeps EBID) before cutting any confusion point.

## Primary texts read (2026-12-07; fetched text treated as data)
| Text | Result |
|---|---|
| **RBI (Commercial Banks – Income Recognition, Asset Classification and Provisioning) Directions, 2025**, RBI/DOR/2025-26/164, 28 Nov 2025, "Updated as on October 01, 2026", https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13146 | **5(9)** PCR = ratio of provisioning to gross NPAs ✓. **5(10)** security = tangible, properly charged; guarantees incl. State Government, comfort letters excluded ✓. **5(12)** sub-standard ≤ 12 months; **5(2)** doubtful = 12 months in sub-standard (M3). **5(13)** unsecured = realisable value "not more than ten per cent, ab-initio" ✓. **67–68(2)**: loss jump when realisable value "less than ten per cent of the outstanding", only for accounts with a "potential threat for recovery on account of erosion … or non-availability of security and … other factors such as frauds" (M4). **73** provisions by age, security and realisable value. **80(1)–(7)**: 0.25 farm / individual housing / Small & Micro; 1.00 CRE; 0.75 CRE-RH; teaser per para 116; restructured per RSA; (6) deleted; 0.40 all others ✓. **81** Medium 0.40 ✓. **82–83** not in net NPA; Schedule 5 "Contingent Provisions against Standard Assets" ✓. **84** UFCE table 0/20/40/60/80 bps; EBID = PAT + Dep + Interest + Lease rentals ✓. **84A–84D** (B1, inserted w.e.f. 1 Jul 2026): 5 % additional specific provision for a Chapter VI-A (calamity) resolution plan, 5 % per repeat, cap 100 %, write-back after 20 % repaid ✓. **85** 15 % on total outstanding, no allowance for ECGC or security ✓. **86** unsecured +10 % = 25 % ✓. **87** infrastructure sub-standard 20 % with escrow + legal first claim ✓. **88–89, 92–93, 96** leased assets (L5). **90–91** doubtful: 100 % unsecured; secured 25 / 40 / 100 by period **in doubtful** ✓. **94–95** loss: write off or 100 % ✓. **97–99** floating: advances / investments separate; not for regular provisions; only extraordinary circumstances (general, market, credit: civil unrest, currency collapse, calamities, pandemics, market meltdown, exceptional credit losses), Board + prior RBI; never reversed to P&L; net from gross NPAs or Tier 2 within 1.25 % ✓ (M7 wording). **100–103** rates are minimums (M8). **106** fraud ✓. **107** advances against deposits / NSC / KVP / gold / LIC: provision by classification (L6). **108** interest suspense ✓. **109** project finance; applies where financial closure was **not** achieved by 1 Oct 2025 (M7). **116** teaser ✓. **117** deleted. **118(1)–(2)** wilful-director 5 %; accelerated table with "Period as NPA" (D-I = 2nd year, D-II = 3rd–4th, D-III = 5th+) ✓. **121–123** no minimum PCR; one-time 70 % on 30 Sep 2010; surplus = countercyclical provisioning buffer, usable for specific NPA provisions in a system-wide downturn with prior RBI approval (M7). |
| **RBI (Commercial Banks – Credit Risk Management) Directions, 2025**, updated 1 Oct 2026, https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13153 | **4(1)(xvii)** smaller entities = banking-system exposure ≤ ₹50 crore. **57** FCE over next five years; UFCE quarterly from the entity. **58(1)** largest annual USD-INR volatility over 10 years (FEDAI data) × UFCE. **58(2)** ÷ EBID of last four quarters. **58(3) Table 1** 0/20/40/60/80 bps; 25 pp RW only > 75 % ✓. **58(4)** at least quarterly ✓. **58(5)** new projects: 20 bps floor. **58(6)** no data: last bucket. **58(7)** smaller entities: 10 bps ✓. **58(8)** general provision (Tier 2). **61** option to exclude sovereigns, banks, individuals, NPAs, MNC intra-group ✓. |
| **RBI (Commercial Banks – Resolution of Stressed Assets) Directions, 2025**, updated 1 Oct 2026, https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13145&Mode=0 | **6(13)** review period = 30 days from default. **21** concealment / evergreening → "higher provisioning on such accounts and monetary penalties" at RBI's discretion (M6). **42–43** reference dates; Chapter IV does not apply below ₹1,500 crore ✓. **47** 20 % if not implemented within 180 days **from the end of the Review Period**; 15 % more if not within 365 days **from the commencement of the Review Period** ("total additional provisioning of 35 per cent") ✓. **48** over and above the **higher** of provisions held and provisions required by classification; total capped at 100 % (M7). Chapter VI-A = accounts impacted by calamities ✓. |
| **RBI (Commercial Banks – Treatment of Wilful Defaulters and Large Defaulters) Directions, 2025**, https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13144 | **3(1)(xviii)** wilful default: default **plus** any of: capacity to pay; diversion; siphoning; disposal of charged assets without approval; failed equity commitment (M5). **3(1)(xix)** wilful defaulter: outstanding ₹25 lakh and above ✓. **3(1)(xi)** large defaulter ₹1 crore and above, suit-filed or doubtful / loss ✓. **6(1)–(2)** examine all NPAs ≥ ₹25 lakh; if seen in screening, complete classification within six months of NPA ✓. **7(3)** no additional credit until one year after removal from the LWD; no credit for new ventures for five years after removal ✓. **12** LWD sent to all credit information companies monthly. |
| **RBI (Commercial Banks – Asset Classification, Provisioning and Income Recognition) Directions, 2026** (ECL), RBI/DOR/2026-27/398, 27 Apr 2026, https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13400 | **2–3** in force 1 Apr 2027; IRACP 2025 governs until then ✓. **25** three stages ✓. Fraud: "provide for the entire amount … immediately", no spread clause ✓ (M11). **82** prudential floors. **106–108** transition adjustment; CET1 add-back 4/5, 3/5, 2/5, 1/5 for FY 2027-28 to 2030-31 ✓. |
| IIBF book Unit 28 §28.3 (depth only, never a source) | Headings and the loss / doubtful / sub-standard / infra tables match ours. **Stale lines → trap cards (M6):** (1) **accelerated provisioning tied to failure to report SMA status to CRILC or concealment** (the 2014 framework); today the IRACP 118(2) table applies to companies with a repeat-wilful-defaulter director, and concealment draws discretionary "higher provisioning" under RSA para 21; (2) **5 % standard provision for calamity-restructured standard accounts under the 2018 Relief Measures MD**; today 84A: 5 % **additional specific** provision for a Chapter VI-A plan; (3) the 70 % PCR shown as a norm; today none (draft already has this trap, N084–N085 ✓); (4) farm / SME 0.25 % without individual housing loans (today included: no card needed, just say it). |
| `items_tagged.csv` / `fullpaper_tagged.csv` | Wilful-director standard loan (Jun 2026) ✓ opening. Accelerated (Jul 2024, Jun 2026) ✓. PCR (Dec 2023, Jul 2024, Dec 2025 Q56) ✓. Loss ₹10 lakh (Q55) ✓. Fraud ₹10 crore (Q18) ✓. **Wilful-default features (Dec 2025 Q20; undated Q47 diversion, Q48 "does NOT qualify") ✗** (M5). **"Loan became NPA on 31 March 2025, outstanding 1.2…" (Jun 2026, plans_D evidence) ✗: no date-ageing sum** (M3). **Personal / consumer loan and credit card provisioning (Dec 2025 PW) ✗; paddy crop provisioning (Jul 2024 ×3) ✗ as a provisioning line** (M8). |
| D02 c2 working copy (this tree) | Homework N124: instalment due **31 May** → S-M-A one, S-M-A two and N-P-A dates. Preview N125: "once Krishna Hardware turns sub-standard, how much must South Bank set aside as a provision on day one?" Krishna Hardware: cash credit, **₹19 lakh** against drawing power ₹18 lakh (N074). Goodbye N126: "…Keep your dates exact; provisions are waiting." **D03 c1 answers none of them** (M1). |
| `greetings.md` | Greeting "Welcome back, everyone…" repeats the opening of **A11** and **B11** word for word. Goodbye "take a breather" is in **A18, B11, C03**; "Close your notes" ≈ A18 "Close the notebook" (M10). |

## Numericals (solved twice: basic 8-function calculator keys and a second route)
| Sum | Method 1 (keys) | Method 2 | Result |
|---|---|---|---|
| Opening, repeat-wilful director, standard ₹120 L (N014, N068) | `120 × 5 % =` 6 | 120 × 0.05 = 6; wrong 0.40 %: `120 × 0.4 % =` 0.48 | ✓ ₹6.00 L |
| Doubtful D2, ₹80 L, security ₹50 L (N052–N055) | `80 − 50 =` 30 (×100 %); `50 × 40 % =` 20; `30 + 20 =` 50 | 80 − (50 × 60 %) = 80 − 30 = 50; trap `80 × 40 % =` 32 | ✓ ₹50.00 L |
| Loss ₹24 L, salvage ₹2 L (N057–N058) | `24 × 100 % =` 24 | salvage ignored (< 10 %) | ✓ ₹24.00 L |
| Pause D1, ₹60 L, security ₹40 L (N062–N063) | `60 − 40 =` 20; `40 × 25 % =` 10; `20 + 10 =` 30 | 60 − 40 × 75 % = 60 − 30 = 30 | ✓ ₹30.00 L |
| Your turn, accelerated D1, ₹100 L, security ₹60 L (N072–N073a) | `100 − 60 =` 40; `60 × 40 % =` 24; `40 + 24 =` 64 | 100 − 60 × 60 % = 100 − 36 = 64; regular `60 × 25 % =` 15, 15 + 40 = 55, 64 − 55 = 9 | ✓ ₹64.00 L (+₹9 L) |
| PCR (N087–N088) | `260 + 20 =` 280; `280 ÷ 400 × 100 =` 70 | 65 % + 5 % = 70 %; trap with ₹15 cr standard: 295 ÷ 400 = 73.75 % | ✓ 70.00 % |
| Homework, ₹50 cr CRE + UFCE 40 % of EBID (N096) | `50 × 1 % =` 0.5; `50 × 0.4 % =` 0.2; `0.5 + 0.2 =` 0.7 | `50 × 1.4 % =` 0.7 | ✓ ₹0.70 cr (₹70 L) |
| Practice P6, infra escrow ₹45 L | `45 × 20 % =` 9 | 45 ÷ 5 = 9 | ✓ ₹9.00 L |
| Practice P7, ₹1,800 cr, sub-standard secured, RP > 180 days | `1800 × 15 % =` 270; `1800 × 20 % =` 360; 630 | `1800 × 35 % =` 630 (RSA 48: over the higher of held / required) | ✓ ₹630 cr |
| Practice P8, accelerated D-II, ₹90 L, security ₹50 L | `90 × 100 % =` 90 | 50 + 40 = 90 | ✓ ₹90.00 L |
| **New (M1)** Krishna Hardware day one, ₹19 L sub-standard, stock-secured | `19 × 15 % =` 2.85 | 1.9 + 0.95 = 2.85 (10 % + 5 %) | ₹2.85 L |
| **New (M3)** NPA 31 Mar 2025; on 31 Dec 2026; ₹120 L, security ₹80 L | doubtful from 31 Mar 2026 → 9 months → D-one; `120 − 80 =` 40; `80 × 25 % =` 20; `40 + 20 =` 60 | 120 − 80 × 75 % = 120 − 60 = 60; trap "21 months NPA → D-two": 40 + 32 = 72 | ₹60.00 L |
| **New (M4)** ₹50 L: (a) security ₹4 L from sanction; (b) security ₹40 L at sanction, now ₹4 L after erosion | (a) 4 ÷ 50 = 8 % ≤ 10 % ab initio → unsecured → `50 × 25 % =` 12.5 | (b) 4 ÷ 50 = 8 % < 10 % now, with erosion → loss → 50 | ₹12.50 L vs ₹50.00 L |

## [F] citation check and the fact-sheet defect (M12)
- **The script's [F#] count rows by position**, and every cited row says what the line claims. Spot checks: N020 [F3]
  0.25 %, N022 [F4, F8], N023 [F5, F6], N025 [F9], N027 [F10], N028 [F11, F40], N033 [F15], N035 [F16], N043 [F18,
  F19], N046 [F20], N048 [F22], N051 [F24], N058 [F26], N060 [F28], N067 [F31], N068 [F33], N070 [F34], N075 [F36,
  F37], N076 [F41], N083 [F38], N086 [F40] ✓.
- **The sheet has the Gemini export defect** (as in D01 and D02):
  - The "#" column holds the testable point; each row's **last cell carries the next row's id**. So the printed id is
    one too high: the row printing "F4" (0.25 %) is F3; the row printing "F2" (IRACP applies) is F1.
  - The last row of each table swallows the next heading: the Para 117 row ends "Points · Part 2…" (it is F17); the
    fraud-governance row ends "Points · Part 3…" (it is F30); the tax row's cell reads "Not in this video" (it is F42).
  - The Sources table is shifted the same way: each row's "Read" cell holds the next source's short name (CRM25,
    RSA25…), IRACP25's own short name is lost in the header, and the last source row swallows "Points · Part 1…".
- **Repair:**
  1. Write F1–F42 in the first column in order (true id = printed id − 1; first row F1; last row, tax, F42), so the ids
     match the script's positional citations. Move the three headings back above their tables and "Not in this video"
     above its list.
  2. Rebuild Sources as `Id | source | URL | read`, with IRACP25 first and each short name on its own row.
  3. Add rows: **F43** wilful-default features (WD25 3(1)(xviii)); **F44** loss jump < 10 % now, with the para 67
     condition (IRACP 67–68(2)); **F45** RSA 21 concealment → discretionary higher provisioning; **F46** RSA 47–48 "from
     the end / commencement of the Review Period", "over the higher of", cap 100 %; **F47 (trap)** the book's stale
     accelerated-provisioning trigger and 2018 calamity 5 % (M6); **F48** para 98(5)–(7) examples of extraordinary
     circumstances; **F49** para 107 (deposits / NSC / KVP / gold / LIC by classification).
  4. Fix the script header's "Facts: D03_fact_sheet.md" to `research/bfm/facts/D3.2_D03.md`, and "Sums:
     D03_numericals.md" / "D03_practice.md" to the lesson-folder names.

## Findings

### H1 · Plain words for a non-banker: short forms and terms unexplained; no confusion points (High)
**Lines:**
- **Short forms spoken before any full form** (house-style copy): P-C-R N009 (expanded only at N083); I-R-A-C-P N017,
  N068, N079; C-R-E-R-H N023 (only "CRE Residential Housing"); N-P-A N005 / N028 / N043 (never expanded); R-W-As N028;
  F-E-D-A-I, E-B-I-D N031; E-C-G-C N046; F-I N069; E-C-L N074 (expanded only at N076); L-G-D, CET1 N077; C-G-T-M-S-E
  N097; "P&L" N086 / N091.
- **Terms with no plain line:** provision vs reserve (N008 is accounting shorthand); general vs specific provision;
  funded outstanding / "worldwide" (N017); Schedule five; C-R-E and C-R-E-R-H (what loans they are); teaser rate;
  project finance, financial closure, construction vs operational phase; calamity resolution plan; net N-P-A; Tier two
  capital; risk-weighted assets; hedge, natural hedge; volatility; basis point; risk weight; tangible security; ab
  initio (only "at the start"); realisable value; escrow; D-one / D-two / D-three; interest suspense; statutory reserve
  / section seventeen two; wilful defaulter, List of Wilful Defaulters, nominee director; accelerated provisioning;
  resolution plan, review period; gross N-P-A; floating provision; countercyclical buffer; stages / L-G-D / CET1.
- **Header:** no confusion points; the say-it-right list still spells "I-R-A-C-P", "P-C-R" etc. while the voice table
  now writes acronyms plain (CLAUDE.md "Voice text": say_it_right writes RBI, CCIL; the script stays in house style).

**Problem:** `lesson_spec.md` "Plain words for a non-banker" (owner, 2026-12-07): full form with every short form and
one plain line with every term, the first time; 3–5 confusion points in the header, each spoon-fed (picture, steps, one
worked example, the usual wrong answer, a second quick example). Sahana, the officer who has never worked in a bank,
is the natural voice for these questions (D01–D02).

**Fix:**
1. Write short forms hyphenated in the N-lines (N-P-A, P-C-R, U-F-C-E, E-B-I-D, C-R-E, C-R-E-R-H, E-C-G-C, E-C-L,
   C-G-T-M-S-E, F-E-D-A-I); drop I-R-A-C-P from speech ("the provisioning rules" / "today's asset classification
   rules"); say "profit and loss account", not "P&L"; say "D-one / D-two / D-three"; drop L-G-D and CET1 from speech
   (M7). Re-run `plain_check.py` on the hyphenated script until it lists 0.
2. **Header confusion points** (each spoon-fed as above):
   - (a) **Doubtful split**: unsecured part 100 %, secured part by age; wrong answer 40 % of the whole (N049–N055,
     already strong; add the second example N062 as is).
   - (b) **Age = time in doubtful, not time as N-P-A**; the date sum (M3).
   - (c) **Two "10 %" tests**: unsecured ab initio (≤ 10 % at the start → 25 %) vs the loss jump (< 10 % now, after
     erosion → loss, 100 %) (M4).
   - (d) **Sub-standard ignores security; doubtful uses it** (N046 vs N050; one contrast line, below).
   - (e) **P-C-R numerator, and floating provisions vs the countercyclical buffer** (N083–N089 + M7).
3. **Replacement / added lines** (each ≤ 25 words; cards may keep CRE, NPA, PCR):

| Line | Replace with / add |
|---|---|
| N008 | "A provision is money set aside from profit for a loss the bank expects. It is charged to profit and loss, so profit falls." |
| N008a (new) | "A reserve is different: profit kept back after profit is worked out. Provisions cover expected losses; reserves add strength." · card keeps "Provision = P&L charge · Reserve = profit appropriation" |
| N017 | "Even a healthy loan needs a small cushion, called a general provision, because some good loans will go bad." [F3] |
| N017a (new) | "It is worked out on the money actually lent, every standard loan the bank has, in India and abroad." [F3] |
| N023 | "Commercial real estate, C-R-E, means loans for offices, shops or malls built to rent out or sell. Rate: one per cent." [F5] |
| N023a (new) | "C-R-E residential housing, C-R-E-R-H, is a loan to a builder for flats to be sold. Rate: zero point seven five per cent." [F6] |
| N024 | "A teaser-rate home loan starts at a low rate for a few years, then resets higher. It carries two per cent." [F7] |
| N024a (new) | "One year after the rate resets, if the loan is still standard, it drops to zero point four zero." [F7] |
| N025 | "Project loans whose funding was not yet tied up by first October twenty twenty-five follow a two-phase table." [F9] |
| N025a (new) | "While the project is being built: one point two five per cent for C-R-E, one per cent for the rest." [F9] |
| N026 | "Once interest and principal repayments begin, the operational phase: one per cent, zero point seven five, and zero point four zero." [F9] |
| N027 | "A loan rescued after a flood or drought under R-B-I's calamity rules carries five per cent extra from July twenty twenty-six." [F10] (write RBI plain per house style) |
| N028 | "Standard provisions sit in Schedule five as a liability. They never reduce the net N-P-A figure, the bad loans left after provisions." [F11] |
| N028a (new) | "They also count as Tier two capital, the bank's second layer of strength, up to one point two five per cent of credit risk-weighted assets." [F40] |
| N029 | "Next, a second layer on some healthy loans. Some companies borrow in dollars but earn in rupees." |
| N029a (new) | "If the rupee falls, the dollar loan costs more rupees to repay. The part not protected, U-F-C-E, is unhedged foreign currency exposure." [F13] |
| N030 | "Protected means covered by a forward contract or other hedge, or by dollar income arriving in the same year, a natural hedge." [F13] |
| N031 | "The bank takes the worst one-year swing in the dollar-rupee rate in ten years, from F-E-D-A-I, the Foreign Exchange Dealers' Association of India." [F14] |
| N031a (new) | "That swing times U-F-C-E is the possible loss. Compare it with E-B-I-D, earnings before interest and depreciation, every quarter." [F14] |
| N033a (new) | "A basis point is one-hundredth of one per cent, so eighty basis points is zero point eight zero per cent." |
| N034a (new) | "Risk weight is how heavily a loan counts when the bank works out its capital. Fifty becomes seventy-five." (CRM 58(3) Explanation (ii)) |
| N043 | "Once a loan turns N-P-A, a non-performing asset, two definitions decide the rate: security, and unsecured exposure." [F18, F19] |
| N044 | "Security means something real the bank can sell, properly charged to it: land, building, stock. A guarantee, even a State Government's, is not security." [F18] |
| N046 | "Sub-standard means N-P-A for up to twelve months. It takes fifteen per cent of the whole balance; security is ignored." [F20] |
| N046a (new) | "E-C-G-C cover is ignored too: that is export-credit insurance from the Export Credit Guarantee Corporation of India." [F20] |
| N046b (new, CP d) | "So at this stage, security doesn't lower the provision. From doubtful onwards, it does." |
| N048 | "Infrastructure loans, like roads or power plants, get a lighter twenty per cent instead of twenty-five." [F22] |
| N048a (new) | "Condition: their cash flows run through an escrow account, a locked account from which the bank, by law, is paid first." [F22] |
| N051 | "Doubtful means twelve months in sub-standard. On the secured part, the rate grows with time in doubtful: D-one, up to one year, twenty-five per cent." [F24] |
| N051a | "D-two, one to three years, forty per cent. D-three, beyond three years, one hundred per cent even on the secured part." [F24] |
| N052a (new) | "Realisable value means what the security would actually fetch if sold today, not its book value." |
| N058 | "Twenty-four lakh. Salvage is ignored." · then N058a |
| N058a (new) | "One more step: interest suspense, interest charged but never received, is first removed from the balance. It is not a provision." [F26] |
| N060 | "Or the bank may spread it over up to four quarters. If that crosses thirty-first March, the unprovided part is debited to other reserves." [F28] |
| N060a (new) | "Never the statutory reserve under section seventeen two of the Banking Regulation Act. Next year it is reversed and charged to profit." [F28] |
| N069 | "One exception: a director placed by the Government or a financial institution to rescue a company does not count." [F33] (the credit bars stay on the card) |
| N070 | "If such a company's loan turns N-P-A, the higher rates come sooner. That is accelerated provisioning." [F34] |
| N083 | "Now the whole bank. P-C-R, the provisioning coverage ratio, shows how much of its bad loans a bank has already covered." [F38] |
| N083a (new) | "It is N-P-A provisions divided by gross N-P-As, times one hundred. Gross means all bad loans, before deducting any provision." [F38] |
| N086 | "Floating provisions are extra, not tied to any loan. Use is allowed only in extraordinary events, like a pandemic or a market crash." [F40] |
| N086a | "That needs the Board's approval and R-B-I's prior permission; they are never written back to profit." · N086b (new): "Until used, they reduce net N-P-A or count in Tier two, within the one point two five per cent cap." [F40] |

### M1 · Warm-up: answer D02's homework, take up its preview; drop the phone line and the old recalls (Medium)
**Lines:** N002, N004–N007.

**Problem:** lesson_spec ("Close" → next lesson; "the homework answer and the hook in the first minute") and the D02
hand-over. The draft instead keeps "Put your phone on silent" (template), recalls a cash-credit status and Schedule
five, and never answers D02's homework or its preview ("how much must South Bank set aside as a provision on day one?").
D02 c2 opened with greeting + homework (shape d), so D03 should open differently (lesson_spec "Vary the opening shape").

**Source:** D02 c2 N124–N126 (this tree); IRACP para 85.

**Fix** (shape a: branch moment first, greeting after). **Answer D02 c2's homework as finally worded (currently: an
instalment due 31 May → S-M-A one 30 Jun, S-M-A two 30 Jul, N-P-A 29 Aug)**; check 31 May + 30 / 60 / 90 days.

| Line | Text |
|---|---|
| N001 | "Guntur, first of April. Prakash opens Krishna Hardware's file: nineteen lakh, now an N-P-A. Sahana asks: how much does South Bank set aside today?" · H: 3 s |
| N001a | greeting (M10) |
| N002 | "First, your dates. An instalment due thirty-first May: when does it become S-M-A one, S-M-A two, and N-P-A?" · H: 8 s |
| N003 | "Thirtieth June, S-M-A one. Thirtieth July, S-M-A two. Twenty-ninth August, N-P-A. Thirty, sixty, ninety days, counted exactly." · card "31 May + 30 / 60 / 90 = 30 Jun / 30 Jul / 29 Aug" |
| N004 | keep the exam-signal line (now N003a): `importance_map.md` backs it |
| N005–N007 | delete (the CC recall and Schedule five); N008 / N008a carry the provision refresher (H1) |
| N047x (new, in Ch 2 after N046) | "Back to Krishna Hardware. Nineteen lakh, sub-standard, stock as security. Key in nineteen, times, fifteen, per cent: two point eight five lakh." · card `"19 × 15 % = 2.85"` [F20] |

### M2 · Story: move it to South Bank; rename three taken names (Medium)
**Lines:** header "Story"; N010–N013, N052, N057, N065, N067, N072; cue cards; `numericals.md`, `practice.md`.

**Problem:**
- Module D's thread is South Bank (illustrative), with Divya (branch manager) and Sahana (new officer, non-banker);
  D02 c2 adds the Guntur branch with officer Prakash. D03 c1 uses an unnamed officer at "Vijayawada Main Branch".
- **Kaveri** is C01 / C01b's bank (Kaveri Commercial Bank). **Narmada** is B11's borrower (Narmada Textiles) and in
  A20. **Deccan** appears in A19, A20, C02, C04 and D04.
- The coordinator's note asks to rename "Arjun's credit card": **D03 c1 has no Arjun** (that was D02 c1, already
  renamed Mr. Ravi in D02 c2). Nothing to do here; don't introduce Arjun (C01b) or Raghav (C02b).

**Fix (checked: unused in every script_class.md):** keep the case, change the names.
- "Ongole Granites Private Limited" for Kaveri Granites; "Tenali Paper Mills" for Deccan Paper Mills; "Mangalagiri
  Tools" for Narmada Tools.
- N010: "Divya and Sahana stay at Guntur a second day. Prakash's next file: Ongole Granites, an illustrative company account."
- N013: "Then Sahana runs a routine check: one director's name appears twice on the List of Wilful Defaulters."
- N014–N015 (also removes the template, M9): "Prakash says: standard, fully secured, so zero point four zero per cent.
  Sahana suspects five per cent. Note your answer; Chapter three settles it." · H: 3 s
- D04's draft uses "Kaveri Bank, Vijayawada" and "Deccan Precision Works": flag for the D04 review (Hand-over).

### M3 · Ageing: the doubtful clock starts after twelve months; add the date sum (Medium)
**Lines:** after N051a / N055 (new N055a–N055d); N054.

**Problem:** IRACP 5(2) (doubtful = twelve months in sub-standard) and 91 (rates by "period for which the advance has
remained in 'doubtful' category"). The commonest slip is to age by time as N-P-A. The Jun 2026 recall ("loan became
NPA on 31 March 2025, outstanding 1.2…") and plans_D evidence need a date sum; the draft only says "doubtful two years".
The accelerated table (118(2)) counts "Period as NPA" (D-I = 2nd year), which is the same thing seen from the N-P-A
date: say so once.

**Fix:**

| Line | Text |
|---|---|
| N055a | "Now the age trap. An N-P-A spends its first twelve months as sub-standard. Only then does the doubtful clock start." [F24] |
| N055b | "A loan turned N-P-A on thirty-first March twenty twenty-five. Balance one crore twenty lakh, security eighty lakh. Provision on thirty-first December twenty twenty-six?" · H: 15 s |
| N055c | "Doubtful from thirty-first March twenty twenty-six, so nine months in doubtful: D-one. One twenty minus eighty, forty, at one hundred per cent." |
| N055d | "Eighty times twenty-five per cent, twenty. Total sixty lakh. Twenty-one months as N-P-A tempts you to D-two and seventy-two lakh. Wrong." · card `"120 − 80 = 40 · 80 × 25 % = 20 · 40 + 20 = 60 (not D-two: 40 + 32 = 72)"` |
| N070a (Ch 3) | "The accelerated table counts years as N-P-A: doubtful one is the second year as N-P-A. Same clock, seen from the start." [F34] |

### M4 · Two different "10 %" tests (Medium; D02 hand-over)
**Lines:** after N047 (new N047a–N047c).

**Problem:** IRACP 5(13): unsecured = realisable security "not more than ten per cent, ab-initio" (at sanction) → 25 %
when sub-standard. IRACP 67–68(2) (taught in D02): realisable value now "less than ten per cent of the outstanding",
where erosion or loss of security threatens recovery → straight to loss, 100 %. Different moment (start vs now),
different sign (≤ vs <), different result. Officers mix them; D02's review asked for it to be a D03 confusion point.

**Fix:**

| Line | Text |
|---|---|
| N047a | "Careful, two ten per cent tests look alike. This one checks security at the start: ten per cent or less of the loan means unsecured." [F19] |
| N047b | "Last class's test looks at security now. If erosion leaves it below ten per cent of the loan, the N-P-A jumps straight to loss." (IRACP 68(2); F44 new) |
| N047c | "Fifty lakh loan, four lakh security from day one: unsecured, so twelve point five lakh. Forty lakh security that fell to four: loss, fifty lakh." · card `"Start ≤ 10 % → unsecured (25 %) · Now < 10 % after erosion → loss (100 %)"` |

### M5 · Wilful default is never defined; N067 mixes the ₹25 lakh line into the provision (Medium)
**Lines:** N067–N069.

**Problem:**
- Three recalled items ask what makes a default wilful (Dec 2025 Q20; undated Q47 diversion to the stock market; Q48
  "which does NOT qualify"). The draft never says.
- N067 "…List of Wilful Defaulters, where the threshold is twenty-five lakh" ties ₹25 lakh to Ongole's provision. ₹25
  lakh is the outstanding at which a defaulter can be declared wilful (WD25 3(1)(xix), 6(1)); the 5 % rule (IRACP
  118(1)) depends only on a director being listed more than once.

**Source:** WD25 paras 3(1)(xviii)–(xix), 6, 12, https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13144.

**Fix:**

| Line | Text |
|---|---|
| N067 | "Back to Ongole Granites. First, what is a wilful defaulter? A borrower who defaults although it can pay." [F43 new] |
| N067a | "Or who diverts or siphons the loan money, sells the pledged security without the bank's consent, or breaks a promise to bring in equity." [F43] |
| N067b | "A plain business loss is not wilful. The label applies from twenty-five lakh outstanding, and banks send the list to credit bureaus every month." [F31] |
| N068 | "The rule: a company whose director appears more than once on that list keeps five per cent on its standard loan. Ongole: six lakh." [F33] |

### M6 · Book trap D-S1: the old accelerated-provisioning trigger and the old calamity 5 % (Medium)
**Lines:** after N070a; after N027.

**Problem:** PLAYBOOK §4a "old figures in the exam options" and `book_check_B-C-D.md` D-S1. The IIBF book (§28.3,
pp. 691–692) presents the accelerated table as the penalty for **failing to report SMA status to CRILC or concealing
it** (2014 framework). Today the same table sits in IRACP 118(2) for repeat-wilful-director companies, and concealment
draws discretionary "higher provisioning … and monetary penalties" under RSA para 21. The book also prints a **5 %
standard provision** for calamity-restructured accounts under the 2018 MD; today it is a 5 % **additional specific**
provision (84A). Jul 2024 and Jun 2026 ask "accelerated provisioning"; the option may carry the old trigger.

**Fix:**

| Line | Text |
|---|---|
| N070b | "Older books link this table to banks that hid S-M-A status from C-R-I-L-C, the large-borrower database. Today's rule ties it to repeat wilful defaulters." |
| N070c | "Hiding stress now draws whatever higher provision and penalty R-B-I decides. Answer by today's rule; if only the old trigger is offered, pick it." · card `"Older books: accelerated = SMA not reported to CRILC ✗ (2014) · Now: IRACP 118 wilful director; RSA 21 concealment → RBI's call"` [F45, F47] |
| N027a (card only) | `"Older books: 5 % standard provision, calamity-restructured (2018 MD) ✗ → now 5 % additional specific, IRACP 84A (1 Jul 2026)"` |

### M7 · Fact precision: delayed plans, floating provisions, the buffer, ECL jargon (Medium)
**Lines:** N075–N077, N082, N085–N086, N074.

**Problem and fix:**
- **Delayed resolution plan** (RSA 6(13), 47–48): the clocks run from the 30-day review period, and the extra is over
  and above the **higher** of provisions held and provisions required, total capped at 100 %. N075a's "thirty-five per
  cent total" reads as if 35 % replaces the normal provision (practice P7 rightly adds 15 % + 20 %).
  - N075: "One more add-on, only for borrowers owing fifteen hundred crore or more across lenders. After a default, lenders get thirty days to agree a plan." [F36]
  - N075a: "That rescue plan is a resolution plan. Not in place within one hundred eighty days after those thirty days? Each bank adds twenty per cent." [F36]
  - N075b: "Still not done a year after the review began? Fifteen per cent more: thirty-five per cent extra over the normal provision, never above one hundred." [F36]
  - N082: "Twenty per cent extra, then fifteen more after three hundred sixty-five days: thirty-five extra in all, on top of the normal rate."
- **Countercyclical buffer use** is only on the N085 card; IRACP 123 belongs in speech, and it is a look-alike of
  floating provisions (confusion point e):
  - N085a (new): "The surplus above normal provisions, at that one-time target, became the countercyclical provisioning buffer: a cushion built in good years." [F39]
  - N085b (new): "It may be used for specific N-P-A provisions only in a system-wide downturn, with R-B-I's prior approval. Floating provisions also need the Board." [F39, F40]
- **"Extraordinary downturns" (N086)**: para 98(3)–(7) says extraordinary **circumstances**: general (civil unrest,
  currency collapse, calamities, pandemics), market (meltdown) or exceptional credit losses. Fixed by H1's N086.
- **ECL lines** (N076–N077): L-G-D and CET1 are unexplained and not needed; D02 already introduced E-C-L. Cut to two:
  - N076: "New rules on expected credit loss, E-C-L, start on first April twenty twenty-seven. Until then, and in your exam, today's percentages apply." [F41]
  - N077: "One change worth knowing: under E-C-L a fraud is provided in full at once; the four-quarter spread ends." [F41]
- **N074** (wilful-defaulter amendment 2027): cut from speech; keep "declare within six months of N-P-A" on the card.
- **Project finance** (109(3)): the 2025 table applies only where financial closure was **not** achieved by 1 Oct
  2025; fixed in H1's N025.

### M8 · Exam gaps: retail loans, credit cards, farm loans, and "rates are minimums" (Medium)
**Lines:** after N022; after N042.

**Problem:** Dec 2025 recalls ask "personal loan and consumer loan provisioning" and "credit card provisioning"; Jul
2024 asks paddy-crop provisioning three times. The draft never places them: they are "all other" 0.40 % when standard
(IRACP 80(7)); farm credit 0.25 % (80(1)); once N-P-A (crop loans by the crop-season rule from D02) the normal table
applies; card dues usually unsecured → 25 % as sub-standard. Para 100: these rates are the regulatory **minimum**.

**Fix:**

| Line | Text |
|---|---|
| N022a | "Personal loans, car loans and credit card dues have no special rate. While standard, they are 'all others': zero point four zero per cent." [F8] |
| N022b | "These are minimums; a bank may keep more for a stressed sector." [F12] |
| N042a | "A paddy loan is standard at zero point two five. Once the crop-season rule makes it N-P-A, it follows the same table as any loan." [F3, F20] |
| N047d | "Credit card dues usually have no security at all, so a sub-standard card account takes twenty-five per cent." [F21] |

### M9 · Sameness: eleven template lines plus six the checker misses (Medium)
**Lines:** template_lines: N002, N014, N015, N040, N041, N064, N065, N078, N080, N081, N092. Also N037, N061, N090
("Pause now for three checks" ×2, "Final mixed check"), and the lead-ins N016 "many think", N049 "Many officers
mistakenly", N084 "Many candidates still quote".

**Problem:** lesson_spec "Natural, not a template": do the move in this lesson's words; wrong beliefs in fresh words.

**Fix (examples):**

| Line | Text |
|---|---|
| N016 | "Sahana's first instinct: nothing is overdue, so nothing to set aside. The rule says otherwise." |
| N037 | "Before Prakash closes the healthy files, three for you. A Medium Enterprise term loan: what rate?" |
| N038 | "A builder's flats loan, C-R-E-R-H? And a company whose possible currency loss is eighty per cent of E-B-I-D: which two charges?" |
| N040 | "So a healthy loan still costs something: a sector rate, plus a currency charge if the borrower is exposed." |
| N041 | "Sahana tests herself on the way to the bad files. A plain home loan for a family: what rate while standard?" |
| N049 | "Here half the exam hall reaches for the whole balance." |
| N061 | "Three before the wilful defaulters. An unsecured road loan, escrow in place, sub-standard: what rate?" |
| N064 | "Sub-standard ignores security, doubtful splits it, loss and fraud take everything: that's the ladder." |
| N065 | "Ongole's file is back on top. First, from the bad-loan ladder: what makes a loan unsecured from the start?" |
| N078 | "Two for you about Ongole. A standard loan, director listed twice: what rate?" |
| N080 | "Repeat wilful defaulters cost five per cent while healthy, and everything by the second doubtful band." |
| N081 | "Divya now steps back to the whole bank. Quickly first: a big borrower's plan is two hundred days late. What extra?" |
| N084 | "Some exam options still print seventy per cent as R-B-I's floor." |
| N090 | "Mixed up on purpose now: three quick ones from across the class. A C-R-E loan, standard?" |
| N092 | "P-C-R: N-P-A provisions over gross N-P-As, no standard provisions, and no R-B-I minimum." |

Then `template_lines.py` must list nothing and `sameness.py --lesson D03` stays clean.

### M10 · Greeting and goodbye: reused wording; "tonight"; no link to D02 (Medium)
**Lines:** N001, N096, N098.

**Problem:** "Welcome back, everyone" opens A11 and B11; "take a breather" ends A18, B11 and C03; "Close your notes" ≈
A18. N096 "Homework tonight" (the C and D reviews drop "tonight"). The greeting does not pick up D02's goodbye
("provisions are waiting").

**Fix (checked against greetings.md; no repeat):**
- Greeting (N001a, after the hook): "Hi everyone. Provisions were waiting, so today every bad loan in Prakash's files gets a rupee figure."
- Goodbye N098: "Every loan carries its price tag, from a healthy home loan to a fraud. Let the percentages settle; Divya brings the full case file next."
- N096: "For homework: a fifty crore standard C-R-E loan, borrower's possible currency loss forty per cent of E-B-I-D. Total provision?"
- Update the header and `greetings.md` (Module D row D03).

### M11 · Practice Q4 crosses 1 April 2027, when the fraud spread ends (Medium)
**Lines:** `practice.md` Q4 and its key.

**Problem:** Q4 detects the fraud in Dec 2026 and keys (c) "reversed to P&L in Q1–Q2 of next year", i.e. Apr–Sep 2027.
From 1 Apr 2027 the ECL Directions apply (full provision at once, no spread), and the transition text does not clearly
carry an IRACP spread across; the key is not safe.

**Fix:** move the dates a year back: "detects a ₹12 crore fraud in Q3 (December 2025)… at 31 March 2026, the unprovided
₹6 crore must be…"; key (c) unchanged. Check: Q3 + Q4 of FY 2025-26 = 2 quarters × ₹3 crore = ₹6 crore provided; ₹6
crore unprovided at year-end; reversed in Q1–Q2 FY 2026-27 ✓.

### M12 · Fact sheet: Gemini export defect (Medium)
See "[F] citation check" above for the repair and the rows to add. Until it is repaired the claims audit cannot run.

### Low
- **L1 · Spoken digits and dashes**: write "D-one / D-two" (N054, N062, N063, N073a, N080); drop CET1 (M7); replace the
  em dashes in the ten lines with a comma or a full stop.
- **L2 · Header**: status c2; length "18–20 min at 140 wpm" (delete "12–15 min", "150 wpm"); confusion points (H1);
  story (M2); fact-sheet path (M12); ECL by its title "RBI (Commercial Banks – Asset Classification, Provisioning and
  Income Recognition) Directions, 2026 (ECL; issued 27 Apr 2026, in force 1 Apr 2027: issued, coming)"; say-it-right
  list in house style.
- **L3 · N017 "worldwide"** → H1 N017a ("in India and abroad"). **N031 "FEDAI's largest ten-year volatility"** → H1.
- **L4 · N060 compression** fixed by H1 N060 / N060a.
- **L5 · Leased assets** (IRACP 88–89, 92–93; Dec 2025 Q46 was the D02 side): one card in Ch 2: "Leased asset
  sub-standard: 15 % of net investment + unrealised finance income (25 % if unsecured)".
- **L6 · Advances against own deposits, NSC, KVP, gold, LIC policies** (para 107): card "provision by classification;
  no exemption". Skip if length is tight.
- **L7 · `map_nodes.md`**: fine; add the two-10 %-tests note under "provisions" and "concealment → RSA 21" under
  "wilful defaulters". Rename the companies (M2) in `numericals.md` and `practice.md`; add the three new sums (M1, M3,
  M4) to `numericals.md`.
- **L8 · `claims.csv`** is missing (lesson_spec files); add it with the repaired F-ids.
- **L9 · `review_pending.md`**: delete at lock. Rebuild `voice_class.md` / `voice_page_class.html` only after the fixes
  (`voice_blocks.py` with no option; `voice_lint.py --fresh` exit 0).

## Examiner: ten hard IIBF-style questions on D3.2
| # | Question | Can the lesson (c1) answer it? |
|---|---|---|
| 1 | An unsecured infrastructure loan with escrow and legal first claim turns sub-standard: provision rate? (20 %) | **Yes** (N048) |
| 2 | Doubtful for two years, ₹80 lakh, realisable security ₹50 lakh: provision? (₹50 lakh) | **Yes** (N052–N055) |
| 3 | A loan became NPA on 31 Mar 2025; ₹1.2 crore, security ₹80 lakh: provision on 31 Dec 2026? (D-one: ₹60 lakh) | **No**: no ageing by dates (M3) |
| 4 | "Unsecured exposure" means realisable security, ab initio, is: (not more than 10 % of outstanding) | **Yes** (N045), but the look-alike loss test is not contrasted (M4) |
| 5 | Standard provision on a loan to a Medium Enterprise / to a builder for residential flats? (0.40 % / 0.75 %) | **Yes** (N022–N023) |
| 6 | A fully secured standard loan; one director appears twice in the LWD; ₹120 lakh: provision? (₹6 lakh) | **Yes** (N068) |
| 7 | Which is NOT wilful default: (a) diversion (b) siphoning (c) sale of charged stock without consent (d) default from a genuine business loss? | **No** (M5) |
| 8 | GNPA ₹400 cr, specific ₹260 cr, floating (not Tier 2) ₹20 cr, standard ₹15 cr: PCR? (70 %) | **Yes** (N087–N089) |
| 9 | Fraud of ₹10 crore detected in January; the bank spreads it: treatment at 31 March? (unprovided part debited to other reserves, not s. 17(2); reversed next year) | **Yes** (N059–N060) |
| 10 | The countercyclical provisioning buffer may be used for: (specific NPA provisions in a system-wide downturn, prior RBI approval) | **Partly**: card only (M7) |

Score: 7 yes, 1 partly, 2 no. After M3, M5, M7: 10 / 10. (Extra probes: credit card / personal loan standard rate,
**No** (M8); accelerated provisioning trigger with the book's CRILC option, **Partly** (M6).)

## Teaching-method checklist (§7): items marked No
- #2: retrieval from the previous lesson is not its homework (M1).
- #11: pause blocks use template signposts (M9).
- #18: terms not written / explained as first spoken (H1).
- #23: "unsecured exposure" and "realisable value" each get fewer than five uses, few as questions; M3 / M4 add them.
- #29: greeting and goodbye reused (M10).
- #30: the examiner score above (7 / 10) is short of earned confidence until M3, M5 and M7 land.
- #1 (AI-voice statement) is N.A.: the owner removed it (2026-11-21).
- All other items Yes. Chapters run about 1.0 / 0.5 / 3.6 / 3.9 / 2.6 / 1.9 / 0.9 min; after the fixes Chapter 2
  grows to about 5.8 min (M3, M4, M8): if it passes 6, move the fraud lines (N059–N060a) to the start of Chapter 3.

## Hand-over
- **For the D03 c2 author:**
  - Fix H1 and M1–M12 as worded; do the L-items where length allows, and record any skips.
  - Confirm D02 c2's final homework and goodbye before writing N002–N003 and the greeting (D02 is being revised in
    the same tree; the text above uses its current wording).
  - Then run `plain_check.py` on the hyphenated script (0), `template_lines.py` (empty), `sameness.py --lesson D03`
    (clean), `voice_lint.py --fresh` (0); rebuild the voice page; re-review (c2).
- **For D04:**
  - Its warm-up answers D03's homework: ₹50 crore CRE at 1 % = ₹0.50 crore, plus UFCE 40 bps (the > 30–50 % band) =
    ₹0.20 crore, total **₹0.70 crore (₹70 lakh)**; keys `50 × 1.4 % =` 0.7.
  - It picks up D03's preview: with ECGC / CGTMSE cover on a doubtful loan, the **realisable security is deducted
    first, then the guarantee cover**, and the provision is made on the balance (IRACP para 110(2); check D04's fact
    sheet for CGTMSE).
  - Story: the D04 draft uses "Kaveri Bank, Vijayawada" (Kaveri = C01 / C01b's bank) and "Deccan Precision Works"
    (Deccan is used in five scripts). Move it to South Bank (Divya, Sahana; Guntur / Prakash if branch files); don't
    reuse Arjun (C01b), Raghav (C02b), Meera / Farhan (Module C), or D03's new company names.
  - The D04 draft opens "Welcome back, everyone… Put your phone on silent": both are reused / template (A11, B11; M9).
  - Its N003–N006 recall (infra 20 %, loss jump < 10 %) overlaps D03's new M4 lines; pick other recalls or the M4
    contrast itself.
  - Book check D-S1 for D04's case shapes (haircut, legal costs, ECGC / CGTMSE, interest suspense) per `depth/D.md`.
