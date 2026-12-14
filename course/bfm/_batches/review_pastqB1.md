# Content review · batch pastqB1 (B01 c4, B02 c2 + pastqB1, B03 c3) · 2026-12-14

Independent content review (fresh session). Rules as at the 31 Dec 2026 cut-off. Scope: B01 only what changed since
`origin/main:course/bfm/B/B01/script.md` (v3); B02 and B03 in full. Checked: every new fact against primary text (web),
every past-exam mention against `research/bfm/recalls/bank_mapped.csv` (rows with lesson / lesson2 = B01, B02, B03),
every sum by hand (B03 also with `check_b03.py`, all OK), give-aways, spoken-text rules, cue vs spoken figures,
coverage of the mapped recall rows. `template_lines.py` lists nothing for the three scripts; `sameness.py` 0 phrases;
`voice_lint.py --fresh` exits 0.

## Verdicts

| Lesson | Verdict | High | Medium | Low |
|---|---|---|---|---|
| B01 c4 | **ADOPT WITH FIXES** | 0 | 4 | 8 |
| B02 c2 + pastqB1 | **ADOPT WITH FIXES** | 0 | 5 | 6 |
| B03 c3 | **ADOPT WITH FIXES** | 0 | 3 | 6 |

Specific verifications asked for:
- **B02 F35 (concurrent audit 18 Sep 2019)**: the 2019 circular (actual number RBI/2019-20/64,
  DBS.CO.ARS.No.BC.01/08.91.021/2019-20, not the number in the fact sheet) **is repealed** by the RBI (Commercial
  Banks – Concurrent Audit) Directions, 2026, RBI/DoS/2026-27/409, DoS.CO.ARG.3/08.91.021/2026-27, 31 Jul 2026
  (https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13644; para 26 repeal; intro "shortening the interval
  between a transaction and its independent examination", "part of a bank's early warning system"; para 9 the Head of
  Internal Audit sets the scope; para 11 minimum areas include loans and advances, treasury, foreign exchange,
  remittances, KYC/AML). "Big branches" is not in the 2026 text. See B02-M2.
- **B02 F36**: confirmed. Operational risk guidance note, 30 Apr 2024 (NotificationUser Id=12679) para 1.7: "The
  Guidance Note has adopted a principle-based and proportionate approach…". Three lines: para 3.2.3 "The third line of
  defence, i.e the audit function provides an independent assurance to the Board"; para 3.2.2.3 "the second line of
  defence also typically includes the compliance function". N073–N076b correct.
- **B02 RMCB / CRO**: confirmed against Governance Directions 2025 (BS_ViewMasDirections id=13161) paras 21(1)–(4),
  31(i)(ii)(iv), 32, 33(ii)(iii); paras 58–59 extend them to private banks. N045–N068 correct.
- **B02 Apex case sums**: 1,000 ÷ 8,000 × 100 = 12.5; 12 − 1 = 11; 4 × 2 = 8; 2,500 × 8 % = 200; 1,000 − 200 = 800;
  800 ÷ 8,000 × 100 = 10. Arithmetic right. The "9 % floor = risk capacity" framing is the problem (B02-M4).
- **B01 case sums**: 200 × 1.5 % = 3; 300 × 2 % = 6; 1,000 × 1.2 % = 12; 27 − 12 = 15; 3 + 15 = 18. Arithmetic right;
  two framing faults (B01-M2).
- **B01 Basel 1996 scope**: correct. BCBS, *Amendment to the Capital Accord to incorporate market risks*, Jan 1996,
  Part A I.1: "the risks pertaining to interest rate related instruments and equities in the trading book; foreign
  exchange risk and commodities risk throughout the bank". **Specific vs general market risk** (Part A I.3, specific
  risk = "an adverse movement in the price of an individual security owing to factors related to the individual
  issuer"): correct.
- **Pre-settlement / replacement cost**: BCBS 241 (Feb 2013) uses "replacement cost risk" but not the phrase
  "pre-settlement"; the term is standard market usage. Teach as is; fix the fact-sheet source (B01-L6).
- **Systemic vs systematic, inherent vs residual**: standard concepts, correctly taught; inherent / residual also
  backed by COSO 2004 ("on an inherent and a residual basis", B02 fact F23). One recall key (Jun 2025) calls the
  undiversifiable risk "inherent risk"; that key is wrong (B01-L5).
