# Content review · batch B6 (B07b c1) · 2026-12-14

Independent content review of `course/bfm/B/B07b/script_class.md` c1 ("People, systems and floods: operational-risk
capital and the full CRAR", B3.10, B6.4 quantification, D2.2 operational part and the CRAR). The script is new, so this
is a full review, not a diff. Rules as at the 31 Dec 2026 cut-off. Read: the fact sheet
`research/bfm/facts/B3.10-B6.4-D2.2_B07b.md`; the session's source extract `b07b_sources.md` (CA25 Section E paras
214–219, FI25 Chapter IV paras 22–45 and Table 9, FI-A2 para 3(ii) and 4, PR1380, BCBS OPE20 / OPE25 (2019) / OPE30 /
OPE25 (2023)); the local CA25 text (Section E); the BCBS OPE25 (2019) chapter text (`c81433.txt`, para 25.3 and the
business-line mapping table, Table 2); B05's fact sheet (F13–F17); B07 (homework N099, × 12.5, scalars); `plans_B.md`
§B07b / §B08; the B12 draft; the lesson spec; `review_B5.md`; `greetings.md`; and every operational-risk / total-RWA row
in `bank_mapped.csv` (about 45 rows, 2023-06 to 2026-12).

Tools: `check_b07b.py` all 26 checks pass, and every sum recomputed by hand agrees (homework 360; gross income 120 + 90 +
250 − 50 = 410; 360 × 15 % = 54 → 675; 400 / −40 / 500 → (60 + 75) ÷ 2 = 67.5, traps 45 and 43; alpha 45 ÷ 300 = 0.15;
TSA 60 + 60 + 18 = 138; 18 − 15 = 3; BIC 960 + 300 = 1,260 and RBI's 55,560; total RWA 5,000 + 12.5 × 60 = 5,750; case
8,750 + 12.5 × 100 = 10,000, ratios 7.5 / 9 / 11 %, buffer gap 0.5 % × 10,000 = 50; Q2 0.15; homework 1,100 ÷ 12,500 =
8.8 %). Calculator keys all run left to right, one operation at a time (N015 and N050 need an interim figure written
down, which is fine). `template_lines.py` nothing; `sameness.py --lesson B07b` 0 phrases; `voice_lint.py --fresh` 0
failing (2 parts); no digits in spoken lines. `plain_check.py` lists only line lengths (hints; N045 at 64 words and
N051 at 52 are worth splitting, L6).

## Verdict
**B07b c1: ADOPT WITH FIXES** (0 High · 5 Medium · 9 Low)

Every rule and number checked is right. Definition (legal in; strategic and reputational out: CA25 para 4(26), FI25
para 25(3) and its Explanation on fines and penalties). BIA as the only approach today (para 214), alpha 15 % set by the
BCBS, three-year average of positive years with negative and zero years out of both sum and count (paras 215, 217(i),
(iii)). Gross income = NII + net non-interest income, gross of provisions and operating expenses, and the six exclusions
(para 216). The working formula net profit + provisions and contingencies + operating expenses − items (iii)–(viii)
(para 217(ii)): adding back operating expenses is right, because "gross of operating expenses" means before they are
deducted and net profit is after them; the N014–N015 try applies it correctly, and HTM (banking book) out / HFT in is
right (para 216(v)). × 12.5 (para 219). TSA: eight lines, 18 / 15 / 12 betas (OPE25 (2019) Table 1), offsets within a
year "without limit" and a negative year total entered as zero but kept in the three (OPE25.3). AMA: own model with
supervisory approval, 99.9 % one year, five years of data, insurance up to 20 % (OPE30). The coming SA: 1 Apr 2027 by
FI-A2 para 3(ii), no parallel run (FI25 para 23 Explanation), scope excludes SFBs, LABs, PBs, RRBs (FI25 para 3), BI =
ILDC + SC + FC on three-year averages, slabs ₹8,000 cr / ₹2,40,000 cr at 12 / 15 / 18 % marginal (Table 9), LC = 15 ×
average annual losses over ten years, ORC = BIC in bucket 1 and without five years of good data (paras 31–34). Today's
answer for May/June 2027 exams stays BIA 15 % (N052), and the SA is clearly "issued, coming". Total RWA (CA25 para 9),
ratios 5.5 / 7 / 9 and with CCB 8 / 9.5 / 11.5, CCB in CET1 only (B05 F13, F17).

