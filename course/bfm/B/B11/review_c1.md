# B11 · "Credit risk controlled" · independent review c1

- **Lesson:** B11, class edition, script **c2** (`script_class.md`, N001–N098), with `numericals.md`, `practice.md`,
  `map_nodes.md`, `self_check.md`, fact sheet `research/bfm/facts/B5.3-B5.6_B11.md`
- **Date:** 2026-12-02 · **Reviewer:** independent agent (fresh context) · rule cut-off 31 Dec 2026
- **Lenses:** subject expert, examiner, beginner bank officer · lesson spec, teaching-method checklist, depth checklist
  `depth/B.md` §B5.3–B5.6, IIBF book Unit 15 (sections 15.6–15.10, read with `tools/research/book_unit.py B5`)
- **Primary texts opened today (rbi.org.in):** Credit Risk Management Directions 2025 (Id 13153), Concentration Risk
  Management Directions 2025 (Id 13152), Resolution of Stressed Assets Directions 2025 (Id 13145), IRACP Directions 2025
  (Id 13146), Fraud Risk Management Directions 2026 (Id 13641), Asset Classification, Provisioning and Income Recognition
  (ECL) Directions 2026 (Id 13400), Risk Management Systems in Banks 1999 (Id 85), Guidance Note on Credit Risk
  Management 2002 (Id 906).

## Verdict: **ADOPT WITH FIXES**

The lesson is well built: the spine (transaction → monitoring → portfolio → LRM), the trap cards (CC/OD has no SMA-0,
"wait for 90 days", LRM self-review), and almost every regulatory number check out against the current Directions. One
High finding: the LRM review frequency by risk (high 3 months / average 6 months / low 1 year) is not in any RBI text
we can find. It is taught in two lines, a pause-check question and practice Q7. The fact sheet cites a Guidance Note para
8.4.4 that does not exist. Also, the "3 to 6 months" timing for high-value loans mixes up two different RBI rules. Fix
these, plus the Medium items below, then re-review (c2).

## Findings