- **RBI model-risk causes**: the three causes match para 7(7) — but the guidance is **no longer a draft**: RBI issued
  the final *Guidance on Regulatory Principles for Model Risk Management, 2026*, DoR.ORG.REC.271/26-01-001/2026-27,
  3 Dec 2026 (https://rbi.org.in/scripts/bs_viewcontent.aspx?Id=5240), definition unchanged at para 7(7). See B01-M1.

---

## B01 c4 (changed lines only)

Past-exam mentions: N004 (every cycle since Jun 2023: true, all eight cycles Jun 2023–Dec 2026 have B01 rows), N102a
(Jun 2023, Dec 2024: true), N104a (Jul 2024, Dec 2025, Jun 2026, Dec 2026: true), N137a (see L3). Four in all: within
the cap.

**B01-M1 · Medium · N106, N106a (and cue "RBI draft guidance, 2026"), fact F33.** RBI issued the final model-risk
guidance on 3 Dec 2026, before the cut-off (source above, para 7(7) unchanged). "Draft" is now out of date.
Fix N106 last sentence: "R-B-I issued its guidance on managing model risk in December, twenty twenty-six." Fix N106a
first sentence: "Where does it come from? R-B-I's guidance lists three sources: errors in the model itself, …". Cue
N106: "RBI guidance, 3 Dec 2026". Update F33 (source, status final; drop "(freeze: check whether finalised)").

**B01-M2 · Medium · N151b–N151c, N151h–N151i (case).** (a) The A-F-S reserve is part of C-E-T-1 capital: "A bank
shall reckon AFS-Reserve as part of Common Equity Tier 1 (CET 1) capital subject to paragraph 87" (Investment
Portfolio Directions 2025, para 53, https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13148). So step four's
"combined hit … to profit and loss and capital" of ₹18 cr silently leaves out the ₹6 cr A-F-S fall that also cuts
capital, and teaches the wrong idea that A-F-S losses never touch capital. (b) N151c calls the trading book "value"
₹200 cr on a day the lot fell 1.5 %; its marked value is ₹197 cr. Fix N151b: "Step one: which lot makes up the trading
book for capital today, and how many crore rupees of bond valuation loss hit the profit and loss account?" Fix N151c
first sentence: "…only H-F-T is in the trading book, so the trading book is the two hundred crore rupee H-F-T lot,
while H-T-M and A-F-S sit in the banking book." Fix N151h: "Step four: what is the combined hit in crore rupees from
the H-F-T loss in profit and loss and the unexpected loan loss that capital absorbs, and which risk triggered the
flood loss?" Add after N151i: "N151j · One more link. The A-F-S reserve counts as part of the bank's core capital, so
that six crore rupee fall also trims capital, even though it never touches profit and loss." Cue: card "AFS-Reserve ⊂
CET1 · ₹6 cr trims capital, not P&L" [F38; add INV25 para 53 to the fact sheet].

**B01-M3 · Medium · N108a gives away N117.** N108a (policy change → borrower downgraded → transition risk) sits nine
lines before the chapter check N117 (new carbon rules → coal borrower loses value → physical or transition?), the same
situation with the answer already said. Fix: move N108a to after N118 (the answer), reworded: "N118a · And the exam
twists this one. If a subsidy shift gets a borrower downgraded, that is transition risk landing as credit downgrade
risk. It is compliance risk only if the bank itself broke a rule."

**B01-M4 · Medium · N157l–m (round Q6) repeats the chapter check N145 and the case just before it.** Statement two
(A-F-S in the trading book since 1 Apr 2024) is N145's question and N151c's answer, and N137b already struck it.
Replace Q6 with an untested point from the same shelf: "N157l · Question six, multi-statement. Statement one:
H-F-T investments are valued every day through profit and loss. Statement two: H-T-M bonds are marked to market every
quarter. Statement three: a bank's investment in its own subsidiary sits in the banking book. Which statements are
correct?" / "N157m · Statements one and three only. H-T-M is kept at cost and not marked to market." [F37, F40, F41]

**B01-L1 · Low · N137b vs N145.** N137b strikes "A-F-S bonds in the trading book" eight lines before N145 asks exactly
that. Drop "or A-F-S bonds": "Examiner trap: statement questions often slip long-term strategic investments, like a
stake in the bank's own subsidiary, into the trading book. Reject that: they are banking book." Cue: "strategic stakes
in the trading book? ✗" [F41].