The case's buffer conclusion is consistent with B05 F17: AT1 ₹150 cr is exactly 1.5 % and Tier 2 ₹200 cr exactly 2 % of
₹10,000 cr, so CET1 meets only the 5.5 % and the remaining 2.0 % of CET1 counts towards a 2.5 % buffer: short 0.5 %,
₹50 cr of CET1, which lifts all three ratios to 8 / 9.5 / 11.5. The warm-up answers B07's homework N099 (₹360 cr) and
turns it into capital in N023–N024 as promised. Homework N091 (₹1,100 cr on ₹12,500 cr = 8.8 %, below 9) sets up B08's
"RWA grows 25 %" variant exactly.

Past-exam mentions: four, each naming a cycle present in the recall rows: Dec 2026 gross income and excluded items
(Pcth6tVCd8c [53:06], 12 Dec 2026 shift 1), Jun 2026 alpha from ₹300 / ₹45 cr (1TdLoKrZLk8 [45:23]), Dec 2025 payment
and settlement vs agency services (CavhxQyVYfg [83:10]), Dec 2025 total RWA build (CavhxQyVYfg [79:02], [80:36]).

The Mediums are a missing recalled point (which activity falls in which TSA line), the coming approach's formula never
spoken, a confusing recalled answer key not named as a trap, round items that repeat chapter checks, and template
wording (round opener and goodbye) copied from B06 / B05.

---

## High

None.

---

## Medium

**M1 · Chapter 3 (after N039): the business-line mapping of activities is missing, and it is recalled three times.**
Jun 2025 rows: "under which business line does Project Finance fall? → Commercial Banking" (uCd6M1taqOk [54:23]);
"Escrow Services → Agency Services" (uCd6M1taqOk [56:56], iAnVLxLCbSQ [15:53]); an undated row "escrow accounts and
corporate agency activities → Agency Services (15 % beta)" (hOkQoSDphjI [26:53]). The lesson names the eight lines and
their betas but never says what sits in each, so a learner cannot answer these. Source: BCBS OPE25 (2019) Table 2
"Mapping of business lines" (read in `c81433.txt`): corporate finance = mergers and acquisitions, underwriting, IPOs,
syndications, advisory; trading and sales = fixed income, equity, forex, commodities, treasury, own positions;
retail banking = retail lending and deposits, private banking, card services; commercial banking = project finance,
real estate, export and trade finance, factoring, leasing, lending, guarantees, bills of exchange; payment and
settlement = payments and collections, funds transfer, clearing and settlement; agency services = custody (escrow,
depository receipts, securities lending for customers, corporate actions), corporate agency (issuer and paying agents),
corporate trust; asset management = discretionary and non-discretionary fund management; retail brokerage = retail
broking. OPE25.18: an activity that cannot be mapped goes to the line with the highest beta.
**Fix:** add after N039:
> N039a · What sits in each line? Corporate finance is deal work: mergers, underwriting, public issues. Commercial banking is lending to businesses, and that includes project finance, trade finance, factoring and guarantees. Agency services is acting for a customer: custody, escrow accounts, paying agent for a company's bonds.
> `> 1 C: card "corporate finance: M&A, underwriting, IPOs · commercial banking: project finance, trade finance, factoring, leasing, guarantees · agency services: custody, escrow, issuer and paying agents · payment and settlement: funds transfer, clearing" [F8a] · 2 C: trap card "project finance → corporate finance ✗ → commercial banking ✓ (15 %)"`

> N039b · And an activity that fits nowhere goes to the line with the highest beta. Basel won't let a bank park it somewhere cheap.
> `> 1 C: card "can't be mapped → highest-beta line" [F8a]`

Add fact row F8a (OPE25 (2019) Table 2 and OPE25.18) to the fact sheet. The round can then use it (see M4).

**M2 · N051: the coming approach's formula is never spoken (charge = component × multiplier), nor what a multiplier of
one means.** The plan (§B07b ch. 3: "new approach (BIC × ILM) issued, coming") and the fact sheet (F13, F16, F17) carry
it; the script says only that losses "step in" and that some banks "just hold the component". FI25 para 34: "ORC = BIC X
ILM"; OPE25.9: "The ILM is equal to one where the loss and business indicator components are equal"; above one when
losses (LC) exceed the BIC, below one when lower. A "what is ORC under the new SA" or "ILM when LC = BIC" item is a fair
2027 question.
**Fix:** replace N051 with two lines:
> N051 · Then the bank's own losses step in. The charge is the component times an internal loss multiplier. The multiplier comes from ten years of the bank's losses: if its loss figure equals the component, the multiplier is one; heavier losses push it above one, a clean record below.
> `> 1 C: formula card "charge = business indicator component × internal loss multiplier · loss component = 15 × average annual loss, net of recoveries, 10 years · losses = component → multiplier 1" [F13, F16]`
> N051a · Banks in the first slab, and bigger banks without five years of good loss data, just hold the component. The charge then goes times twelve point five, as before.
> `> 1 C: card "slab 1, or < 5 years of data → charge = the component · × 12.5" [F17]`

