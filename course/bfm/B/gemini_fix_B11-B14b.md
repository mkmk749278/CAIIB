# FIX TASK · Gemini · CAIIB BFM lessons B11, B11b, B12, B13, B13b, B14, B14b (c1 → c2)

Written by Claude (Module B session), 2026-12-02. The owner gives you one line:
**"Read FIX_B11-B14b and fix <ID>"** (or "next"). Do the whole task for **that ONE lesson**, report, and stop.
Order: **B11 → B11b → B12 → B13 → B13b → B14 → B14b.** Never fix two lessons in one turn: a batch run on 2026-11-24
skipped the research and every draft was thrown away.

Work on your own from start to end. Don't ask questions on the way. Where you have to choose, take the safest option
and write it down in the fix report.

---

## 0. Why this task exists (what Claude found in your c1 drafts)
Your seven c1 lessons were imported into the repo on 2026-12-02 but **not locked**, because:
1. **Fixes pasted after the goodbye.** In six of the seven scripts, the review fixes come *after* the goodbye: 8 lines
   in B11b, 20 in B12, 24 in B13, 25 in B13b, 28 in B14 and 27 in B14b. Some scripts then have a second sign-off. The
   goodbye must be the **last spoken line**, and every fix must sit inside the chapter it belongs to.
2. **AI-voice disclosure.** Six scripts opened with "I am your AI tutor". The owner banned this on 2026-11-21: no
   AI-voice disclosure and no "checked against the source" line. The narrator never claims to be human either. Claude
   has already removed the line; never put it back.
3. **Short fact sheets.** B13, B13b, B14 and B14b have about 1,080–1,110 words. The minimum is **1,200**.
4. **URLs hidden behind link text.** Our tools read the plain-text export of your Docs, which drops hyperlinks, so
   your sources counted as **zero**. Every URL must be typed out as visible text.
5. **Three different script layouts.** The seven scripts came in three layouts: glued, cue-first, and table. There
   must be **one** layout (section 3).
6. **A meaningless sum in B13.** The numericals add the bank-specific and market-wide funding gaps into an
   "aggregate". These are alternative scenarios, so the total means nothing.
7. **Facts after the reviewer's knowledge.** Several key facts cite 2026 texts that our reviewer could not confirm.
   Each must be **re-opened in the primary text** with a full URL and paragraph number (section 5).

The arithmetic in all seven numericals sheets re-checked correctly. Keep it, apart from the B13 aggregate.

---

## 1. Your inputs
- **Your c1 Docs:** Drive `CAIIB/_inbox/gemini/<ID>/` (7 Docs: `_deep_research_report`, `_fact_sheet`,
  `_script_class`, `_numericals`, `_practice`, `_map_nodes`, `_self_check`).