| # | Sev | Location | Finding | Fix | Source (URL + para) |
|---|---|---|---|---|---|
| 1 | **High** | N082 (cue), N083, N087–N088, N089 summary bar, `practice.md` Q7, `map_nodes.md` node 4, fact sheet F27 | **We find no primary source for the "high risk 3 months · average 6 months · low risk 1 year" LRM frequency.** RMS 1999 §3.2.7 says only that high-value loans are reviewed "usually within three months of sanction/renewal, or more often when factors point to deterioration". GN 2002 ch. 8 has paras 8.4.1–8.4.3 and 8.5, and **no para 8.4.4**. The nearest RBI text (GN 2.4, rating-scale use) says, as an example, that a bank *could* keep surveillance of grade-5 exposures quarterly and grade-3 half-yearly. That is monitoring by rating grade, not LRM, and has no "1 year". The deep-research report gives the same figures with the made-up para. | Delete the 3m/6m/1y schedule. Teach what the source says: high-value loans within **3 months** of sanction or renewal, and more often when warning signs appear; reviews also target other accounts that look risky. Change the twist question N087–N088 to "within how long of sanction is a high-value loan reviewed? Three months". Rewrite practice Q7 (b) as "30–40 % yearly; high-value loans within 3 months of sanction", fix the summary bar and map node 4, and correct F27 (remove 8.4.4 and the frequency claim). | RMS 1999 §3.2.7 https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=85 ; GN 2002 ch. 8 (8.4.2, 8.5) and §2.4 example https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=906 |
| 2 | **Medium** | N082 | "High-value loans are reviewed within **three to six months** of sanction or renewal" merges two rules. The **3 months** figure is RMS §3.2.7, for high-value loan reviews. The **3–6 months** figure is RMS §3.2.1 (evaluate the *quality of credit decisions* within a reasonable time, say 3–6 months) and GN 8.4.2 (fresh and renewal proposals reviewed within 3–6 months of sanction). An exam asking about high-value loans expects "3 months". | Say: "High-value loans are reviewed within three months of sanction or renewal, sooner if warning signs appear." If wanted, add one line: "The quality of credit decisions is judged within three to six months." | RMS §3.2.1, §3.2.7 (Id 85); GN 8.4.2 (Id 906) |
| 3 | **Medium** | N035 | "Limit renewals cannot slip past six months" is wrong as a rule. IRACP para 16 says regular and ad hoc limits must be reviewed or regularised **within three months** of the due date (or date of ad hoc sanction). **180 days** without review is the NPA trigger (para 42(5)). The cue "review ≤ 3–6 months" repeats the blur, and F10's "delay > 6 months undesirable" is not in the text. | Say: "Limits must be reviewed within three months of the due date; left unreviewed for one hundred eighty days, the account turns N-P-A." Fix the cue and F10. | IRACP Directions 2025 paras 15, 16, 42(5) https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13146 |
| 4 | **Medium** | Ch. 1 (after N019) | **Transaction-level prudential limits are missing.** RMS §3.2.2 and book 15.7 list benchmark financial ratios (current ratio, debt-equity, DSCR, ISCR, profitability), single/group exposure limits, industry/sector limits, limits on sensitive sectors, and the maturity profile of the loan book. Deviations are allowed only under conditions the Loan Policy states, with a named approver. The book also lists what the Board-approved Loan Policy must set out: delegation of powers, appraisal, rating standards, pricing, LRM. This is a natural "which is not a prudential limit" question, and `depth/B.md` B5.4 asks for a transaction-level checklist card. | Add one line and a checklist card: "Loan policy sets prudential limits: benchmark ratios like D-S-C-R and debt-equity, exposure and sector caps, and the loan book's maturity mix, with deviations only by a named authority." | RMS §3.2.2 (Id 85); book 15.7 |
| 5 | **Medium** | N066–N067 | Active portfolio management: the reasons are thin. The book (15.9) and GN 4.3 give three motivations: less demand (disintermediation), more supply (capital mobility), and lower returns with risk mattering more. They also name new opportunities (pass-through certificates, syndication, project and structured finance) and new tools (**secondary loan trading**, securitisation, credit derivatives). The script names only disintermediation and "trim concentration, free capital". | Widen N067 to name the three drivers and the three tools (loan trading, securitisation, credit derivatives), and say B11b covers the last two in depth. Keep within 25 words: split into two lines if needed. | GN 2002 §§4.1–4.3 (Id 906); book 15.9 |
| 6 | **Medium** | Ch. 3 (N056–N062), trap cards | **No trap card for the old exposure norms.** Before the LEF (from 1 Apr 2019) the limits were 15 % single and 40 % group of *capital funds*, and RMS 1999 §3.2.2 still prints a "substantial exposure limit" of 600–800 % of capital funds. Old figures like these turn up as wrong options (practice Q6 already offers 40 %). The course rule is that old figures are taught as trap cards. | Add a dated trap card after N060: "15 % / 40 % of capital funds ✗ (pre-2019 norms) → 20 % (+5 %) / 25 % of Tier 1 ✓." Optionally add a short line on the exceptions: single NBFC 20 % with no Board +5 %; gold-loan NBFC 7.5 % of capital funds. | Concentration Risk Directions 2025 paras 15–16, NBFC limits (Id 13152); RMS §3.2.2 (Id 85) |
| 7 | **Medium** | N093–N094, `map_nodes.md` | The map does not match. The script adds **four** map nodes (M cues at N025, N046, N067, N084, and four nodes in `map_nodes.md`). The blank-map recall asks for "three control nodes" and fills "Portfolio and LRM" as one box. Recalling a blank map only works if the boxes match what was built. | Make it four boxes: transaction controls · monitoring & SMA · portfolio · loan review. Change N093/N094 to say four, and change the H 5 s cue. | lesson spec (closing map filled from memory); `map_nodes.md` |
| 8 | **Medium** | N021, N025, N037, N040 (beginner) | Acronyms are spoken without being expanded or explained. **C-R-M-D** (Credit Risk Management Department) is first spoken at N021 with no expansion. **R-A-R-O-C** (N025) is neither expanded nor explained. **R-M-C-B** and **C-B-S** (N037) are not expanded. **C-R-I-L-C** (N040) is never expanded (Central Repository of Information on Large Credits). The "Say it right" block helps the voice, not the learner. | Expand each at first use, briefly. Examples: "the Credit Risk Management Department, C-R-M-D"; "R-A-R-O-C, risk-adjusted return on capital: price must earn enough on the capital the loan uses"; "the Board's Risk Management Committee approves E-W-S triggers built into the core banking system"; "C-R-I-L-C, R-B-I's large-credit database". | teaching method (terms explained at first use) |
| 9 | Low | N065 | Credit VaR is presented without a caveat. Book 15.8 notes that portfolio VaR models matter once banks move to the advanced (FIRB/AIRB) approaches, and Indian banks are still on the Standardised Approach. The 99 %, 1-year figure is RBI's RAROC example (GN 9.8). "Typically" is fine. | Add a cue note or half a line: "a model idea; Indian banks still use the standardised approach for capital." | GN 2002 §9.8 (Id 906); book 15.8 |
| 10 | Low | Ch. 3 | Portfolio-level measures are missing from book 15.8 and RMS §3.1: external factors (economy, commodity/forex/interest swings, sanctions, policy) vs internal factors (weak loan policy, no concentration limits, over-reliance on collateral, poor pricing, no LRM). Also missing: rapid portfolio reviews and stress tests when conditions change, and different review schedules for different borrowers. | One line or a card: "Portfolio risk has external causes and internal causes", with three of each. | RMS 1999 §3.1 (Id 85); book 15.8 |
| 11 | Low | Ch. 4 | Two LRM points are missing. The Loan Review Policy must be **reviewed annually by the Board** (RMS §3.2.7). The responsibility for setting or confirming ratings rests with the loan review function (RMS §3.2.3). Also missing: small retail accounts are reviewed by exception (weak segments) and by sample (book 15.10). | Add to N078 or a card: "a Board-approved Loan Review Policy, reviewed every year". | RMS §3.2.3, §3.2.7 (Id 85) |
| 12 | Low | N020 | "An Approval Grid of three or four officers": the text says "**at least** 3 or 4 officers". | Say "of at least three or four officers". | RMS §3.2.1 (Id 85) |
| 13 | Low | N084 | "On-site at the sanctioning branch": GN 8.5 says the branch **that appraised the advance and where the main operative limits are made available**. Close enough, but "appraising branch" is the exam wording. | Say "at the branch that appraised the loan". | GN 2002 §8.5 (Id 906) |
| 14 | Low | N046 | The official title is *(Commercial Banks – Asset Classification, Provisioning and Income Recognition) Directions, 2026* (RBI/DOR/2026-27/398, **27 Apr 2026**, in force 1 Apr 2027). "Expected Credit Loss Directions" is a nickname. | Keep the nickname in speech if you like, but put the full title and date on the card and in F17 (F17 cites "IRACP25 repeal note"; cite 13400 para 2 instead). | ECL Directions 2026, para on commencement (Id 13400) |
| 15 | Low | N041 | "Across all loans": para 16 excludes agricultural advances under crop-season norms. | Add "(except crop loans)" on the card. | RSA Directions 2025 para 16 (Id 13145) |
| 16 | Low | N045 | Review Period: the 30-day review applies on default (RSA para 23, ch. III). But the 180-day implementation deadline and the extra provisions apply only at **₹1,500 crore and above** (para 43). The line is fine as spoken. F16 should note the ₹1,500 crore scope next to the 20 %/15 % provisions so a later edit does not attach them to ₹5 crore. | Fact sheet F16 only. | RSA Directions 2025 paras 23, 42–43, 47 (Id 13145) |
| 17 | Low | N014 cue, F1 | The cue label "CRMD 2025 para 6" reuses **CRMD** for the *Directions*, while the lesson uses C-R-M-D for the *Department*. A learner who sees the card will be confused. | Label the Directions "CRM Directions 2025". | — |
| 18 | Low | N002–N004 | The warm-up checks "last class's homework" (Z-score ratios), but B10 has no script folder yet. | Record in `B/STATUS.md` that B10's homework must use these exact ratios (X1 0.05 · X2 0.10 · X3 0.05 · X4 0.50 · X5 0.90). | — |
| 19 | Low | N096, `numericals.md` homework | "Does that breach LEF?" The honest answer is "it crosses the normal 20 % ceiling, so it is a breach unless the Board has approved the exceptional extra 5 %." The numericals say this, and B11b N003 answers "needs Board approval". This is fine, but the question invites a yes/no. | Reword: "Is it within the normal L-E-F ceiling, and if not, what would make it allowed?" | Concentration Risk Directions para 15 (Id 13152) |
| 20 | Low | N007 | "Appear repeatedly in B-F-M" is an evidence claim the plan's evidence line does not support for SMA or LEF (B11's tagged evidence is mostly securitisation and CDS, which are B11b). | Soften: "S-M-A buckets, L-E-F limits and loan review are classic exam points." | `plans_B.md` §B11 Evidence |