**M3 · N010 / N016: the recalled answer key for the Dec 2026 gross-income question is worded the confusing way, and the
lesson does not name it.** The Dec 2026 row (Pcth6tVCd8c [53:06]) gives "GI … excludes provisions, operating expenses,
HTM gains, and extraordinary items". RBI's words are the opposite sense: gross income is "gross of" provisions and
operating expenses (CA25 para 216(i)–(ii)), that is, they are not deducted. A learner who meets "excludes provisions" in
an option will not know whether it means "not deducted" or "taken out". The lesson teaches the right rule but never
says how options phrase it.
**Fix:** add after N016:
> N016a · Watch the wording in the options. "Gross of provisions" means provisions were never taken off; they stay added back. Some options say gross income "excludes provisions and operating expenses" in that same sense: nothing deducted for them. What is truly taken out is the one-off list.
> `> 1 C: trap card "gross OF provisions and operating expenses = not deducted ✓ · the one-offs = taken out ✓ · 'net of provisions' ✗" [F4]`

**M4 · Round N076–N083: three items repeat chapter checks or the past-exam items, and the round has no sum of a kind
not already worked.** Q1 (reputational risk part of operational risk?) is the N007–N008 pause question. Q2 (alpha from
₹200 / ₹30 cr) is the N029–N030 past-exam item with new numbers. Q3 (beta for retail brokerage) mirrors the N053 check
(beta for retail banking). Q6 (HFT profit stays in) is the N016 trap line restated. Lesson-spec / batch rule: round
questions must not repeat chapter checks, tries or the case.
**Fix:** replace Q1, Q2, Q3 and Q6 with recalled shapes the chapters did not drill:
- Q1 (N076): "One. Gross income over three years: two hundred crore, zero, and three hundred. The B-I-A charge?" H: 15 s → N077 "Thirty-seven and a half crore: two hundred plus three hundred, five hundred, over the two good years, two hundred and fifty, times fifteen percent." (`200 + 300 = 500 · 500 ÷ 2 = 250 · 250 × 15 % = 37.5`; recalled shape GwEN8jF8ft8 [2:08] with a zero year.)
- Q2 (N077): "Two. Under T-S-A, commercial banking gross income two hundred and forty crore. That line's charge?" H: 8 s → "Thirty-six crore: fifteen percent." (`240 × 15 % = 36`; recalled Jun 2025, uCd6M1taqOk [61:40].)
- Q3 (N078): "Three. A bank finances a power project. Which business line, and its beta?" H: 4 s → "Commercial banking, fifteen percent; project finance is lending." (needs M1.)
- Q6 (N081): "Six. An insurance claim the bank received after a branch fire: in gross income?" H: 4 s → "No, insurance claims come out." (CA25 para 216(viii).)
Update the `✓` cues, the score line N084 ("missed a % → chapter 3 · missed income → chapter 1") still fits, and
`check_b07b.py` (add 37.5 and 36).

**M5 · N076 round opener and N093 goodbye copy earlier B lessons' wording (sameness rule, lesson_spec "Natural, not a
template"; the same fault was found in B07, review_B5).**
- N076 "Eight to finish, built the way the paper builds them. Write each answer down first." is B06 N093 "eight
  questions built the way recent exams build them. Jot each answer." in other words, and B04 N105 "each in a shape the
  papers have really used".
- N093 "That's all three jars poured into one, and the ratios read off it. Take a short walk, and next class we work …"
  repeats the B04 / B04b / B05 / B06 goodbye skeleton ("That's X. [rest instruction], and next class we …").
**Fix:**
- N076: "The paper has asked about this risk from every side. Eight of its favourite angles; answers on paper before I give mine. One. …" (keep the Q1 of M4).
- N093: "Three jars, one ratio ruler, and a bank that just missed its buffer by fifty crore. Bring that bank with you; next time it sits a full exam paper." (Add to `greetings.md`; it also removes the N092 / N093 repeat in L8.)

---

## Low

