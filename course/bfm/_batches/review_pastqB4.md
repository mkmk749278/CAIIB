# Content review · batch pastqB4 (B12, B13, B13b, B14, B14b) · 2026-12-15

Independent content review (fresh session). Rules as at the 31 Dec 2026 cut-off. Scope: **full** review of each whole
script (Gemini drafts never content-reviewed before, then the pqB4 past-question pass). Checked: every fact against the
lesson fact sheet and, where it is silent or recall-only, the primary text fetched from rbi.org.in; every sum by hand;
every past-exam mention against `research/bfm/recalls/bank_mapped.csv`; give-aways, round repeats, acronym glosses,
bank names, greetings, homework chain. `template_lines.py` lists nothing for the five scripts; `sameness.py --lesson`
0 phrases for each; `voice_lint.py --fresh` exits 0 (45 files, 0 failing).

## Verdicts

| Lesson | Verdict | High | Medium | Low |
|---|---|---|---|---|
| B12 | **ADOPT WITH FIXES** | 0 | 5 | 9 |
| B13 | **ADOPT WITH FIXES** | 0 | 3 | 6 |
| B13b | **ADOPT WITH FIXES** | 0 | 6 | 7 |
| B14 | **ADOPT WITH FIXES** | 0 | 2 | 6 |
| B14b | **ADOPT WITH FIXES** | 1 | 3 | 5 |
| **Total** | | **1** | **19** | **33** |

Primary texts read for this review:
- **ALM25**: RBI (Commercial Banks – Asset Liability Management) Directions, 2025, RBI/DOR/2025-26/163, 28 Nov 2025,
  https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13147 (full HTML; the annex PDFs on rbidocs.rbi.org.in
  refuse this container: "Request Rejected").
- **LRM12**: RBI, Liquidity Risk Management by Banks, DBOD.BP.No.56/21.04.098/2012-13, 7 Nov 2012,
  https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=7680&Mode=0 (now repealed by ALM25 para 287; body read, annex
  PDFs blocked).
- **GN24**: RBI Guidance Note on Operational Risk Management and Operational Resilience, 30 Apr 2024,
  https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12679&Mode=0.

Recall-only items named in the brief:
- **B12 RCSA √(P × I × (1 − control))**: **no primary source.** Not in GN24 (RCSA, KRIs, process mapping only, no
  formula), not in BCBS PSMOR 2021, not in the fact sheet. One recall row, cycle "unknown" (bank_mapped row 1497,
  P 6 / I 6 / control 40 % → 4.65; the arithmetic fits the formula, so it is what one coaching video taught). See B12-M2.
- **B13b "industry average 50 %" core deposits ÷ total assets**: **verified, with a dating note.** LRM12 Table 1 printed
  "Industry Average (in %)" per ratio: (1) 40, (2) core deposits / total assets **50**, (3) 80, (4) 150, (5) 40, (6) 60,
  (7) 60, footnote "based on 4 or 5 years average for the banking system (… CFSA Report 2009)". ALM25 para 40 Table 1
  keeps the seven ratios but **drops the industry-average column** ("A bank may also use other measures"). See B13b-L1.
- **B13b SB 10/90, CA 15/85 default slotting**: **not verified.** ALM25 points to Annex V for slotting (PDF blocked
  here); LRM12 body has no split; fact sheet silent. The "one to fourteen day bucket" it names no longer exists in the
  SLS (next day / 2–7 / 8–14 days since the bucket split, ALM25 para 43). See B13b-M2.
- **B13 stress horizons**: **verified.** ALM25 para 67(6): "minimum stress period for an institution-specific crisis
  scenario to last for no less than five business days, and that for a general market crisis scenario and a combined
  scenario, no less than one calendar month." Para 68(2): vulnerabilities to the Board, "Department of Supervision
  (DoS), RBI shall be informed immediately". Para 25: ALCO "headed by the CEO / CMD or the Executive Director". Para 37:
  variance analysis "at least once in six months".
- **B14 1 Apr 2026 run-offs (7.5 / 12.5 / 40 %)**: **verified.** ALM25 para 168: IMB-enabled stable retail 7.5 %,
  less stable 12.5 %, "IMB includes … internet banking, mobile banking, and Unified Payments Interface (UPI)"; para
  169(1): trusts, AoPs, partnerships, proprietorships, LLPs "shall be categorised as funding from 'non-financial
  corporates' and attract a run-off rate of 40 per cent, unless … treated as SBC"; para 167 SBC up to ₹7.5 crore;
  para 165(3) pledged non-callable FD treated as callable; para 140 proviso: Level 1 G-secs take LAF / MSF haircuts
  from 1 Apr 2026; FALLCR 16 % / MSF 2 %, tenor 90 days, rate repo + 200 bps, only after all other HQLA (para 141(4)).
