# D02 c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-07):
  - `script_class.md` c1: **126 spoken lines, 1,981 spoken words**, **21 holds = 89 s**. Longest line 25 words; **0 lines
    over 25** ✓. No exclamation marks ✓. **Digits in 12 N-lines** ("SMA-0/1/2" in N041–N043, N056, N059, N060, N124;
    "D1" in N099, N114; also N048–N049 and N052 via SMA tags). No lesson codes spoken ✓.
  - Other files: `numericals.md` (5 sums), `practice.md` (8 items), `map_nodes.md`, `review_pending.md`; `voice_class.md` /
    `voice_page_class.html` were built from this unreviewed draft, so rebuild them after the fixes.
  - Fact sheet `research/bfm/facts/D3.1_D02.md`.
  - Plan `plans_D.md` §D02 (line 130; all three v3 additions).
  - `syllabus_official.md` D3.1 and `coverage.csv` row D3.1 → D02 ✓.
  - `depth/D.md` D3.1 + "Add to our plan (D02)"; `book_check_B-C-D.md` (D-S1); book Unit 28 §28.2 in full
    (`book_unit.py D3`); `iibf_book.md` index.
  - `regulatory_updates.md` rows 52, 56, 110; `importance_map.md` (D-NPA: 6/7 cycles, 29 mentions, Tier A);
    `items_tagged.csv` D-NPA rows; `fullpaper_tagged.csv` (Dec 2025 Q16, 17, 27, 46, 51, 54; undated set Q10, 11).
  - `greetings.md` (all modules).
  - Neighbours, read from fresh `origin/main` (the coordinator's reset note confirmed):
    - D01 c3 (locked): header; story South Bank / Divya / Sahana.
    - D01b c2: N090–N098, homework N096–N096a, preview N097, goodbye "…we meet again over loan accounts";
      `review_c1.md` "Hand-over" → For D02.
    - Story names used elsewhere: C02b's dealer is **Raghav** (Mumbai treasury desk). C01b's dealer is **Arjun**.
      A22's exporter is **Meena**.
  - CLAUDE.md, `lesson_spec.md` ("Plain words for a non-banker", "Natural, not a template", numbers),
    `teaching_method.md` §7.
- **Tool runs:**
  - `plain_check.py` → "0 to fix". The 0 is false: the draft writes short forms without hyphens, so the checker
    cannot see them. On a house-style copy (hyphenated, as D01 c3 / D01b c2 are written) it lists **17**: A-L-M,
    A-L-C-O, N-P-A, E-M-I, I-R-A-C-P, P-A-C-S, S-N-F-A, N-S-C, K-V-P, L-I-C, D-P, C-R-I-L-C, S-H-G, J-L-G, F-P-O.
  - `template_lines.py` → **13 lines**:
    - N002 "Put your phone on silent";
    - "Pause check, Chapter N" ×4 (N033, N056, N088, N113);
    - "One thing to remember" ×4 (N037, N060, N094, N117);
    - "Chapter N … Recall first / Quick recall" ×3 (N038, N061, N095);
    - goodbye N126 "see you in the next class".
  - `sameness.py --lesson D02` → 41 lessons, 0 phrases in ≥ 25 % ✓ (the module-level tics are caught by
    template_lines).
- **Verdict: ADOPT WITH FIXES** (fix in place; no re-draft).
  - **The rules are right almost everywhere.** I read the RBI IRACP Directions 2025 ("Updated as on October 01, 2026")
    and the Resolution of Stressed Assets Directions 2025 ("Updated as on October 1, 2026") in full on rbi.org.in, and
    the ECL Directions 2026 (paras 1–4, 33–36). These all hold:
    - 90 days, the three out-of-order tests with both Explanations, stock statement ≤ 3 months, 90 days of irregular
      drawings, the 180-day limit review, crop seasons (2 short / 1 long) with the SLBC and the ₹4 crore line;
    - the credit card rule with the more-than-three-days CIC rule; borrower-wise; the LC bill / PACS / TD-NSC-KVP-LIC /
      Central Government exceptions; gold and G-secs not exempt;
    - consortium; accrual vs cash; entire past interest reversed; the Memorandum account; no income from fresh loans;
    - SNFA paras 139C–139D; SMA tables; day-end Illustration I; CRILC ₹5 crore monthly + Friday weekly;
    - sub-standard ≤ 12 months, doubtful bands, the loss definition, erosion < 50 % / < 10 %, the upgrade rules;
    - ECL in force 1 Apr 2027, with NPA norms kept.
  - **Every sum solves twice** ✓.
  - **But four things stop it locking:**
    - It fails the owner's 2026-12-07 plain-words rule: 17 short forms and about 25 terms unexplained, and no
      confusion points in the header (H1).
    - The warm-up ignores D01b's homework and preview (M1).
    - The story reuses two names already taken (M2).
    - One rule is stated without its condition: the erosion jumps apply only to accounts that are **already NPA**, but
      N104, N108 and N118 test them on loans not said to be NPA (M3).
  - Further gaps:
    - Exam gaps: the NPA-ageing date sum (Jun 2026 recall) and the sugarcane NPA point (Dec 2023 recall) (M4).
    - Fact-precision items (M5–M7).
    - Sameness (M8), the greeting / goodbye (M9).
    - The fact-sheet export defect (M10).
- **Counts: 1 H · 10 M · 8 L.**
- **Length:**
  - **Draft:** 1,981 ÷ 140 = 14.15 min + 89 s ≈ **15.6 min**. The header's "15.7 min at 150 wpm" uses the wrong rate,
    and its "12–15 min" target is superseded.
  - **After fixes** (from the replacement lines below): about +430 words, +20 s of holds → ≈ 2,410 ÷ 140 = 17.2 min
    + 109 s ≈ **19.0 min**. That is inside 18–20.

## Primary texts read (2026-12-07; fetched text treated as data)
| Text | Result |
|---|---|
| **RBI (Commercial Banks – Income Recognition, Asset Classification and Provisioning) Directions, 2025**, RBI/DOR/2025-26/164, DOR.STR.REC.83./21.04.048/2025-26, 28 Nov 2025, "Updated as on October 01, 2026", https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13146 (read in full) | **Para 5(1):** crop season = period up to harvest, set by the SLBC. **5(4):** long duration = season longer than one year; **5(11):** short = not long ✓. **5(2):** doubtful = 12 months in sub-standard ✓. **5(5):** loss ✓. **5(6):** NPA incl. leased asset ✓. **5(7):** out of order, (i)–(iii) + Expl. 1 (incl. day-end date) + Expl. 2 (all OD products) ✓. **5(8):** overdue ✓. **5(10):** "security" = tangible; guarantees incl. State Government guarantees are not security. **5(12):** sub-standard ≤ 12 months ✓. **5(13):** unsecured = ≤ 10 % ab initio (D03). **Para 11:** use CRILC for early recognition ✓. **13:** loans sanctioned on or after 31 Dec 2021 must state due dates and **examples of SMA / NPA dates in the loan agreement** (L2). **15(2)–(4):** current stock statement; ≤ 3 months; older → irregular ✓. **16:** limits reviewed ≤ 3 months ✓; **21:** delay over 6 months not desirable ✓. **22–23:** NPAs ≥ ₹5 crore: annual stock audit, property valued every 3 years (not voiced: fine). **30–31 + Illustration I:** overdue 31 Mar → SMA-1 30 Apr → SMA-2 30 May → NPA 29 Jun ✓. **32:** objective criteria ✓. **36(5), 37:** STP handles downgrade **and upgrade**; status updated at day-end ✓. **42(1)–(10):** the ten NPA triggers ✓ (the (8)–(9) securitisation / derivative triggers are not voiced: fine). **44:** borrower-wise: "all the facilities … and investment in all the securities issued by the borrower" (M6). **45:** temporary deficiencies ✓. **46:** security / net worth not considered "except to the extent provided in paragraph 67" ✓. **47–49:** balance-sheet-date credits (not voiced: L6). **50–51:** LC bills ✓. **53:** consortium ✓. **54:** PACS / FSS on-lending facility-wise ✓. **55(1)–(2):** TD, NSC eligible for surrender, KVP, LIC with margin; gold ornaments, G-secs and **all other securities** not exempt ✓. **57(2)(i)–(iii), (3):** individual farmers / SHG / JLG; corporate farmers / FPO / FPC / partnership / co-ops **up to ₹4 crore per borrower**; PACS / FSS / LAMPS; others at 90 days ✓. **58(1)–(3):** Central Government: NPA only on repudiation when invoked; **not for income recognition**; State Government: > 90 days ✓. **61(1)–(2):** card "past due" to CICs or late charges only when overdue **more than three days**; days counted from the payment due date ✓. **63–66** ✓. **67–68:** erosion → "**Such NPAs** may be straightaway classified under doubtful"; < 10 % of outstanding → loss (M3). **69, 71:** entire arrears; all facilities ✓. **70:** restructuring / DCCO → Resolution Directions ✓. **72:** partial / technical write-off ≠ standard. **91:** doubtful bands: up to one year / one to three years / more than three years ✓. **124–126** ✓. **128:** entire past interest reversed, incl. bills and Government-guaranteed accounts ✓. **130:** fees and commission reversed; **131:** **leased asset finance charge reversed** (L5; Dec 2025 Q46). **132–135** ✓. **139C–139D:** SNFA ✓. **"any quarter" / "end of the quarter": 0 hits** (the book's quarter rule is gone, L1) |
| **RBI (Commercial Banks – Resolution of Stressed Assets) Directions, 2025**, RBI/DOR/2025-26/165, 28 Nov 2025, "Updated as on October 1, 2026", https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13145&Mode=0 | **Para 6(15A):** SNFA = "an **immovable** asset acquired … in satisfaction or part satisfaction of its claims … including NBAs" ✓. **13B:** SNFA disposal within 7 years (not needed). **Para 15 table:** non-revolving SMA-0 up to 30 / SMA-1 > 30 ≤ 60 / SMA-2 > 60 ≤ 90; revolving: "continuously in excess of the sanctioned limit or drawing power, **whichever is lower**", SMA-1 / SMA-2 only (M5). **16:** all loans incl. retail, other than crop-season agriculture, **irrespective of size** ✓. **17:** CRILC ≥ ₹5 crore, monthly, incl. SMA status ✓. **18:** weekly default report by close of business every Friday, or the preceding working day ✓. **16(16):** specified period, 20 % (D04, not here) |
| **RBI (Commercial Banks – Asset Classification, Provisioning and Income Recognition) Directions, 2026**, RBI/DOR/2026-27/398, 27 Apr 2026, https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13400 | **Para 2:** in force **1 Apr 2027**; **3:** IRACP 2025 governs until then, then repealed ✓ (N110–N116). Chapter II keeps NPA classification ✓. **Para 33:** SICR rebuttable presumption at **more than 30 days past due** (revolving: continuous excess over limit / DP, whichever lower); lifetime ECL ✓. The draft's "Stage two lifetime loss past thirty days" is loose (L4). The opening card's short name "ECL Directions, 2026" is not the title (L4) |
| IIBF book Unit 28 §28.2 (depth only, never a source) | Headings match ours. **Stale lines → trap cards (L1):** (1) "classify as NPA only if the interest charged during any quarter is not serviced fully within 90 days from the end of the quarter" (gone from the Directions); (2) out of order "as on the date of Balance Sheet" (now day-end, every day); (3) reversal of interest "credited … in the corresponding previous year" (now the **entire** unrealised past interest, para 128). Book points the draft lacks: the leased asset finance charge (L5); balance-sheet-date regularisation (L6); restructured-account upgrade (D04 by plan ✓) |
| `items_tagged.csv` / `fullpaper_tagged.csv` | SMA-2 days (Jun 2023) ✓. **Sugarcane 18-month season: "when will the loan become NPA?" (Dec 2023): not answered** (M4). Card NPA (Jul 2024) ✓. Paddy (Jul 2024, Jun 2026) ✓. SMA-1 (Jun 2025) ✓. OD norms (Dec 2025) ✓. **"Loan became NPA on 31 March 2025 … 31 December" (Jun 2026 shift 3): no date-ageing sum** (M4). Dec 2025 Q16 (45 days → SMA-1) ✓, Q17 record of recovery ✓, Q27 Narasimham ✓, **Q46 leased finance charge ✗** (L5), Q51 temporary deficiencies ✓, Q54 erosion ✓. Undated Q10–11 SMA ✓ |
| D01b c2 (fresh `origin/main`) | Homework N096–N096a: deposit 6.00 %, loan 9.80 %, 3-year FTP 7.00 %, 5-year FTP 7.50 % → deposit slice **1.00 %**, lending slice **2.30 %**, Treasury **0.50 %**, total **3.80 %**. Preview N097: "When does a missed instalment move a borrower to S-M-A … then N-P-A …?" Goodbye: "…we meet again over loan accounts." **D02 answers none of them** (M1) |
| `greetings.md` | D02's goodbye tail "Rest well, and I'll see you in the next class" = **B01's goodbye word for word**, and it uses the banned "see you in the next class" (M9). The greeting "Keep a pen and a calendar in mind today" is unique but does not pick up D01b |

## Numericals (solved twice: calendar arithmetic and basic-calculator keys)
| Sum | Method 1 | Method 2 | Result |
|---|---|---|---|
| Day-end, due 31 Mar (N046–N051) | 30 days in April → **30 Apr**; 30 + 30 = 60; May has 31 → **30 May**; 60 + 30 = 90; 1 left in May + 29 → **29 Jun** | 31 Mar + 30 / 60 / 90 days = 30 Apr / 30 May / 29 Jun (= RBI Illustration I) | ✓; "30 Jun = 91 days" ✓ |
| Your turn, due 30 Jun (N052–N053) | July 31 days → 30 Jul | 30 Jun + 30 = 30 Jul | ✓ |
| Homework SMA-2, due 30 Jun (N124) | 1 left in July + 29 in August → 29 Aug | 30 Jun + 60 = 29 Aug | ✓ (practice Q2 is the same sum with the answer printed: L7) |
| Erosion (N104–N106) | 35 ÷ 80 = 0.4375 → 43.75 % < 50 % → doubtful; 35 ÷ 100 = 35 % ≥ 10 % → not loss | 80 × 50 % = 40 > 35; 100 × 10 % = 10 < 35 | ✓ (only if the account is already NPA: M3) |
| Your turn erosion (N108–N109) | 4 ÷ 50 = 0.08 → 8 % < 10 % → loss | 50 × 10 % = 5 > 4 | ✓ (same condition) |
| Opening case | CC: 11 + 31 + 28 + 31 = 101 (> 90) → NPA; card: 16 + 31 + 28 + 31 = 106 (> 90) → NPA; cane: 7 months < one 18-month season → standard | 31 Mar 2026 − 20 Dec 2025 = 101 days; − 15 Dec 2025 = 106 days | ✓ |
| Pause N090 | 1 Oct → 10 Apr = 30 + 30 + 31 + 31 + 28 + 31 + 10 = 191 > 180 → NPA | date difference 191 | ✓ |
| Practice Q5, Q7 | 10 Dec + 90 continuous days = 10 Mar < 20 Mar → NPA; 24 ÷ 60 = 40 % → doubtful, 24 ÷ 80 = 30 % → not loss | ✓ | ✓ |

## [F] citation check and the fact-sheet defect (M10)
- **The script's [F#] count rows by position**, and every cited row says what the line claims. Positions:
  - F1–F15 (origin → SNFA);
  - F16–F21 (SMA, revolving, scope, day-end, STP, CRILC);
  - F22–F31 (agriculture → restructured);
  - F32–F38 (sub-standard → ECL).
  - Spot checks: N016 [F4], N018 [F6], N020 [F8], N041 [F16], N054 [F21], N083 [F29], N103 [F36], N110 [F38] ✓.
- **The sheet itself has the Gemini export defect** (as in C09b and D01):
  - The "#" column is empty.
  - Each row's last cell carries the *next* row's id: the Narasimham row ends "F2"; the NPA definition row ends "F5".
  - The last row of each table carries the next section's heading: the SNFA row ends "2. Special Mention Accounts…";
    the CRILC row ends "3. Special cases…"; the restructured row ends "4. NPA categories…"; the ECL row ends "Not in
    this video".
  - The Sources table is flattened into tab-separated lines, not a markdown table.
- **Repair:**
  1. Put F1–F38 in the first column, in order, so the ids match the script's positional citations. Move the three
     stray headings back above their tables, and "Not in this video" above its list.
  2. Rebuild Sources as a table (Id | source | URL | read).
  3. Add these rows:
     - **F15a**: SNFA = immovable asset (Resolution Directions para 6(15A)).
     - **F17** amended: revolving SMA tests "whichever is lower".
     - **F36a**: erosion applies to accounts already NPA ("such NPAs", IRACP 68(1)).
     - **F14a**: leased asset finance charge reversed (para 131) and fees / commission reversed (para 130).
     - **F13a**: Central Government guarantee: the exemption is not for income (58(2)).
     - **F6a**: loan agreements must give SMA / NPA date examples (para 13).
     - **F39 (trap)**: the book's three stale lines (L1), each citing the Directions that replaced them.
  4. The header "All 38 rows are PRIMARY": keep.
  5. Update the "Verify at the freeze" line to name the ECL Directions by their title.

## Findings

### H1 · Plain words for a non-banker: short forms and terms unexplained; no confusion points (High)
**Lines:**
- **Short forms spoken before any full form:**
  - N-P-A in N008–N010 (defined only at N016);
  - E-M-I in N009; I-R-A-C-P in N015; P-A-C-S in N022;
  - N-S-C, K-V-P, L-I-C in N036; D-P in N043 / N074; C-C / O-D in N042, N072;
  - C-R-I-L-C in N054 (never expanded); S-H-G, J-L-G, F-P-O in N069;
  - A-L-M and A-L-C-O in N003–N004 (they go anyway, M1).
- **Terms with no plain line:**
  - drawing power (N012, before the N071 refresher); out of order (N072 names it but doesn't picture it);
  - accrual basis / cash basis (N026); "reverse … through P&L" and Memorandum account, Gross Advances (N028);
  - evergreening (N029); repudiation (N024); consortium / lead bank (N025);
  - Health Code (N015); on-lending (N022); margin (N023);
  - stock statement (N079); ad hoc limit (N082); minimum amount due, credit bureau (N083–N084);
  - realisable value, last assessed value (N102); D1 / D2 / D3 (N099);
  - "lifetime loss", Stage one / two / three (N111).
- **Header:** no confusion points.

**Problem:**
- `lesson_spec.md` "Plain words for a non-banker" (owner, 2026-12-07) says three things:
  - every short form gets its full form, and every term one plain line, the first time it is spoken;
  - the header lists **3–5 confusion points**;
  - each confusion point is spoon-fed: picture, steps, a worked example, the usual wrong answer, then a second quick
    example.
- Sahana (D01, D01b), the officer who has never worked in a bank, is the natural voice for these questions.

**Fix:**
1. **Write short forms hyphenated** in the spoken lines (N-P-A, S-M-A, C-R-I-L-C, S-N-F-A, E-C-L, E-M-I, S-L-B-C,
   S-H-G, J-L-G, F-P-O, N-S-C, K-V-P, L-I-C; PACS as a word if `say_it_right.json` has it, else P-A-C-S).
   - In speech, say "drawing power", "cash credit" and "overdraft" in full rather than D-P / C-C / O-D (cards may keep
     DP / CC / OD).
   - Drop "I-R-A-C-P" from speech: say "the asset classification rules".
   - Say "profit and loss account", not "P&L".
   - Re-run `plain_check.py` until it lists 0.
2. **Add the confusion points to the header**, each spoon-fed as above:
   - (a) **counting the day-end dates**: exact days, not months; 29 June, not 30 June (N046–N053; already strong);
   - (b) **cash credit / overdraft**: whichever is lower of limit and drawing power; no S-M-A zero; the three
     out-of-order tests, including the "under the limit but still N-P-A" cases (N042–N043, N071–N078, N088–N089);
   - (c) **crop seasons vs ninety days**: two seasons short, one season long; who qualifies; when the cane loan
     actually turns N-P-A (N063–N070 + M4);
   - (d) **erosion denominators**, and that they apply to an N-P-A (N101–N109 + M3);
   - (e) **ageing by dates**: sub-standard up to twelve months, then doubtful, and D-one counts from the date it
     became doubtful (N097–N099 + M4).
3. **Replacement / added lines** (each ≤ 25 words):

| Line | Replace with / add |
|---|---|
| N015 | "Why objective rules? In nineteen ninety-one, the Narasimham Committee said bad loans must be judged by repayment record, not by a manager's feeling." · card "Narasimham Committee → objective IRACP norms (old Health Code: subjective)" [F1, F2] |
| N016 | "So, in exam words: an N-P-A, a non-performing asset, is an asset, including a leased asset, that has stopped earning income for the bank." [F4] |
| N017a (new) | Sahana: "What does 'overdue' mean here?" Divya: "Unpaid on the due date. Even one rupee short, one day late, and the clock starts." |
| N022 | "A few narrow exceptions stand alone: bills discounted under a letter of credit, loans to village societies for re-lending to farmers, and Central Government-guaranteed loans." · card keeps "LC bills · PACS on-lending · Central Govt · TD / NSC / KVP / LIC" [F10] |
| N022a (new) | "Also loans against our own term deposits, N-S-Cs and K-V-Ps, which are post office savings certificates, and L-I-C, Life Insurance Corporation, policies, with enough margin." |
| N023a (new) | "Margin means the security is worth more than the loan, so the bank can recover by simply cashing it." |
| N024 | "A Central Government guarantee keeps a loan out of N-P-A until the Government refuses to pay when called. A State Government guarantee gives no such shelter: ninety days." [F10] |
| N025 | "When several banks lend together, called a consortium, each bank goes by the money it actually received. If the lead bank holds back its share, it is N-P-A." [F11] |
| N026 | "Now income. On a standard loan, interest is booked as it falls due, called accrual. On an N-P-A, only when cash actually arrives." [F12] |
| N028 | "The day a loan turns N-P-A, interest booked earlier but never received is taken back out of the profit and loss account." [F13] |
| N028a (new) | "Further interest is still noted in a side register, the Memorandum account, so the bank remembers it. It never enters income or the advances total." [F14] |
| N029 | "And interest paid with a fresh loan from the same bank does not count. That is evergreening: keeping a dead loan looking alive." [F14] |
| N040 | "Before ninety days, banks raise an early flag. S-M-A, special mention account, means 'watch this one', and it starts the very day a payment is missed." [F16] |
| N054 | "Large borrowers get one more watch. C-R-I-L-C, the Central Repository of Information on Large Credits, is R-B-I's shared database of big borrowers." (write RBI plain) |
| N054a (new) | "Banks report every borrower with five crore rupees or more of exposure, with its S-M-A status, every month, so all lenders see stress early." [F21] |
| N065 | "Farm loans run on the farmer's calendar. A crop season is the time up to harvest, fixed for each crop by the S-L-B-C, the State Level Bankers' Committee." [F22] |
| N069 | "Who gets this calendar? Individual farmers, and their self-help groups and joint liability groups; and company or producer-organisation farmers, up to four crore rupees." [F23] (the card keeps "SHG / JLG / FPO ≤ ₹4 cr") |
| N071 | "Next, Krishna Hardware's cash credit, a running account the shop draws and repays daily. The limit is the ceiling the bank sanctioned." |
| N071a (new) | "Drawing power is how much it may actually draw today: the value of its stock, minus a safety margin. Whichever of the two is lower is the real ceiling." · card "Ceiling = lower of limit (₹20 L) and drawing power (₹18 L)" |
| N072 | "In exam words, such an account becomes N-P-A when it is 'out of order'. Out of order means any one of three things has happened." [F24] |
| N079 | "Drawing power comes from the stock statement, the borrower's monthly list of stock. If the latest is over three months old, drawings on it are irregular." [F25] |
| N082 | "Every limit is reviewed each year; a temporary extra, called an ad hoc limit, is reviewed too. Do it within three months. Unreviewed for one hundred eighty days: N-P-A." [F27] |
| N083 | "Now Mr. Ravi's credit card. Each statement shows a minimum amount due. If that is not fully paid within ninety days of the due date: N-P-A." [F29] |
| N084 | "Reporting him late to the credit bureaus, or charging a late fee, must wait until he is more than three days overdue. The ninety days still count from the due date." [F29] |
| N099 | "Twelve months in sub-standard, and it becomes doubtful. Doubtful has three age bands: D-one, up to one year as doubtful; D-two, one to three; D-three, beyond." [F33] (write "D-one", not "D1") |
| N102 | "Realisable value is what the security would fetch if sold now. If that falls below half its last assessed value, the N-P-A jumps straight to doubtful." [F35] |
| N111 | "E-C-L sorts loans into three stages: healthy loans, loans whose risk has clearly risen, presumed once over thirty days overdue, and N-P-As. The N-P-A rules stay." [F38] |

### M1 · Warm-up: answer D01b's homework and pick up its preview; drop the phone line and the ALM recall (Medium)
**Lines:** N002–N006.

**Problem:**
- The D01b c2 hand-over and lesson_spec ("Close") need the homework answer and the hook in the first minute. The draft
  instead:
  - asks two older recalls with unexplained short forms (A-L-M, A-L-C-O);
  - keeps "Put your phone on silent" (template_lines);
  - says "on which shelf" with no link to D01b's three-slice sum.
- D01b's preview question (N097) is not taken up.

**Source:** D01b c2 N096–N097 and `numericals.md` (FTP split).

**Fix:** delete N002–N006 and add:

| Line | Text |
|---|---|
| N001 | new greeting (M9) |
| N002 | "First, last class's split. Deposit at six per cent, loan at nine point eight; three-year transfer price seven, five-year seven point five. Your three slices?" · H: 8 s |
| N003 | "Deposit side keeps seven minus six, one per cent. Lending side keeps nine point eight minus seven point five, two point three per cent." |
| N004 | "Treasury keeps seven point five minus seven, half a per cent. Together three point eight: exactly nine point eight minus six." · card `"7.00 − 6.00 = 1.00 · 9.80 − 7.50 = 2.30 · 7.50 − 7.00 = 0.50 · total 3.80 = 9.80 − 6.00 ✓"` |
| N005 | "But that two point three per cent is earned only if the borrower pays. Last class ended on exactly that question." |
| N006 | "When does a missed instalment make a loan an S-M-A, a special mention account, and then an N-P-A, a non-performing asset? Today, with dates." |
| N008 | "By the end you will put any loan on the right shelf, from a crop loan to a credit card, and know when its interest counts." |
| N009 | "Easy one first. A term loan's E-M-I, the monthly instalment, is sixty days overdue. Is it already a non-performing asset?" · H: 3 s |

Keep N007, the exam-signal line: `importance_map.md` backs it. It may go if length needs.

### M2 · Story: Raghav and Arjun are taken; tie the case to South Bank (Medium)
**Lines:** header "Story"; N011–N013, N063, N071, N074, N083, N085.

**Problem:**
- **Raghav** is C02b's treasury dealer.
- **Arjun** is C01b's forex dealer; the D01b review already asked to rename him.
- "Meena" is A22's exporter. "Meena Hardware" is a shop, so the clash is mild, but a fresh name costs nothing.
- Module D's thread is South Bank, with Divya (branch manager) and Sahana (new officer, non-banker). Mr. Venkat is
  the treasury head.

**Fix (recommended):**
- Keep the Guntur branch: crop loans need a rural branch. Make it **South Bank's Guntur branch**.
- Divya takes Sahana there for the 31 March year-end review. Its officer is **Prakash**: not used in any locked
  script (checked A, B, C, D).
- Accounts: farmer **Subba Rao** (keep: unused elsewhere); **Krishna Hardware** for the cash credit; **Mr. Ravi** for
  the credit card (both unused).
- Sahana asks the plain-words questions (H1 lines N017a, N028a).

| Line | Text |
|---|---|
| N011 | "Thirty-first March, year-end. Divya takes Sahana to South Bank's Guntur branch, where officer Prakash has three unpaid accounts. All names and figures are illustrative." |
| N012 | "One: farmer Subba Rao's sugarcane loan, unpaid seven months. Two: Krishna Hardware's cash credit, above its drawing power for one hundred one days." |
| N013 | "Three: Mr. Ravi's credit card, minimum due unpaid one hundred six days past the statement's due date. Which of the three are N-P-As?" |
| N014 | "Sahana guesses all three. Prakash says two. Write your own answer down; we settle it in chapter three." · H: 3 s (also removes the "Some think… others think" template) |
| N085 | "So Prakash was right: two. Krishna Hardware and Mr. Ravi are N-P-As on thirty-first March; Subba Rao's cane loan is still standard." |

Rename everywhere else accordingly: N063, N071, N074, N083, N125, the cue cards, `numericals.md` Sum 5, `map_nodes.md`.

### M3 · Erosion tests apply only to accounts already NPA (Medium)
**Lines:** N101–N109, N118–N119; practice Q7; `numericals.md` Sums 3–4.

**Problem:**
- IRACP para 68(1): "**Such NPAs** may be straightaway classified under doubtful category". Para 67 sits under
  "Categories of non-performing assets".
- The worked sum (N104), the your-turn (N108) and the mixed check (N118: "security at seven percent of loan") never
  say the account is NPA. A learner will apply the jump to a standard account, and an IIBF option of the form "a
  standard account whose security falls below 10 % is a loss asset" is false.

**Source:** https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13146 paras 63, 67, 68(1)–(2).

**Fix:**

| Line | Text |
|---|---|
| N101 | "An N-P-A normally walks down one step at a time. But if its security collapses, it can jump steps. That jump applies only to an N-P-A." |
| N104 | "Quick sum: a sub-standard N-P-A of one hundred lakh. Its security was last assessed at eighty lakh; a fresh valuation says thirty-five lakh." |
| N108 | "Your turn: a sub-standard N-P-A of fifty lakh, security last assessed at forty lakh, now worth four lakh. Doubtful or loss?" · H: 15 s |
| N118 | "Mixed check. One: a paddy loan, one season overdue. Two: a card, ninety-five days unpaid. Three: an N-P-A whose security is now seven per cent." · H: 5 s |

Same wording change in practice Q7 ("an NPA term loan…") and in `numericals.md`.

### M4 · Exam gaps: when the cane loan turns NPA, and ageing by dates (Medium)
**Lines:** after N068; after N099 (Chapter 4).

**Problem:**
- Dec 2023 asked "one sugarcane season is 18 months; when will the loan become NPA?". The draft only says "still
  standard at seven months".
- Jun 2026 (shift 3) gave "NPA on 31 March 2025 … outstanding on 31 December"; it is a category-by-date question
  (feeding D03's provision). The draft has only "fourteen months old → D1", with no date counting and no boundary at
  exactly twelve months.

**Source:** IRACP paras 5(2), 5(12), 42(7), 91.

**Fix (add):**

| Line | Text |
|---|---|
| N068a | "When would it turn N-P-A? Only if still unpaid one full season after its due date: eighteen months after thirty-first August." · card "Long crop: N-P-A after 1 season overdue · cane 18 m → 31 Aug + 18 m" |
| N099a | "Dates, as the exam asks them. A loan turned N-P-A on thirty-first March twenty twenty-five. On thirty-first December that year, which shelf?" · H: 5 s |
| N099b | "Nine months as an N-P-A, under twelve: sub-standard. It stays sub-standard up to thirty-first March twenty twenty-six, then becomes doubtful." · card "NPA 31 Mar 2025 → sub-std to 31 Mar 2026 (≤ 12 m) → doubtful (D1) for its first year in doubtful" |

Add both to `numericals.md`.

### M5 · Cash credit SMA and out-of-order tests: "whichever is lower" (Medium)
**Lines:** N043, N073; `map_nodes.md` (revolving line); fact-sheet F17.

**Problem:**
- The SMA table for revolving facilities uses "the sanctioned limit or drawing power, **whichever is lower**". The
  draft says "limit or DP".
- The opening case depends on this: limit ₹20 lakh, drawing power ₹18 lakh, balance ₹19 lakh. It is in excess only
  because the lower figure governs, and the script never says so.

**Source:** Resolution Directions para 15 (https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13145&Mode=0); IRACP
5(7)(i).

**Fix:**
- N043: "No. A cash credit or overdraft has no S-M-A zero. S-M-A one starts when it stays above the lower of limit and
  drawing power for over thirty days."
- N073: "Test one: the balance stays above the lower of limit and drawing power, without a break, for ninety days."
- N071a (H1) gives the picture.

### M6 · Borrower-wise: "every facility and security" misleads (Medium)
**Line:** N021.

**Problem:** para 44 means the **securities the borrower has issued** that the bank holds (bonds, shares: NPI). A
non-banker hears "security" as collateral.

**Fix:** N021: "And classification is borrower-wise, not loan-wise. If one loan turns N-P-A, every loan to that
borrower, and any bonds of his the bank holds, turn N-P-A too." [F9]

### M7 · Central Government guarantee income line and CRILC answer need their conditions (Medium)
**Lines:** N027, N057.

**Problem:**
- N027 "Even an overdue Central Government guaranteed loan cannot accrue interest". That holds once the loan is
  overdue beyond 90 days (not standard by record). A loan one day overdue is still standard and accrues.
- N057 "No [CRILC]" can be heard as "no SMA". The account is still tagged SMA-2 in the bank's own system (para 16:
  irrespective of size).

**Source:** IRACP 58(2), 124–125; Resolution Directions 16–17.

**Fix:**
- N027: "But past ninety days overdue, even that guaranteed loan earns interest only in cash. The guarantee shelters
  the shelf, never the income." [F12]
- N057: "No. It is still S-M-A two in the bank's own books; only the C-R-I-L-C report starts at five crore."

### M8 · Sameness: thirteen template lines and a repeated misconception lead-in (Medium)
**Lines:**
- **template_lines:** N002, N033, N037, N038, N056, N060, N061, N088, N094, N095, N113, N117, N126.
- **The same lead-in, used six times:** "Many think" (N019, N075), "Many counted" (N064), "Many answer" (N051), "Some
  think… others" (N014), "Common mistake" (N107).

**Problem:** lesson_spec "Natural, not a template": say the move, don't name it. Wrong beliefs need fresh words, and
only where learners hold them.

**Fix (examples; vary further):**

| Line | Text |
|---|---|
| N033 | "Before Prakash opens the next file, two for you. A borrower's housing loan is standard; his car loan is N-P-A. Status of both?" |
| N037 | "If chapter one leaves one line in your head: repayment record decides, borrower by borrower, and an N-P-A's interest counts only in cash." |
| N038 | "Prakash's next worry is the loans not yet at ninety days. But first: where does the bank keep the interest an N-P-A has not paid?" |
| N056 | "Sahana tests herself. A three-crore loan is S-M-A two. Does it go to C-R-I-L-C?" |
| N060 | "So the flag goes up at day-end, by exact days; cash credit skips the first flag; and big borrowers are reported to C-R-I-L-C." |
| N061 | "Back in Guntur, the farmer's file is on top. Quickly first: which weekday does the weekly C-R-I-L-C default report go?" |
| N088 | "Three for you before we age the bad loans. A cash credit is under its limit, but ninety days of credits cover only half the interest. Status?" |
| N094 | "Hold these: crops count seasons, cash credit has three tests, limits die unreviewed at one-eighty days, and only full arrears lift a loan back." |
| N095 | "Bad loans also grow older. One from the Guntur files first: how old can a stock statement be before drawing power turns irregular?" |
| N113 | "Two to close the chapter. An N-P-A is fourteen months old, security intact. Which shelf?" |
| N117 | "In short: twelve months sub-standard, then doubtful; a security collapse jumps steps; and the new E-C-L rules wait for April twenty twenty-seven." |
| N019 | "Your branch instinct says a rich guarantor keeps a loan safe. The rule ignores him." |
| N064 | "Count ninety days here and you mark a healthy farmer as a defaulter." |
| N075 | "'Under the limit, so it's fine,' says Sahana. Tests two and three say otherwise." |
| N107 | "The trap is the bottom number. Fifty per cent divides by the last assessed value; ten per cent divides by the loan." |

Then `template_lines.py` must list nothing and `sameness.py --lesson D02` stays clean.

### M9 · Greeting and goodbye: reused / banned wording; "tonight" (Medium)
**Lines:** N001, N124, N126.

**Problem:**
- The goodbye's tail "Rest well, and I'll see you in the next class" is **B01's goodbye word for word**, and "see you
  in the next class" is banned (lesson_spec).
- N124 says "Homework tonight" (the C and D reviews drop "tonight").
- The greeting does not pick up D01b's goodbye "we meet again over loan accounts".

**Fix (checked against greetings.md; no repeat):**
- N001 greeting: "Hello everyone. Loan accounts, as promised, and today the calendar decides which shelf each one sits
  on."
- N126 goodbye: "That is the calendar every loan lives by, from the first missed day to the loss shelf. Count your days
  slowly; provisions are waiting."
- N124: "For homework, sketch the three nodes from memory, and find the S-M-A two date for an instalment due thirtieth
  June."
- Update the header and `greetings.md` (Module D row D02).
- N125 preview: change "how much profit must the bank set aside" to "how much must South Bank set aside as a provision
  on day one?" A provision is a charge, not "profit set aside".

### M10 · Fact sheet: Gemini export defect (Medium)
See "[F] citation check" above for the repair and the six rows to add. Until it is repaired, the claims audit cannot run.

### Low
- **L1 · Book trap cards (D-S1)**: add one trap card in Chapter 1 or 2, built from the book's stale lines:
  - "NPA if a quarter's interest unpaid 90 days from quarter end ✗ (old)";
  - "Out of order checked on balance-sheet date ✗ → every day-end";
  - "Reverse only last year's interest ✗ → entire unrealised past interest (para 128)".
  - Suggested spoken line after N028: "Older books reverse only last year's interest. Today's rule: every rupee booked
    and never received."
- **L2 · Para 13** (loans sanctioned since 31 Dec 2021: the loan agreement shows example SMA / NPA dates; the borrower
  is told at sanction). A one-line card at N045.
- **L3 · Digits in spoken lines**: write "S-M-A zero / one / two" and "D-one / D-two / D-three" in the N-lines (N041–N043,
  N048–N049, N052, N056, N059, N060, N099, N114, N124). Cards keep SMA-0, D1.
- **L4 · Rule card / ECL name**:
  - In the opening card, name it "RBI (Commercial Banks – Asset Classification, Provisioning and Income Recognition)
    Directions, 2026 (ECL; issued 27 Apr 2026, in force 1 Apr 2027: issued, coming)".
  - N111 already fixed in H1. Remove the em dashes in N111 (`say_it_right` strips them, but they read as a list).
- **L5 · Leased assets** (Dec 2025 Q46): card after N028a: "Leased asset turns NPA → finance charge booked but unpaid
  is reversed (para 131); fees / commission too (para 130)".
- **L6 · Balance-sheet-date credits** (paras 47–49): optional card in Chapter 3, "One credit just before 31 March?
  Judge the real record; weak → NPA". Skip if length is tight.
- **L7 · Practice / homework overlap**: practice Q2 (SMA-2 for 30 June → 29 Aug) prints the homework's answer.
  - Change the homework to a 31 May due date: SMA-1 30 Jun, SMA-2 30 Jul, NPA 29 Aug. Check: 31 May + 30 / 60 / 90 =
    30 Jun / 30 Jul / 29 Aug; D03's warm-up answers it.
  - Or change practice Q2's date.
  - Practice also lacks an out-of-order test-three item and a crop NPA-date item: add two (M4, M5).
- **L8 · Header and files**:
  - Header: status c2; length "18–20 min at 140 wpm"; confusion points; the say-it-right list in house style
    (hyphenated); story as M2. Delete "12–15 min".
  - `map_nodes.md`: the out-of-order bullet garbles test (i) into "drawing power exceeded, or outstanding > limit"
    (two of three tests restated as one). Use the three tests verbatim. Fix "Stock statement delinquency" to "stock
    statement older than 3 months".
  - `review_pending.md`: delete at lock.

## Examiner: ten hard IIBF-style questions on D3.1
| # | Question | Can the lesson (c1) answer it? |
|---|---|---|
| 1 | EMI due 31 March unpaid; on which date does the account become NPA? (29 June) | **Yes** (N046–N051) |
| 2 | A CC with limit ₹20 lakh, DP ₹18 lakh, balance ₹19 lakh for 45 days: SMA status? (SMA-1, excess over the lower figure) | **Partly**: no "whichever is lower" (M5) |
| 3 | Sugarcane season 18 months: when does an unpaid crop loan become NPA? | **Partly**: only "standard at 7 months" (M4) |
| 4 | A loan became NPA on 31 Mar 2025: category on 31 Dec 2025? on 30 Apr 2026? | **Partly**: only "14 months → D1" (M4) |
| 5 | A credit card: from when do NPA days count, and when may it be reported to a CIC? | **Yes** (N083–N084) |
| 6 | Significant erosion is reckoned when realisable value < ? of ? (50 % of value assessed by bank / accepted by RBI at last inspection) | **Yes** (N102), but the NPA condition is missing (M3) |
| 7 | Which is NOT a temporary deficiency: (a) DP short on the latest statement (b) temporary excess (c) irregular drawings for 90 continuous days (d) non-renewal on due date? | **Yes** (N079–N081) |
| 8 | A leased asset turns NPA: what happens to the finance charge accrued earlier? | **No** (L5) |
| 9 | A borrower has a TL (NPA) and a CC (regular): he clears the TL arrears only. Upgrade? | **Yes** (N086, N092–N093: all facilities) |
| 10 | Which committee recommended objective IRAC norms? Advances against which securities are exempt? | **Yes** (N015, N022–N023, N036) |

Score: 6 yes, 3 partly, 1 no. After M3–M5 and L5: 10 / 10.

## Teaching-method checklist (§7): items marked No
- #2: retrieval from the previous lesson is not its homework (M1).
- #11: pause blocks use template signposts (M8).
- #18: terms not written / explained as first spoken (H1).
- #23: "drawing power" and "crop season" each get fewer than five uses as questions; M4 and M5 add them.
- #29: goodbye reused (M9).
- #1 (AI-voice statement) is N.A.: the owner removed it (2026-11-21).
- All other items Yes. The chapters run 1.1 / 2.9 / 2.7 / 4.1 / 2.6 / 1.1 min; after the fixes Chapter 3 is about 5.5
  min, which is still under 6.

## Hand-over
- **For the D02 c2 author:**
  - Fix H1 and M1–M10 as worded; do the L-items where length allows, and record any skips.
  - Then run `plain_check.py` (0), `template_lines.py` (empty), `sameness.py --lesson D02` (clean), and
    `voice_lint.py --fresh` (0).
  - Rebuild the voice page, then re-review (c2).
- **For D03:**
  - Its warm-up answers D02's final homework. That is the SMA-2 date (29 August for a 30 June instalment), or the
    31 May variant if L7 is taken: SMA-1 30 Jun / SMA-2 30 Jul / NPA 29 Aug.
  - It picks up D02's preview: the sub-standard provision on day one for Krishna Hardware. Today that is 15 % of the
    outstanding; unsecured exposures carry more; check the D03 fact sheet.
  - Keep South Bank, Divya, Sahana, and the Guntur branch with Prakash if D03 reuses the files.
  - Don't reuse Raghav (C02b) or Arjun (C01b).
  - New greeting, not "Welcome back", picking up D02's goodbye ("provisions are waiting").
  - Book check D-S1: the old Master Circular provisioning figures become traps.
  - Also carry "erosion applies to NPAs": D03's unsecured-exposure definition (IRACP 5(13): ≤ 10 % ab initio) is a
    different test from D02's < 10 % loss jump, and the two get confused. Make that one of D03's confusion points.
