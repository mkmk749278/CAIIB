# C07 c4 · independent review of the plain-words pilot (Claude, fresh context)

- **Reviewed** (2026-12-07): `script_class.md` c4 (working tree), c3 as locked (`git show origin/main:course/bfm/C/C07/script_class.md`),
  `review_c1.md`, `review_c2.md`, fact sheet `research/bfm/facts/C5.1-C5.3_C07.md` (F1–F39), `course/spec/lesson_spec.md`
  (including "Plain words for a non-banker"), `numericals.md`, `practice.md`, C06 c3 N088–N090, C08 N001–N007,
  `greetings.md` row C07, `importance_map.md` row C-MKTRISK (Tier A: 6/7 cycles, 27 items).
- **Verdict: ADOPT WITH FIXES** (1 H · 5 M · 10 L).
  - The plain-words pass works. Nearly every term now gets its meaning the first time. The five confusion points are
    the right ones for a Tier A unit, and four of them follow the spec's pattern: picture, steps, worked example, the
    usual wrong answer, then a second example.
  - **One High:** the new settlement-risk example gets the principal wrong. USD 1 million at ₹85 is **₹8.5 crore**,
    not ₹85 crore (H1).
  - **Mediums:**
    - the lesson runs 20.3 min, over the 20-min cap (M1);
    - "both risks" in N046 points back to the wrong pair (M2);
    - the duration-method mechanism (MD × assumed yield shift, 0.6–1.0 %) has left the speech, and "MD ×" has left the cards too (M3);
    - the horizontal disallowance, half of confusion point 4, has no worked number (M4);
    - "below the line" (N094) and "unhedged … payable" (N057) are still unexplained jargon (M5).
  - **Fact check:** apart from H1, every fact still matches the fact sheet.
  - **Diff check:** the c3 → c4 diff lost nothing testable from both speech and cards, except the "MD × yield shift" step (M3).
  - **Tools:** all three gates pass: `plain_check.py` 0 to fix; `template_lines.py` no output, rc 0; `sameness.py --lesson C07` "0 phrases in at least 25 %", rc 0.
- Fix all six H/M items as worded below, then rebuild the voice files (`voice_blocks.py`, `voice_lint.py --fresh`). The L items
  are optional polish. No full re-review is needed if the fixes are applied as worded. A quick check of the length and
  of N041a–N041c is enough.

## Length
| Count | Value |
|---|---|
| Spoken lines | 130 (c3: 98) |
| Spoken words (tags [warmly] / [seriously] excluded) | **2,561** (header says 2,560 ✓) |
| Holds | 27 = 119 s (20 × 3 s, 2 × 5 s, 3 × 8 s, 1 × 10 s, 1 × 15 s) |
| Minutes at 140 wpm | 2,561 ÷ 140 = 18.29 + 1.98 = **20.28 min**: over the 20-min cap (M1) |
| Lines > 25 words as written | 0 (longest N019d, N072, N087 at 25) |
| Lines > 25 if letter strings are spoken letter by letter | N019d 27, N053 26, N072 29, N083 28, N087 29, N088 27, N089a 30, N098 26. `say_it_right.py` now writes acronyms plain (RBI, HFT), so TTS reads them as letters anyway, and these are acceptable. Shorten N089a and N072 if the trims below allow (L10) |

After the M1 trims and the M3 / M4 additions below: about 2,515 words + 121 s holds ≈ **19.98 min**. If the L
fixes add words, also take the optional trim in M1(e).