- **B14 significant currency 5 %**: **verified.** ALM25 para 98 Explanation: "A currency is considered 'significant' if
  the aggregate liabilities denominated in that currency amount to 5 per cent or more of the bank's total
  liabilities"; para 200–201 LCR by significant currency, BLR-4.
- **B14b ASF / RSF weights**: **verified, with one exception the script gets wrong.** Para 224(4) other funding
  6 m – < 1 y "including funding from the RBI … and financial institutions" 50 %; para 225(1) FI / RBI < 6 m 0 %; **but
  para 224(3): "Funding with residual maturity of less than one year from sovereigns, PSEs, MDBs, and national
  development banks (NDBs), viz., EXIM Bank, NABARD, NaBFID, NHB, and SIDBI" = 50 % for any residual maturity under one
  year** (B14b-H1). Para 237(3) loans to FIs ≥ 1 y 100 %; para 238(4) undrawn trade-finance obligations **and**
  non-trade guarantees / LCs 3 %; para 230(2) all CRR 0 %; para 236(7) gold 85 %. BLR table para 284: BLR-1, 2, 4, 5, 6
  monthly; BLR-3, 7 quarterly (correct in the script).
- **B14b NSFR India 1 Oct 2021**: fact F2 (RBI circular of 5 Feb 2021 deferring to 1 Oct 2021); ALM25 para 211
  (≥ 100 % on an ongoing basis, BLR-7 quarterly) consistent. Accepted.

Course-order note for the caller: B13b teaches the SLS cumulative caps (5 / 10 / 15 / 20 %) in full. That is right:
they are its own sub-topics (B7.4, B7.7 in `coverage.csv`) and Module B comes before Module D. D01b (locked) teaches
them again at N026b; when D01b is next touched, frame that line as recall of the Module B liquidity class. B13 itself
does not mention the caps.

Homework chain: B11b (table of CDS / TRS / CLN / spread options) → B12 N002–N003; B12 (seven event types) → B13
N002–N003; B13 (three stress horizons) → B13b N002–N003; B13b (four caps, five SLS parts) → B14 N002–N003; B14 (run-off
table, Level 2 caps) → B14b N002–N004. All answered. Past-exam mentions: B13 3 + N004, B13b 4, B14 4, B14b 3, every
cycle present in bank_mapped.csv; B12 over the cap (B12-M1).

---

## B12

**B12-M1 · Medium · N004, N054c (cue N004).** Five past-exam mentions (N004, N013c, N016d, N027d, N054c); the cap is
four. N004's count is also wrong: B12 rows exist in seven of the eight cycles Jun 2023 – Dec 2026 (all but Dec 2026),
not "four of the last seven". N054c's Jun 2026 support is one vague row ("fill-in-the-blank question on percentage of
market risk and operational risk"), too thin for "capital approaches and beta sums". The N004 cue also shows a "phone
silent" icon (dropped in every earlier review). Fix N004: "Operational risk has come up in seven of the last eight
papers, mostly the event types, the business lines and their betas." Cue N004: "exam weight badge 'Seen 7/8'" (no phone
icon). Delete N054c and its cue.

**B12-M2 · Medium · N039a–N039d, N060d, N060k–N060l, N064k–N064l (RCSA formula).** √(P × I × (1 − control)) has no
RBI or Basel source (see header); it rests on one recall row with no cycle. Recall keys are leads, not answers. Fix:
delete N039a–N039d, N060d, N060k, N060l, N064k, N064l and their cues; renumber the case as three steps and the round as
six questions ("Now let's run a six-question past-exam round."). Keep N039 (inherent − controls = residual) as the
concept. If the owner wants the formula kept, it may only be voiced as "a scoring scale some banks' scorecards use; it
is not an R-B-I or Basel formula", never as a rule, and the round item stays out.

