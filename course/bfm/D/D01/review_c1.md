# D01 c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-07):
  - `script_class.md` c1: **117 spoken lines, 1,992 spoken words** (no [warmly] tags counted), **26 holds = 93 s**.
    The longest line is 24 words (N054); 0 lines are over 25. **No digits and no lesson codes in any N-line** ✓.
    No exclamation marks ✓.
  - Other files read:
    - `numericals.md` (no sums, by plan), `practice.md` (10 items + answer table), `map_nodes.md`, `review_pending.md`;
    - `voice_class.md` / `voice_page_class.html`: built from this unreviewed draft, so rebuild them after the fixes;
    - fact sheet `research/bfm/facts/D1.1_D01.md`;
    - plan §D01 (`plans_D.md` line 40);
    - `depth/D.md` D1.1 and its "Add to our plan (D01)" list (five items);
    - `book_check_B-C-D.md` (Module D);
    - book Unit 26 §26.2 in full (via `book_unit.py D1`);
    - `regulatory_updates.md` rows 52, 61, 74, 117–119 and 122;
    - `greetings.md` (all modules);
    - `items_tagged.csv` (D-ALM) and `fullpaper_tagged.csv` (Dec 2025 Q44, Q47, Q53), `importance_map.md`;
    - the neighbours: C09b c3 (N111–N113), C09b `review_c2.md` "Hand-over to D01", C07 c4.3 (N093–N094, IFR, and
      its header on short forms), C02 c3 (N009–N014, call / notice / term money under the 2026 Directions);
    - the D01b draft (header, N001–N010) and the story lines of D02–D07b;
    - CLAUDE.md, `lesson_spec.md` ("Plain words for a non-banker", "Natural, not a template"), `teaching_method.md` §7,
      PLAYBOOK §4a / §5b / §5e.
- **Verdict: ADOPT WITH FIXES** (fix in place; no re-draft). Almost every rule and placement is right against the
  primary text. I read the RBI Financial Statements Directions 2025 (updated 1 Jul 2026) in full: Schedules 1–16, the
  notes, Provisions and Contingencies, DICGC under Insurance, depreciation incl. leasehold and non-banking assets,
  NPI kept out of Schedule 14, PNCPS in Capital, staff loans, rights and licences, overdue deposits, 25 %, and Ind AS
  deferred all hold ✓. The four chapters, the six traps, the P&L drill and the closing map match the plan and all
  five "Add to our plan" items ✓. But:
  - **Plain words (High).** The lesson fails the owner's 2026-12-07 rule. These are spoken with no meaning: N-D-T-L,
    C-R-R, S-L-R, N-P-A, N-P-I, D-I-C-G-C, D-E-A Fund, NABARD, EXIM; refinance, Tier one / Tier two, bills payable,
    inter-office adjustments, accrued interest, standard asset provisions, non-banking assets, contingent liability,
    Bills for Collection, repo, broken-period interest, "above the line", and Expected Credit Loss stages.
    - The header has no 3–5 confusion points, and the biggest confusions get no spoon-feeding (the three homes of
      provisions; accrued interest on both sides; what leaves Schedule seven after fourteen days).
    - `plain_check.py` reports 0 only because the draft writes short forms unhyphenated, so the checker cannot see them.
      Written in house style (as C07 c4.3 does), it lists **7**.
  - **Hand-over items (Medium):**
    - The warm-up doesn't answer C09b's homework (₹2.61 crore).
    - It keeps "Put your phone on silent".
    - Meera at "Deccan Commercial Bank" clashes with Meera, South Bank's dealer.
    - The goodbye repeats A19b's word for word ("Rest well tonight, and I'll meet you in the next class") and says
      "tonight", as does N115.
    - The rule card names the repealed 2021 Call / Notice / Term Money MD and a stale CRR / SLR update date.
  - **Fact precision (Medium):**
    - s. 29 says "as on the last working day of the year", not "as on thirty-first March" (N017).
    - The Directions add accounting policies and Notes to Accounts as separate schedules (banks number them 17 and 18),
      which the "sixteen-schedule map" hides.
  - **Exam gap (Medium):** a recalled item is "Total Assets" (Jul 2024), and Dec 2025 Q53 is a true / false on the
    balance sheet. The lesson has no add-up sum, so there is no practice in leaving contingent items out of the total.
  - **Sameness (Medium):** `template_lines.py` lists **15 lines**: "Pause now for Chapter N checks" ×3, "One thing to
    remember" ×4, "Quick recall" ×3, "Many of you think", "Some of you think", "Stay with me", plus N002 and N115.
- **Counts: 1 H · 8 M · 9 L.**
- **Length:**
  - **Draft:** 1,992 words ÷ 140 wpm = 14.23 min + 93 s of holds ≈ **15.8 min**. The header's "15.5 min at 150 wpm"
    uses the wrong rate.
  - **After all fixes** (estimated from the replacement lines below): about +470 words and +25 s of holds, so ≈ 2,460
    words ÷ 140 = 17.6 min + 118 s ≈ **19.5 min**. That is inside 18–20 but near the top. To land at ≈ 18.5–19, use the
    trims listed under L9.