## Sums re-solved (IIBF basic calculator: 8 functions, 12 digits, √ allowed)
| Line | Keys (way 1) | Check (way 2) | Result |
|---|---|---|---|
| N004 (C06 homework) | 1000 × 4.5 × 10 = 45000; 45000 × 10 = 450000 | 100000000 × 4.5 × 0.01 % = 45000 | BPV ₹45,000, loss ₹4,50,000 ✓ |
| N004a | 10000000 × 0.0001 = 1000 | 10000000 × 0.01 % = 1000 | ₹1,000 per crore per bp ✓ |
| N019b–c, N035–N036 | 1000 × 5 × 100 = 500000; 20000000 ÷ 500000 = 40 | 2 ÷ 100 = 0.02 → 2 %; 2 ÷ 5 = 0.4 % = 40 bps | 40 bps ✓ |
| N019d error "4" | 20000000 ÷ 5000000 = 4 (BPV ₹50 lakh, 1 bp keyed as 0.1 %) | — | Reason now right ✓ (c2 M1 fixed) |
| N019g–h (new) | 10000000 ÷ 400000 = 25 | 400000 × 25 = 10000000 | 25 bps ✓ |
| N027a card | 4000 × 5 % = 200 | 4000 ÷ 20 = 200 | ₹200 cr ✓ |
| **N041a (new)** | 1000000 × 1 = 1000000 | (86 − 85) × 1000000 | ₹10,00,000 = ₹10 lakh ✓ |
| **N041b–c (new)** | 1000000 × 85 = 85000000 | 85000000 ÷ 10000000 = 8.5 | **₹8.5 crore, not "eighty-five crore"** ✗ (H1). N041a's own card already says "not ₹8.5 crore" |
| N053 | 10 √ × 1.2 = 3.79473319 | 1.2 × 1.2 = 1.44 × 10 = 14.4 √ = 3.7947 | ₹3.79 cr ✓ |
| N069–N070 | 60 × 5 % = 3 | 60 ÷ 20 = 3 | ₹3 cr ✓ |
| N085–N086 | 12000 × 5 % = 600 | 12000 ÷ 20 = 600 | ₹600 cr ✓ |
| N104 homework | 15000000 ÷ 300000 = 50 | 300000 × 50 = 15000000 | 50 bps ✓ (C08 N002–N003 answers 50 ✓) |

The largest entry is 85,000,000. Everything fits in 12 digits.

## Findings

### H1 · N041b, N041c, header line 15: USD 1 million at ₹85 is ₹8.5 crore, not ₹85 crore
USD 1,000,000 × 85 = ₹8,50,00,000 = **eight crore fifty lakh**. The spoken lines say "eighty-five crore" twice, the
header says "₹85 crore principal", and the N041b arrow says "₹85 crore paid". Only N041a's card ("not ₹8.5 crore") is
right. The error teaches a learner to misplace a crore by ten, inside the confusion point meant to make this clear.
- N041b → "Settlement risk is worse. On settlement day South Bank pays eight crore fifty lakh rupees, and the dollars never arrive."
- N041b cue → `1 S: arrow "₹8.5 crore paid →" · "← USD 1 m ✗"`
- N041c → "Now the loss is the whole eight crore fifty lakh, the full principal. Replacement cost for one, full principal for the other."
- N041c cue: add `"₹10 lakh vs ₹8.5 crore"` to the card.
- Header line 15: "₹10 lakh replacement cost vs ₹85 crore principal" → "₹10 lakh replacement cost vs ₹8.5 crore principal".
- Rebuild `voice_class.md` / `voice_page_class.html` after the fix (the current voice files carry "eighty-five crore" if they were rebuilt from c4).

### M1 · Length 20.28 min, over the 20-min cap (lesson_spec: "Over 20 minutes: split into a/b")
Splitting is not worth it for 17 seconds. Trim recalls that c4 has made redundant:
- (a) **N035–N036.** The 40-bps sum was just solved in N019c, and N019g–h added a second one. N035 → "Now sort the desk's risks." Delete N036, moving its card note into N019c, which already has it. Saves 29 words + 3 s hold.
- (b) **N013a.** Delete it, and move `B: underline the three names` onto N013's card, which already shows the exam names. N013 then says them once: "Banks build three kinds of control: who does what, how much to deal with each party, and how big a position or loss to allow. The card shows their exam names." Saves about 4 words net.
- (c) **N009** → "This matters for marks: stop-loss and Value at Risk come up in almost every exam." The card keeps "×3 Dec 2025 · 3 of 7 cycles". Saves 10 words.
- (d) **N077–N078.** The date was taught one minute earlier (N071). N077 → "Last, how a bank sorts and values its investments." Delete N078 and move its map cue `M: node "classification"` to N079. Saves about 27 words + 3 s hold.
- (e) Optional, if the L fixes add words: N013a's job is done by the card, and N039a can merge into N039 ("…Specific risk hits one issuer only: in exam words, general is systematic, specific is unsystematic.").
- Update the header length line after the fixes.

### M2 · N046: "both risks" points back to pre-settlement and settlement risk
N046 directly follows the Herstatt / CLS lines, so "Corporate bonds carry both risks" reads as "both credit risks just
discussed". F19's meaning is interest-rate risk plus default risk.
- N046 → "A company's bond has two risks: rates can move, and the company may not pay. So its yield is the government bond yield plus an extra margin, the credit spread."
- Keep the card.