**B12-M3 · Medium · N019 (mapping drill).** A clerk's error on a corporate customer's wire transfer is a funds-transfer
activity, and Basel's mapping (OPE25 Table 2 / Basel II Annex 8) puts "payments and collections, funds transfer,
clearing and settlement" on the **payment and settlement** line (18 %), not commercial banking. An exam option on
"funds transfer" would mark our answer wrong. Fix N019: "Cause is people and process; effect is regulatory penalty or
restitution; event type is execution, delivery and process management; business line is payment and settlement,
because a funds transfer sits on that shelf." Cue: "… → Line: Payment & settlement (18 %) ✓".

**B12-M4 · Medium · N014–N017, N054a–N054b, N055, N060e–N060j (re-teaching B07b).** B07b (locked) already teaches the
eight lines and betas with the project-finance and escrow mapping (N039a, card), the BIA and TSA negative-year rules
(N042, card "negative year total → zero, still ÷ 3"), AMA insurance 20 % (N045a, which says "Lesson B-twelve picks this
up with the loss data itself") and the BIA / TSA sums. B12 presents them as new. Fix (recall framing, no new teaching):
N014 → "Now recall the eight shelves from our capital class, because the exam asks the betas again here." N054a–N054b →
one line: "N054a · And recall the one T-S-A rule that differs from B-I-A: a negative year's total counts as zero, but you
still divide by three." Delete N054b. N055 → "Recall the trap from the capital class: Basel's A-M-A let insurance cut
the charge by up to twenty per cent, but that is not an Indian B-I-A rule." Case: keep steps one and two (BIA charge,
× 12.5) as recall practice; delete step three (N060c, N060i, N060j) so the case does not repeat B07b's TSA drill.

**B12-M5 · Medium · round N064a–N064n.** Four of seven round items restate a line the lesson already said: Q1 is N013a
with euros (same sell/buy slip), Q3 is N027b–N027c verbatim (poor customer service), Q5 is N016a–N016b (escrow, market
making), Q7 is N027a verbatim (scope). Fix Q3: "Question three: under R-B-I's guidance note, which line of defence
gives the Board independent assurance on the operational risk framework?" → answer "The third line, internal audit."
Fix Q5: "Question five: a bank earns fees as paying agent on a corporate bond issue and from underwriting a public
issue. Which two business lines?" → "Agency services at fifteen per cent for the paying agent, corporate finance at
eighteen per cent for underwriting." Fix Q7: "Question seven: which approach must Indian banks use for operational
risk capital from one April twenty twenty-seven?" → "The new Basel Three standardised approach, built on the business
indicator." Keep Q1 only if N013a's example changes to a different slip (for example a payment sent twice).

**B12-L1 · Low · N032.** No cue line under N032. Add "> 1 N: 'Line 3: Internal audit (independent assurance only)' [F9]".

**B12-L2 · Low · N044.** Inline "[lightly]" stage tag inside the spoken line; move it to a cue ("> 1 N: light line")
and leave the sentence plain.

**B12-L3 · Low · N060b.** "A regional bank": use an illustrative name. "Godavari Bank reports gross income of …".

**B12-L4 · Low · N054.** T-S-A and A-M-A not expanded at first use in this lesson. "For Basel knowledge, recall The
Standardised Approach, T-S-A, with eight business-line betas, and the Advanced Measurement Approach, A-M-A, with
internal models on four inputs."

**B12-L5 · Low · N020.** "Three questions on the definition" but two follow. "Two questions on the definition."

**B12-L6 · Low · N026.** "updated October twenty twenty-six" reads as a substantive change; the fact sheet has an
"updated as on" date. "R-B-I's Guidance Note on Operational Risk Management and Operational Resilience sets seventeen
principles across three pillars." (cue keeps the issue / updated dates).

**B12-L7 · Low · N003.** The homework asked "risk transferred and whether funded"; the answer speaks funded only for
CLN. "C-D-S and T-R-S are unfunded; C-D-S moves credit risk alone, T-R-S moves credit plus market risk; a C-L-N is
funded, so the investor carries two credit risks; a spread option pays when spreads widen."

**B12-L8 · Low · N058a–N058b, N058g–N058h.** Project finance is asked a third time (N021, N059 trap card) and "does
audit manage risk" a third time (N032, N036). Replace N058a with "Check back with me: what does a K-R-I do that an
R-C-S-A does not?" → N058b "It warns live, between the periodic self-checks." Delete N058g–N058h.

**B12-L9 · Low · N001 / greeting.** Unique in the course (checked). No change.