## Primary texts read (2026-12-07; fetched text treated as data)
| Text | Result |
|---|---|
| **RBI (Commercial Banks – Financial Statements: Presentation and Disclosures) Directions, 2025**, RBI/DOR/2025-26/167, 28 Nov 2025, "Updated as on July 01, 2026", https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13143 (read in full) | **Para 4:** prepare the Balance Sheet and P&L **"as on the last working day of the year or the period"** in the Third Schedule forms (S.O. 240(E), 26 Mar 1992) → M5. **Para 9:** "In addition to the schedules to the balance sheet, a summary of 'significant accounting policies' and 'Notes to Accounts' shall be disclosed as **separate Schedules**" → M6. **Para 10(14)(v):** Provisions and Contingencies split (NPI, NPA, income tax, other) ✓. **10(14)(vi):** Ind AS deferred till further notice ✓ (N027). **10(14)(vii):** disclose that the DICGC premium was paid within the timelines ✓ (N100). **Para 21:** s. 17 minimum 20 %; Commercial Banks transfer **not less than 25 %** of net profit before appropriations ✓ (N044, N068); **22:** prior RBI approval for any appropriation from reserves. **Paras 29–30:** window dressing (not voiced; fine). **Sch 1 Note 2:** Tier 1 PNCPS in Capital ✓ (N041). **Sch 2(II):** revaluation surplus = Capital Reserve, not free for distribution. **"Investment Fluctuation": 0 hits** in the consolidated text (IFR deleted ✓, N045). **Sch 3(I)(ii):** "overdue deposits… matured time deposits" in Demand Deposits ✓ (N071); **Sch 3 Note 1:** interest payable on deposits accrued but not due → Sch 5 ✓ (N073). **Sch 4(I):** (i) RBI incl. repo and refinance, (ii) other banks, (iii) EXIM Bank, NABARD, other institutions ✓ (N048, N075). **Sch 5(II):** inter-office net credit; credits over 5 years go to a Blocked Account ✓; **Sch 5 Note 4:** standard-asset provisions not netted, shown under "Others" ✓ (N077). **Sch 7(I)(ii):** money at call and short notice = **original tenors up to and inclusive of 14 days**, incl. reverse repo ✓ (N053). **Sch 9 Note 4:** interest-bearing staff loans here ✓; **Note 5:** advances to other banks here; **Note 6:** interest accrued but not due → "Interest accrued" in Other Assets (M9); **Note 7 + B(iii):** rights, licences, authorisations = unsecured ✓ (N083); **Note 10:** reverse repo with banks / institutions over 14 days → Sch 9 (M9). **Sch 11(I)** inter-office net debit ✓ (N088); **11(II)** interest accrued but not due on investments and advances (M9); **11(VI)** non-interest-bearing staff loans ✓ (N084). **Sch 12(VI):** unclaimed liabilities transferred to the DEA Fund shown here ✓ (N060: the wording is off, L3). **Bills for collection:** "in the summary version only. No separate schedule is proposed" ✓ (N030). **Sch 13(I)–(IV)** ✓ (N093). **Sch 14(II)–(III):** net profit on sale and on revaluation of investments; **NPI provision not here**, under Provisions and Contingencies ✓ (N094, N104); **14(V):** forex profit ✓. **Sch 15 Note 2:** broken-period interest on G-secs expensed, not capitalised ✓ (N095). **Sch 16(IV):** publicity printing ✓; **(V):** depreciation incl. "leasehold properties, non-banking assets" ✓; **(XI):** "insurance premia paid to DICGC… to the extent not recovered" ✓ (N100). **Provisions and Contingencies:** "bad and doubtful debts, provisions for taxation, provisions for NPI, transfers to contingencies" ✓ (N098, N108) |
| Banking Regulation Act 1949 (RBI-hosted text, as cited by the fact sheet; the RBI Directions para 4 quote above) | **s. 29(1):** at the end of each year, the balance sheet and P&L "as on the last working day of that year" in the Third Schedule forms (M5). **s. 29(2):** signed by the manager or principal officer and at least three directors (all, if three or fewer); a foreign bank's by the manager or agent of its principal office in India ✓ (N023–N024). **s. 29(4):** Central Government, Gazette, ≥ 3 months' notice ✓ (N021). **s. 30(1), (1A):** a company-qualified auditor; prior RBI approval to appoint, re-appoint or remove ✓ (N025). **s. 31:** publish and furnish 3 copies to RBI within 3 months; RBI may extend by ≤ 3 months ✓ (N026). **s. 17(1):** ≥ 20 % to the reserve fund ✓. **s. 9:** non-banking immovable property disposed of within 7 years; RBI may extend by ≤ 5 years ✓ (N059). **s. 26A:** unclaimed 10 years → DEA Fund ✓ |
| **RBI (Call, Notice and Term Money Markets) Directions, 2026** (30 Nov 2026), as verified in C02 c3 (locked) and `regulatory_updates.md` row 122 | The 2021 MD is **repealed**. Tenors are unchanged: call = overnight, notice = 2–14 days inclusive, term = over 14 days up to one year ✓ (N054, N065). **The rule card still names the 2021 MD "updated 8 Jun 2023"** (M4) |
| RBI CRR / SLR Directions 2025 + RBI/2026-27/310 (27 Nov 2026), per `regulatory_updates.md` rows 74, 118–119 | CRR 3 % ✓ (N051 card); SLR 18 % ✓ (N004); daily CRR minimum 90 % from 1 Dec 2026 (not voiced in D01: fine). The card's "updated 9 Oct 2026" predates the 27 Nov amendment (M4) |
| Sixth Amendment (IFR), RBI/2026-27/91, 18 May 2026; C07 c4.3 (locked; its reviewers read RBI/2026-27/83 in full) | IFR discontinued for commercial banks from 18 May 2026; the balance moves below the line ✓ (N045). C07 N093 teaches the same date ✓. The RBI notification page didn't render here, but the consolidated Directions (1 Jul 2026) no longer contain IFR, which confirms it |
| Seventh / Eighth Amendments (27 Apr / 30 Jul 2026), per the fact sheet and `regulatory_updates.md` row 52 | ECL presentation ("Stage 1 and Stage 2" provisions in Sch 5) effective **1 Apr 2027**: issued, coming ✓ (N078) |
| IIBF book Unit 26 §26.2 (depth only, never a source) | Its headings match ours. Points it has that the draft lacks, or that need a line: (1) **interest accrued on investments / advances is an Other Asset** (M9); (2) contingent items listed (claims not acknowledged, partly paid investments, forwards, guarantees, acceptances, bills rediscounted, underwriting, capital contracts) ✓ (N060, enough); (3) Sch 14(IV) profit on sale of land / buildings and (VI) dividends from subsidiaries (practice only, L7); (4) ECGC premium also under Insurance (card, L7). **Stale or loose book lines:** "consolidated balance sheet of SCBs at end-March 2021" (old data: don't use); the book puts furniture / vehicles under "profit on sale of investments" (the RBI text has them in Sch 14(IV)'s explanation; our N094 wording is fine) |
| `items_tagged.csv`, `fullpaper_tagged.csv` | D-ALM balance-sheet items: "Sources & Applications of Funds" (Dec 2023); **"Total Assets" (Jul 2024)**; Dec 2025 Q44 "which is a source of funds", Q53 "which statements are TRUE regarding a bank's balance sheet". Q44 / Q53 are answered ✓; "Total Assets" is not (M7) |
| C09b c3 (locked) N111–N113 + `review_c2.md` "Hand-over to D01" | Homework: a large importer (not an MSE), USD 1.5 m @ ₹87, booked late Dec 2026 → **₹2,61,00,000** (FERR on any size after 3 Dec 2026). Preview: "are customer deposits assets or liabilities?" (= D01 N011–N012 ✓). Goodbye: "…a fresh module is waiting for you." D01 answers none of the homework (M1) |
| D01b draft (header, N001–N010) | Story: **Kaveri Bank, Bengaluru; Divya (branch manager), Arjun (treasury head)**. D04 also uses Kaveri Bank. Warm-up N003–N004 asks about the overdue term deposit, which doesn't answer D01's homework (see the hand-over) |
| `greetings.md` | D01's goodbye "…Rest well tonight, and I will meet you in the next class" = **A19b's goodbye** (and D05 / D07b drafts reuse it). "Hello everyone, welcome to Module D" is close to B01 "Hello and welcome, everyone. Today we open a new module" (acceptable, but the new greeting below also picks up C09b's goodbye) |

## [F] citation check
- **The script's [Fn] are by position** in the fact sheet's Points tables, and they point to the right rows: N015 [F1] s. 29 ·
  N017 [F2] · N021 [F3] · N023 [F4] · N025 [F5] · N026 [F6] · N019 [F7] · N027 [F8] · N028–N029 [F10] · N041 [F11] …
  N060 [F25] · N071 [F26] … N084 [F32] · N093 [F33] … N109 [F38–F39] · N078 [F40].
- **Exception: N006 [F21]** (the three treasury books) cites the Schedule 8 row, which says nothing about treasury books.
  The line goes in M1 anyway.
- **The sheet's own id column is shifted one row down** (the same Gemini defect as in C09b):
  - Each row's last cell carries the *next* row's id. The s. 29 row shows "F2", and the last row of each table shows
    the next table's heading.
  - The Sources table is shifted the same way: its "Read" column holds the next source's short name (FSD25 row ends
    "BRACT"; the TGN row ends "1. Legal Basis…").
  - Repair it as C04 / C04b were repaired: put the ids in the first column, and the short names (FSD25, BRACT, FSD26_5 …)
    against their own rows. Add a row for **para 9 (Schedules for accounting policies and Notes)**, and rows for **Sch 9
    Notes 5, 6, 10 and Sch 11(II)** (M6, M9).
  - Update the CNT21 row to the **2026 Directions**.