**L1 · N026:** "It's thrown out, from the top and the bottom" is hard to picture by ear (it means numerator and
denominator). **Fix:** "It's thrown out: out of the total and out of the count. Only positive years count, and you divide by the number of positive years. Here, two."

**L2 · N042:** strictly, Basel offsets the negative *charge* of one line against positive *charges* of others (OPE25.3),
and the offset is without limit. **Fix:** "Inside a year, a line with negative income gives a negative charge, and that can offset the other lines' charges in full."

**L3 · N051 card:** LC is losses *net of recoveries* (FI25 para 31 as amended by FI-A2 para 4(iii)); add "net of
recoveries" (done in M2's card). Also the SA's minimum loss event of ₹1,00,000 (FI25 para 39(1)(iii), F17) could go on
the same card as a cue-only line.

**L4 · N035 / N045: RBI did issue Basel II TSA / ASA (2010) and AMA (27 Apr 2011, migration from 1 Apr 2012) guidelines;
no bank was approved.** "Indian banks never moved to them" is true, but a Dec 2026 recall (xiccWTuFDxY [19:35]) asks the
AMA minimum loss-data threshold with key "not more than ₹50,000", which would be RBI's 2011 AMA guideline, not Basel.
Not verified here (rbidocs PDF `CS270411FAM.pdf` not read). **Fix:** at the freeze, read RBI's AMA guidelines of 27 Apr
2011; if ₹50,000 is confirmed, add a cue-only card "old RBI AMA rule: loss threshold ₹50,000 · coming SA: ₹1,00,000" and
change N035 to "R-B-I wrote rules for both, but no Indian bank ever moved to them." Otherwise record why not.

**L5 · N074 (case) and N066:** the shortfall line works here because AT1 and Tier 2 sit exactly at 1.5 % and 2 %, so all
three gaps are the same 0.5 %. Say so, so the learner does not generalise. **Fix:** append to N074: "All three gaps are the same here because the A-T 1 and Tier Two sit exactly at what counts; when the gaps differ, the largest one decides, and next class shows it." (Plan §B07b ch. 4 also asked for a "Tier 2 check"; this line covers it.)

**L6 · Long lines (hints):** N045 (64 words) and N051 (52) carry several numbers each; split N045 after "approval." and
after "one year." M2 already splits N051. N068 (case card, 50 words) is fine as a read-out.

**L7 · N001 greeting** "Evening, everyone." is close to B06's "Good evening, everyone." (two lessons back; the "never in
two videos running" rule is met, so only a polish point). **Fix (optional):** "Hello again. Today's risk has no market price and no borrower: just people, systems, and now and then a flood."

**L8 · N092 and N093 both preview the next class** ("one bank's figures on a single page…" and "next class we work a
full capital case the way the paper sets it"). M5's new goodbye removes the repeat.

**L9 · B12 overlap (cross-lesson note for B12's review, not B07b):** the B12 draft (N051–N055, N074–N081, N089) re-teaches
BIA 15 %, TSA's eight betas, AMA (insurance 20 %), and the Basel III SA (BI, 12 / 15 / 18, ILM). Now that B07b teaches all
of these, B12 should recall them in one line and keep its own job (event types, effect types, KRIs, BCP, resilience).
Its trap "20 % insurance = Basel AMA only" agrees with B07b.

---

## Coverage check against the recall rows and the plan

| Question kind | Where answered |
|---|---|
| Definition; strategic / reputational out; legal in | N005–N008 |
| Alpha value; find alpha from the charge | N022, N029–N030 |
| BIA with an average given (₹100 cr → ₹15 cr) | N022–N024 |
| BIA with a negative year (and a zero year) | N025–N028, N031–N032 |
| Gross income definition and the excluded items | N010–N016 (+ M3) |
| TSA betas, beta gap, what beta represents, eight lines | N036–N044 |
| TSA line charge (₹240 cr × 15 %) | method N040–N041 (+ M4 Q2) |
| Activity → business line (project finance, escrow) | **missing → M1** |
| AMA purpose (own internal measurement system) | N045 |
| Three Basel II approaches | N035, N045 |
| Coming SA (date, scope, slabs, BIC sum, ILM) | N046–N052 (+ M2) |
| × 12.5; total RWA from credit RWA and two charges | N024, N057–N062 |
| Ratios, buffer, shortfall, CET1-only buffer | N063–N075 |
| Event types, KRIs, BCP | B12 (correctly not here) |
| Full 5-question case, variants, leverage | B08 (homework N091 sets it up) |