Verdict B12: **ADOPT WITH FIXES.** Facts otherwise right: GN24 scope (all commercial banks incl. SFBs, PBs, RRBs, LABs;
all co-operative banks; AIFIs; all NBFCs, so HFCs), 17 principles / three pillars, disruption causes; BCBS PSMOR 12
(Mar 2021); seven event types; betas and sub-activities; BIA 15 % (FI25 para 23), SA from 1 Apr 2027 with ₹8,000 /
₹2,40,000 cr slabs (matches B07b); RTO / RPO (GN24 13.2.3). Sums: (240 + 300) ÷ 2 × 15 % = 40.5; × 12.5 = 506.25;
160 × 15 % + 80 × 18 % + 60 × 12 % = 45.6; 18 − 12 = 6. All right.

---

## B13

**B13-M1 · Medium · N024a–N024b.** Exact repeat of the check two lines earlier (N022: missed EMI → funding, time or
call?), already answered at N023 and restated at N024. Fix: replace with a call-risk item so all three forms are
practised: "N024a · Commit before I speak: a customer suddenly invokes a bank guarantee South Bank issued for him. Which
form of liquidity risk is that?" (cue H: 3 s) → "N024b · Call risk, because a contingent liability has turned into a
payment the bank must make today." Then N012c–N012d stay the only time-risk trap lines.

**B13-M2 · Medium · N050a–N050l (case) vs N054–N055 and round Q7 (N075m–N075n).** Case step four (N050k–N050l) answers
"the M-A-C line cannot be counted as crisis cash"; four lines later the chapter check N054 asks exactly that, and round
Q7 asks it a third time. Fix: move the whole case block N050a–N050l to just before N075a (a new case goes just before
its round), so N054 is a true check; and replace round Q7 (N074 already asks about the Department of Supervision):
"N075m · Question seven: a bank's Board sets a minimum survival horizon. What does that horizon measure?" (H: 5 s) →
"N075n · The number of days the bank can meet its obligations without fresh unsecured market funding."

**B13-M3 · Medium · round N075a–N075l.** Q1 is N038a–N038b verbatim (tolerance: Board-approved; survival horizon), Q2
is the N012c trap verbatim (loan turns NPA → time risk), Q3 is N015a with fifteen-year bonds, Q6 is the N021d trap
(MCLR vs repo). Fix Q1: "Statement one: the A-L-M Support Group heads A-L-C-O. Statement two: A-L-C-O implements the
Board-approved liquidity strategy. Statement three: behavioural assumptions are checked at least once in six months.
Which are correct?" → "Two and three; A-L-C-O is headed by the C-E-O, C-M-D or an Executive Director." Fix Q2: "Which of
these is funding risk: a corporate's E-M-I arrives late, a bulk depositor refuses to renew a maturing deposit, or a
letter of credit is invoked?" → "The bulk depositor not renewing; the late E-M-I is time risk and the invoked L-C is
call risk." Fix Q3: "A bank cannot meet a large R-T-G-S payment at two in the afternoon although it will be flush by
evening. Which Basel type of liquidity risk?" → "Intraday liquidity risk." Keep Q4–Q6.

**B13-L1 · Low · N004.** "six out of seven exam cycles": B13 rows are in six of the eight cycles Jun 2023 – Dec 2026.
"Liquidity risk has come up in six of the last eight papers, so this cluster pays."

**B13-L2 · Low · N021d, N075k.** MCLR not expanded, and "deposits reprice on repo" is an unusual example. "…if a case
mentions loans linked to the repo rate funded by deposits priced off the bank's own card rate, two different
benchmarks, tag basis risk under interest rate risk, not liquidity risk." Same wording in N075k if kept.

**B13-L3 · Low · N059.** ALM25 para 67(6) says a bank "may conduct stress tests assuming" minimum periods "no less
than". "R-B-I expects extreme but plausible stress tests in three scenarios, each with a minimum stress period."

**B13-L4 · Low · N067a–N067d, N070–N071.** The two horizons are asked three times in eight lines plus a practice
question and the homework. Delete N070–N071 (practice Q1); keep N067a–N067d.

**B13-L5 · Low · N001.** Opener "Hello again, everyone." is already A04's and B04's. "Good afternoon, everyone. Today,
a risk that can sink a perfectly profitable bank before lunch: liquidity risk."

**B13-L6 · Low · cue N067.** Cue "Trap Card 3: MAC Credit Lines & Stress Horizons" but the line is horizons only.
"Trap Card 3: 5 business days (bank-specific) vs 1 calendar month (market, combined)".