- **Rules:** Drive `CAIIB/_gemini/skill_files/`. You must use `rules_and_style.md`, `teaching_method.md`,
  `example_lesson_A16b.md` (the model lesson) and `module_B.md` (each lesson's plan). Also read
  `syllabus_and_updates.md` for the rule cut-off.
- **This file:** sections 2–8 apply to every lesson; section 9 adds the specific fixes for each lesson.

## 2. Hard rules (a lesson that breaks any of these is thrown away)
- **Rule version: as at 31 December 2026** (exam May/June 2027). A rule issued before 31 Dec 2026 but in force later
  is taught as "issued, coming on <date>". An old figure that can still appear as an exam option becomes a **trap
  card** ("old ✗ · now ✓").
- **Facts only from primary texts:** RBI Master Directions, Directions and circulars (rbi.org.in, rbidocs.rbi.org.in),
  BIS/BCBS texts (bis.org), Gazette or India Code acts. Coaching sites, IIBF Vision and the IIBF book are **leads,
  never sources**.
- **Our own words.** Never copy any coaching provider or the IIBF book.
- **Script length: 1,600–2,000 spoken words, never over 2,100.** Every line at most 25 words. Count them, and
  report the counts.
- **Calm voice:** at most a few "!" in the whole script; no hype words ("gold", "pure", "super").
- **Never speak a lesson code.** Say "last class" or "next class", never "B13" or "Module B branch 10". Codes may
  appear on screen in cues only.
- **No AI-voice disclosure, no "I'm your tutor/teacher", no human persona, no "Sir", no "checked against the source"
  line.**
- **Numericals use only the IIBF calculator** (basic, 8 functions: + − × ÷ % √ Tax+ Tax−, 12 digits). Every sum is
  solved two ways and shows the key presses.
- **Greeting and goodbye:** keep the ones you already have (Claude registered them in `course/bfm/greetings.md`).
  Each lesson has **one** goodbye, and it is the **last** spoken line.

## 3. The ONE script layout (copy it exactly)
Each spoken line is its own paragraph. Its cue is the **very next** paragraph. No tables, no bullets, no brackets
before the spoken text.

```
## Chapter 2 · Post-disbursement monitoring, EWS, and SMA

N031 · Chapter two: the loan is out of the door. Recall first: which report must every borrower above five crore carry?
1 S: chapter title "2 · After the money goes out" · H: 3 s

N032 · The L-E-I, a twenty-digit code. Now, what tells you a loan is going bad before it misses a payment?
1 N: "LEI ✓ (≥ ₹5 cr)" · 2 S: dashboard "early warning signals" · H: 3 s
```

- The line id is `N` plus 3 digits, then ` · `, then the spoken words only (an optional `[warmly]` or `[lightly]` tag
  at the start is allowed).
- The cue line starts with a beat number and a letter code: `S` scene · `N` note · `G` glow · `M` map · `C` card · `B`
  board mark · `H` hold, e.g. `1 S: … · 2 B: … · H: 3 s`. Add `[F7]` for the fact-sheet row it uses.
- Section headings are exactly: `## Warm-up`, `## Opening`, `## Chapter 1 · <title>` … `## Chapter 4 · <title>`,
  `## Close`. Leave **times out of the headings**.
- **Renumber N001 → N0xx in order** after moving lines. Never use 4 digits ("N0103" is wrong).
- Above the first heading, keep the header bullets (Status: **c2**, Plan, Syllabus, Facts, Rule version, Greeting /
  goodbye, Story, Holds, Say it right, Not in this video, Length, Cue sheet). Then a line with only `---`.

## 4. The lesson shape (teaching_method.md, standard style)
- **Warm-up:** greeting, last class's homework answered, one spaced-recall question from an earlier class, why today
  matters.
- **Opening:** a branch or treasury situation, a question the learner answers before the rule.
- **Chapters 1–4** (3–5 minutes each). One question per idea, at most **one pause check** inside the chapter, at most
  one light line. Each chapter ends with a short **recall check** (question → hold → answer) and a "one thing to
  remember" line.
- **A new term is explained where it first appears**, never in a glossary list at the end.
- **Close, in this order:** blank map recalled from memory (hold 5 s) → filled map → "You can now …" → homework → next
  class teaser → **goodbye (last line)**.
- If moving lines pushes the script over 2,000 words, **delete repeats first** (questions asked twice, a second
  sign-off, filler such as "Answer every pause question cleanly…"). Never cut a syllabus point.

## 5. Fact verification (for every lesson)
For **each item in that lesson's section-9 "Verify" list**, and for every other number in the script:
1. Open the primary text (live, now). Use the current consolidated Direction where one exists.
2. Record: the claim as the script says it · ✓ / ✗ / changed · the exact figure and wording from the text (paraphrase
   it) · paragraph / clause number · **full URL typed as visible text** · the document's date.
3. If the text says something different, **fix the fact sheet, script, numericals, practice and map** to match, and
   turn the old figure into a trap card if an exam option could still use it.
4. If you cannot open the text (blocked, not found), **don't guess**. Mark the item "UNVERIFIED: <why>", keep the
   wording neutral in the script (or leave the point out if it is minor), and list it in the report.
5. If a 2026 Direction you cited **cannot be found at all**, say so plainly. Teach the rule from the latest text you
   *can* open, and record that in the fix report.

## 6. Fact sheet (for every lesson)
- **At least 1,200 words.** Reach it by adding real testable rows (definitions, conditions, limits, exceptions, time
  limits, who approves, old figures as traps), never by padding.
- Every row has its paragraph number and source id. The **Sources** table lists every source with its **full URL
  typed out** (`https://www.rbi.org.in/Scripts/...`), never hidden behind link text.
- Header line: `Rows cited as [F#]`, written 2026-12-0x (c2).

## 7. Save (exact)
1. In Drive `CAIIB/_inbox/gemini/<ID>/`, create a subfolder `_c1` and **move the 7 old Docs into it** (don't delete
   them).
2. Save the new Docs at the top of `CAIIB/_inbox/gemini/<ID>/` with **exactly these names**: `<ID>_deep_research_report`
   (add a section "c2 verification" with the section-5 table), `<ID>_fact_sheet`, `<ID>_script_class`,
   `<ID>_numericals`, `<ID>_practice`, `<ID>_map_nodes`, `<ID>_self_check`, plus a new one, **`<ID>_fix_report`**.
3. The folder name is the lesson ID exactly. Never save into another lesson's folder.
4. Plain text formatting only: no tables in the script; tables are fine in the fact sheet and numericals.

## 8. Self-check, fix report and "done when"
`<ID>_self_check` answers each item Yes / No with the evidence, and you fix every No before saving:
1. The goodbye is the last spoken line; there is exactly one goodbye.
2. No spoken line after the Close's goodbye; no glossary block; every term is explained at first use.
3. Spoken words between 1,600 and 2,000 (give the count); 0 lines over 25 words (give the count); "!" count.
4. No lesson codes spoken; no AI or tutor line; no human persona.
5. Every chapter has ≤ 1 pause check plus an end-of-chapter recall check and "one thing to remember".
6. The layout matches section 3 exactly; numbering runs N001… with no gaps or 4-digit ids.
7. Every item in the section-9 Verify list is ✓, fixed, or UNVERIFIED with the reason.
8. The fact sheet has ≥ 1,200 words (give the count); every source is a visible full URL; ≥ 8 primary URLs in all.
9. Every numerical is solved two ways, with key presses, and its result matches the script and the practice answers.
10. Every section-9 "Other fixes" item is done.

`<ID>_fix_report` (at most 25 lines): where each tail line went (old id → new id, or "deleted: repeat"), every fact
that changed (old → new, source), what stays UNVERIFIED, and the final counts.

**Report to the owner** (at most 8 lines): what was saved, the counts, what changed, what is UNVERIFIED, then
"Next: tell Claude 'check <ID> c2 from Gemini'".

---

## 9. Lesson by lesson

### B11 · Credit risk controlled (B5.3–B5.6)
**Tails:** none; the goodbye (N098) is already last. Check the shape against section 4 anyway.
**Verify:**
- Red Flagged Account: threshold **₹3 crore**, reported on CRILC within **7 days**, closed within **180 days**.
  Confirm that the "Fraud Risk Management Directions 2026" exists in that form, and give its number, date and
  paragraph. If the text you can open is RBI's Master Directions on Fraud Risk Management (15 Jul 2024), teach from
  that.
- EWS turnaround time ≤ 30 days; who approves the EWS indicators.
- LEI for non-individual borrowers with aggregate exposure ≥ **₹5 crore** (20 digits), and the consequence (no new,
  renewal or enhancement).
- **No SMA-0 for cash credit / overdraft** (SMA-1 31–60, SMA-2 61–90 days on "out of order").
- Large Exposures Framework: 20 % of Tier 1 for a single counterparty, plus 5 % with Board approval in exceptional
  cases; 25 % for a group; the eligible capital base = Tier 1.
- Loan Review Mechanism "30–40 % of the portfolio a year": is this an RBI figure (Guidance Note 2002) or bank
  practice? Say which.
- Credit VaR 99 % / 1 year (if spoken).
- ECL Directions 2026: date issued, in force **1 Apr 2027**, taught as "issued, coming".
**Other fixes:** none beyond sections 2–8.

### B11b · Credit risk passed on (B5.7–B5.9, C7.3)
**Tails (old N084–N091, after the goodbye N083):**
- N084–N085 (is a CDS funded?) → the recall check at the end of Chapter 3.
- N086–N087 (glossary: tranche, CERSAI, novation, AIFI, CCIL) → explain each at first use (tranche in Ch2, CERSAI in
  Ch1, novation in Ch3, AIFI and CCIL in Ch4), then delete the list.
- N088–N089 (can SFBs make markets?) → the recall check at the end of Chapter 4.
- N090 (blank map) and N091 (you can now) → Close, before the goodbye. The goodbye goes last.
**Verify:**
- Minimum Retention Requirement (MRR): **5 %** for original maturity ≤ 24 months; **10 %** for > 24 months or bullet
  repayment; **RMBS 5 %** whatever the maturity.
- Minimum Holding Period (MHP): **3 / 6 months**, and what each applies to.
- The **20 %** cap on the originator's total retained exposure.
- The four residual risks of credit risk mitigation (Pillar 2).
- **Credit Derivatives Directions 2026**: confirm the document, its number and date. Check that CDS and TRS are
  permitted; that SFBs, Payments Banks, Local Area Banks and RRBs are excluded as market makers; the non-retail user
  test (net worth ≥ **₹500 cr** / turnover ≥ **₹1,000 cr**); and reporting to CCIL / the trade repository within
  **30 minutes**. If only the RBI Credit Derivatives Directions 2022 (10 Feb 2022) can be opened, teach from it and say
  so.
- Every paragraph number you cite in the numericals (Securitisation Directions 2025 paras 11–12).
**Other fixes:** none beyond sections 2–8.

### B12 · Operational risk (B6.1–B6.5)
**Tails (old N072–N091, after the goodbye N071):**
- N072–N073 (legal risk in, strategic and reputational out) → Chapter 1, at the definition.
- N077–N078 (project finance → commercial banking, 15 %) → Chapter 1, at the business lines.
- N085–N086 (lines of defence) → the recall check at the end of Chapter 2.
- N074–N075 and N089 (beta, Business Indicator, ILM, TSA vs AMA) → Chapter 4, where each approach is taught.
- Fourth-party risk (from N075) → Chapter 4, resilience part.
- N079–N081 (BIA today, SA from 1 Apr 2027; the AMA 20 % insurance cap) → Chapter 4.
- N082–N083 (RTO) and N090–N091 (RPO) → Chapter 4, resilience; use one of them as the Chapter 4 recall check.
- N084 (one thing to remember from Ch4) → end of Chapter 4.
- N087 (blank map) and N088 (you can now) → Close.
- **Delete** N076: it mixes four ideas in one line.
**Verify:**
- The Basel definition of operational risk (legal risk in; strategic and reputational out). The 7 event types. The 8
  business lines and their betas (12 / 15 / 18 %).
- BCBS Revised Principles for the Sound Management of Operational Risk (**March 2021**, 12 principles), and BCBS
  Principles for Operational Resilience (March 2021).
- **RBI guidance of October 2026 (17 principles, 3 pillars)**: confirm it exists, with its number and date. If you
  cannot find it, use RBI's Guidance Note on Operational Risk Management and Operational Resilience (30 Apr 2024) and
  say so.
- BIA α = **15 %** of the 3-year average of positive gross income; in force on 31 Dec 2026.
- **Charge → RWA: × 12.5 or × 100/9?** This is an open question in the course. Open RBI's current capital adequacy
  text for operational risk and state which multiplier India uses for the 9 % minimum. Fix N-lines and numericals to
  match, and make the other figure a trap card.
- Basel III Standardised Approach (BI = ILDC + SC + FC; marginal coefficients 12 / 15 / 18 %; ILM): RBI's final text,
  its date, and in force **1 Apr 2027**.
- AMA insurance recognition cap of 20 % (Basel AMA only; not used in India's BIA).
**Other fixes:** none beyond sections 2–8.

### B13 · Liquidity risk 1 (B7.1–B7.3, B7.5)
**Tails (old N080–N103, after the goodbye N079):**
- N082–N083 (spaced recall: legal risk) → Warm-up.
- N080–N081 (a solvent bank can fail) → **delete**: the Opening already teaches it.
- N084–N087 (glossary: off-balance-sheet, negative gap, encumbered, CASA, MAC clause) → first use, then delete the
  list.
- N088 (funding/time/call vs Basel's split) → end of Chapter 1 as "one thing to remember". N099–N100 (EMI missed:
  time risk) → the Chapter 1 recall check.
- N101–N102 (how many of the 17 principles are for supervisors) → the Chapter 2 recall check.
- N089–N095 and N096 (stress horizons, CFP review) → Chapter 4: one pause check, one recall check and the "one thing".
  Delete the extra questions.
- N097 (blank map) and N098 (you can now) → Close.
- **Delete** N103 (filler).
**Verify:**
- BCBS Principles for Sound Liquidity Risk Management and Supervision (**Sept 2008**): 17 principles (1 fundamental;
  2–4 governance; 5–12 measurement and management; 13 disclosure; 14–17 supervisors); Principle 8 = intraday.
- RBI's four tiers of liquidity governance (Board → RMC → ALCO → ALM Support Group), and who heads ALCO.
- Stress horizons: bank-specific ≥ **5 business days**; market-wide and combined ≥ **1 calendar month**. Reporting of
  a vulnerability to RBI's Department of Supervision.
- The "6-month variance check" on cash-flow projections: give the source paragraph, or remove it.
- CFP reviewed at least **annually**.
**Other fixes:** in `B13_numericals`, **delete the "Aggregate Stress NFR" lines**. Bank-specific and market-wide are
alternative scenarios, never added together. Keep the three per-scenario NFRs. **Fact sheet to ≥ 1,200 words.**

### B13b · Liquidity risk 2: RBI's rules (B7.4, B7.6–B7.8)
**Tails (old N077–N101, after the goodbye N076):**
- N079–N080 (spaced recall: BIA α) → Warm-up.
- N077–N078 (core deposits ratio) and N097–N098 (temporary / volatile 0.75) → Chapter 1. Keep one as the Ch1 recall
  check; delete whatever repeats N015/N019.
- N081–N083 (glossary: volatile liabilities, temporary assets, CRAR, TREPS, haircut, MIS) → first use.
- N084 (stock vs flow; 5/10/15/20 %) → end of Chapter 2. N085–N086 or N099–N100 → the Ch2 recall check (keep one;
  N099–N100's cumulative sum is the better one).
- N093–N094 (foreign bank branch self-reliance) → the Chapter 3 recall check. N087 → end of Chapter 3.
- N088–N092 (Part A1 due date, holiday rule, one thing) → Chapter 4: one pause, one recall, one "one thing".
- N095 (blank map) and N096 (you can now) → Close.
- **Delete** N101 (second sign-off).
**Verify:**
- RBI Liquidity Risk Management guidelines (**7 Nov 2012**) or the ALM Directions 2025 that replaced them. Check the 7
  stock ratios and their formulas (Table 1).
- Inter-bank liability limit: **200 %** of net worth, **300 %** if CRAR ≥ **11.25 %**. Exclusions (collateralised
  borrowing such as TREPS; refinance from NABARD, SIDBI etc.). Net worth as at the previous 31 March.
- SLS tolerance: cumulative negative mismatch ≤ **5 / 10 / 15 / 20 %** of cumulative outflows. **Name the 4th bucket
  exactly (15–28 days or 15–30 days?)** and make the script, numericals and practice agree.
- The broad norms (≤ 10 years, ≥ 70 % long-term, ≥ 80 % long + medium term): the source paragraph and what each
  percentage is of.
- Separate statements for any currency that is ≥ **10 %** of the balance sheet; no netting across currencies.
- The 5 SLS parts and their due dates (A1/A2/A3 fortnightly in 7 days; B monthly in 15 days; C quarterly in 21 days),
  the reporting dates, and the holiday rule. Check that N089 ("seven days from the fifteenth or last day") matches the
  text.
**Other fixes:** **fact sheet to ≥ 1,200 words.**

### B14 · LCR: HQLA, run-offs and the 30-day test (B8.1)
**Tails (old N073–N100, after the goodbye N072):**
- N075–N076 (spaced recall: 5-business-day stress) → Warm-up. N073–N074 (LCR ≥ 100 %) → **delete** (taught in the
  Opening).
- N077–N080 (acronyms: NDTL, SDF, MSF, FALLCR, LAF, non-callable, solo vs consolidated) → first use.
- N081 (Level 1 composition, caps) → end of Chapter 2. N094–N095 (excess CRR only) and N099–N100 (FALLCR inside SLR)
  → Chapter 2; one of them is the Ch2 recall check. N082–N083 (18 % = 2 % + 16 %) → Chapter 2.
- N084 (2026 run-offs, 75 % cap) → end of Chapter 3. N092–N093 (75 % cap sum) → the Ch3 recall check. N096–N097 (40 %
  for a trust) → Chapter 3.
- N085–N089 (using HQLA in stress, pledged FD = callable, one thing) → Chapter 4.
- N090 (blank map) and N091 (you can now) → Close.
- **Delete** N098 (filler).
**Verify:**
- The LCR chapter of RBI's ALM Directions 2025 (or the Basel III LCR framework, 9 Jun 2014, and later circulars):
  LCR ≥ 100 %.
- Level 1: cash, **excess** CRR only, SDF balances(?), G-secs above the mandatory SLR, and inside the mandatory SLR the
  **MSF 2 % + FALLCR 16 % = 18 %** of NDTL. Check each, especially whether SDF counts.
- Level 2A haircut 15 % and 2B 50 %; caps 40 % (all Level 2) and 15 % (2B).
- **RBI/2025-26/27 (21 Apr 2025, effective 1 Apr 2026):** +2.5 % run-off on retail deposits with internet and mobile
  banking (stable 7.5 %, less stable 12.5 %); unsecured wholesale funding from non-financial entities such as trusts,
  partnerships and LLPs **100 % → 40 %**; Level 1 G-sec haircuts aligned to the LAF/MSF margins. Also check how
  pledged deposits are treated (non-callable FD pledged as collateral → callable?).
- Small business customer limit **₹7.5 crore**.
- The 75 % cap on inflows.
- The breach procedure (use of HQLA in stress, reporting to RBI DoS).
- Check that the rbi.org.in notification you linked as Id=12836 is the notice you say it is; if not, replace it.
**Other fixes:** **fact sheet to ≥ 1,200 words.**

### B14b · NSFR and liquidity monitoring tools (B8.2–B8.3)
**Tails (old N073–N099, after the goodbye N072):**
- N075–N076 (spaced recall: L2A haircut) → Warm-up.
- N073–N074 (NSFR ≥ 100 %, one-year horizon) → delete if the Opening says it; otherwise Chapter 1.
- N077–N079 (terms: Tier 2, operational deposits, CCP, BLR, RTGS, CCIL) → first use.
- N080 (in force 1 Oct 2021; ASF/RSF) → end of Chapter 1. N091–N092 (4-month inter-bank deposit: 0 % ASF) → the Ch1
  recall check.
- N081–N082 (trade LCs 3 %) and N093–N094 (mortgages 65 %) → Chapter 2; one is the Ch2 recall check.
- N083 and N095–N096 (BLR periodicity) → Chapter 3; one is the Ch3 recall check.
- N084–N088 and N098–N099 (BLR-2 1 %, CRR treatment, BLR-4 5 % vs SLS 10 %) → Chapter 4 (the traps chapter): one pause,
  one recall, one "one thing".
- N089 (blank map) and N090 (you can now) → Close.
- **Delete** N097 (filler). The goodbye ("…see you in the revision session…") goes last.
- Split the one line over 25 words.
**Verify:**
- RBI's NSFR guidelines (final 17 May 2018, and the circular deferring them), with **1 Oct 2021** as the date in force.
  Give the exact circulars.
- ASF factors (100 / 95 / 90 / 50 / 0 %) and RSF factors (0 / 5 / 10 / 15 / 50 / 65 / 85 / 100 %) **as in RBI's text**
  (India differs from Basel in places, e.g. SLR securities). Off-balance-sheet items: 5 % for irrevocable and
  conditionally revocable credit and liquidity facilities; trade LCs **3 %**: is that RBI's figure?
- **CRR under NSFR (N086–N087): 0 % RSF for all CRR balances, or only excess?** Check the RBI text and fix it.
- The 5 monitoring tools (contractual maturity mismatch, funding concentration, available unencumbered assets, LCR
  by significant currency, market-related tools).
- BLR-1 to BLR-7: names, monthly (15 days) or quarterly (21 days), and the thresholds (BLR-2 **1 %** of total
  liabilities; BLR-4 currency ≥ **5 %** of total liabilities).
**Other fixes:** **fact sheet to ≥ 1,200 words.**

---
*After you save, Claude pulls the c2 Docs (`tools/gemini/pull_inbox.py`), runs the gate, checks the verification table
against the primary texts, runs an independent review, and locks the lesson or sends it back.*
