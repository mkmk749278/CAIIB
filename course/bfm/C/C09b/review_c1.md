# C09b c1 · independent review (Claude, fresh context) of the Gemini draft

- **Reviewed** (2026-12-07):
  - `script_class.md` c1: 113 spoken lines, **1,866 spoken words** without the [warmly] tags. **≈ 2,170 words when read
    aloud**, with every letter string spelled (R-B-I = 3, O-T-C = 3, U-S-D = 3, A-Ds = 2, C-R-R / H-Q-L-A / C-I-M-S …)
    and every digit string said in words (years, "3000000 × 86 =", "₹5.16 crore").
  - **Digits spoken in 40 N-lines** (years such as "1958", "2026", "2008"; keys "3000000 × 86 =", "600000 × 86",
    "4000000 × 85.5"; "₹5.16 crore", "₹6.84 crore", "× 20 % =").
  - **Unspelled initialisms in 50 lines** (RBI, OTC, ADs, SPDs, NBFCs, AIFIs, AIFs, CDS, TRS, USD, INR, FX, IRD, LEI,
    UTI, FERR, PV01, CRR, HQLA, CIMS, PM, NSE, IBA, IRFs, CCIL).
  - **8 lines over 25 words read aloud:** N016 (28), N053 (30), N064 (26), N071 (26), N083 (26), N084 (35), N093 (30),
    N109 (27).
  - **Lesson code spoken:** N110 "every sub-topic C6.5 question".
  - Other files read:
    - `numericals.md` (warm-up + 3 sums + homework), `practice.md` (8 items), `map_nodes.md`, `review_pending.md`;
    - `voice_class.md` / `voice_page_class.html`: built from this unreviewed draft, so rebuild them after the fixes;
    - fact sheet `research/bfm/facts/C6.5_C09b.md`;
    - plan §C09b (`plans_C.md` line 511);
    - `depth/C.md` C6.5 (line 624) and the "Add to our plan" table (line 754);
    - `book_check_B-C-D.md` (Module C);
    - `iibf_book.md`, plus book Unit 24 §24.5 in full (via `book_unit.py C6`);
    - `regulatory_updates.md` rows 81, 92–94, 117–124;
    - `greetings.md` (all modules);
    - the locked neighbours: C09 c3 (N110–N114, `review_c1.md` L9, `review_c2.md` "Hand-over to C09b"), C08 c3
      (N021–N032, N051–N052, N063, N075–N079), C08b c3 (N032–N036) and A06 c4 (N043–N050);
    - the D01 draft (header, N001–N014);
    - CLAUDE.md, PLAYBOOK §5b / §5e, `lesson_spec.md`, `teaching_method.md` §7;
    - `importance_map.md` and `fullpaper_tagged.csv` (Dec 2025 C-DERIV rows).
- **Verdict: REWORK** (fix in place; the skeleton stays). The plan's skeleton is here: five tabs, Mr. Ramesh's
  cancelled forward answered in chapter three, the ISDA trap with the analogy's limit, a FERR sum solved two ways, and
  three pause checks plus a mixed check. Most of the rules are right, and every [Fn] points to the right row by
  position. But:
  - **FERR's USD 2 m threshold is stale (High).** RBI removed it for contracts after **3 Dec 2026** (A.P. (DIR)
    Circular No. 30, RBI/2026-27/320). FERR now applies to every user's import-side current-account hedge, whatever
    its size, except for micro and small enterprises. Six spoken lines, the plan, practice Q6–Q7, `numericals.md`, the
    map and fact-sheet rows F30–F33 teach the old line as current. This is exactly the rule the plan names as this
    lesson's numerical. The 3 Dec change also sits inside the RMIBD update that every C lesson's rule card now cites.
  - **Warm-up:**
    - It doesn't answer C09's homework (₹1,200 net loss). It answers a made-up call sum instead.
    - The greeting repeats C09's goodbye ("open the rulebook behind") and says "Tonight".
    - "Put your phone on silent" is a physical-room cue.
    - The goodbye uses A16b's "Rest your eyes".
  - **Story:** a generic "Chennai branch desk" instead of South Bank (Meera, Farhan).
  - **Rule card:** stale (RMIBD "updated 1 Oct 2026") and missing A.P. (DIR) 30.
  - **Re-teaching:**
    - It re-teaches what C08 / C09 already taught: the market-maker definition and lists, the user classes in full,
      the USD 5 m limit in three lines, leveraged derivatives, and the futures / IRF dates.
    - It contradicts C08 on the cash-settled IRF: "December 2013" here, "two thousand fourteen" in C08.
  - **Missing:**
    - The CCIL trade repository (book §24.5; RIRD 5.7).
    - The "developments in Indian markets" timeline that the syllabus title asks for (1999 swaps, 2003 options, 2017
      rate options, 2020 NDF access through IBUs).
  - **The usual Gemini set:**
    - The fact sheet's id columns are shifted.
    - Numbers are spoken as digits, initialisms aren't spelled, and eight lines run over 25 words.
    - Read aloud, the lesson runs ≈ 16.6 min.

  Everything is fixable line by line with the replacements below (about two-thirds of the lines change), so no
  re-draft is needed. The re-review must check the H1 lines against A.P. (DIR) 30. **After the fixes: ≈ 14.1 min
  written, ≈ 14.7 read aloud.**
- **Counts: 1 H · 6 M · 8 L.**
- **Length (draft):** 113 spoken lines, **1,866 words** ÷ 140 wpm = 13.33 min, plus **66 s of holds** (17 holds: N004 3,
  N006 3, N013 3, N023 3, N035 3, N037 4, N040 3, N057 3, N059 3, N062 3, N092 15, N095 3, N097 3, N101 4, N103 3, N105
  3, N107 4 = 66 s) ≈ **14.43 min**.
  - Read aloud: ≈ 2,170 words ≈ **16.6 min**, over the 12–15 window. The header's "≈ 14.5 min at 150 wpm" uses the
    wrong rate and counts digits and initialisms as one word each.
  - **After all fixes** (applied mechanically to a copy and counted): **109 lines, 1,801 words ÷ 140 = 12.86 min + 74 s
    holds = 14.10 min; read aloud ≈ 1,890 → ≈ 14.73 min**. 0 lines over 25 read aloud. No digits and no lesson codes
    in any N-line.