**B01-L2 · Low · N104b.** Missing full stop: "…a changing business environment. All of those point to strategic risk."

**B01-L3 · Low · N137a.** The Dec 2026 rows are "Risk in the trading book" and "Trading Book exposure", not banking vs
trading. Say: "The banking book and the trading book have come up in June twenty twenty-three, July twenty twenty-four,
December twenty twenty-five, and December twenty twenty-six."

**B01-L4 · Low · N004 cue.** Cue chips still say "Risk types · 6 of 7 cycles", "Basis risk · 5 cycles"; the spoken
line now says every cycle since June 2023 and no longer names basis risk. Cue: "Risk types · every cycle, Jun 2023 –
Dec 2026".

**B01-L5 · Low · N105b / N157h vs recall row 2025-06.** The Jun 2025 key says the undiversifiable risk is "inherent
risk"; the 2023-12 key and standard finance say systematic. Keep systematic. Optional one-line guard after N105d: "So
the risk no amount of spreading removes is systematic risk, not inherent risk. Inherent just means before controls."

**B01-L6 · Low · fact F51.** BCBS 241 uses "replacement cost risk" but not "pre-settlement". Mark the
"pre-settlement" name as concept (market usage) in F51.

**B01-L7 · Low · N050a cue.** "Frankfurt · New York" right after Herstatt (a Cologne bank) invites a wrong link. Use
"Germany · New York" or two unnamed clocks.

**B01-L8 · Low · round freshness.** N157a promises "fresh situations", but Q4 (N157h) reuses N104b's digital-lending
case and N105b's global slowdown word for word, and Q3 restates N097/N099. Recast Q4: "A bank opens forty branches in a
region without checking demand, and the branches lose money. In the same year a world-wide recession pulls down every
part of its well-spread investment book. Name both risks in order."

Coverage, B01 mapped recalls (57 rows): COVERED for strategic, reputational, model, climate, systemic/systematic,
banking vs trading book, market-risk scope, Herstatt with time zones, pre-settlement, basis. PARTLY: reputation as an
"indirect" risk (2024-07 direct / indirect classification; 2024-12 statement "indirect risk") — N103 says reputation
pulls in other risks but never uses the word; optional: add "That's why it is called an indirect risk." only if a
primary or book source is found. MISSING but owned elsewhere: DvP models (C04b). MISSING, minor: "exporter fails to
provide documents → legal risk" (2023-12), COP (2024-07): leave, or one card each at the freeze.

---

## B02 (full review)

Acks of the v1 reviews (`review_ack_v1.md`) checked line by line: all real (H1 N050/N051a–b/N093/N150; H2 N003/N116/
N118–N125; M1 N019a–b; M2 N024 cue clean, N103; M3 N030; M4 N044a–b; M5 N057a–c; M6 N063/N091; M7 N100/N110; M8
N121a; M9 N146; exam H1 N094a; M1 N017/N076a; M3 N142–N143). Not done and not acked: beginner L9 (CAMELS never opened
up, N131) and L2/L3 not listed (L2 is in fact fixed at N038). See L4.

Past-exam mentions: N004, N044c (Dec 2023, Dec 2026: true), N105a (Jun 2023, Dec 2023, Jul 2024, Dec 2024, Jun 2025:
true), N125a (Jul 2024, Dec 2025, Jun 2026: true), N135b (Jun 2023, Dec 2023: true). **Five: over the cap** (M3).