Verdict B13: **ADOPT WITH FIXES.** Sums: 900 − 840 = 60; 1,050 − 720 = 330; 960 − 680 = 280; 800 × 35 % = 280, 520;
420 − 84 = 336; 390 + 97.5 = 487.5; 151.5; 160 − 151.5 = 8.5; 600 × 40 % = 240, 360; 425 / 506 → 81; 910 − 650 = 260.
All right.

---

## B13b

**B13b-M1 · Medium · N035, N036, N039, N040–N041.** The ten-year / seventy per cent / eighty per cent norms are RBI's
broad norms **for overseas liquidity management** (ALM25 para 74(3): "The broad norms in respect of overseas liquidity
management are as follow: (i) … beyond a period of ten years; … (a) long term resources shall not fall below 70 per
cent of long-term assets; (b) … 80 per cent …"). The script teaches them as general rules. Fix N035: "For overseas
operations, R-B-I adds broad norms: no voluntary exposure normally beyond ten years, and long-term resources at least
seventy per cent of long-term assets." N036 unchanged in substance ("Together, long and medium-term resources must cover
at least eighty per cent of long and medium-term assets."). N040: "…under the overseas broad norms, what minimum share
…". Cue N035: "Overseas broad norms: ≤ 10 yr · ≥ 70 % · ≥ 80 %". Consider moving N035–N036 into Chapter 3 (overseas),
before N042, so they sit with the ten per cent currency rule they belong to.

**B13b-M2 · Medium · N029a–N029d, N065, round Q4 (N072b–N072c).** The SB 10/90 and CA 15/85 default split is
recall-only (Annex V not readable here; not in the fact sheet), and the "one to fourteen day bucket" it names is not an
SLS bucket today (next day / 2–7 / 8–14 days). Fix: delete N029a–N029d and their cues until the split is read in ALM25
Annex V (phone fetch of
https://rbidocs.rbi.org.in/rdocs/content/pdfs/163MD28112025_AN5.pdf); keep N029 and N065 (behavioural slotting, core
CASA in longer buckets). Replace round Q4 statements one and two: "Statement one: savings and current balances with no
fixed maturity are slotted by the bank's behavioural study. Statement two: liquid securities enter the early buckets
only after haircuts. Statement three: a US dollar maturity deficit may be netted against a rupee surplus." → "One and
two; inter-currency netting is not allowed." If Annex V confirms the split, it may return with the buckets Annex V
actually names and the fact added to the sheet.

**B13b-M3 · Medium · N039a–N039b.** "Day one gap minus four per cent, days two to seven minus eight; cumulative minus
twelve" adds percentages of different bases, the very error N034l and N032d warn against (each bucket's per cent is of
its own outflows; the cap is cumulative gap ÷ cumulative outflows). Fix N039a: "Check the cumulative sum: next day,
outflows three hundred crore and a gap of minus twelve; days two to seven, outflows nine hundred crore and a gap of
minus eighty-four. Within the ten per cent cap?" (H: 5 s) N039b: "Yes: ninety-six crore over one thousand two hundred
crore is eight per cent. Add the crore gaps and the crore outflows, never the two percentages." (12 + 84 = 96;
300 + 900 = 1,200; 96 ÷ 1,200 = 8 %.)

**B13b-M4 · Medium · N063 (and N042 card).** "A currency becomes significant once it reaches ten percent of the
consolidated overseas balance sheet" uses RBI's own defined term wrongly: in ALM25 "significant" currency means
liabilities ≥ 5 % of total liabilities (para 98), which B14 and B14b teach; para 74(3)(iv) speaks only of "currencies
which individually constitute 10 per cent or more". Fix N063: "Remember that the overseas controls run currency-wise
for every currency that makes up ten per cent or more of the consolidated overseas balance sheet." Cue: "Overseas
currency-wise controls: ≥ 10 % of overseas balance sheet".

**B13b-M5 · Medium · N067 (orphan).** Practice "Question one" is held but never answered; N068 then starts the round
with its own "Question one". It also repeats the N023 check. Fix: delete N067 and its cue.

**B13b-M6 · Medium · N034a–N034l (case) vs N037–N038.** The case's last step says "safely inside the fifteen percent
cap even though the standalone eight to fourteen day bucket looked high", which answers the chapter check N037 three
lines later (bucket alone or cumulative?). Fix: move the case block N034a–N034l to just before N068 (the round); then
N037 is a true check. Round Q5 (N072d) stays: fresh numbers.