## Findings

### H1 · Plain words for a non-banker: terms and short forms unexplained; no confusion points (High)
**Lines:**
- **First use with no meaning:** N003 / N004 (N-D-T-L, "excess C-R-R", "unencumbered"), N012 (NABARD, EXIM, refinance,
  deposit insurance premium), N021 ("Official Gazette"), N023 ("principal officer"), N030 (contingent liabilities,
  Bills for Collection), N041 (Tier one perpetual non-cumulative preference shares), N043 (Statutory / Capital Reserve,
  Share Premium), N048 (Tier two debt), N050 (bills payable, inter-office adjustments, accrued interest, standard asset
  provisions), N051–N052 (C-R-R), N056 (S-L-R spoken as a short form for the first time; repo), N057 (N-P-A), N058
  (non-banking assets), N060 (D-E-A Fund), N078 (Expected Credit Loss, Stage one and two), N095 (broken-period
  interest), N098 (N-P-I, "above the line"), N099 (D-I-C-G-C).
- **Header:** no confusion-points list.

**Problem:**
- `lesson_spec.md` "Plain words for a non-banker" (owner, 2026-12-07) requires two things the first time something is
  spoken:
  - every short form with its full form;
  - every technical term with one plain line;
- and, in the header, **3–5 confusion points**, each spoon-fed: plain picture, steps, one example.
- The draft writes short forms unhyphenated (NDTL, DICGC, NPA), so `plain_check.py` cannot see them and reports
  "0 to fix".
  - Written in house style (hyphenated in the script, as C07 c4.3 does; `say_it_right.py` turns them plain for the
    voice), the checker lists 7: N003 N-D-T-L, N004 C-R-R, N056 S-L-R, N057 N-P-A, N060 D-E-A, N098 N-P-I,
    N099 D-I-C-G-C.
  - NABARD and EXIM are read as words, so the checker skips them, but they still need a full form.