**B02-M1 · Medium · N076c gives away N081.** N076c ("when a branch spots a fraud gap and tightens its own check …
first line") is the same case as the quick question N081, five lines later. Fix: delete N076c and move its trap into
the answer: "N082 · The first line. The business is managing its own risk. Many pick the second line here, because
fraud sounds like a risk-department job. It isn't, when the branch fixes its own check." Cue: trap card "branch
tightens its own check → first line, not second".

**B02-M2 · Medium · N076a, fact F35.** The 2019 circular is repealed by the Concurrent Audit Directions, 2026 (31 Jul
2026; source and paragraphs above); "checks the big branches" is not in the current text, and "in most banks" is weaker
than a direction that applies to all commercial banks. Fix N076a: "Audit here means internal audit, and under it
concurrent audit, which R-B-I's directions ask commercial banks to run. It examines transactions soon after they
happen, in areas like loans, treasury and foreign exchange, as an early warning. Above them sits R-B-I's own
inspection." Cue: "internal audit · concurrent audit (soon after the transaction) · RBI inspection above" [F35]. Fix
F35: source = Concurrent Audit Directions 2026, intro and paras 3, 9–11, 26; drop the "verify" note.

**B02-M3 · Medium · five past-exam mentions (N004, N044c, N105a, N125a, N135b).** N004 and N105a / N125a say the same
cycles twice. Fix N004: "And it's asked: committees, enterprise risk management and the what-if tests turn up in almost
every paper." Cue: exam chip "ERM · committees · stress tests". (That leaves four dated mentions.) Also fixes the cue
mismatch (N004 chips showed only "Dec 2023, Jul 2024" against "five exam cycles").

**B02-M4 · Medium · Apex Bank case N141b–N141k: the "nine per cent floor" as risk capacity.** Nine per cent is RBI's
minimum total capital ratio, but banks must also hold the capital conservation buffer (minimum total capital plus C-C-B
= 11.5 %; RBI Basel III Capital Regulations / Minimum Capital Requirements Directions; taught in Module B Basel
lessons). The case calls a stressed ratio of ten per cent "above the risk capacity floor", i.e. inside what the bank
can carry before breaking the capital rules it must meet (N030's own definition), while ten per cent is below 11.5 %.
A learner who meets B04/B05 next will see a contradiction. Fix with new illustrative numbers (all checked):
N141b: "Apex Bank holds one thousand two hundred crore rupees of regulatory capital against eight thousand crore rupees
of risk-weighted assets. Its risk capacity floor is an eleven point five per cent capital ratio, the regulator's
minimum with its buffer. Its Board-set risk appetite is fifteen per cent, and its tolerance band is plus or minus one
per cent around appetite." N141e: "one thousand two hundred divided by eight thousand times one hundred equals fifteen
per cent … fifteen minus one equals fourteen per cent." N141i: "one thousand two hundred minus two hundred equals one
thousand crore rupees stressed capital … one thousand divided by eight thousand times one hundred equals twelve point
five per cent." N141k: "At twelve point five per cent, it stays above the eleven point five per cent capacity floor,
but it breaches the fourteen per cent tolerance alarm…". Cues: "capital ₹1,200 cr · RWA ₹8,000 cr · capacity floor
11.5 % · appetite 15 % · tolerance ±1 %"; keys "1200 ÷ 8000 × 100 = 15" · "15 − 1 = 14"; "1200 − 200 = 1000" ·
"1000 ÷ 8000 × 100 = 12.5"; dial "needle 12.5 %, alarm 14 %, red line 11.5 %". (Step two unchanged: 4 × 2 = 8;
2,500 × 8 % = 200.) If the author prefers to keep nine per cent, at least say "the regulator's bare minimum, before
any buffer" and drop "risk capacity".

**B02-M5 · Medium · the two rounds repeat each other, the checks and the trap lines.** (a) N108a names the distractors
"expected top-line growth or capital planning"; mixed-round Q4 (N145) then asks with "capital planning" and past-exam
Q2 (N147c) with "expected top-line growth": both answered in advance, and the two rounds ask the same EXCEPT question.
(b) Past-exam Q4 (N147g) statement three (C-R-O as C-F-O) is mixed-round Q3 (N144) eight lines earlier; statement two
is N051d's trap word for word. (c) Past-exam Q6 (N147k) second half (the four parts) is the chapter-4 check N111. (d)
Past-exam Q1 statement three is the case answer N141k just before. Fixes: N108a → "A favourite exam format is a NOT or
EXCEPT question: three real COSO two thousand four components and one business-sounding item that is not on the list,
or the four objectives swapped with the eight components." (no named distractors; cue "NOT a COSO 2004 component? check
it against the eight"). Replace N147c–d with an objectives item: "Question two, EXCEPT form. All of these are COSO two
thousand four objective categories EXCEPT one: strategic, operations, monitoring, compliance." / "Monitoring. It is
one of the eight components; the fourth objective is reporting." Replace N147g statement three with: "Statement three:
the C-R-O's transfer before the end of the tenure needs the Board's approval and is reported to R-B-I." (answer
unchanged: 1 and 3) [F15]. Replace N147k–l second half with: "…and say which body the C-R-O must meet without the M-D
present, and how often." / "Prompt Corrective Action. The R-M-C-B, at least once a quarter." — or keep S-O-P-S and
drop it from the N111 check. Replace N147a statement three with: "Statement three: a sensitivity test moves several
variables together." (answer becomes "Statement one only").

**B02-L1 · Low · N094a–b, N111, N147l: S-O-P-S rests on teachers and the IIBF book, not on RBI text.** F20's sources
give the pieces (R-M-C policy, C-R-O, limits, M-I-S) but not the four-part list. Keep it (both public classes and the
recalls use it) but label in F20: "the usual framework (IIBF book unit 16; classes), pieces from CRGN02 1.5, GOV25".

**B02-L2 · Low · N119b** "It is never just a regulatory formality" asserts more than the source. Say: "And it isn't a
box-ticking exercise: R-B-I wants the findings used, as you'll see in a minute." (links to N128).

**B02-L3 · Low · N044a.** C-E-O and M-D are spoken without full forms the first time (N044a, then N050 onward). Add:
"…like the managing director and chief executive officer, the M-D and C-E-O."

**B02-L4 · Low · N131.** CAMELS still not opened up (beginner v1 L9, not acked). Add: "…with the CAMELS rating, a score
on capital, asset quality, management, earnings, liquidity and systems."

**B02-L5 · Low · N129, F27.** The 2013 stress-testing circular (RBI/2013-14/390) is still shown without a repeal note
(NotificationUser Id=8605), so the line stands; the annex is still unread (freeze item). No change now.

**B02-L6 · Low · coverage.** Recall 2023-06 "factors a treasury should weigh in an interest-rate risk strategy (risk
appetite, ALM position, rate sensitivity)" is not taught; it belongs with D05 / C07. Note in D05's plan.