## Primary texts read (2026-12-07; fetched text treated as data)
| Text | Result |
|---|---|
| RBI MD – Risk Management and Inter-Bank Dealings, **"Updated as on December 03, 2026"**, https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=10485 | **2.1(ii):** non-retail = AIFIs, NBFCs, insurers, pension funds, MFs / AIFs, residents with net worth ≥ ₹500 cr or turnover ≥ ₹1,000 cr, non-individual non-residents. **2.1(iv)–(v):** opt to retail freely; opt up on request if the AD is satisfied on risk management ✓ (N024). **2.2(ii)–(iii):** retail plain vanilla; non-retail adds covered options and others, **excluding leveraged derivatives** ✓ (N026). **2.2(vi)–(vii):** INR NDDCs only through AD Cat-I banks with an IBU or SPDs (AD Cat-III); resident NDDCs cash-settled in INR. **2.4(i) proviso:** **USD 5 m** without establishing the underlying ✓. **2.4(ii):** no rebooking of a cancelled INR derivative; rollover on maturity allowed ✓. **2.4(v):** mid-market mark / bid-ask to retail users before the deal and in the confirmation ✓ (N025). **2.4(vii)(a):** related-party bar with the two exceptions ✓. **1(i)(31), (36):** novation = an AD replaced by another AD; remaining party = user, AD or CCP. **Sec III para 7:** prior consent, MTM upfront, tripartite agreement. **Part E B(vi):** novations reported to CCIL-TR. **Sec III para 8 (FERR):** 20 % of the INR notional; own A/L hedges and users' current-account hedges where the user buys FC; **proviso: no FERR on contracts with a Micro or Small Enterprise; FERR on contracts undertaken on or before 3 Dec 2026 continues till they end; a rollover after that date = a fresh contract**; capital-account-origin flows excluded; largest single option notional for structures; no interest; over and above other reserves; none on contracts with RBI. **Part E(A)(xiv):** daily CIMS report by 5 PM. **No USD 2 m threshold appears anywhere in para 8 now** (H1) |
| **A.P. (DIR Series) Circular No. 30, RBI/2026-27/320, 3 Dec 2026**, "Risk Management and Inter-Bank Dealings – FERR – Amendment", https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13773&Mode=0 | ADs reported "operational difficulties" with the USD 2 m transaction threshold. So for contracts undertaken after 3 Dec 2026: **no FERR on contracts with Micro and Small Enterprises (MSMED Act 2006)**; for other users FERR applies to current-account hedges where the user buys FC **"irrespective of the notional amount of the contract"**. Older contracts keep Circular 26's FERR till they end; a rollover after that date is a fresh contract. **Not in the fact sheet, the plan or `regulatory_updates.md`** (H1) |
| A.P. (DIR) 25, RBI/2026-27/291, 10 Oct 2026, https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13737&Mode=0 | 2(a): no rebooking of an INR FX derivative "cancelled with any of the Authorised Dealers", deliverable or not; 2(b): rollover on maturity allowed; 2(c): **USD 100 m → USD 5 m** for contracted-exposure hedging across all ADs, and separately for ETCD across all INR pairs and exchanges ("the threshold for each of the above facilities"); 2(d): user undertaking that the exposure isn't hedged with another AD (details of amounts booked elsewhere); 3: documents kept ≥ 2 years ✓ (N065–N070; consistent with A06 c4 N043–N047 and C08 N051–N052) |
| A.P. (DIR) 26, RBI/2026-27/292, 10 Oct 2026, https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13738&Mode=0 | FERR 20 % of the INR notional in cash with RBI, daily, till termination; users; notional **exceeding** USD 2 m; current-account hedges where the user buys FC; splitting is a violation; CIMS daily; contracts after issue. **Partly modified by A.P. (DIR) 30** (above) |
| A.P. (DIR) 27, RBI/2026-27/293, 12 Oct 2026, https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13739&Mode=0 | INR NDDCs to a non-resident user **only for hedging** ✓ (N072); FERR 20 % on an AD's INR derivatives hedging its own assets and liabilities where the AD buys FC ✓ (N083) |
| RBI FAQs on FERR (15 Oct 2026), https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=3960 | No interest; same current account as CRR, over and above s. 42(1); not HQLA; CIMS report for day T by 5 PM next working day; users selling FC excluded; ECB interest / coupon / dividend hedges excluded for users; market-making and proprietary positions not covered; full notional, not the excess; from T+1 to a day after termination; pro rata on part cancellation; rollovers = fresh contracts ✓ (N084–N085, N090, F33). **The FAQ's USD 2 m answers are superseded by A.P. (DIR) 30 for new contracts** |
| RBI MD – Market-makers in OTC Derivatives Directions 2021, "Updated as on February 21, 2025", https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12163 | 2.1(xviii) market-maker = provides prices to users and other market-makers ✓; 3.1–3.2, 4.3.2–4.3.3 Board policy, CCO + CRO sign-off ✓; 5.1.3(i) suitability + escalation at both ends ✓ (N033); 5.1.3(ii) appropriateness (knowledge, financial ability, risk framework) ✓; **5.1.3 exemption: plain-vanilla FX forwards and European FX call / put options, deliverable or not, up to 13 months** ✓ (N032); 6.6 legal risk via standard documentation such as the ISDA Master Agreement ✓ (N042); 7.2 front and back office functionally and physically separate ✓; 9.1 records ≥ 2 years ✓. It doesn't mention s. 45V (it cites 45U / 45W): F1's source is the RBI Act itself |
| RBI MD – Rupee IRD Directions 2025, "Updated as on September 22, 2026" (eff. 1 Mar 2026), https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13214&Mode=0 | 5.1(i) market-makers: Scheduled Banks, SPDs, NBFC-UL, EXIM / NABARD / NHB / SIDBI / NaBFID ✓ (as C08 N023, C08b N035); 5.2(ii) user thresholds ✓; 4.4 FPI IRF ₹5,000 cr ✓; 5.6(iv) novation (consent, MTM upfront, tripartite, fees outside) ✓; **5.7(a) OTC IRD reported to CCIL-TR within 30 minutes**: not voiced in the draft (M4) |
| RBI MD – Credit Derivatives Directions 2026 (25 Jun 2026; updated 22 Sep 2026), https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13552&Mode=0 | 4.1 CDS and TRS; 4.4(ii)–(iv) money-market debt, rated corporate bonds, unrated infra-SPV bonds (no ABS / MBS / structured / convertible); **4.3.1(vi), 4.3.2(iv): no CDS / TRS to an individual** ✓; resident retail non-individuals hedging only; 4.5.1(i) no related-party reference entity ✓; 4.3.1(iii)–(iv) insurers / PFs / MFs / AIFs sell protection only with their regulator's approval ✓. N028's "linked to credit risk classes" has no basis (M6) |
| RBI MD – Unique Identifiers in Financial Markets Directions 2026 (27 Mar 2026), https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13343 | LEI 20 characters, OTC deals of non-individuals in G-secs, money market, FX and 45U derivatives (non-derivative FX ≥ USD 1 m) ✓; **UTI ≤ 52 characters, effective 1 Jan 2027**, waterfall CCP → ETP → agreed → CCIL-TR; novation needs a new UTI ✓ (N075–N076, N105–N106) |
| Novation circular RBI/2026-27/263, FMRD.DIRD.No.04/14.03.066/2026-27, 22 Sep 2026, https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13706&Mode=0 | Inserts novation directions into RMIBD, the Rupee IRD Directions 2025, the G-sec Forward Directions 2025 and the Credit Derivatives Directions 2026 ✓ (N078). The mechanics sit in the directions themselves (RMIBD rows above, RIRD 5.6(iv)) ✓ |
| A.P. (DIR) 07, RBI/2026-27/14, 20 Apr 2026, https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13373&Mode=0 | Withdraws Circular No. 03 (1 Apr 2026) "upon review": **the page doesn't say what No. 03 did**, so N071's "brief April ban" is unverified (M4: dropped). Related-party bar per Ind AS 24 / IAS 24; exceptions: cancel / roll over existing, back-to-back with non-related non-resident users; immediate ✓ (N073–N074) |
| RBI/2026-27/294, 19 Oct 2026 (Commercial Banks – Miscellaneous Second Amendment), https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13740&Mode=0 | Section C "Limits for Non-Option Derivative Contracts" (para 37) of Chapter IV deleted, immediate ✓. The 0.25 % PV01 content is as verified at C06 (locked) ✓ (N077, N095–N096) |
| A.P. (DIR) 23, 27 Mar 2020 (search result; RBI notification Id 11843) | AD Cat-I banks with IBUs may deal in offshore rupee NDFs with non-residents, **effective 1 Jun 2020**; IBU derivative trades reported to the TR from 1 Jun 2020 (RBI/2019-20/233). Used for the developments card (M4) |
| RBI list of significant benchmarks (updated 23 Jun 2023, eff. 1 Jul 2023), https://rbi.org.in/scripts/bs_viewcontent.aspx?Id=4278 | Six FBIL benchmarks: O/N MIBOR, MMIFOR, USD/INR Reference Rate, T-Bill rates, G-Sec valuation, SDL valuation ✓ (N053) |
| FIMMDA registry record (CIN U67120MH1998GAP114753; search result) | Incorporated **4 May 1998**, a company limited by guarantee ✓ (N050). FEDAI 1958 and FBIL Dec 2014: standard, and the book agrees. The FBIL "9 Dec 2014" day rests on a snippet: voice "December twenty fourteen" only |
| ISDA 2002 Master Agreement s. 1(b) (fact sheet S21: a public SEC filing exhibit, snippet) | Schedule prevails over the printed form; Confirmation prevails over both for the relevant Transaction ✓. The book (§24.5) states the same order ✓ |
| IIBF book Unit 24 §24.5 (depth only, never a source) | **Points it has that the draft lacks:** (1) CCIL reporting of OTC FX / IRD derivatives (2012) → M4; (2) the timeline: forwards only till 1998, IRS / FRA 1999, USD-INR options Jun 2003, IR options from 31 Jan 2017 → M4; (3) the ISDA Master Agreement cleared for Indian banks by FIMMDA and FEDAI with RBI's concurrence; dual jurisdiction (card-level, not voiced); (4) corporates need a Board-approved risk policy, and banks a suitability & appropriateness policy (2007 / 2011) → covered by N029–N030. **Stale book lines:** "exporters and importers can book, cancel and rebook options and forward contracts" (barred since 10 Oct 2026: N031-style trap, now in N065–N066 ✓); "declaration basis (without underlying) subject to a ceiling… ETCD eligible limit = higher of average 3 years' / previous year's turnover" (gone: USD 5 m per facility); MIFOR from LIBOR (C08b trap ✓); MIBOR at 10:45 AM (C08b trap ✓); bank exchange-membership norms (C08 ✓) |
| C09 c3 (locked) N110–N114 + `review_c2.md` hand-over | Homework protective put → **net loss ₹1,200** (re-solved below). Teaser: an exporter cancels a forward in Nov 2026, rebook allowed or barred? Goodbye: "Keep that thought; next class, we open the rulebook behind it." **C09b c1 answers none of it** (M1) |
| C08 c3 (locked) | Taught: market-maker vs user and the IRD market-maker list (N021–N025), user classes with a twist sum (N026–N029), USD 5 m per facility (N051–N052), currency futures 29 Aug 2008 (N063, N076), IRF "Jun 2003 / Aug 2009 / Jan 2014 cash-settled 10-yr" (N078 card). **C09b N055 says "cash-settled ten-year G-Sec IRFs arrived December 2013"**, which contradicts C08 (M4) |
| A06 c4 (locked, Module A) | N043–N050 teach no rebooking with any AD, rollover pricing and USD 5 m across all banks ✓ consistent. **A06 N048 card "users above USD 2 m buying foreign currency…" is now stale too** (note for the Module A session, L6) |
| D01 (draft) N001–N014 | Opens "welcome to Module D", a recall of SLR and the integrated treasury, then Meera at "Deccan Commercial Bank" asking whether deposits are assets or liabilities. C09b's N112 preview (deposits: asset or liability?) fits D01's N011–N012, so the close hands over to D01. No Module C revision video sits between them in the course order (C09b → D01; revisions are written last) |
| `greetings.md` | Draft greeting "…Tonight we open the rulebook behind every derivative deal" repeats C09's goodbye. Draft goodbye "Rest your eyes tonight" is A16b's ("Rest your eyes now"). "Welcome along", "one tab at a time", "Take a proper break" and "a fresh module is waiting" appear nowhere in the register |

## Sums (basic calculator, twice)
| Line | Keys (way 1) | Check (way 2) | Result |
|---|---|---|---|
| **Warm-up (new)** · C09 homework: 100 shares @ 500, long put K 500, prem 12, S_T 450 | 450 − 500 = −50 × 100 = −5000; 500 − 450 = 50 × 100 = 5000; 12 × 100 = 1200; −5000 + 5000 − 1200 = −1200 | floor (500 − 500 − 12) × 100 = −1200 | **net loss ₹1,200** ✓ = C09 numericals |
| **Sum 1** · N086–N091 (USD 3 m @ 86, large importer, mid-Dec 2026) | 3000000 × 86 = 258000000; × 20 % = 51600000 | 3000000 × 20 % = 600000; × 86 = 51600000 | **₹5,16,00,000 (₹5.16 cr)** ✓ (same figure as the draft; the rule reason changes, H1) |
| Old-rule trap (N090 card) | 1000000 × 86 = 86000000 × 20 % = 17200000 | — | ₹1.72 cr ✗ (the "excess only" slip) |
| **Your turn** · N092–N093 (USD 4 m @ 85.50) | 4000000 × 85.5 = 342000000; × 20 % = 68400000 | 4000000 × 20 % = 800000; × 85.5 = 68400000 | **₹6,84,00,000 (₹6.84 cr)** ✓ |
| **Mixed check** · N101–N102 (exporter sells USD 5 m) | — | user sells FC | **₹0** ✓ |
| **Homework (new)** · N111 (USD 1.5 m @ 87, large importer, late Dec 2026) | 1500000 × 87 = 130500000; × 20 % = 26100000 | 1500000 × 20 % = 300000; × 87 = 26100000 | **₹2,61,00,000 (₹2.61 cr)**. Under the old USD 2 m line it would have been ₹0, so the homework tests the 3 Dec change |
| Draft homework (dropped) · USD 2.5 m @ 87 | 2500000 × 87 = 217500000 × 20 % = 43500000 | 2500000 × 20 % = 500000 × 87 | ₹4.35 cr ✓ (arithmetic right; replaced) |
| Practice Q6 (USD 3.5 m @ 86) | 3500000 × 86 = 301000000; × 20 % = 60200000 | 3500000 × 20 % = 700000 × 86 = 60200000 | **₹6.02 cr** ✓ |
| Ch 1 check (new) · ₹400 cr net worth / ₹900 cr turnover | 400 < 500; 900 < 1000 | — | retail ✓ |