**Fix:**
1. **Write short forms hyphenated in the spoken lines:** N-D-T-L, C-R-R, S-L-R, N-P-A, N-P-I, D-I-C-G-C, D-E-A, E-C-L.
   Leave RBI as it is (it is in "known"). Re-run `plain_check.py` until it lists 0.
2. **Add these confusion points to the header**, and spoon-feed each with the lines below:
   - (a) a deposit is the customer's asset but the bank's liability;
   - (b) the three homes of "provisions";
   - (c) interest accrued: deposits → Sch 5, loans / bonds → Sch 11;
   - (d) over fourteen days it leaves Schedule seven;
   - (e) what is *not* added to the total: contingent liabilities and Bills for Collection (with the M7 sum).
3. **Replacement / added lines** (every line ≤ 25 words; the [F] ids are by position, with the new rows from the [F]
   section):

| Line | Replace with / add |
|---|---|
| N012 | "Others agree deposits are liabilities, yet stumble on refinance: a bigger lender, like NABARD or EXIM Bank, lending the bank money against its loans." |
| N012a (new) | "NABARD is the National Bank for Agriculture and Rural Development; EXIM Bank is the Export-Import Bank of India." · card "Refinance = a loan to the bank, against loans it already gave" |
| N021 | "Only the Central Government, by a formal notice in its official journal, the Gazette, after at least three months' warning." |
| N023 | "For an Indian bank, the chief executive, called the principal officer, and at least three directors, or all directors if three or fewer." |
| N030 | "Below the total sits Schedule twelve, Contingent Liabilities, then Bills for Collection, with no schedule number." |
| N030a (new) | "A contingent liability is a promise that becomes a debt only if something happens, like a guarantee the customer fails to honour." |
| N030b (new) | "Bills for Collection are cheques and bills the bank collects for customers. The money is not the bank's, so it stays outside." |
| N041 | "On the left shelf, Schedule one is Capital: the owners' paid-up money, plus some special preference shares that never mature." · card keeps "Tier 1 PNCPS (perpetual non-cumulative preference shares)" [F11] |
| N043 | "Schedule two is Reserves and Surplus: profits kept back over the years. Statutory Reserve is the share the law makes banks keep." |
| N043a (new) | "Capital Reserve holds gains like a property revaluation, never paid out as dividend; Share Premium is what investors paid above a share's face value." |
| N047 | "Your fixed deposit is your asset, because the bank owes you. For the bank, the same money is a liability: it must pay it back." |
| N047a (new) | "Demand deposits can be withdrawn any day, so they carry the most withdrawal risk." · B: underline "liability" |
| N048 | "Schedule four is Borrowings: from RBI, other banks, NABARD and EXIM Bank, from abroad, and long-term bonds that count as second-layer capital." |
| N050 | "Schedule five is Other Liabilities and Provisions. Bills payable are drafts and pay orders issued but not yet cashed." |
| N050a (new) | "Inter-office adjustments are money in transit between the bank's own branches. Accrued interest is interest depositors have earned but are not yet due." |
| N050b (new) | "Standard asset provisions are a small cushion kept even on good loans. And provision for tax also sits here." |
| N051 | "Now the right shelf, Uses of Funds. Schedule six is cash in hand and balances with RBI." |
| N052 | "That includes C-R-R, the Cash Reserve Ratio: three per cent of N-D-T-L kept with RBI, earning nothing. Balances above it are a ready buffer." |
| N053a, N053b (new; confusion d) | "Past fourteen days, money leaves this schedule. A reverse repo, a short loan against bonds, with a bank for over fourteen days…" / "…is shown under Advances, in Schedule nine." · card "Sch 7 = original tenor ≤ 14 days · reverse repo > 14 days → Sch 9 (FSD25 Sch 9 Note 10)" |
| N056 | "Government Securities dominate Schedule eight because of the eighteen per cent S-L-R, and because they can be pledged in a repo for quick cash." |
| N057 | "Schedule nine is Advances, the loans, shown after deducting provisions for N-P-As, non-performing assets: loans unpaid for over ninety days." |
| N058 | "Schedule ten is Fixed Assets. Schedule eleven is Other Assets, like advance tax, and non-banking assets: property taken over from a defaulting borrower." |
| N060 | "Below sits the dotted shelf, Schedule twelve: guarantees, letters of credit, forward contracts, and deposits handed to the D-E-A Fund." |
| N060a (new) | "That is the Depositor Education and Awareness Fund. Deposits unclaimed for ten years go there, and the bank still owes the customer if they return." |
| N073a (new; confusion c) | "Now the mirror image. Interest the bank has earned on loans or bonds but not yet received is an asset, in Schedule eleven." · card "Accrued, not due: on deposits → Sch 5(III) · on advances / investments → Sch 11(II)" |
| N078 | "One coming change: from one April twenty twenty-seven, new Expected Credit Loss rules rename that line as provisions for loans in Stages one and two." |
| N078a (new) | "Stage one is a healthy loan; stage two shows early stress. Until then, today's name stands." |
| N091a–N091c (new; confusion b, after N091) | "Provisions confuse everyone, so slowly. A provision is money set aside today for a loss that may come." / "Bad-loan provisions are subtracted inside Schedule nine. Standard asset provisions sit as a liability in Schedule five." / "And every year's charge for both goes in the profit account's own line, Provisions and Contingencies." · card: three homes picture "N-P-A prov → netted in Sch 9 · Std asset prov → Sch 5 · yearly charge → P&L 'Provisions & Contingencies'" |
| N094a (new) | "Careful: interest earned on bonds is Schedule thirteen. Profit from selling or revaluing those bonds is Schedule fourteen." |
| N095 | "Schedule fifteen is Interest Expended: on deposits, borrowings and refinance. Even interest paid to a bond's seller for days since its last coupon goes here." · card "Broken-period interest: expensed, not capitalised (Sch 15 Note 2)" |
| N098 | "No. Provisions and Contingencies, for N-P-As, N-P-Is, meaning bonds that stopped paying, and income tax, is its own line, outside Schedule sixteen." |
| N098a (new) | "It is still an expense, deducted before we reach net profit. Transfers to reserves come only after net profit." (replaces the jargon "above the line") |
| N099 | "Now five quick ones. Say the schedule aloud. One: the premium paid to D-I-C-G-C, the Deposit Insurance and Credit Guarantee Corporation." |
| N100 | "Schedule sixteen, under Insurance. From April twenty twenty-six, the annual report must also say the premium was paid on time." |