Coverage, B02 mapped recalls (44 rows): COVERED — Board approves risk policy (×9), PCA full form (×3), COSO 8/4 (×7),
ERM definition/components, IRM four parts, stress / sensitivity / scenario, risk retention, three lines and front /
middle / back office, proportionate approach (N076b), RMCB and sub-committees, who frames vs implements. PARTLY — the
"steps" key with "risk pricing" (N016a covers pricing as part of measurement). MISSING — treasury IRR-strategy factors
(L6).

---

## B03 (full review)

Every sum re-done by hand: N045d–g (10 %, 16, 4 %), N092e (80, 20, 100, 25, 5), N092g (100, 25, 196, 49, 7), N092i
(12; 0.25 / 0.28 / 0.30), N092k (5, 3 %, 3, 9 %), N098f (10, 24), N098h (15, 0.8), N098j (14), N098l (6, 0.33, 0.40),
N098n (93.2), plus N1–N8 by `check_b03.py`: all correct. Past-exam mentions: N003 (see M2), N045a (Jun 2026: 12 % /
8 % at 0.5 each: true), N055a (Jun 2026 C-V choice: true), N085a (down-scaling Jun 2023, Dec 2024, Dec 2026; up-scaling
Dec 2025, Jun 2026: true). Four: within the cap.

**B03-M1 · Medium · N098f cue: the key sequence fails on the allowed calculator.** A basic 8-function calculator works
left to right, so "14 × 0.6 + 4 × 0.4 =" gives 4.96, not 10 (14 × 0.6 = 8.4, + 4 = 12.4, × 0.4 = 4.96); same for
"16 × 0.6 + 36 × 0.4 =" (9.6 + 36 = 45.6, × 0.4 = 18.24, not 24). CLAUDE.md: numericals must work on the
IIBF-allowed basic calculator with the key presses shown. Fix cue: "14 × 0.6 = 8.4 · 4 × 0.4 = 1.6 · 8.4 + 1.6 = 10"
and "16 × 0.6 = 9.6 · 36 × 0.4 = 14.4 · 9.6 + 14.4 = 24". Spoken line: "Fourteen times zero point six is eight point
four; four times zero point four is one point six; together, ten. … sixteen times zero point six is nine point six,
thirty-six times zero point four is fourteen point four; together, twenty-four." Check N045g's "sum 16" and N092i the
same way (they are fine: each product is keyed separately).

**B03-M2 · Medium · N003 overclaims, and its cue disagrees.** "Every exam cycle from June 2023 through December 2026"
— the Jul 2024 rows mapped to B03 are Altman Z-score only (no mean / variance / S-D / volatility item). "Five-mark case
studies in June 2026" — the Jun 2026 row is a five-question case; the five-mark rows are Dec 2026. The cue still says
"5 of 7 cycles · Jun 2026: variance case · mean-variance ×2". Fix N003: "Mean, variance, standard deviation and
volatility have come up in seven of the last eight exam cycles, and in December twenty twenty-six as five-mark case
studies." Cue: "Statistics · 7 of 8 cycles · Dec 2026: 5-mark cases".