**B13b-L1 · Low · N011a.** The fifty per cent is verified but mis-sourced as a "study-table average". "R-B-I's twenty
twelve liquidity guidelines printed banking-system averages beside each ratio; for core deposits to total assets, fifty
per cent. Today's Directions keep the ratios but drop that column, so it is a benchmark, not a floor; each Board sets
its own limit." Cue: "LRM 2012 industry average 50 % (dropped in ALM 2025)".

**B13b-L2 · Low · N015, N025b, N071.** "Below one = strained" is LRM12's wording ("A ratio of less than 1 indicates the
possibility of a liquidity problem"); ALM25 now says only "a higher ratio is reflective of adequate cover". Fine to
teach; add to the fact sheet as LRM12 Table 1 note so the source is on file.

**B13b-L3 · Low · N008, N061.** "Loans-to-deposits" / "loans-to-assets" are not among the seven ratios. N008: "…a high
illiquid-assets-to-total-assets ratio means less liquidity, because loans and reserves are hard to turn into cash."
N061: "…high illiquid-assets-to-total-assets means lower liquidity, whereas high core-deposits-to-total-assets means
higher liquidity."

**B13b-L4 · Low · N056, N066g–N066h.** The Friday holiday rule sits oddly with returns dated the fifteenth and the last
day (N066f). Check SR26 for the SLS reference dates; if they are 15th / last day, delete the Friday clause in N056 and
N066g–N066h.

**B13b-L5 · Low · round Q3 (N072–N072a).** Part B fortnightly is the N055b trap and N062 trap card, answered twice
before. Replace: "Which S-L-S part is filed quarterly, and within how many days?" → "Part C, consolidated bank
operations, within twenty-one days."

**B13b-L6 · Low · N022, N027.** TREPS not expanded (taught in Module C, later). "Borrowings through tri-party repo,
TREPS, which are collateralised, and refinance from NABARD or SIDBI are excluded."

**B13b-L7 · Low · N001.** Opener "Hello everyone, and welcome back." is close to B12's "Hello everyone, and welcome
in." in the next-door lesson. "Good evening, everyone. Today we open R-B-I's liquidity rulebook."

Verdict B13b: **ADOPT WITH FIXES.** Verified against ALM25: Table 1 ratios (para 40), IBL 200 % / 300 % at CRAR ≥ 11.25 %,
TREPS and NABARD / SIDBI refinance excluded (para 53(1)), SLS daily, fortnightly / monthly, five parts (para 35, 283
table: A1–A3 fortnightly, B monthly, C quarterly), caps 5 / 10 / 15 / 20 % for Parts A1, B and C (para 43), overseas
branches may lean on Head Office in extreme stress, subsidiaries self-reliant, foreign bank branches self-reliant with
transfer lags in the CFP (para 76(3)–(4)). Sums: 600 / 1,000 = 60 %; 200 / 250 = 0.8; 340 / 2,000 = 17 %; case −20,
−160, −150; 4 %; 180 / 1,500 = 12 %; 330 / 2,400 = 13.75 %; bucket alone 150 / 900 = 16.67 %; 360 / 800 = 45 %;
270 / 300 = 0.9; 110 / 1,000 = 11 %; 300 % × 500 = 1,500. All right.

---

## B14

**B14-M1 · Medium · N024, N025, N025a, N026, N055 (acronyms).** FALLCR is never expanded, though its **meaning** is a
recalled question (Jun 2026, "Meaning of FALLCR") and N025a says so. MSF, SDF and LAF are not expanded either, and they
are taught only in Module C, which comes after B. Fix N024: "R-B-I also lets banks count part of their mandatory S-L-R
bonds: two per cent of N-D-T-L under the Marginal Standing Facility, M-S-F, plus sixteen per cent under FALLCR, the
Facility to Avail Liquidity for Liquidity Coverage Ratio." N022: "…overnight balances under R-B-I's Standing Deposit
Facility, S-D-F, …". N026: "…must also reflect the haircuts R-B-I applies in its Liquidity Adjustment Facility, L-A-F,
and in the M-S-F." (`keep_spelled` check after the change.)