### M3 · N062–N063: the duration-method step left the speech, and "MD ×" left the cards
- c3 N063 said: "Multiply each bond's modified duration by an assumed yield shift between zero point six and one per cent across fifteen bands."
- c4 keeps the 0.60–1.00 % range on N062's card but never says what the bank does with duration. "Each box has its own assumed yield shift" is also slightly misleading: the Basel / RBI table gives 1.00 % for the short bands, falling to 0.60 % for the long ones, and many bands share a value.
- A beginner cannot see why it is called the *duration* method, and an exam stem such as "price sensitivity under the duration method = MD × assumed change in yield (0.6 %–1.0 %)" is unanswerable from speech [F22].
- N063 → "Picture fifteen boxes, called time bands, sorted by how long each bond has left. For each bond, the bank multiplies its M-D by an assumed yield rise: one per cent for short bonds, down to zero point six for long ones."
- Cue: add `N: "sensitivity = MD × assumed yield change (1.00 % short → 0.60 % long)" [F22]`.

### M4 · Confusion point 4: horizontal disallowance has percentages but no worked number
- The spec requires a worked example and a second quick question for each confusion point. Vertical has one (N069–N070, ₹3 cr); horizontal has none.
- `practice.md` Q7 (Z1 +40, Z2 −25, Z3 −10 → ₹20 cr) asks a horizontal sum the lesson never shows.
- Add after N068a (about 30 words + 8 s; covered by the M1 trims):
  - N068b · "Try one. Zone One has a long of twenty crore, Zone Three a short of ten crore, Zone Two is empty. The charge?" · `> 1 S: sum card "Z1 long ₹20 cr · Z2 0 · Z3 short ₹10 cr → ?" · H: 8 s`
  - N068c · "Ten crore. The matched part is ten, the smaller side, and Zone One against Zone Three is one hundred per cent." · `> 1 S: keys "10 × 100 % = 10" · 2 N: "Horizontal Z1–Z3 = ₹10 cr ✓" [F25]`
  - Check: 10 × 100 % = 10; way 2: 10 × 1 = 10 ✓.
  - Add it to `numericals.md` as a sum.

### M5 · Two pieces of jargon still unexplained for a non-banker
- **N094 "move below the line".** Nobody outside accounting knows the phrase. → "Existing I-F-R balances move straight into the Statutory Reserve, the General Reserve, or the Profit and Loss balance, without passing through this year's profit. Accountants call that below the line."
  - That line is 31 words, so split it: "…the Profit and Loss balance. They do not pass through this year's profit; accountants call that below the line."
- **N057 "an unhedged dollar payable".** → "Two: the bank must pay dollars later and has not covered the rate. The rupee falls, and it loses. Which risk?"
  - Cue unchanged ("Unhedged FX loss = ?").

### Low
- **L1 · Continuity, N007.** c3's "Remember last class's question?" tied N007–N008 to C06 N089 ("a dealer's position is two crore down by noon. Who stops him, and at what number?"). c4 still matches in substance (N007a + N008), but the hand-back is no longer said. Begin N007a: "Last class ended here. She holds government bonds, G-secs, to trade…". Or begin N008: "Last class's question: who stops her, and at what number?"
- **L2 · N050a.** "On ninety-nine normal days in a hundred, she loses less than that" → "On ninety-nine days in a hundred, in normal markets, she loses no more than that." This keeps "not exceeded" [F20] and the normal-markets condition.
- **L3 · N053.** The worked figure (₹1.2 cr) differs from Meera's example two lines earlier (₹1 cr), which can confuse. Either:
  - "Say a one-day V-a-R of one point two crore: times the square root of ten, it becomes about three point seven nine crore"; or
  - switch to ₹1 cr → ₹3.16 cr, with keys `10 √ × 1 = 3.1622` (then update `numericals.md`).
- **L4 · N020d.** "the open position may be at most twenty-five per cent" → "the Board's limit for it can be at most twenty-five per cent of the bank's total capital". NOOPL is a limit with a 25 % ceiling [F8], and "total capital" now gets a plain gloss.
- **L5 · Terms that still lack a one-clause meaning:**
  - "yield" (N001c): add "yield, the yearly return a buyer earns on the price paid";
  - "derivative" (N012): "a contract whose value comes from a price, like a forward";
  - "position" (N012a, before N020a): "positions, things it has bought or sold";
  - "the Board" (N019): "the Board of Directors";
  - "Basel" (N052): "Basel, the world's bank-rule committee";
  - "issuer" (N039): "the company that issued the bond";
  - "net asset value" (N091): "the trust's own published value per unit";
  - "a charge for options" (N064): options come in C09, so say "a charge for options, a contract you meet later".
  - Choose the ones that fit the length budget. Yield and derivative matter most.