**Checked and correct (spot-checks and full checks):** Guidance Note mandatory (CRM Dir. para 6) · independent
appraisal, no reliance on outside or borrower's in-house consultants (para 7) · sensitivity tests "especially for
infrastructure", delays and cost overruns (para 8) · parent debt not infused as SPV equity (para 9) · CIRs from CICs
(para 11) · LEI ≥ ₹5 cr, 20-digit, no new / renewal / enhancement (paras 63–65) · current/OD account rule at ₹10 cr with
10 % share, otherwise collection accounts, remit within 2 working days (paras 91C–91F) · stock statements ≤ 3 months,
older = irregular (IRACP para 15) · MIS for early detection (IRACP para 28) · RMCB approves EWS indicators, EWS integrated
with CBS, TAT preferably ≤ 30 days (FRM paras 13–14, 16) · RFA ≥ ₹3 cr on CRILC within 7 days, decision within 180 days
(FRM paras 22, 29, 31) · SMA-0/1/2 and no SMA-0 for CC/OD (RSA para 15) · CRILC ≥ ₹5 cr monthly, weekly defaults by
Friday (RSA paras 17–18) · Review Period 30 days (RSA para 4(13), 23) · LE ≥ 10 %, 20 % +5 % Board, 25 % group, base Tier 1
(Concentration Dir. paras 4, 14–16) · control > 50 % voting, economic interdependence ≥ 50 % of receipts or expenditure
(paras 20–21) · REIT sub-limit 10 %, CME 40 % / direct 20 % (paras 94A, 98A) · approval grid, CRMD officer with no
volume or profit targets, majority, dissent recorded (RMS §3.2.1) · rating assessment repeated twice a year, delinked from
renewal, updated quarterly or at least half-yearly, migration studies (RMS §3.2.3) · risk-based pricing (RMS §3.2.4, GN
9.8 RAROC 99 % one year) · LRM objectives (RMS §3.2.6), independence and reporting to the Board or its Committee, 30–40 %
a year, all loans above a cut-off (RMS §3.2.7) · 5–10 % random sample, group concerns, on-site at the branch, no factory
visits (GN 8.4.2, 8.5) · steel/cement correlation (GN 4.2; an RBI example, not coaching material) · ECL Directions in
force 1 Apr 2027 (Id 13400).