The largest entry is 342,000,000, so everything fits in 12 digits. No √ is used. "A × B %" gives A × B ÷ 100 on a basic
calculator. The plan asks for one FERR sum. The lesson has a worked sum, a your-turn sum, a zero case and homework,
which covers full, faded and try.

## [F] citation check
The script's [Fn] are **by position** in the fact sheet's Points tables, and every one points to the right row:
- **Ch 1:** N016 [F1] · N017 [F2] · N018 [F3] · N020–N022 [F4] · N024 [F5] · N025 [F6, F7] · N026 [F6] · N027 [F13] ·
  N028 [F14] · N029 [F8, F12] · N030 [F9, F10, F12] · N032 [F11].
- **Ch 2:** N042 [F15] · N043 [F16] · N045 [F17] · N049 [F18] · N050 [F19] · N052 [F20] · N054 [F21] · N055 [F22].
- **Ch 3:** N071 [F23] · N073 [F24] · N075 [F25] · N076 [F26] · N065 [F27] · N067 [F28] · N070 [F29] · N081 [F30] ·
  N083 [F31] · N085 [F30, F32] · N084 [F33] · N077 [F34] · N078 [F35] · N079 [F36].

**The sheet's own id column is shifted one row down.** Each row's last cell carries the *next* row's id: the s. 45V row
shows "F2", and the last row of each table shows the next table's heading. The **Sources table is shifted the same
way**: its "Id" column holds the title, "Source" holds the URL, and "Read" holds the next row's id (RMIBD's row ends
"S2"; the ISDA row ends "Part 1 · Who May Deal…"). The S-numbers inside the Points rows are by position (S1 = RMIBD …
S21 = ISDA), and they are mostly right:
- **Hold:**
  - S1 RMIBD; S2 MM-OTC (5.1.3, 6.6, 7.2, 9.1); S3 RIRD (5.1, 5.2, 4.4, 5.6); S4 CD26; S5 UI26;
  - S7 A.P. (DIR) 07; S8 novation; S9–S11 A.P. (DIR) 25–27; S12 FERR FAQ; S13 RBI/2026-27/294;
  - S16 FIMMDA; S17 FEDAI; S18 FBIL FAQ.
- **Do not hold, or are weak:**
  - F1's "S15 para V.25" (an RBI Annual Report): cite **RBI Act s. 45V** itself.
  - F1's and F2's "S3 para 5.1(ii)", "S2 para 2.1(xviii)": the ids are mixed up. MM-OTC is S2 (2.1(xviii)); RIRD is S3.
  - F21's "S14" (PR 2008-09/555, dated 24 Oct 2008, *after* the 29 Aug launch; not opened).
  - F22's "5 Dec 2013" (S20 snippet), which contradicts C08's "Jan 2014".
  - F19's "runs the Credit Derivatives Determinations Committee" (S3 5.6 is RIRD novation, not CDDC; not verified).
  - F23's history of Circular No. 03 (the withdrawing circular doesn't describe it).
  - **F30–F33's USD 2 m threshold (stale since 3 Dec 2026)**.
  - F33's "5:00 PM on T+1": RMIBD Part E now says "by 5 PM on each business day". Keep "daily", drop "T+1".