### M1 · Warm-up: answer C09b's homework; drop the phone line and the three-books recall (Medium)
**Lines:** N002, N003–N006.

**Problem:**
- Each lesson's warm-up answers the previous homework (lesson_spec "Close"; C09b `review_c2.md` hand-over). The C09b
  homework is the FERR sum; D01 skips it.
- N002 "Put your phone on silent" is a room cue banned in the C reviews, and `template_lines.py` flags it.
- N005–N006 "three books in an integrated treasury… money market, securities and forex" is not a framework any C lesson
  taught, and its [F21] doesn't support it.
- N003–N004 say "N-D-T-L" with no meaning and "bullion" (the SLR asset is gold).

**Source:** A.P. (DIR Series) Circular No. 30, RBI/2026-27/320, 3 Dec 2026,
https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13773&Mode=0 (FERR applies to users' current-account hedges buying
FC "irrespective of the notional amount" for contracts after 3 Dec 2026; MSEs exempt), as locked in C09b c3.

**Fix:** delete N002, N005 and N006. Then:

| Line | Text |
|---|---|
| N001 | "[warmly] Hello everyone, and welcome to Module D. The fresh module I promised is here, and we begin with a bank's own accounts." (new greeting, see M3) |
| N002 | "First, last class's homework. A large importer, not a small firm, buys one and a half million dollars at eighty-seven, booked late December. Reserve?" · H: 5 s |
| N002a | "Yes: two crore sixty-one lakh rupees, twenty per cent of the rupee value. After third December, size no longer matters; only micro and small firms escape." · card `N: "1500000 × 87 = 130500000 × 20 % = 26100000 → ₹2,61,00,000 · check 1500000 × 20 % = 300000 × 87 = 26100000 ✓ · booked after 3 Dec 2026, not MSE → FERR any size"` |
| N003 | "One more from the treasury module. What is the Statutory Liquidity Ratio, S-L-R, today?" · H: 3 s |
| N004 | "Eighteen per cent of N-D-T-L, net demand and time liabilities: mainly the deposits a bank owes the public." · N: "SLR = 18 % of NDTL ✓" |
| N004a | "It is kept in cash, gold, or Government Securities not pledged anywhere. Hold that; it explains Schedule eight later." · N: "cash · gold · unencumbered approved securities" [F21] |

### M2 · Story: Meera at "Deccan Commercial Bank" clashes with Meera at South Bank (Medium)
**Lines:** header "Story", N009, N010, N039; also every "Meera" reference.

**Problem:**
- Meera is South Bank's treasury dealer in C04b–C09b, the lesson just before this one.
- A "Branch Manager Meera at Deccan Commercial Bank" one video later confuses the learner. D05, D06 and D07b drafts
  reuse Meera too (their reviews will handle that).
- Module D already has its own bank: **Kaveri Bank, Bengaluru** (D01b: Divya, branch manager; Arjun, treasury head;
  D04 also uses Kaveri Bank).

**Fix:** move D01 to Kaveri Bank and let Divya start here, so D01b continues her story. Add a non-banker new officer
who stands in for the learner, which also serves H1.
- Header: "Story: Kaveri Bank, Bengaluru (illustrative). Divya, branch manager, opens the annual report after closing;
  her new officer Sahana, who joined from an engineering job, asks where the money comes from and goes. All names and
  figures illustrative."
- N009 · "Picture Divya, a branch manager at Kaveri Bank in Bengaluru. After closing, she opens the bank's annual report
  on her phone."
- N010 · "Her new officer, Sahana, has never worked in a bank before."
- N010a · "Divya asks her two plain questions: where does the bank's money come from, and where does it go?"
- N039 · "Now let us answer Divya's question by loading our two shelves: Sources on the left, Uses on the right."
- In D01b, N007 then becomes "Divya again…" (see the hand-over).

### M3 · Goodbye repeats A19b's goodbye and says "tonight"; N115 says "tonight" (Medium)
**Lines:** N117 and the header "Greeting / goodbye"; N115; `greetings.md` (D01 row).

**Problem:**
- N117 "Rest well tonight, and I will meet you in the next class" is A19b's goodbye word for word. The rule is a
  different greeting and goodbye in every video.
- "See you in the next class" is a measured template phrase (lesson_spec, 46 % of lessons).
- "Tonight" is a time cue (C09b hand-over).
- N115 "Homework tonight".

**Fix:**
- N117 · "[warmly] That is a bank's balance sheet and profit account, shelf by shelf. Keep your sketch close; Divya has a
  harder question waiting."