**Wrong paragraph citations noticed:** F27 "GN02 8.4.4" (does not exist). F17 "IRACP25 (repeal note)" should be ECL
Directions 2026 (Id 13400). `fix_report_c2.md` cites FRM paras 14–16 for RFA (RFA is paras 22, 29, 31; 14 is the TAT),
already noted in `review_pending.md`. The deep-research report repeats the 8.4.4 citation.

## Examiner: 10 hard questions (learner has watched only B11)

| # | Question (our own) | Key | Answerable? |
|---|---|---|---|
| 1 | Under RBI's credit audit guidance, credit audit is normally conducted: (a) at the borrower's factory (b) at the branch that appraised the advance, with no visit to the borrower's premises needed (c) at the Zonal Office only (d) by the statutory auditor | b | **yes** (N084) |
| 2 | Which is **not** a stated objective of LRM? (a) spot loans developing weakness early (b) judge adequacy of loan-loss provisions (c) set branch business targets (d) inform top management on credit administration | c | **yes** (N076) |
| 3 | Reviews of high-value loans under LRM should usually be undertaken within ___ of sanction or renewal: (a) 1 month (b) 3 months (c) 6 months (d) 1 year | b | **no**: the lesson says "three to six months" (finding 2) |
| 4 | A bank's Loan Review Policy should be reviewed by the Board: (a) monthly (b) quarterly (c) annually (d) once in three years | c | **no**: not taught (finding 11) |
| 5 | Motivation for active credit portfolio management includes all **except**: (a) disintermediation (b) capital mobility raising supply (c) lower returns, so risk matters more (d) a rule that loans must be held to maturity | d | **partly**: only (a) is taught (finding 5) |
| 6 | Which is **not** normally a prudential limit in a bank's loan policy? (a) benchmark debt-equity / DSCR (b) industry exposure limit (c) maturity profile of the loan book (d) minimum dividend payout of the borrower | d | **no**: prudential limits not taught (finding 4) |
| 7 | Tier 1 capital ₹12,000 cr. The maximum exposure to a group of connected counterparties is: (a) ₹2,400 cr (b) ₹3,000 cr (c) ₹3,600 cr (d) ₹4,800 cr | b | **yes** (N060, method from N061–N062) |
| 8 | A CC account stays continuously above drawing power for 62 days. Classification: (a) SMA-0 (b) SMA-1 (c) SMA-2 (d) NPA | c | **yes** (N041–N044) |
| 9 | A bank must not base its appraisal on reports by: (a) its own credit officers (b) outside consultants, especially the borrower's in-house consultants (c) a CIC (d) its CRMD | b | **yes** (N015) |
| 10 | Regular and ad hoc working capital limits must be reviewed within ___ of the due date; if left unreviewed for ___ the account becomes NPA: (a) 1 month; 90 days (b) 3 months; 180 days (c) 6 months; 1 year (d) 6 months; 180 days | b | **no**: the lesson says "six months" and invites (d) (finding 3) |