**B14-M2 · Medium · round N062g–N062t.** Q1 repeats N015a–N015b (outflows × LCR %), Q2 statement three is the N016
check verbatim (pledged bond under repo), Q3 is the N034a check plus the N025b and N053 traps (FALLCR a separate
window), Q4 is the N028a trap and the homework. Fix Q2 statement three: "Statement three: mandatory C-R-R counts as
Level one H-Q-L-A." → "One and two only; only excess C-R-R counts." Fix Q3: "Which statement about FALLCR is NOT true?
A, it can be used only after all other H-Q-L-A, including the M-S-F share; B, it can be availed for up to ninety days;
C, it is priced at the L-A-F repo rate plus one hundred basis points; D, its share is sixteen per cent of N-D-T-L." →
"C; the rate is repo plus two hundred basis points." Fix Q4: "Without options: up to what aggregate amount is a small business customer's funding treated like retail deposits?" →
"Seven point five crore rupees." Keep Q1 only if its form changes (for example LCR from HQLA and outflows).

**B14-L1 · Low · N047c–N047i (case placement).** The case ends with the inflow cap, and the very next line N048 is the
recall check "at what share are inflows capped?". Move the case block to just before N062g (the round).

**B14-L2 · Low · N029.** Spoken amounts don't say they are already after haircuts (the cue does). "…six hundred crore
Level one, and, after haircuts, three hundred and fifty crore Level two-A and one hundred crore Level two-B."

**B14-L3 · Low · N037.** Grammar: "R-B-I's the twenty-first of April". "Now look closely at R-B-I's amendment of
twenty-first April twenty twenty-five, in force from one April twenty twenty-six."

**B14-L4 · Low · N051.** LCR disclosure follows the Financial Statements Directions template (ALM25 para 204), not
"annual financial statements" alone. "…with a restoration plan, and disclose its L-C-R in the format R-B-I's
disclosure rules prescribe."

**B14-L5 · Low · N060.** ALM25 para 102: "on an ongoing basis"; "daily" is not in the text. "In practice, banks
maintain at least one hundred per cent on an ongoing basis, at solo and consolidated levels, and report it monthly."

**B14-L6 · Low · N001.** Opener "Welcome back, everyone." already opens A11, B04b and B11. "Good to have you here,
everyone. Today, Basel Three's thirty-day liquidity shield."

Verdict B14: **ADOPT WITH FIXES.** Facts verified (header). Sums: 550; 600 × 1.15 = 690; 570 / 600 = 95 %, short 30;
1,000 − 750 = 250; 2/3 × 600 = 400, 450 − 50, HQLA 1,000 (2B cap not binding: 15/60 × 600 = 150 > 100); 75 + 100 = 175,
cap 131.25, net 55; case L1 4,000 + 1,700 + 300 = 6,000 (L2 2,000 < 2,666.67; 2B 300 < 900), outflows 3,000 + 5,000 +
4,000 + 13,000 = 25,000, inflow cap 18,750, net 6,250, LCR 96 %, short 250; 450 × 1.2 = 540; 3,200 + 1,020 + 200 = 4,420,
110.5 %; 62.5 + 120 = 182.5; 4,400 / 80,000 = 5.5 %. All right; calculator keys work left to right.

---

## B14b

**B14b-H1 · High · N016a, N016c, N068d (and N015, cue N016).** Wrong rule for NABARD, SIDBI, NHB (and EXIM Bank,
NaBFID). ALM25 para 224(3) gives **fifty per cent ASF to funding from national development banks with any residual
maturity under one year**; the six-month split (para 224(4), 225(1)) applies to other financial institutions and the
R-B-I. N016a says NABARD / SIDBI / NHB get "zero percent under six months", and the N016c trap is built on that, so a
learner would answer a four-month NABARD refinance as zero, which is wrong. The recalled answer (8-month NABARD → 50 %,
Dec 2024) stays right, for a different reason. Fix N016a: "Note the boundary for borrowings: from banks and other
financial institutions, and from R-B-I, zero per cent under six months, fifty per cent from six months to under one
year, one hundred per cent at one year or more. But refinance from the national development banks, NABARD, SIDBI, NHB,
EXIM Bank and NaBFID, gets fifty per cent for any maturity under one year." Fix N016c: "Examiners plant an inter-bank
loan of four or eight months to test the six-month line, and a NABARD refinance to see whether you remember it is
fifty per cent either way." Cue N016a: "Banks / FIs / RBI: < 6 m 0 % · 6–12 m 50 % · ≥ 1 y 100 % · NDBs (NABARD, SIDBI,
NHB, EXIM, NaBFID) < 1 y: 50 %". Cue N016c: trap card "NABARD < 1 y = 50 % (any months) · inter-bank < 6 m = 0 %". Fix
N068d: "Fifty per cent ASF, contributing one hundred and twenty crore, because funding from a national development bank
like NHB under one year always gets fifty per cent." Add the para 224(3) row to the fact sheet.