- N115 · "For homework, draw the schedule map from memory. Mark three items: NABARD refinance, standard asset provisions,
  and the income tax provision."
- Update the D01 row in `greetings.md` (Module D section) with the new greeting (M1) and goodbye. "Shelf by shelf",
  "fresh module I promised" and "harder question waiting" appear nowhere else in the register.

### M4 · Rule-version card: repealed money-market MD, stale CRR / SLR date (Medium)
**Line:** header "Rule version" (N001 card 0).

**Problem:**
- The card names "RBI Call, Notice and Term Money Markets Directions 2021 (updated 8 Jun 2023)". That MD was repealed by
  the **RBI (Call, Notice and Term Money Markets) Directions, 2026** of 30 Nov 2026 (`regulatory_updates.md` row 122;
  C02 c3 card).
- The CRR / SLR Directions are cited as "updated 9 Oct 2026", but RBI/2026-27/310 (27 Nov 2026) amended them since.
- The card is also far too long for a phone (C07 c4.1 moved circular numbers off screen).

**Fix (on-screen card):** "BR Act 1949 ss. 9, 17, 26A, 29–31 & Third Schedule · RBI Financial Statements Directions 2025
(updated 1 Jul 2026; IFR deleted 18 May 2026; ECL presentation from 1 Apr 2027: issued, coming) · RBI Call, Notice &
Term Money Directions 2026 (30 Nov 2026) · CRR & SLR Directions 2025 (as amended 27 Nov 2026) · as at 31 Dec 2026".
Keep the IRACP and Investment Portfolio citations in the fact sheet only.

### M5 · s. 29: "as on the last working day", not "as on thirty-first March" (Medium)
**Lines:** N017 (and the map_nodes "as on 31 March").

**Problem:** the statute and the RBI Directions (para 4) say the statements are prepared "as on the last working day of
the year". 31 March is the year-end the Central Government fixed (S.O. 86(E), 1992). The exact phrase is a likely
true / false option.

**Source:** FSD25 para 4, https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13143; BR Act s. 29(1).

**Fix:**
- N017 · "Both are drawn up for the year ending thirty-first March, as on its last working day, in the Third Schedule
  forms."
- Card: "Year ends 31 March · prepared as on the last working day · Third Schedule".

### M6 · Schedules 17 and 18 (accounting policies, Notes to Accounts) are missing (Medium)
**Lines:** N028, N036, N113, N115, and the card "full one-screen map of Schedules 1–16".

**Problem:** the Directions (para 9) require "a summary of significant accounting policies and Notes to Accounts…
as separate Schedules". Every bank's annual report numbers them 17 and 18. Saying "all sixteen schedules by law" lets
a learner fail an "how many schedules / what is Schedule 17" item. The task brief also asks for 1–18.

**Fix:**
- Add N031a · "Then banks attach two more schedules: significant accounting policies, and notes to accounts. Most
  annual reports number them seventeen and eighteen."
  - Card: "FSD25 para 9: accounting policies + Notes to Accounts = separate schedules (usually Sch 17, Sch 18)".
- N036 (see M8) · "…Form A, Form B and their sixteen schedules, plus the two schedules of policies and notes."
- Map card: "Sch 1–16 + 17 / 18".

### M7 · No "add up the balance sheet" practice, though "Total Assets" was asked (Medium)
**Lines:** after N066 (end of chapter 2); `numericals.md`; `practice.md`.

**Problem:**
- The recalled list has **"Total Assets" (Jul 2024)**, and Dec 2025 Q53 asks for TRUE statements about the balance
  sheet.
- The plan says "no numericals", but one illustrative add-up does two things: it fixes "both shelves equal", and it
  drills the trap of adding contingent items or Bills for Collection.
- It costs ≈ 45 s.

**Fix:** four new lines, with numbers in words.

| Line | Text |
|---|---|
| N066a | "Sahana adds up Kaveri Bank's left shelf, in crore rupees: capital five hundred, reserves fifteen hundred, deposits forty thousand." |
| N066b | "Borrowings three thousand, other liabilities one thousand. Guarantees outstanding: nine thousand. What is the balance-sheet total?" · H: 8 s |
| N066c | "Forty-six thousand crore. The guarantees sit on the dotted shelf, below the total, so they are never added." |
| N066d | "Check the right shelf: cash and RBI two thousand, banks fifteen hundred, investments twelve thousand, advances twenty-eight thousand, fixed eight hundred, other seventeen hundred." · H: 3 s · N: "Same 46,000 ✓" |

- Card keys: `500 + 1500 + 40000 + 3000 + 1000 = 46000` ✓; trap `46000 + 9000 = 55000 ✗`; check
  `2000 + 1500 + 12000 + 28000 + 800 + 1700 = 46000` ✓.
- Put the sum, solved two ways, in `numericals.md`, and add a practice item with a Bills-for-Collection distractor.

### M8 · Sameness: 15 template lines (Medium)
**Lines** (`python3 tools/voice/template_lines.py`): N002, N008, N011, N032, N036, N037, N062, N066, N067, N070, N085,
N089, N090, N109, N115. `sameness.py --lesson D01` reports nothing across lessons, but the per-script gate fails.

**Problem:** lesson_spec "Natural, not a template": say the move, don't name it.

**Fix** (N002 and N115 are in M1 / M3):