- **L6 · N080 "no daily price change".** It suggests the price does not change. → "Recorded at cost; market price changes are not booked."
- **L7 · N087 / N088.** SPPI for AFS is now only on the card. An exam option such as "AFS needs only intent to sell" is safer if N087 says "Keep or sell, and it must also pass S-P-P-I". Optional (+5 words).
- **L8 · N068a.** "The further apart, the bigger the charge" is a good memory aid, but within Zone One is 40 %, the same as adjacent zones. Add "(Zone One inside itself is already forty)" on the card only.
- **L9 · N042 / N043 time.** "Three-thirty in the afternoon" (15:30 CET) is unchanged from c3, and the fact sheet still flags it as not verified. A web check finds 15:30 only in secondary sources; others say "end of the business day". Say "Frankfurt in the afternoon" and keep 15:30 on the card only, or confirm it in the BIS text at the freeze.
- **L10 · Housekeeping.**
  - Duplicate "## Warm-up" heading (lines 20–21, new in c4): delete one.
  - Header line 12 length: update after the fixes.
  - N007 "the bank's own trading room for bonds and currencies": treasury is wider (funds, liquidity, investments; C01). → "the department that manages the bank's money, bonds and currencies".
  - N089a: shorten to "Three speeds: H-T-M at cost, A-F-S quarterly into a reserve, F-V-T-P-L into profit, H-F-T daily."

## Facts checked (c4 new or changed claims)
| Claim | Source | Result |
|---|---|---|
| BPV, MD, 1 bp = 0.01 % (N001a–N004a) | F35, C06 F12–F14 | ✓ |
| Leverage "often with borrowed money" (N011) | F1 | ✓ plain gloss acceptable |
| ALCO "Asset Liability Committee of senior managers" (N015a) | F3, F5; GNMR | ✓ |
| RMC "a committee of directors", approves stop-loss yearly (N019) | F5 (Board-level RMC), F6; GNMR para 6 (stop-loss approved by top management, reported yearly to RMC) | ✓ as in F5 |
| Open position, NOOPL ≤ 25 %, AGL ≤ 6 ×, Board → inform RBI, no prior approval (N020–N020c) | F5, F8, F9 | ✓ (wording L4) |
| Broker = middleman for a fee; 5 % per FY; PDs "specialist government-bond firms" exempt (N027–N027a) | F11 | ✓ |
| Credit risk definition, FX exposure kinds, liquidity sides, general/specific (N037–N039a) | F13–F15, F38, F39 | ✓ |
| Pre-settlement = replacement cost ₹10 lakh (N041–N041a) | F16 | ✓ |
| Settlement = full principal (N041b–c) | F17 | concept ✓; **amount ✗ (H1)** |
| CLS = Continuous Linked Settlement; "both paid together or neither" (N044) | F18 (PvP, BIS19/22) | ✓ |
| Credit spread over G-sec (N046) | F19 | ✓ (referent M2) |
| VaR example, tail size unknown, back-testing / stress testing glosses (N050a–N055) | F20, F21 | ✓ (L2) |
| Capital charge gloss (N059) | general | ✓ |
| 15 time bands, three zones ≤ 1 / 1–3.6 / > 3.6 yrs (N063–N063a) | F22; Basel duration-method ladder | ✓; "each box has its own yield shift" is imprecise (M3) |
| Vertical 5 % basis risk; horizontal 40/30/30/40/100 (N065–N068a) | F24, F25 | ✓ |
| HFT "Held for Trading", AFS "Available for Sale" (N072) | F26, TB24 | ✓ |
| Demat = electronic (N079); HTM "like an FD kept to the end", at cost (N080) | F27, F28 | ✓ (L6) |
| SPPI "just pays interest and returns principal" (N081) | F28 | ✓ |
| Old 25 % HTM cap "of investments" (N082) | F28 | ✓ |
| Carrying value "opening book value" (N083) | F29 | ✓ |
| FVTPL "everything else, like mutual funds and shares" (N088) | F31 (equity by default; AFS by irrevocable election, F30) | ✓ acceptable |
| InvITs / REITs "trusts that own roads or offices"; unquoted at NAV, else ₹1 (N091) | F33; SEBI InvIT / REIT nature | ✓ |
| IFR "a cushion banks built from profits, against falls in bond prices" (N093a) | F34 | ✓ |

## c3 → c4: what moved, what was lost
Everything c3 spoke but c4 dropped from speech is still on a card, with these exceptions:
- **The "MD × assumed yield shift" step:** c3 N063 spoke it. c4 has no line and no card for it (M3). The range 0.60–1.00 % survives on N062's card.
- The N103 "you can now" recap (card "C5.1 · C5.2 · C5.3 · C2.3"): nothing testable lost.
- The "one a case" detail (N009): on the card.
- SPPI for AFS and "residual / non-SPPI" for FVTPL: on the N087 / N088 cards (L7).