**B03-M3 · Medium · round Q11 (N098k–l) repeats the case just before it.** The case's step three and its trap N092l
(variance given → root first → C-V) is exactly Q11 (variance thirty-six → root six → C-V). Round Q4 (N096–N097, 36-day
→ 1-day) also repeats case step four's move. Replace Q11 with a fresh form: "Eleven, two funds. Fund M averages twelve
percent with an S-D of three. Fund N averages twelve percent with a variance of sixteen. Which is less risky, and do
you need the C-V?" / "Fund M. Same mean, so compare S-D: three against root sixteen, four. No C-V needed." Cue keys
"16 √ = 4 · 3 < 4". Keep case step four as it is and change round Q4 to a range question: "Four. Mean return eight per cent, S-D three. Between what returns do about sixty-eight per cent
of outcomes lie?" / "Five to eleven per cent. Eight minus three, eight plus three." Add both sums to `check_b03.py`.

**B03-L1 · Low · `check_b03.py` does not cover the c3 sums** (N045d–g, N092, N098e–n). The header says "checked by
hand twice"; the lesson spec wants every numerical in the checker. Add them.

**B03-L2 · Low · template moves.** N012 "Others are saying…" and N072 "Some of you are saying… Others…" are the
"some of you think / others" slot the sameness rule bans. N072: "Here's the question. A share's daily volatility is one
percent. Over a year of two hundred and fifty trading days, is it two hundred and fifty percent, or something smaller?
Lock it." N012: "If you said Branch B, because it swings more, you're right, and in ten minutes you'll put a number on
it…". (The tools did not flag them; worth adding the phrase to `template_lines.py`.)

**B03-L3 · Low · N054.** "C-V" is first spoken at N055 without its short form being given. N054: "The coefficient of
variation, C-V for short, is S-D divided by mean."

**B03-L4 · Low · N064, N088 (and F11, F16) present tense for Basel 1996.** Basel's current market-risk standard
(FRTB; RBI Market Risk Directions 2026, in force 1 Apr 2027) uses expected shortfall at 97.5 %, not 99 % VaR. Say
"Basel's nineteen ninety-six value-at-risk standard uses ninety-nine percent, one-tailed" and "Basel's nineteen
ninety-six market-risk rules let banks…". B09 carries the current method.

**B03-L5 · Low · N085b wording.** "never force two hundred and fifty-two days when the question already gives the
horizon like twenty-five or sixty-four days" mixes the horizon (n) with the days in the year. Say: "…so never divide by
the days themselves, and never bring in two hundred and fifty-two trading days when the question only asks you to go
from sixty-four days to one day: you need just the root of sixty-four."

**B03-L6 · Low · N012** tells the answers (1.4 and 3.7) before the learner computes B at N036 (pre-existing). Keep the
preview vague: "Branch B will come out more than twice as big."

Coverage, B03 mapped recalls (95 rows): COVERED — mean / variance / S-D definitions and sums, variance = S-D², volatility
= S-D, √T both ways (64-day 56 % style, 25-day, daily → n-day), probability-weighted mean / variance / S-D, C-V choice,
share-price volatility comparison, five-mark mean / S-D cases. Owned elsewhere (correctly not here): Altman Z-score
(B11), first-method / standardised credit-risk cases (B06 / B10), op-risk capital charge (B07 / B12), RSA cases (D05),
bond price volatility / modified duration (C06), downside potential (B09). PARTLY — the 2024-12 statement "volatility
combines the sensitivity of the target variable with the instability of the parameter" (dropped by the author as
unsourced; fine, but B09 should meet it if a source appears).

---

## Summary of what must change before lock
- B01: M1 model-risk guidance final (3 Dec 2026); M2 case step 1 and 4 framing + A-F-S reserve in CET1; M3 move N108a
  after N118; M4 replace round Q6.
- B02: M1 drop N076c (fold into N082); M2 concurrent audit to the 2026 Directions; M3 cut N004's cycle claim; M4 Apex
  capacity floor (new numbers); M5 de-duplicate the two rounds and N108a's named distractors.
- B03: M1 N098f key sequence; M2 N003 claim + cue; M3 round Q11 (and Q4) vs the case.