| Line | Text |
|---|---|
| N008 | "By the end, no balance-sheet item will fool you: you will know its schedule and why it sits there." |
| N011 | "Plenty of officers call deposits assets. The branch celebrates every new fixed deposit, so it feels like something we own." |
| N032 | "Before Divya moves on, two for you. Which schedule holds Contingent Liabilities, and what number does Bills for Collection carry?" |
| N036 | "So the law, not the bank, fixes the layout: Form A, Form B, their sixteen schedules, plus policies and notes." |
| N037 | "Sahana's first doubt, and yours: does Form A split current and non-current assets?" |
| N062 | "Sahana tries two on her own. Which asset earns nothing on the money RBI requires, and which earns the most?" |
| N066 | "Each shelf is a trade-off: on the left, cost and stability; on the right, liquidity, yield and risk." |
| N067 | "Before the traps, one number from the reserves shelf: what share of net profit must go to Statutory Reserve?" |
| N070 | "The tempting answer is Schedule five, Other Liabilities. It is wrong." |
| N085 | "Your turn before we open the profit account. Where do an overdue fixed deposit and NABARD refinance go?" |
| N089 | "The rule behind all six: place an item by what it legally is, not by what the branch calls it." |
| N090 | "Divya turns to the profit account. But first: where did standard asset provisions sit on Form A?" |
| N109 | "If the profit account leaves you one line: provisions stand outside operating expenses, deducted on their own before net profit." |

### M9 · Three placements the exam can ask, not taught (Medium; partly folded into H1)
**Lines:** after N053, N073 and N030.

**Problem:**
- (a) Interest accrued but not due **on advances / investments → Sch 11(II)**. Only the deposit side is taught.
- (b) Reverse repo with banks over 14 days → Sch 9 (Note 10). Sch 9 Note 5 puts advances to other banks in Sch 9 too.
  The learner otherwise assumes all inter-bank placements are Sch 7.
- (c) What Bills for Collection *is*, and that it is neither a contingent liability nor added to the total.

**Source:** FSD25 Sch 9 Notes 5, 6, 10; Sch 11(II); "Bills for collection… summary version only."