- **No annex citations** appear in this sheet (unlike C09's "Annex XXII").

## Findings

1. **High · FERR's USD 2 m threshold is taught as current; it was removed for new contracts on 3 Dec 2026, and the
   MSE exemption is missing (N081–N093, N099, N109, N111; numericals, practice Q6–Q7, map, fact sheet F30–F33, header
   Story; checklist 24).**
   - **What changed:** A.P. (DIR) Circular No. 30 (RBI/2026-27/320, 3 Dec 2026) and RMIBD Sec III para 8 (updated 3
     Dec 2026). For contracts undertaken after 3 Dec 2026, FERR applies to a user's current-account hedge where the
     user buys FC, **"irrespective of the notional amount"**. **Contracts with Micro and Small Enterprises are
     exempt.** Contracts booked 10 Oct – 3 Dec 2026 keep the old rule (above USD 2 m) till they end, and a rollover
     after 3 Dec counts as a fresh contract.
   - **What the draft says:**
     - N082 and N087 make "above two million" one of five tests.
     - N085 says contracts of two million or less are exempt.
     - N090's "error" line teaches the threshold as live.
     - N099 summarises "twenty percent FERR above two million".
     - The homework (USD 2.5 m) and practice Q7(b) ("USD 2 million exact" = no FERR) build on it.
     - As at 31 Dec 2026, Q7 has two right answers.

   An examiner setting May/June 2027 papers from RBI's text will ask about the new rule, so a learner taught the old
   line loses the mark. The old line becomes a dated trap. Replace and add:
   - N081 · "Since ten October, banks keep twenty percent of the rupee notional, in cash with R-B-I, on certain user hedges." Card `N: "FERR = 20 % of the INR equivalent of the notional · cash with RBI, daily, till the contract ends (A.P. (DIR) 26; RMIBD Sec III para 8)" [F30]`
   - N082 · "It applies when a user buys foreign currency against rupees to hedge a current-account payment, such as an import." Card `N: "User FERR: INR contract · user BUYS FC against INR · current-account hedge (not a flow from a capital-account deal, e.g. ECB interest)" [F30, F32]`
   - after N082 add N082a · "October's rule also had a size test: only deals above two million dollars. From the third of December, that line is gone." Card `C: trap card "'Only above USD 2 m' = contracts booked 10 Oct – 3 Dec 2026 · from 3 Dec 2026: any size (A.P. (DIR) 30, RBI/2026-27/320)" · B: strike "> USD 2 m" [F37]`
   - after N082a add N082b · "Now the reserve applies whatever the size, except on deals with micro and small enterprises." Card `N: "Exempt: deals with Micro & Small Enterprises (MSMED Act 2006) · older contracts keep the old rule till they end · a rollover after 3 Dec 2026 = a fresh contract" [F37]` · B: underline "micro and small"
   - N083 · "Banks also keep it on hedges of their own balance sheet where they buy foreign currency, but not on trading positions." Card `N: "12 Oct 2026 (A.P. (DIR) 27): AD's own A/L hedges buying FC → 20 % FERR · not market-making / proprietary positions (FAQ)" [F31]`
   - N084 · "F-E-R-R earns no interest, sits on top of C-R-R, doesn't count as high-quality liquid assets, and is reported daily." Card `N: "0 % interest · over and above CRR (same current account) · not HQLA · daily CIMS report by 5 PM" [F33]`
   - N085 · "And an exporter selling dollars is outside it altogether: the user has to be buying foreign currency." Card `C: trap card "Exporter SELLING USD = no FERR · the user must BUY FC" [F32]`
   - N086 · "Let's work one. Ms. Kavitha, a large importer, buys three million dollars forward at eighty-six for machinery, in mid-December." Card `N: "Worked sum (illustrative): Ms. Kavitha, large importer (not MSE) · buys USD 3 m forward @ ₹86 · booked mid-Dec 2026"`
   - N087 · "She's buying dollars for a current-account import, and she isn't a small enterprise, so the reserve applies." Card `N: "INR ✓ · buys FC ✓ · current account ✓ · not MSE ✓ → FERR applies, any size" [F30, F37]`
   - N088 · "Notional first: three million times eighty-six is twenty-five crore eighty lakh rupees." Card `N: "Keys: 3000000 × 86 = 258000000 → ₹25,80,00,000"`
   - N089 · "Then times twenty percent: five crore sixteen lakh rupees, in cash with R-B-I." Card `N: "258000000 × 20 % = 51600000 → ₹5,16,00,000 (₹5.16 cr)" · B: box "₹5.16 cr"`
   - N090 · "Commonest slip: still using October's two-million-dollar line. For deals after the third of December, every size counts, on the full notional." Card `C: error card "✗ no FERR below USD 2 m (old line, contracts to 3 Dec 2026) · ✗ 20 % of the excess only (₹1.72 cr) · ✓ 20 % of the FULL notional" [F30, F37]`
   - N091 · "Check it another way: twenty percent of three million is six lakh dollars; times eighty-six, again five crore sixteen lakh." Card `N: "Check: 3000000 × 20 % = 600000 × 86 = 51600000 ✓"`
   - N092 · "Your turn: an importer buys four million dollars at eighty-five fifty for a current-account import. Work out the reserve." Card `N: "Your turn: importer buys USD 4 m @ ₹85.50 · current account · not MSE · FERR = ?"` · H: 15 s
   - N093 · "Thirty-four crore twenty lakh notional, so the reserve is six crore eighty-four lakh rupees." Card `N: "4000000 × 85.5 = 342000000 × 20 % = 68400000 → ₹6,84,00,000 ✓"`
   - N099 · "One thing to remember: no rebooking, five million without proof, a twenty percent reserve on import-side hedges, and no P-V-zero-one cap." Card `B: underline "no rebooking · USD 5 m · 20 % FERR (any size, not MSE) · PV01 gone" · M: add node "2026 changes"`
   - N111 · "Homework: a large importer buys one and a half million dollars at eighty-seven, in late December. Is there a reserve, and how much?" Card `C: homework card "Import hedge USD 1.5 m @ ₹87 · booked late Dec 2026 · not MSE · FERR?"` · H: 5 s
   - **`numericals.md`:**
     - Line 2: replace the Rules sentence with "FERR = 20 % of the INR equivalent of the full notional, in cash with RBI, for INR FX derivatives where a user buys FC against INR to hedge a current-account transaction. For contracts after 3 Dec 2026 there is no size threshold, and contracts with Micro and Small Enterprises are exempt (A.P. (DIR) 30). Contracts booked 10 Oct – 3 Dec 2026 needed a notional above USD 2 m (A.P. (DIR) 26) [F30, F37]."
     - Q1 data → "Ms. Kavitha (illustrative), a large importer (not an MSE), buys USD 3,000,000 forward on [mid-Dec 2026] at ₹86.0000 to hedge a current-account machinery import."
     - Q1 applicability → "INR ✓, user buys FC ✓, current-account hedge ✓, not an MSE ✓ → FERR on the full notional (any size after 3 Dec 2026)."
     - Common trap → "Applying the old USD 2 m line, or taking 20 % of only the excess above USD 2 m (1000000 × 86 × 20 % = ₹1.72 crore), is wrong. FERR is on the full notional, and for contracts after 3 Dec 2026 there is no size line [F30, F37]."
     - Q2 applicability: delete "(USD 4m > USD 2m …)" → "INR, user buys FC, current-account hedge, not an MSE".
     - Homework → data "A large importer (not an MSE) buys USD 1,500,000 forward in late Dec 2026 at ₹87.0000 to hedge a current-account import." Method 1: `1500000 × 87 = 130500000 → × 20 % = 26100000 → ₹2,61,00,000 (₹2.61 crore)`. Method 2: `1500000 × 20 % = 300000 → × 87 = 26100000`. Note: "Under the old USD 2 m line (contracts to 3 Dec 2026) this would have been ₹0."
   - **`practice.md`:**
     - Q6 stem: "on 20 November 2026" → "on 20 December 2026", and add "(the importer is not a micro or small enterprise)". Answer 6 reason → "INR, user buys FC, current-account hedge, not an MSE; any size after 3 Dec 2026 (A.P. (DIR) 30); 3500000 × 86 = ₹30,10,00,000 × 20 % = ₹6,02,00,000 (check: 3500000 × 20 % = 700000 × 86) [F30, F37]."
     - Q7 → "(Exception) Under RBI's FERR directions as amended on 3 December 2026, which contract booked on 15 December 2026 attracts the 20 % FERR? (a) A USD 4 million forward where an exporter sells USD against INR (b) A USD 3 million forward where a small enterprise (MSMED Act) buys USD for an import (c) A USD 5 million forward where a corporate buys USD to pay interest on an ECB (d) A USD 1.5 million forward where a large importer buys USD for a merchandise import."
     - Answer 7 → "(d): any size now (A.P. (DIR) 30, 3 Dec 2026); (a) the user sells FC; (b) MSEs are exempt; (c) the flow arises from a capital-account deal [F30, F32, F37]."
   - **`map_nodes.md`** FERR bullet → "FERR: 20 % cash with RBI on user current-account hedges buying FC (any size from 3 Dec 2026; MSEs exempt; old > USD 2 m line for contracts 10 Oct – 3 Dec 2026) and AD own A/L hedges buying FC; 0 % interest, ≠ CRR, ≠ HQLA, daily CIMS".
   - **Header Story:** "Ms. Kavitha … USD 3 million at ₹86.00, triggering FERR" → "Ms. Kavitha (illustrative), a large importer, hedges a current-account machinery import of USD 3 million at ₹86.00 in mid-December 2026, so FERR applies (any size after 3 Dec 2026; not an MSE)".
   - Fact sheet: see finding 6 (new row F37; F30, F32, F33 edited).
   - **Shared files** (this session can't edit them; note them in `C/STATUS.md` for the Module A session):
     - `regulatory_updates.md` row 92: add the 3 Dec 2026 amendment (A.P. (DIR) 30, RBI/2026-27/320: threshold gone for new contracts, MSEs exempt, old contracts and rollovers).
     - `plans_C.md` §C09b: change "above USD 2 m" in Sub-topics, Chapters and Traps.
     - The Module C revision trap list: change the FERR item.

2. **Medium · Warm-up: no homework answer, no pick-up of C09's goodbye, time and room cues, an A16b goodbye
   (N001–N009, N112–N113; checklist 2, 29).**
   - C09 set the protective-put homework and ended "next class, we open the rulebook behind it". The draft's N001
     repeats that almost word for word, with "Tonight".
   - N002 "Put your phone on silent" is a physical-room cue (§5b).
   - N003–N005 answer a made-up call sum.
   - N006–N007's market-maker recall duplicates N017.
   - Checklist 2 wants a recall from 2–4 lessons back: C08's user classes and USD 5 m, which this lesson then *uses*
     instead of re-teaching (finding 5).
   - The goodbye "Rest your eyes tonight" is A16b's ("Rest your eyes now").
   - **The close:** this is the last C lesson, and D01 (next in course order) opens "welcome to Module D", then asks
     whether deposits are assets or liabilities. The draft's N112 preview matches that question, so keep the hand-over
     to D01. A module recap is not needed here: the Module C revision video is written last.

   Replace:
   - N001 · "[warmly] Welcome along, everyone. The rulebook I promised is open on the desk, and today we read it, one tab at a time." Card `C: rule-version card (finding 4) · S: rulebook on the South Bank desk, five tabs; title "RBI's derivative rulebook"`
   - N002 · "Notifications off, a pen nearby, and we start with last class's homework." Card `S: desk + 8-function calculator icon`
   - N003 · "Mr. Iqbal's shares, bought at five hundred, a put at five hundred for twelve, and the shares end at four fifty. His net result?" Card `S: homework card "100 shares @ ₹500 · long put K ₹500, premium ₹12 · S_T ₹450 · net result?"` · H: 5 s
   - N004 · "A net loss of twelve hundred rupees: the shares lose five thousand, the put pays five thousand back, and the premium costs twelve hundred." Card `N: "Shares (450 − 500) × 100 = −5000 · Put (500 − 450) × 100 = +5000 · Premium 12 × 100 = −1200 · −5000 + 5000 − 1200 = −₹1,200 · floor (500 − 500 − 12) × 100 = −₹1,200: the most he can lose ✓"`
   - N005 · "Now from the futures class: when is a resident company a non-retail user, and how much may it hedge without proof?" Card `S: recall card "Non-retail resident? · No-proof hedging limit?"` · H: 4 s
   - N006 · "Five hundred crore net worth, or one thousand crore turnover. And five million dollars without proof, with a separate limit on the exchanges." Card `N: "Non-retail: ≥ ₹500 cr net worth OR ≥ ₹1,000 cr turnover (RMIBD 2.1(ii)) · no-proof limit USD 5 m: OTC across all ADs; exchanges, a separate USD 5 m across all exchanges (A.P. (DIR) 25, 10 Oct 2026) ✓" [F4, F28]`
   - N007 · "Why this matters: in one recent full paper, treasury carried twenty-seven of a hundred questions, one on when currency futures began." Card `C: exam-signal card "Dec 2025 memory-based full paper: Module C 27 / 100 · Q93: currency futures commenced in…"`
   - N008 · "And R-B-I rewrote several of these rules this autumn, the last one in December. Stay with me; each becomes a clean exam answer." Card `S: rulebook opens on five tabs: Who · Protection · Documents · Bodies · 2026`
   - N112 · "Next class opens a new module with the bank's balance sheet. Think about it: are customer deposits assets or liabilities?" Card `S: preview card "Next: the bank's balance sheet · deposits: asset or liability?"`
   - N113 · "[warmly] Rulebook read, and our treasury module is complete. Take a proper break; a fresh module is waiting for you." Card `S: rulebook closes on the desk; end card "See you in the next class"`
   - Drops: N009.
   - Header "Greeting / goodbye" and the `greetings.md` C09b row → the N001 and N113 text above.

3. **Medium · Story: a generic "Chennai branch desk" and "your desk", not South Bank (header, N010–N014, N063–N066).**
   C04b–C09 run on South Bank, Chennai: Meera deals and Farhan sits in Mid-Office. A forward is booked at the dealing
   desk, not a branch. "Mr. Ramesh" and "Ms. Kavitha" are used nowhere else in `course/bfm/` ✓. Keep Mr. Ramesh's
   cancelled **forward**: it matches C09's N113 teaser.
   - N010 · "Picture Meera's dealing desk at South Bank, Chennai, one morning in November. Names and figures are illustrative." Card `S: South Bank dealing desk, Chennai; label "Illustrative"`
   - N011 · "An exporter, Mr. Ramesh, cancels his dollar-rupee forward after the rupee moves his way." Card `N: "Mr. Ramesh (exporter, illustrative): cancels USD-INR forward · Nov 2026"`
   - N012 · "Straight away, he asks Meera to book a fresh forward at the better rate." Card `N: "Request: rebook a fresh forward"`
   - N013 · "Can South Bank rebook it? Some of you say yes, others say no." Card `C: split card "YES: allowed" vs "NO: barred"` · H: 3 s
   - N014 · "Hold that thought. By chapter three, you'll know the October rule and the one thing still allowed." Card `B: circle "?" on the split card`
   - N063 · "FIMMDA, FEDAI and the Indian Banks' Association. Now, back to Mr. Ramesh at Meera's desk." Card `N: "Recall ✓ FIMMDA + FEDAI + IBA" [F20]`
   - N064 · "Remember my opening question? He cancelled a forward in November and wants to rebook at a better rate." Card `S: South Bank desk; split card returns`
   - N066 · "So Meera has to say no. What's still allowed is rolling a contract over on maturity." Card `C: trap card "Rebook after cancelling = BARRED, with any AD · rollover on maturity = ALLOWED (RMIBD 2.4(ii))" [F27]`
   - Header Story → "South Bank, Chennai (Meera at the dealing desk). An exporter, Mr. Ramesh, cancels a USD-INR forward in November 2026 and asks Meera to rebook at a better rate (answered in ch 3). In ch 3, Ms. Kavitha, a large importer, hedges a current-account machinery import of USD 3 m at ₹86.00 in mid-December 2026 (FERR). All names, amounts, rates and dates illustrative."

4. **Medium · Rule-version card stale, and C08 / C09 re-taught with one contradiction; the CCIL repository and the
   market-developments timeline missing (N001 card, N017–N022, N026, N054–N055, N067–N072, N075; checklist 2, 24).**
   - **Rule card:** RMIBD is "updated 3 Dec 2026", not 1 Oct. A.P. (DIR) 30 is missing. "Unique Identifiers 2026 (27
     Mar 2026)" and the A.P. list are fine.
   - **Re-teaching:**
     - N017–N019 re-define market-makers and re-list them (C08 N021–N023, C08b N035).
     - N021–N022 re-list the user classes and thresholds (C08 N026–N029).
     - N067–N070 spend four lines on the USD 5 m limit (C08 N051–N052, A06 N047).
     - N026 re-teaches leveraged derivatives (C09 N102).
     - N054–N055 re-teach the futures / IRF dates (C08 N063, N076–N078).
   - **The contradiction:** N055 says the cash-settled ten-year IRF "arrived December 2013"; C08 says "two thousand
     fourteen" (Jan 2014 on its card). RBI permitted it in Dec 2013 and NSE launched it on 21 Jan 2014 (lead), so one
     story is needed: C08's.
   - **NDDC history:** N071's "brief April 2026 ban … withdrawn" can't be verified (A.P. (DIR) 07 doesn't say what No.
     03 did), and it isn't testable. The current rule (IBU banks and SPDs only, non-residents hedging only) is what
     matters.
   - **Missing:**
     - The CCIL trade repository (book §24.5; RIRD 5.7(a); RMIBD Part E).
     - A sentence of "developments in Indian markets", the syllabus title's first half: the book's timeline of forwards
       only till 1998, then IRS / FRA 1999, USD-INR options 2003, IR options 2017; plus banks' IBUs in offshore NDFs
       from 1 Jun 2020.

   Replace (recall, don't re-teach; the C08 date is kept):
   - N001 card → `C: rule-version card "RBI MD – Risk Management and Inter-Bank Dealings (updated 3 Dec 2026) · A.P. (DIR) Circulars 07 (20 Apr 2026), 25 & 26 (10 Oct 2026), 27 (12 Oct 2026), 30 (3 Dec 2026, FERR amendment) · RBI FERR FAQs (15 Oct 2026) · RBI MD – Market-makers in OTC Derivatives 2021 (updated 21 Feb 2025) · RBI MD – Rupee IRD Directions 2025 (updated 22 Sep 2026) · RBI MD – Credit Derivatives 2026 (updated 22 Sep 2026) · RBI MD – Unique Identifiers 2026 · Novation circular RBI/2026-27/263 (22 Sep 2026) · RBI/2026-27/294 (19 Oct 2026) · as at 31 December 2026" · S: notebook page; title "RBI's derivative rulebook"`
   - N017 · "You met the two camps in the futures class: market-makers quote prices and need no underlying; everyone else is a user." Card `N: "Recall: market-maker = quotes prices, no underlying needed · FX: AD Cat-I banks + SPDs as AD Cat-III · Rupee IRD: Scheduled Banks, SPDs, NBFC-UL, EXIM / NABARD / NHB / SIDBI / NaBFID (RIRD 5.1(i)) · everyone else = user" [F2, F3]`
   - N020 · "Every user then goes into one of two buckets, retail or non-retail, using the thresholds you just recalled." Card `N: "Users → Retail vs Non-retail · non-retail also: AIFIs, NBFCs, insurers, pension funds, MFs, AIFs, non-resident non-individuals (RMIBD 2.1(ii))" [F4]`
   - N026 · "Non-retail users may also write covered options and take structured products; leveraged ones, as you saw last class, are barred for all." Card `N: "Retail: plain vanilla; options bought only · Non-retail: + covered options, structured · leveraged derivatives: barred (RMIBD 2.2(ii)–(iii))" [F6]`
   - N054 · "Two milestones from the futures class: currency futures began on N-S-E on twenty-nine August two thousand eight." Card `N: "Currency futures, NSE: 29 Aug 2008 · IRF: Jun 2003 (first) · Aug 2009 (relaunch) · Jan 2014 (cash-settled 10-yr), as in the futures class" [F21, F22]`
   - N055 · "Rate futures came back in two thousand nine. And before all this, only forwards existed, until nineteen ninety-eight." Card `C: timeline card "≤ 1998 forwards only · 7 Jul 1999 FRA / IRS · 2003 USD-INR options · 29 Aug 2008 currency futures · 31 Aug 2009 IRF relaunch · 31 Jan 2017 IR options · 1 Jun 2020 banks' IBUs in offshore rupee NDFs" [F38]`
   - after N055 add N055a · "Then came rate swaps in ninety-nine, currency options in two thousand three, and rate options in twenty seventeen." Card `G: timeline dots light in turn [F38]`
   - N067 · "The same circular set the no-proof limit at five million dollars, not a hundred million, and added an undertaking against double hedging." Card `C: trap card "Old USD 100 m ✗ → USD 5 m (10 Oct 2026): OTC across all ADs; exchanges, a separate limit across all exchanges · undertaking: not hedged with another AD · documents kept ≥ 2 years (A.P. (DIR) 25)" · B: strike "100 m" [F28, F29]`
   - N071 · "Rupee non-deliverable contracts go only through banks' I-F-S-C units or standalone primary dealers." Card `N: "INR NDDCs: AD Cat-I banks with an IBU + SPDs (AD Cat-III) only (RMIBD 2.2(vi)) · banks' IBUs in offshore NDFs since 1 Jun 2020 (A.P. (DIR) 23, 27 Mar 2020)" [F23, F38]`
   - N072 · "And since twelve October twenty twenty-six, non-residents may use them only for hedging." Card `B: box "HEDGING ONLY" · N: "12 Oct 2026 (A.P. (DIR) 27): INR NDDCs to non-residents = hedging only" [F23]`
   - after N075 add N075a · "Banks also report these O-T-C deals to C-C-I-L's trade repository; rupee rate swaps within thirty minutes." Card `N: "OTC FX / IRD / credit derivatives → CCIL Trade Repository (RMIBD Part E; RIRD 5.7(a): IRD within 30 min; novations too)" [F39]`
   - Drops: N018, N019, N021, N022, N068, N069, N070.
   - Header "Rule version" → the same text as the N001 card. Header "Not in this video": add "market-maker lists, the user-class thresholds and the USD 5 m limit in detail (recalled from the futures class)".

   | Dropped | Where its content goes | Lost? |
   |---|---|---|
   | N018–N019 FX and IRD market-maker lists | N017 card (as C08 N023 / C08b N035) | no |
   | N021 non-retail institutions list | N020 card | no |
   | N022 ₹500 cr / ₹1,000 cr | N006 (warm-up recall) + Ch 1 check N035–N036 | no |
   | N068 "cross out USD 100 m" | N067 (spoken "not a hundred million") + trap card | no |
   | N069 "across all ADs … separately across exchanges" | N006 (spoken) + N067 card | no |
   | N070 undertaking + 2 years | N067 (spoken undertaking) + card (2 years) | no |
   | N009 "October 2026 reshaped…" | N008 | no |

5. **Medium · Unsourced or garbled content lines (N028, N044, N051, N053; checklist 10, 24).**
   - N028 "linked to credit risk classes" has no source and means nothing.
   - N044 "Many classes claim…" points at other coaching classes. The misconception should be voiced as the learner's
     ("some of you think").
   - N051 "runs the Credit Derivatives Determinations Committee" is not verified: F19 cites S3 5.6, which is RIRD's
     novation paragraph.
   - N053 is 30 words read aloud, and "MMIFOR" is not said the way C08b says it ("Modified MIFOR").
   - N028 · "Credit default swaps on corporate bonds are allowed too, but never for individuals, and never on a related company." Card `N: "Credit Derivatives Directions 2026: CDS / TRS on eligible corporate bonds & money-market debt · NOT for individuals (4.3.1(vi), 4.3.2(iv)) · retail non-individuals: hedging only · no related-party reference entity (4.5.1(i))" [F14]`
   - N044 · "Some of you think the Schedule beats the Confirmation when they clash. Let's settle it." Card `C: trap card "Wrong: Schedule beats Confirmation"`
   - N051 · "FIMMDA sets market conventions for bonds and rupee derivatives, and accredits brokers in those markets." Card `N: "FIMMDA (1998): bond / money market / derivatives association · conventions, broker accreditation" [F19]`
   - N053 · "R-B-I regulates it, and its six significant benchmarks include Overnight MIBOR, Modified MIFOR and the dollar-rupee reference rate." Card `N: "FBIL: RBI-authorised benchmark administrator (s. 45W) · significant benchmarks: O/N MIBOR, MMIFOR, USD-INR Reference Rate, T-Bill rates, G-Sec & SDL valuation" [F20]`

6. **Medium · Fact sheet shifted, partly unsourced, and stale (`research/bfm/facts/C6.5_C09b.md`).** Same defect as every
   Gemini sheet.
   - **Points tables:** give each row its own id by position: Part 1 F1–F14, Part 2 F15–F22, Part 3 F23–F36 (the script
     already cites these). Delete the shifted last-column ids and the table headings stuck into the last cells ("Part 2
     · …", "Old vs Current (Trap Cards)").
   - **Sources table:** make the columns Id | Source | Where | Read, with ids S1–S21 in the present order (the Points
     rows already use these by position):
     - S1 RMIBD: "Updated as on 3 Dec 2026".
     - S14: mark "not opened; dated after the launch".
     - S20 and S21: mark "snippet".
     - Add **S22** A.P. (DIR) 30 (RBI/2026-27/320, 3 Dec 2026, https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13773&Mode=0).
     - Add **S23** A.P. (DIR) 23 (27 Mar 2020; eff. 1 Jun 2020; NDF via IBUs).
     - Add **S24** RBI MPD.BC.187 (7 Jul 1999; FRA / IRS, as C08b's sheet).
     - Add **S25** RBI notification on Interest Rate Options (28 Dec 2016; eff. 31 Jan 2017).
     - Add **S26** RBI Act 1934 s. 45V.
   - **F1:** source → "S26 (RBI Act s. 45V): valid if at least one party is RBI, a scheduled bank or another RBI-regulated agency".
   - **F2:** source → "S2 para 2.1(xviii); S3 para 2.1(xxi); S1 1(i)(39)".
   - **F19:** delete "and runs the Credit Derivatives Determinations Committee" (unverified), or mark "lead, verify".
   - **F20:** "incorporated on 9 December 2014 (date: lead…)" → "formed in December 2014".
   - **F22:** "cash-settled 10-year G-Sec IRFs launched 5 December 2013" → "cash-settled 10-year IRF: RBI permitted Dec 2013; NSE trading from Jan 2014 (as C08)".
   - **F23:** delete the Circular No. 03 history (unverified). Keep the current rule: RMIBD 2.2(vi)–(vii) plus A.P. (DIR) 27.
   - **F30:** append "Partly modified by A.P. (DIR) 30 (3 Dec 2026): the USD 2 m threshold applies only to contracts booked 10 Oct – 3 Dec 2026."
   - **F32:** add "(g) contracts with Micro and Small Enterprises (MSMED Act 2006), from 3 Dec 2026".
   - **F33:** "reported daily on CIMS by 5:00 PM on T+1" → "reported daily on CIMS by 5 PM (RMIBD Part E(A)(xiv))".
   - **New rows after F36** (so positions F1–F36 stay):
     - **F37** "FERR amendment (3 Dec 2026, A.P. (DIR) 30, RBI/2026-27/320; RMIBD Sec III para 8): for contracts undertaken after 3 Dec 2026, FERR applies to users' current-account hedges buying FC irrespective of notional; no FERR on contracts with Micro and Small Enterprises; contracts on or before 3 Dec 2026 keep Circular 26's FERR till termination; a rollover after that date = a fresh contract | S22; S1 Sec III para 8".
     - **F38** "Market developments: forwards only till 1998; FRA / IRS 7 Jul 1999; USD-INR options Jun 2003; currency futures 29 Aug 2008; IRF relaunch 31 Aug 2009; IR options 31 Jan 2017; AD Cat-I banks' IBUs in offshore INR NDFs from 1 Jun 2020 | S24; S25; S23; S21".
     - **F39** "Trade repository: OTC FX, IRD and credit derivatives reported to the CCIL Trade Repository; rupee IRD within 30 minutes; novations reported to CCIL-TR | S3 para 5.7(a); S1 Part E B(vi)".
   - **Opening paragraph:**
     - FERR clause → "… on user current-account hedges buying FC against INR, any size for contracts after 3 Dec 2026 (MSEs exempt; above USD 2 m for contracts 10 Oct – 3 Dec 2026) …".
     - Delete "on 1 April 2026 … barred" from the NDDC sentence.
   - **Trap list:** FERR bullet → "Old (10 Oct – 3 Dec 2026): only above USD 2 m → Current: any size; MSEs exempt; exporters selling FC never [F30, F32, F37]".
   - **Status** → "2026-12-07: checked at review c1 (`course/bfm/C/C09b/review_c1.md`): RMIBD (3 Dec 2026), A.P. (DIR) 07, 25, 26, 27, 30, FERR FAQ, MM-OTC 2021, RIRD 2025, CD 2026, UI 2026, novation circular, RBI/2026-27/294 re-read; ids realigned; F37–F39 added."

7. **Medium · Numbers as digits, initialisms unspelled, 8 lines over 25 words, lesson code spoken; length ≈ 16.6 min
   read aloud (whole script; checklist 28).**
   - 40 lines carry digits and 50 carry unspelled initialisms.
   - Findings 1–5 already rewrite about forty lines. The replacements below fix the rest, and trim so the lesson lands
     inside 12–15 min read aloud.
   - House rules: "dollar-rupee" for USD-INR; years in words; keys and two-decimal crore figures only on cards.
   - N033, N043, N046 and N047 stay as written. N015 also stays ("Open Tab One…": no digits).
   - N016 · "Section forty-five V of the R-B-I Act: an O-T-C derivative is valid only if one party is R-B-I-regulated." Card `N: "s. 45V RBI Act: valid if ≥ 1 party is RBI, a scheduled bank or another RBI-regulated entity" [F1]`
   - N023 · "Quick check: can a non-retail company choose to be treated as retail?" Card `S: check card "Non-retail → retail: allowed?"` · H: 3 s
   - N024 · "Yes, freely. A retail user moves up only on request, and only if the bank is satisfied with its risk management." Card `N: "Opt down: free (RMIBD 2.1(iv)) · Opt up: on request, AD satisfied on risk management (2.1(v))" [F5]`
   - N025 · "Before any deal, a retail user must be told the mid-market mark, the fair middle price, and it goes on the confirmation." Card `N: "Retail: mid-market mark / bid-ask disclosed before the deal + shown in the confirmation (RMIBD 2.4(v))" [F7]`
   - N027 · "Insurers, mutual funds, pension funds and A-I-Fs deal only as far as their own regulators allow." Card `N: "Insurers / MFs / pension funds / AIFs: within their own regulator's permission (IRDAI, SEBI, PFRDA)" [F13]`
   - N029 · "Now tab two: protection. Every market-maker needs a Board-approved derivative policy, and a front office kept apart from the back office." Card `S: tab 2 "Protection" · N: "Board policy · CCO + CRO sign-off on new products · front office ≠ back office (MM-OTC 3.2, 4.3, 7.2)" [F8, F12]`
   - N030 · "Before a deal, the bank checks suitability, does the product fit the goal, and appropriateness, can this user understand and bear it." Card `N: "Suitability = fits objective & risk appetite · Appropriateness = knowledge, financial ability, risk framework · + Product & Risk Disclosure Statements (MM-OTC 5.1.2–5.1.3)" [F9, F10, F12]` · B: box "suitability" / "appropriateness"
   - N031 · "Many of you assume these checks apply to every forex forward. That's a classic trap." Card `C: trap card "Wrong: every FX forward needs the checks"`
   - N032 · "They don't. Plain-vanilla forex forwards and European forex options up to thirteen months are exempt." Card `C: trap card right side "Right: exempt up to 13 months (MM-OTC 5.1.3)" · B: box "13 months" [F11]`
   - N034 · "Pause check for chapter one. Two quick questions." Card `C: pause-check card "Ch 1 Check (2 Qs)"`
   - N035 · "First: four hundred crore net worth and nine hundred crore turnover. Retail or non-retail?" Card `S: check card "₹400 cr net worth · ₹900 cr turnover → ?"` · H: 3 s
   - N036 · "Retail. It misses both tests, five hundred crore net worth and one thousand crore turnover." Card `N: "✓ Retail (₹400 cr < ₹500 cr · ₹900 cr < ₹1,000 cr)" [F4]`
   - N037 · "Second: a retail exporter books a six-month plain-vanilla dollar-rupee forward. Is the suitability check mandatory?" Card `S: check card "6-month plain-vanilla forward · check mandatory?"` · H: 4 s
   - N038 · "No. Plain-vanilla forex forwards up to thirteen months are exempt." Card `N: "✓ Exempt (≤ 13 months)" [F11]`
   - N039 · "One thing to remember: classify the user, protect the retail user, and keep the thirteen-month exemption in mind." Card `B: underline "classify · protect · 13-month exempt" · M: add node "Derivatives: rules"`
   - N040 · "Tabs three and four. First, recall from chapter one: can an individual take a credit default swap?" Card `S: recall card "Individual + CDS?"` · H: 3 s
   - N041 · "No. Market-makers can't offer credit default swaps or total return swaps to individuals." Card `N: "Recall ✓ no CDS / TRS for individuals" [F14]`
   - N042 · "Tab three: documents. To control legal risk, R-B-I expects standard contracts, such as the I-S-D-A Master Agreement." Card `S: tab 3 "Documents" · N: "Legal risk → standard documentation, e.g. ISDA Master Agreement (MM-OTC 6.6)" [F15]`
   - N045 · "Section one-b of the I-S-D-A agreement: the Schedule beats the printed form, and the Confirmation beats both, for its trade." Card `C: trap card right side "Right: Confirmation > Schedule > Master Agreement (ISDA 2002 s. 1(b))" · B: circle "Confirmation" [F17]`
   - N048 · "Now tab four: three market bodies, FEDAI, FIMMDA and F-B-I-L." Card `S: tab 4 "Market bodies" · N: "FEDAI · FIMMDA · FBIL"`
   - N049 · "FEDAI, set up in nineteen fifty-eight, is the self-regulatory body of India's forex market and its authorised dealers." Card `N: "FEDAI (1958): forex SRO · rules for inter-bank & customer forex, broker accreditation" [F18]`
   - N050 · "FIMMDA, for bonds, money markets and derivatives, came forty years later, in nineteen ninety-eight. Not fifty-eight." Card `C: trap card "FEDAI = 1958 · FIMMDA = 1998 (4 May), not 1958" [F19]`
   - N052 · "F-B-I-L was set up in December twenty fourteen by FIMMDA, FEDAI and the Indian Banks' Association, to run benchmarks independently." Card `N: "FBIL (Dec 2014): FIMMDA + FEDAI + IBA · independent benchmark administrator" [F20]`
   - N056 · "Pause check for chapter two. Two quick questions." Card `C: pause-check card "Ch 2 Check (2 Qs)"`
   - N057 · "First: a swap Confirmation clashes with the I-S-D-A Schedule. Which one governs that swap?" Card `S: check card "Confirmation vs Schedule?"` · H: 3 s
   - N058 · "The Confirmation. Under section one-b, it wins for its own trade." Card `N: "✓ Confirmation (s. 1(b))" [F17]`
   - N059 · "Second: which body dates from nineteen fifty-eight, and which publishes the dollar-rupee reference rate?" Card `S: check card "1958? · USD-INR reference rate?"` · H: 3 s
   - N060 · "FEDAI dates from fifty-eight, and F-B-I-L publishes the reference rate." Card `N: "✓ FEDAI (1958) · FBIL (USD-INR Reference Rate)" [F18, F20]`
   - N061 · "One thing to remember: the Confirmation wins its trade, FEDAI fifty-eight, FIMMDA ninety-eight, and F-B-I-L runs the benchmarks." Card `B: underline "Confirmation · 1958 · 1998 · benchmarks"`
   - N062 · "Tab five: this year's changes. Quick recall first: which three bodies set up F-B-I-L?" Card `S: tab 5 "2026 changes"` · H: 3 s
   - N065 · "On ten October twenty twenty-six, R-B-I barred banks from letting users rebook any cancelled rupee forex derivative, deliverable or not." Card `N: "A.P. (DIR) 25, 10 Oct 2026: NO rebooking of a cancelled INR FX derivative, with any AD (RMIBD 2.4(ii))" · B: strike "YES" [F27]`
   - N073 · "Since twenty April twenty twenty-six, banks can't do rupee forex derivatives with their own related parties." Card `N: "20 Apr 2026 (A.P. (DIR) 07): related-party bar, Ind AS 24 meaning (RMIBD 2.4(vii)(a))" [F24]`
   - N074 · "Two exceptions: cancelling or rolling over existing deals, and back-to-back deals for unrelated non-resident users." Card `N: "Exceptions: (1) cancel / roll over existing · (2) back-to-back with non-related non-resident users" [F24]`
   - N075 · "For reporting, a twenty-character Legal Entity Identifier is already compulsory for every non-individual's O-T-C deal." Card `N: "LEI (20 characters): live for all non-individual OTC deals (G-secs, money market, FX, derivatives; non-derivative FX ≥ USD 1 m)" [F25]`
   - N076 · "The Unique Transaction Identifier, up to fifty-two characters, is issued, and comes into force on one January twenty twenty-seven." Card `C: status badge "UTI (≤ 52 characters): ISSUED (27 Mar 2026), COMING 1 Jan 2027" [F26]`
   - N077 · "Two more: on nineteen October, R-B-I deleted the P-V-zero-one cap of zero point two five percent of net worth." Card `C: trap card "Old: gross PV01 of non-option rupee derivatives ≤ 0.25 % of net worth → DELETED 19 Oct 2026 (RBI/2026-27/294)" [F34]`
   - N078 · "And since twenty-two September, novation, handing a deal to a new counterparty, runs market-maker to market-maker only, never between two users." Card `N: "Novation (RBI/2026-27/263, 22 Sep 2026): transferor & transferee = market-makers · remaining party = user / market-maker / CCP · no user-to-user" [F35]`
   - N079 · "It needs the remaining party's consent, the mark-to-market paid upfront, a three-way agreement, and a report to the trade repository." Card `N: "Consent + MTM upfront + tripartite agreement + CCIL-TR" [F36]`
   - N080 · "Now write this down: the big numerical of this autumn, the Foreign Exchange Risk Reserve, or F-E-R-R." Card `S: reserve jar at RBI labelled "FERR" [F30]`
   - N094 · "Pause check for chapter three. Two quick questions." Card `C: pause-check card "Ch 3 Check (2 Qs)"`
   - N095 · "First: what's R-B-I's cap today on gross P-V-zero-one in rupee swaps?" Card `S: check card "PV01 cap?"` · H: 3 s
   - N096 · "None. R-B-I deleted it on nineteen October twenty twenty-six." Card `N: "✓ No cap (deleted 19 Oct 2026)" [F34]`
   - N097 · "Second: can two group companies novate a swap directly between themselves?" Card `S: check card "User ↔ user novation?"` · H: 3 s
   - N098 · "No. Novation moves a deal from one market-maker to another, never from user to user." Card `N: "✓ No (market-maker to market-maker only)" [F35]`
   - N100 · "Final mixed check: three quick traps." Card `C: mixed-check card "3 Qs"`
   - N101 · "One: an exporter sells five million dollars forward at eighty-six. What's the reserve?" Card `S: check card "Exporter sells USD 5 m @ ₹86 · FERR?"` · H: 4 s
   - N102 · "Zero. The reserve applies only when the user buys foreign currency, and an exporter sells it." Card `N: "✓ Zero (exporter sells FC)" [F32]`
   - N103 · "Two: the I-S-D-A Schedule says Mumbai business days; the Confirmation says London. Which governs that trade?" Card `S: check card "Schedule: Mumbai · Confirmation: London"` · H: 3 s
   - N104 · "London. The Confirmation wins for its own trade." Card `N: "✓ London (Confirmation prevails)" [F17]`
   - N105 · "Three: on thirty-one December twenty twenty-six, is the Unique Transaction Identifier compulsory?" Card `S: check card "UTI on 31 Dec 2026?"` · H: 3 s
   - N106 · "Not yet. It starts on one January twenty twenty-seven, while the Legal Entity Identifier is already live." Card `N: "✓ Coming 1 Jan 2027 (LEI live)" [F25, F26]`
   - N107 · "Blank branch on our map. Four seconds: name the two nodes we added today." Card `M: blank branch on the Module C map` · H: 4 s
   - N108 · "First, Derivatives: rules. User classes, the thirteen-month exemption, I-S-D-A precedence, and FEDAI, FIMMDA and F-B-I-L." Card `M: fill node "Derivatives: rules"`
   - N109 · "Second, this year's changes: no rebooking, five million dollars, the reserve, related parties, novation, identifiers, and no P-V-zero-one cap." Card `M: fill node "2026 changes"`
   - N110 · "You can now answer questions on Indian market developments and R-B-I's derivative rules, as at thirty-one December twenty twenty-six." Card `C: "You can now" card "C6.5 · scope: rules, bodies, milestones & 2026 changes (pricing and payoffs: earlier classes)"`
   - Header "Say it right" → "R-B-I"; "O-T-C"; "I-S-D-A"; "F-E-R-R"; "P-V-zero-one"; "C-R-R"; "C-C-I-L"; "I-F-S-C"; "N-S-E"; "A-I-Fs"; "F-B-I-L"; "FIMMDA" (FIM-da); "FEDAI" (FAY-dai); "Modified MIFOR" ('MY-for'); "MIBOR" ('MY-bor'); "dollar-rupee" for USD-INR; "section forty-five V"; "Mr. Ramesh", "Ms. Kavitha"; years in words.
   - Header "Length" → "1,801 spoken words (109 lines; 0 > 25 read aloud) ÷ 140 wpm = 12.86 min + 74 s holds ≈ 14.1 min (≈ 14.7 read aloud)". Header "Holds": add "homework 5 s; warm-up homework 5 s".

### Lows
1. **Low · `voice_class.md` / `voice_page_class.html` were built from this unreviewed draft.** Rebuild both after the
   fixes (`voice_blocks.py --target 9000 --max 10000`), check the word count is 1,801, and run
   `tools/drive/sync_narration.sh C09b` at the lock.
2. **Low · "Tonight" and room cues** (N001, N002, N010, N107, N113 in the draft). Gone with findings 2, 3 and 7.
   Nothing more to do.
3. **Low · Header housekeeping.**
   - Title: "and 2026 changes" is fine.
   - Status → "c2 (date): review c1 fixes applied" (and c3 at the lock).
   - "Facts: C09b_fact_sheet" → "`research/bfm/facts/C6.5_C09b.md`, rows [F1]–[F39] by position".
   - "Sums: C09b_numericals. Practice: C09b_practice." → "`numericals.md`, `practice.md`, `map_nodes.md`".
   - "Not in this video": "swaps and FRAs (earlier derivatives class)" ✓; add "currency-option and futures mechanics (earlier classes)"; "detailed ALM and IRRBB (next module)" ✓.
   - Chapter time estimates → recompute after the fixes (Ch 3 ≈ 5 min).
4. **Low · `practice.md` and `numericals.md` housekeeping beyond H1.**
   - Practice line 2: "written from C09b_fact_sheet" → "written from `research/bfm/facts/C6.5_C09b.md`".
   - Q5 answer: "FBIL was incorporated on 9 December 2014" → "FBIL was formed in December 2014".
   - Q3 ✓, Q4 ✓, Q8 ✓.
   - Numericals line 2: "(+ − × ÷ % √, 12 digits) … verified by Python" → "(+ − × ÷ % √ Tax+ Tax−, 12 digits), each solved two independent ways".
   - The "Warm-up · Last class homework check (N003–N005)" block → C09's protective put: data "100 shares @ ₹500 + long put K ₹500, premium ₹12; S_T ₹450". Way 1: `450 − 500 = −50 × 100 = −5000; 500 − 450 = 50 × 100 = 5000; 12 × 100 = 1200; −5000 + 5000 − 1200 = −1200`. Way 2: `floor (500 − 500 − 12) × 100 = −1200`. Net loss ₹1,200 (N003–N004).
5. **Low · `map_nodes.md`.**
   - Line 2: "(matching module_C.md §C09b)" → "(matching `plans_C.md` §C09b)".
   - Milestones bullet → "Currency futures (29 Aug 2008), IRF (2003 / Aug 2009 / cash-settled Jan 2014), timeline 1998 → 1999 FRA / IRS → 2003 options → 2017 IR options → 2020 IBU NDFs [F21, F22, F38]".
   - Add "CCIL Trade Repository (OTC FX / IRD / credit; IRD within 30 min) [F39]" under 2026 changes or Documents.
   - Sectoral bullet: "& Single-name CDS (no individuals)" → "& CDS / TRS (no individuals; no related-party reference entity)".
6. **Low · Notes for other sessions (not C09b fixes; for `C/STATUS.md`).**
   - **Module A session:** A06 c4 N048's card says "FERR … users above USD 2 m buying foreign currency" (stale since 3 Dec 2026 → "user current-account hedges buying FC; any size from 3 Dec 2026, MSEs exempt"), and the line speaks "C-zero-eight" (a lesson code; FERR is taught in C09b).
   - **Shared files:** the `regulatory_updates.md` row 92 and `plans_C.md` §C09b changes listed in H1.
7. **Low · Hand-over to D01 (note for D01's review).**
   - C09b now ends on the FERR homework (USD 1.5 m @ ₹87, large importer, late Dec 2026 → **₹2,61,00,000**; keys `1500000 × 87 = 130500000 × 20 % = 26100000`; check `1500000 × 20 % = 300000 × 87`). It also ends on the preview "are customer deposits assets or liabilities?" and the goodbye "…a fresh module is waiting for you".
   - D01's draft warm-up (N002–N006) recalls SLR and integrated treasury instead, and says "Put your phone on silent". At D01's review:
     - answer this homework in one line, with the keys on a card (saying "any size now, so the old two-million line doesn't save it");
     - its N011–N012 then pick up the deposits question;
     - check D01's greeting "welcome to Module D" against this goodbye (no clash ✓).
   - D01's "Meera at Deccan Commercial Bank" is D01's own story question (Meera is South Bank's dealer in C04b–C09b).
8. **Low · Lock housekeeping.**
   - Delete `review_pending.md`.
   - `greetings.md`: "C09b (draft)" → "C09b", with the new lines.
   - Add C09b to the CLAUDE.md "Resume here" line through `C/STATUS.md`, noting "FERR threshold removed 3 Dec 2026 (A.P. (DIR) 30): A06 N048 card and `regulatory_updates.md` to update".

**Counts: 1 H (1) · 6 M (2–7) · 8 L.**

## Examiner block (10 hard questions from the syllabus and fact sheet; answerable after the fixes?)
| # | Question (our words) | Answer | Where | Answerable? |
|---|---|---|---|---|
| 1 | An exporter cancels a USD-INR forward with Bank A on 18 Nov 2026 and asks Bank B to rebook it. Bank B: (a) may rebook up to USD 5 m (b) may rebook with documents (c) must refuse; rebooking is barred with any AD (d) may rebook if non-retail | c | N065–N066 | yes |
| 2 | As at 31 Dec 2026, an importer (not an MSE) books a USD 1.5 m current-account hedge on 20 Dec 2026. FERR: (a) nil, below USD 2 m (b) 20 % of the excess (c) 20 % of the full INR notional (d) 10 % | c | N082a–N082b, N090 (H1) | yes after fix (draft teaches (a)) |
| 3 | FERR is NOT required on: (a) a large importer's hedge (b) a micro enterprise's import hedge (c) an AD's own hedge buying FC (d) a user hedge booked after 3 Dec 2026 above USD 2 m | b | N082b (H1) | yes after fix |
| 4 | FERR balances: (a) earn the SDF rate (b) count towards CRR (c) are HQLA (d) earn no interest and sit over and above CRR | d | N084 | yes |
| 5 | Suitability and appropriateness due diligence is not mandatory for: a 12-month plain-vanilla FX forward / an 18-month forward / a structured option / a rupee IRS | 12-month plain-vanilla forward | N031–N032, N037–N038 | yes |
| 6 | If an ISDA Schedule and a trade Confirmation conflict, for that trade: Schedule / Master Agreement / Confirmation / both void | Confirmation | N044–N045, N057–N058, N103–N104 | yes |
| 7 | Which was incorporated in 1998? FEDAI / FIMMDA / FBIL / CCIL | FIMMDA | N049–N050, N061 | yes |
| 8 | Since 12 Oct 2026, an AD may offer an INR NDDC to a non-resident user: for any purpose / only for hedging / not at all / only via an exchange | only for hedging | N071–N072 | yes |
| 9 | The Unique Transaction Identifier for OTC derivatives: is live since Mar 2026 / takes effect 1 Jan 2027 / is 20 characters / applies only to individuals | 1 Jan 2027 | N076, N105–N106 | yes |
| 10 | In India, currency futures commenced in: 2003 / 2008 / 2009 / 2017 (and its variant: interest rate options were introduced in…) | 2008 (IR options 2017) | N054, N055a (M4) | yes; the variant only after the fix |

All 10 are answerable from what is spoken after the fixes. As drafted, Q2 is answered wrongly (the old USD 2 m line),
Q3 fails, and Q10's variant fails.

## Depth, book and teaching-method checks
**Depth (`depth/C.md` C6.5 and the "Add to our plan" table):**
- Board-approved risk policy plus suitability / appropriateness ✓ (N029–N033; both terms now defined, N030).
- ISDA chain and which prevails ✓.
- FIMMDA / FEDAI / FBIL ✓ (founding years checked).
- Market-makers vs users; insurers and MFs only if their regulators allow ✓.
- Single-name CDS on corporate bonds ✓.
- Cancellation and rebooking, **now changed** ✓ (taught as the 10 Oct 2026 bar).
- Milestones ✓ (made consistent with C08, M4).
- The 2025–26 changes ✓, with FERR corrected to 3 Dec 2026 (H1).
- Outdated class statements (`depth/C.md` §3): "cancel and rebook freely" appears only as the misconception.

**Book (Unit 24 §24.5; `iibf_book.md` method):**
- (1) **Add:** the CCIL trade repository (M4, N075a); the timeline 1998 / 1999 / 2003 / 2017 (M4, N055–N055a).
- **Leave on cards or out:**
  - ISDA cleared by FIMMDA / FEDAI with RBI's concurrence; dual jurisdiction (not voiced; not core);
  - the bank exchange-membership norms (C08 ✓);
  - FBIL's MIBOR timing (C08b ✓).
- (2) **Stale book statements:**
  - "book, cancel and rebook" → the N031 / N065 trap;
  - "declaration basis subject to a ceiling / ETCD limit = higher of turnover averages" → gone (USD 5 m per facility; recalled in N006);
  - MIFOR / LIBOR → C08b.
- (3) **Book worked kinds:** none for §24.5 (no sums). Our FERR sum is the plan's.

**Teaching-method checklist (`teaching_method.md` §7):**
| # | Result |
|---|---|
| 1 | N.A. for the AI line (owner removed it); rule version ✓ (after finding 4); why-it-matters ✓ N007 (backed by `fullpaper_tagged.csv`: 27 / 100, Q93); goal: N008 states the promise, but the draft has no explicit one-line goal. Acceptable: the five tabs on screen are the goal |
| 2 | **No** in the draft (made-up call sum; a market-maker recall that duplicates N017) → finding 2 (C09 homework + C08 user-class / USD 5 m recall) |
| 3 | ✓ N013 (yes / no split) |
| 4 | ✓ three chapters, one idea each (who and protection; documents and bodies; 2026 changes); Ch 3 ≈ 5 min |
| 5 | ✓ N040, N062 |
| 6 | ✓ the opening question is answered in N064–N066 |
| 7 | ✓ names-first cards; "F-E-R-R" introduced with its full name (N080); novation defined in N078 after the fix |
| 8 | ✓ (draft N084 at 35 words → finding 1) |
| 9 | ✓ (no rebooking: plain N065, stressed N066 card, question N013 / Q1) |
| 10 | ✓ rebooking (N013), suitability for every forward (N031), Schedule vs Confirmation (N044), FIMMDA year (N050), FERR size line (N082a after the fix) |
| 11 | ✓ two items per chapter, holds ≥ 3 s, answers with a reason |
| 12 | ✓ N100–N106 |
| 13 | ✓ full (N086–N091), try (N092–N093), error line (N090); keys spoken in words, shown on cards. No faded step: acceptable for a single-formula sum (the plan asks for one) |
| 14 | ✓ ("operational difficulties" is not voiced; no unsupported "why") |
| 15–19 | ✓ on paper (a cue per line; build checks later) |
| 20 | ✓ the lease analogy with its limit (N046–N047) |
| 21 | ✓ blank map, then fills; "you can now" with the C6.5 card (code on the card only, after the fix) |
| 22 | ✓ N112 after everything is answered |
| 23 | ✓ rebooking, FERR, non-retail, Confirmation: each ≥ 5 uses, half as questions |
| 24 | **No** in the draft (USD 2 m threshold, CDS "credit risk classes", CDDC, April-ban history, Dec 2013 IRF) → findings 1, 4, 5, 6 |
| 25 | ✓ N007 backed by `importance_map.md` / `fullpaper_tagged.csv` |
| 26 | ✓ |
| 27 | ✓ (own story and sums; the book's text not reused; the ISDA order is a standard fact) |
| 28 | **No** in the draft (8 lines > 25, digits, initialisms) → finding 7 |
| 29 | **No** in the draft (the greeting repeats C09's goodbye; A16b's goodbye) → finding 2 |
| 30 | ✓ after the fixes (examiner block) |

## Flow check (after fixes)
- **Warm-up:** new greeting picks up "the rulebook"; notifications off; C09 homework (₹1,200 net loss, keys on the
  card); C08 recall (₹500 cr / ₹1,000 cr; USD 5 m, separate for exchanges); exam signal; this autumn's changes.
- **Opening:** Meera's desk at South Bank; Mr. Ramesh cancels his forward and asks to rebook; yes / no split.
- **Chapter 1:**
  - who may deal: s. 45V; market-makers vs users (recalled); retail / non-retail buckets; opt down / up;
  - mid-market mark; covered / structured, leveraged barred (recalled); sectoral regulators; CDS not for individuals;
  - protection: Board policy and front ≠ back office; suitability vs appropriateness defined; trap: the 13-month
    exemption; escalation;
  - two-item check (₹400 / ₹900 cr → retail; six-month forward exempt).
- **Chapter 2:**
  - recall (CDS); ISDA three layers; trap: Confirmation > Schedule > form (s. 1(b)); lease analogy and its limit;
  - FEDAI 1958, FIMMDA 1998 (trap), FBIL Dec 2014 and its benchmarks;
  - milestones (C08's dates) and the developments timeline (1998 → 1999 → 2003 → 2017);
  - two-item check.
- **Chapter 3:**
  - recall (FBIL promoters); Mr. Ramesh answered (no rebooking; rollover allowed); USD 5 m (not 100 m) and the
    undertaking;
  - NDDCs only through IBUs / SPDs, non-residents hedging only; related-party bar and its two exceptions;
  - LEI live, CCIL trade repository, UTI from 1 Jan 2027; PV01 cap deleted; novation defined, market-maker to
    market-maker, its conditions;
  - FERR: 20 %, cash with RBI; user import-side current-account hedges; the old USD 2 m line gone from 3 Dec, MSEs
    exempt; AD own hedges; no interest, over CRR, not HQLA, daily report; exporters outside;
  - Sum (₹5.16 cr) with the error line and a check; your turn (₹6.84 cr);
  - two-item check.
- **Close:** mixed check (exporter → zero; Confirmation; UTI not yet); blank map; you can now; homework (USD 1.5 m →
  ₹2.61 cr, for D01's warm-up); preview of D01's deposits question; new goodbye closing the treasury module.

Every spoken figure matches its card, `numericals.md` and `practice.md` after the fixes. The lesson runs about 14.1
minutes written, 14.7 read aloud.