**B14b-M1 · Medium · N051.** Zero ASF / RSF for interdependent assets and liabilities is a Basel national discretion
(fact F13 cites only NSF30 "supervisors may"); ALM25 Chapter VI has no such provision (no "interdependent" anywhere in
the text). Teaching it as available in India is unsupported. Fix: delete N051 and its cue (or: "Basel lets a
supervisor give zero per cent to some pass-through items; R-B-I's Directions do not use that option.").

**B14b-M2 · Medium · N016a–N016c vs N017–N018 and N019a–N019b.** N016a states the six-to-twelve-month rule and N016c
the eight-month trap; the next line N017 asks the nine-month case and N019a the four-month case, both already answered.
Fix: move N016a–N016c (as corrected in H1) to after N018, so N017 is a true check; then N019a stays the misconception
test (four-month inter-bank → zero), which H1's wording does not give away because it is a bank, not an NDB.

**B14b-M3 · Medium · round N068a–N068n.** Q1 is N009a and the N009c trap verbatim (reduce vs increase; % of NDTL), Q5
is N022a–N022b verbatim (RSF from capital alone), Q7 is the N054 trap plus the N020 and N062e checks (date; total CRR).
Fix Q1: "Which statements about N-S-F-R are correct? One: it measures stable funding over a one-year horizon. Two: it
was implemented in India from one April twenty twenty-one. Three: its minimum is one hundred per cent." → "One and
three; it took effect on one October twenty twenty-one." (and drop the date from Q7). Fix Q5: "Which R-S-F factor
applies to gold the bank holds, and which to a performing two-year retail loan at seventy-five per cent risk weight?"
→ "Eighty-five per cent for both." Fix Q7: "Which statement is NOT true? A: BLR-seven is quarterly. B: BLR-six,
intraday liquidity, is monthly. C: BLR-three, available unencumbered assets, is monthly." → "C; BLR-three is quarterly."

**B14b-L1 · Low · N027, N033–N034, N062a.** Three per cent RSF applies to trade-finance obligations **and** to
guarantees and letters of credit unrelated to trade (para 238(4)(ii)). N027: "…credit and liquidity facilities carry
five per cent R-S-F, while guarantees and letters of credit, trade or not, carry three per cent."

**B14b-L2 · Low · N041, N057.** BLR-5 is "Statement on Other Information on Liquidity": the bank's own equity price,
rates on its long-term bonds and C-Ds, and breaches or penalties (ALM25 para 203); CDS spreads and inter-bank rates are
not named. N057: "Market-related monitoring in BLR-five tracks the bank's own share price, the rates on its long-term
bonds and certificates of deposit, and any breach of liquidity rules."

**B14b-L3 · Low · N039, N026.** BLR and CCP not expanded at first use. N039: "…Concentration of Funding, reported in
Basel Three Liquidity Return two, B-L-R two, …"; N026: "…margins posted to a central counterparty, C-C-P, …".

**B14b-L4 · Low · N033.** The three-per-cent check is answered six lines earlier by N027. Acceptable as an immediate
check; if kept, move N027 after N034 or ask the reverse ("five per cent: credit line or bank guarantee?").

**B14b-L5 · Low · N001.** Opener "Good to see you, everyone." already opens A06. "Hello, everyone, and well done for
getting here. This is our last liquidity class, and the last class of Module B."

Verdict B14b: **ADOPT WITH FIXES** (H1 first). Sums: 200 + 475 + 150 = 825; RSF 0 + 10 + 390 + 200 + 10 = 610;
825 ÷ 610 = 135.25 %; case ASF 450 + 1,080 + 150 + 0 = 1,680; RSF 0 + 20 + 850 + 500 + 9 = 1,379; 121.83 %; step four
1,320 ÷ 1,379 = 95.72 %, short 59; 240 × 50 % = 120; 920 ÷ 800 = 115 %; 570 + 70 = 640, 640 ÷ 700 = 91.43 %. All right.
The case's SIDBI 9-month line at fifty per cent is correct under either reading.