**Fix:** use lines N053a–N053b, N073a and N030a–N030b in H1. Keep the term-money statement general ("past fourteen
days, money leaves this schedule"). The text names only the reverse repo, so don't voice a placement for term-money
lending.

### L1 · N004 "bullion" → "gold" (Low): folded into M1.

### L2 · N006 [F21] doesn't support the three-books claim (Low): the line is deleted in M1.

### L3 · N060 "DEA Fund claims" is the wrong idea (Low)
Sch 12(VI) shows "unclaimed liabilities (where the amount due has been transferred to the DEA Fund)". It is the bank's
continuing liability for transferred deposits, not "claims". The fix is in H1 (N060, N060a).

### L4 · N007 overclaims (Low)
"appear regularly in recent exam cycles": the importance map rates D1 components "few".

N007 · "Balance-sheet items do turn up in the exam, usually as 'which is a source of funds' or 'where does this go'."

### L5 · N113 "the twelve Balance Sheet components" (Low)
Eleven schedules sit on the balance sheet, and the twelfth is below the total.

N113 · "First, Form A and Form B under Section twenty-nine; second, the twelve balance-sheet schedules; third, the
profit-account heads."

### L6 · Header (Low)
- **"Say it right":** it lists hyphenated pronunciations ("R-B-I", "C-R-R", "D-I-C-G-C"). Under the 2026-12-07 rule,
  `say_it_right.py` writes acronyms plain for the voice. Keep only the word readings:
  - NABARD as "na-BARD";
  - EXIM as "EK-sim" (check `keep_spelled` / the say_it_right table so it isn't spelled out);
  - "P and L" for P&L;
  - "Ind AS" as "Ind A-S" only if the table lacks it.
- **Header lines to update:**
  - "Length": 140 wpm; holds ≈ 118 s.
  - "Status": c2.
  - Confusion points: add them (H1).
  - "Not in this video": add "Schedules 17 / 18 contents (Notes items are tested elsewhere)".
- Delete `review_pending.md` at lock.

### L7 · `practice.md` (Low)
- The answer table is broken. Its tab-indented cells render as loose lines: use a markdown table, as in the C lessons.
- Q10: name "Call, Notice and Term Money Markets Directions, **2026**".
- Add three items:
  - (i) the M7 total-assets sum with a contingent / Bills-for-Collection distractor (answer 46,000);
  - (ii) interest accrued but not due on advances → Sch 11;
  - (iii) profit on sale of a branch building → Sch 14(IV); ECGC premium not recovered → Sch 16(XI).

### L8 · `map_nodes.md` / `numericals.md` (Low)
- **map_nodes:** "as on 31 March" → "as on the last working day (year ends 31 March)". Add the "Sch 17 / 18" note, the
  three homes of provisions, accrued interest on both sides, and the 46,000 add-up.
- **numericals.md:** add the M7 sum with keys, solved two ways.

### L9 · Length trims to stay ≤ ≈ 19 min (Low)
- Merge N039–N040 (one line).
- Merge N049 into N048 (cut "so heavy reliance raises funding risk", or keep it as a card).
- Cut N013 to "Hold that thought; first the legal frame."
- Cut N114, since the "You can now" card carries it.
- Shorten N028 to "Here is the whole map on one screen; copy it down."

Together these save ≈ 70 words ≈ 30 s.

## Teaching-method check (`teaching_method.md` §7, summary)
- **Present ✓:**
  - recall at each chapter start;
  - a pause check with two questions per chapter;
  - the wrong belief named and broken (N011 / N070 / N079 / N097);
  - a mixed check;
  - the closing map filled from memory first;
  - homework and a preview that leads into D01b;
  - one stable picture (two shelves + dotted shelf);
  - the misconception from the plan.
- **Weak:**
  - board marks on the spoken word are few: only N029 (box) and N047 (underline). Add a circle on "outside" (N098), a
    strike through "Sch 5" (N070), and a box round "46,000" (N066c);
  - no light line anywhere (allowed: "at most one");
  - the JAIIB refresher (N018) is one line. Fine, because the prerequisite is light.

## The examiner's 10 questions (D1.1)
| # | Question (IIBF style) | Answered? |
|---|---|---|
| 1 | Under s. 29 of the BR Act, a bank's balance sheet and P&L are prepared as on: (a) 31 March (b) the last working day of the year (c) 1 April (d) the AGM date | **Partly**: N017 says "thirty-first March" (M5 fixes it) |
| 2 | Which is a source of funds for a bank: investments / advances / borrowings / fixed assets? | **Yes** (N029, N048) |
| 3 | A term deposit matured and unpaid is shown under: Sch 5 / Sch 3 term / Sch 3 demand / Sch 12 | **Yes** (N069–N071) |
| 4 | Deposit insurance premium paid to DICGC is debited to: interest expended / operating expenses (insurance) / provisions / other income | **Yes** (N099–N100) |
| 5 | Provision for depreciation in value of investments (NPI) and profit on revaluation of investments go to? | **Yes** (N103–N104, N098) |
| 6 | Interest accrued but not due on advances appears in: Sch 9 / Sch 11 / Sch 5 / Sch 13 | **No**: only the deposit side is taught (M9 / H1 N073a) |
| 7 | A reverse repo with another bank for 30 days is shown under: Sch 7 / Sch 8 / Sch 9 / Sch 4 | **No** (M9 / H1 N053a–b) |
| 8 | Which of these is NOT a contingent liability: guarantees / outstanding forward contracts / bills for collection / claims not acknowledged as debts? | **Partly**: N030 places Bills for Collection with no schedule number but never says what it is (H1 N030b) |
| 9 | From a list of balance-sheet items incl. ₹9,000 crore of guarantees, find total assets | **No** (M7) |
| 10 | Prior approval of RBI is required to appoint or remove a bank's statutory auditor under: s. 29 / s. 30 / s. 31 / s. 35 | **Yes** (N025) |

Also checked and answered:
- who signs (N023);
- minimum transfer to Statutory Reserve, 25 % vs 20 % (N044);
- IFR status in 2026 (N045);
- debentures held → Sch 8 (N080);
- rights / licences → unsecured (N083);
- provisions not in operating expenses (N097–N098);
- call / notice / term tenors (N054);
- non-banking assets 7 + 5 years (N059).

**After the fixes, all 10 are answerable.**

## Beginner (non-banker) walk-through
Sahana's view, after the fixes:
- deposits are your asset but the bank's debt;
- shelves, with every term glossed once;
- an add-up that leaves guarantees out;
- six traps;
- a profit account where provisions have their own line;
- one picture for the three homes of provisions.

The draft as written loses a non-banker at:
- N003 (N-D-T-L);
- N041 (perpetual non-cumulative);
- N050 (four undefined items in one line);
- N078 (ECL stages);
- N095 (broken-period interest);
- N098 ("above the line").

H1 fixes each of these.

## Checks run
- `python3 tools/voice/plain_check.py course/bfm/D/D01/script_class.md`: **0 to fix, but vacuous**: the checker only sees
  hyphenated short forms. On a copy with the house-style hyphens it lists **7** (H1).
- `python3 tools/voice/sameness.py --lesson D01`: "41 lessons; 0 phrases in at least 25 % of them".
- `python3 tools/voice/template_lines.py …`: **15 lines** (M8).
- Words per line: max 24, 0 over 25 ✓. Spoken digits: 0 ✓. Lesson codes: 0 ✓ (the "You can now (D1.1)" code is on a
  card only, fine).
- Re-run all three, plus `voice_lint.py --fresh` after the rebuild, before the lock.

## Hand-over to D01b (note for D01b's review; not a D01 fix)
- **D01 closes with:**
  - homework: "draw the schedule map from memory; mark NABARD refinance, standard asset provisions, and the income tax
    provision";
  - preview: "if deposits are short-term and loans are long-term, how does a bank manage that mismatch?";
  - goodbye (new): "…Keep your sketch close; Divya has a harder question waiting."
- **D01b's warm-up must change:**
  - N002: drop "Put your phone on silent".
  - N003–N004: the overdue-deposit recall doesn't answer the homework. Replace it with "Homework first: where did NABARD
    refinance, standard asset provisions and the income tax provision go?" (H 4 s), then "Schedule four Borrowings;
    Schedule five Other Liabilities; and the profit account's separate Provisions and Contingencies line."
  - N004–N005 (the LCR "one hundred per cent" recall) can stay if Module B taught it; check the wording "from our earlier
    liquidity classes".
- **Story:** D01b N007 introduces Divya as new ("Picture Divya, a branch manager at Kaveri Bank"). After D01 it should
  continue: "Divya again. Market rates drop one full percentage point…". Arjun stays as D01b's treasury head. Sahana
  (D01's new officer) can ask the beginner questions.
- **Picture:** D01b's greeting ("Last time we mapped the balance sheet shelves") fits D01's picture ✓. Its preview
  answer (the ALM hub) should pick up D01's mismatch question.
- **Goodbye:** D01b's "Sketch the hub… once tonight, and I'll see you next class" carries "tonight" and the "see you
  next class" template: fix at its review.
- **Header:** D01b has the same issues as D01: the "Say it right" hyphen list and "12–15 min" in its status line. It
  also needs the plain-words pass and `template_lines.py` at its review.