Moves checked:
- N020 card → N020d / N020b / N020c (Tier I + II added; CIMS; NOP-INR USD 100 m with the 16/2026 exclusion ✓).
- N027 card → N027 / N027a (₹200 cr example ✓).
- Safeguards → N015a card ✓.
- "Full principal" box → N041c ✓.
- √10 → N053 spoken ✓.
- Three-zone ladder → N063a ✓.
- SPPI full form → N081 ✓.
- N065 basis-risk note → N065a card ✓.

## Exam check: 10 hard questions (C5.1, C5.2, C5.3, C2.3)
| # | Question (our own) | Answerable from C07 c4 alone? |
|---|---|---|
| 1 | A bank's NOOPL and AGL are fixed by: (a) RBI (b) Board, with prior RBI approval (c) Board, communicated to RBI (d) the treasury head | ✓ N020c, N032 |
| 2 | Total capital ₹2,000 cr. Maximum NOOPL and AGL? (₹500 cr; ₹12,000 cr) | ✓ N020d, N020b (no worked sum, but one-step) |
| 3 | Which is normally larger, and why: daylight or overnight limit? | ✓ N021–N022 |
| 4 | Book ₹80 cr, MD 6, stop-loss ₹1.2 cr: bps to trigger? (BPV ₹4.8 lakh → 25 bps) | ✓ N019e–N019h (steps + two examples) |
| 5 | A counterparty to a USD 2 m forward at ₹84 defaults before value date; spot is ₹84.50. Loss? (₹10 lakh, replacement cost) | ✓ N041–N041a. After H1, the principal comparison is also right |
| 6 | Herstatt risk is mitigated chiefly by: (a) netting only (b) PvP via CLS (c) higher NOOPL (d) VaR | ✓ N044 |
| 7 | One-day 99 % VaR ₹2 cr. Ten-day VaR (Basel scaling)? (≈ ₹6.32 cr) | ✓ N053 (keys shown) |
| 8 | Same band: long ₹50 cr, short ₹30 cr; and a Zone 1 vs Zone 3 match of ₹10 cr. Charges? (₹1.5 cr; ₹10 cr) | Vertical ✓ N069–N070; horizontal only from the percentage table. Needs M4 for a learner to feel sure |
| 9 | Opening HTM ₹8,000 cr; HTM bonds sold in an RBI OMO ₹300 cr and other sales ₹350 cr. Is prior RBI approval needed? (limit ₹400 cr; OMO excluded → ₹350 cr, no) | Partly: the 5 % sum ✓ N085–N086; the OMO exclusion is on the N083 card only. Acceptable for a card-level detail |
| 10 | At 31 Dec 2026, which is true: (a) commercial banks keep 2 % IFR (b) HTM ≤ 25 % (c) trading book for capital = HFT only (d) reclassification each April | ✓ N072, N082, N090, N093–N098 |

Further items also pass:
- the duration method by name (N062);
- the MD × yield-shift mechanism, ✗ until M3 is fixed;
- unquoted InvIT with no NAV → ₹1 (N091);
- market- vs credit-risk limits (N037a);
- the three FX exposure kinds (N037b).

**Weighting.** C-MKTRISK is Tier A, so the five confusion points are well chosen: stop-loss sum, pre-settlement vs
settlement, what VaR says, vertical vs horizontal disallowance, and the three buckets. Board-not-RBI is handled as a
trap twice, which is right for a frequent option trap.
- **Under-explained:** horizontal disallowance (M4) and the duration mechanism (M3).
- **Over-explained:** nothing is truly over-explained. The only repetition is the N035–N036 recall of a sum done minutes
  before, now redundant after N019g–h (trimmed in M1).

## Continuity
- **Greeting N001 and goodbye N106:** unchanged from c3 and match `greetings.md` ✓.
- **Warm-up:** answers C06's homework in full (BPV ₹45,000, loss ₹4,50,000; N002–N004a) ✓. It reopens C06's preview
  (two crore down by noon; who stops her, at what number), but no longer says it is last class's question (L1).
- **Homework N104:** unchanged (BPV ₹3 lakh, stop-loss ₹1.5 cr → 50 bps). C08 N002–N003 answers "Fifty basis points" ✓.
- **Preview N105:** unchanged, matches C08's exporter-vs-bank opening ✓.