**Score:** 5 yes, 1 partly, 4 no. All four gaps (and the partial one) are closed by findings 2–5 and 11.

## Beginner bank officer
- The flow is easy to follow: the Narmada Textiles file sets up the question and N033 returns to it. Each rule comes as
  the answer to a question. The CC/OD SMA trap is explained well and comes back three times.
- Jargon jumps: C-R-M-D, R-A-R-O-C, R-M-C-B, C-B-S and C-R-I-L-C are never expanded in speech (finding 8). "Tier one
  capital" is assumed from earlier B lessons, which is acceptable.
- N037 and N045 each pack two rules and three acronyms into one line. Split them, or slow them with a hold.
- The Narmada story is dropped after N035. A short return in the close would tie it off ("Narmada: stock statement
  irregular, E-W-S alert, watch for S-M-A"). Optional.

## Spec and teaching-method checks
| Check | Result |
|---|---|
| Spoken words 1,600–2,000 | **1,764** by our count (the header says 1,771) ✓ |
| Lines over 25 words | 0 ✓ |
| Lesson codes spoken | none ✓ |
| AI-voice / tutor disclosure, human persona | none ✓ |
| One goodbye, last line | N098 only ✓ |
| Per chapter: ≤ 1 pause check, end-of-chapter recall, "one thing to remember" | Ch1–Ch4 each have one 3-part pause check, a recall at the next chapter's start, and a summary line ✓ |
| At most one light line per chapter | ✓ (N084 in Ch4) |
| Close order: blank map → you can now → homework → teaser → goodbye | ✓ (after a mixed check); map count wrong (finding 7) |
| Numericals two ways, basic-calculator keys, script = numericals = practice | ✓ Z = 1.565; 8000 × 20 % = 1,600, ÷ 5; 25 % = 2,000; homework 21 % vs ₹2,000 cr. All correct on an 8-function calculator |
| Old figures as trap cards | **missing** (finding 6) |
| Misconception named and broken | ✓ (rating only at renewal; wait for 90 days; diversified = uncorrelated; LRM = sanction-only / self-review, from the plan) |
| Depth checklist B5.3–B5.6 "Add to our plan" | B5.3 ✓ (EWS, SMA step) · B5.4 partly (checklist card lacks prudential limits, finding 4) · B5.5 ✓ (migration, ceilings, Credit VaR, active PM; reasons thin, finding 5) · B5.6 ✓ (objectives, independence, coverage, post-sanction scope; frequency wrong, finding 1) |

## Book check (IIBF book Unit 15, §§15.6–15.10)
Read with `python3 tools/research/book_unit.py B5`. Our words only; section numbers cited.

| Book § | Point | Decision |
|---|---|---|
| 15.6 | Control at transaction and portfolio level; MIS and a credit information system as the backbone | **Add** half a line (MIS/CIS as the base of monitoring; IRACP para 28 supports it) |
| 15.7 | The four transaction-level tools (appraisal, risk analysis, credit audit/LRM, monitoring); what the loan policy covers | **Add** as the checklist card (finding 4) |
| 15.7 | Approval grid, CRMD officer with no targets, majority, dissent | Covered (N020–N022) |
| 15.7 | Prudential limits (ratios, exposure, concentration, large exposures, maturity profile; deviations by named authority) | **Add** (finding 4) |
| 15.7 | Rating review twice a year, delinked; updates quarterly or half-yearly; migration study placed before the CRMC | Covered (N023–N024, N054–N055) |
| 15.7 | Risk pricing linked to PD and rating; other factors (collateral, relationship); no price-cutting for market share | Covered in brief (N025). Optional cue words "no price-cutting for market share" |
| 15.8 | Portfolio activities: migration, concentration, rating-grade ceilings, rating-wise industry limits, portfolio VaR | Covered (N054–N065); add the VaR caveat (finding 9) |
| 15.8 | Six measures to keep portfolio quality; external vs internal factors | **Add** one card (finding 10) |
| 15.9 | Three motivations, new opportunities, three new tools, business transformation plan | **Add** motivations and tools (finding 5); transformation-plan supports: **leave out** (low yield) |
| 15.10 | LRM = credit audit; five objectives; reviewer qualification and independence; reporting to the Board | Covered (N075–N078) |
| 15.10 | High-value loans within 3 months; all loans above a cut-off plus other risky accounts; coverage of the portfolio each year | Partly. Fix the timing (finding 2) and drop the made-up frequency (finding 1) |
| 15.10 | Depth of review (approval, rating accuracy, policy compliance, covenants, post-sanction, documentation, portfolio quality) | Covered (N079) |
| 15.10 | Credit decisions judged within 3–6 months | **Add** as a separate line if wanted (finding 2) |
| 15.10 | Small retail loans reviewed by exception and by sample | Covered in part (5–10 % sample, N081); exception basis: **add** a cue word (finding 11) |
| 15.11–15.13 | CRM, securitisation, credit derivatives | **Covered elsewhere** (B11b) |

**Stale or doubtful book points (trap cards):**
- The book prints the yearly LRM coverage as "at least 30 %" (a typo-like rendering). RBI's RMS 1999 says **at least
  30–40 %**. Teach 30–40 %. If an option reads "30 %", treat it as the nearest correct answer only when 30–40 % is not
  offered.
- Book 15.8's Covid-era wording about stress tests is fine. There are no stale numbers in §§15.6–15.10. The stale
  figures in this area are the pre-2019 exposure norms (15 % / 40 % of capital funds) and the RMS 1999 "substantial
  exposure 600–800 %": trap card per finding 6.

## Counts
- Spoken lines 98 · spoken words 1,764 (our count) · lines > 25 words 0 · exclamation marks 0 · goodbye lines 1
- Findings: **1 High · 7 Medium · 12 Low**
- Examiner: 5 yes · 1 partly · 4 no
- Practice: 7 MCQs, answers match script except Q7's frequency half (finding 1)
