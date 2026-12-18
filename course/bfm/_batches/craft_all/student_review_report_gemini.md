# CAIIB BFM Blind Student Review Report (Full Video Lecture Narration)

**Reviewer Persona:** First-attempt Indian bank branch officer (non-treasury), watching full Story-to-Chalkboard video lectures at 9 PM after a full branch shift.
**Scope Reviewed:** All 73 spoken narration transcripts across Modules A, B, C, and D (`A00`–`A22`, `B01`–`B14b`, `C01`–`C09b`, `D01`–`D07b`).

## 1. Executive Summary

### Overall Course Readiness Verdict: **Minor Polish Needed**

The pedagogical foundation of this course is genuinely strong. Across all 73 lessons, the narration feels like a seasoned Indian banking instructor standing at a chalkboard—grounding unfamiliar treasury, forex, Basel, and ALM mechanics in branch-counter stories, keeping arithmetic clean for a basic 12-digit calculator, and explicitly flagging 2025–2026 RBI/FEMA regulatory updates against outdated textbook figures. **21 of 73 lessons are Ready to Record today**, **51 need targeted Minor Polish**, and only **1 lesson (`C07`) needs structural Rework** to strip out ~40% cross-lesson duplication from `C01b`, `C04b`, and `C06`.

The single metric pulling scores below 8.5 is **Delivery & Pacing (8.31/10)**—driven by three fast, systematic fixes: (1) adding explicit *"Pause if you need a calculator"* cues and slightly wider `[hold Ns]` buffers on multi-step numericals, (2) trimming stacked end-of-lesson quiz blocks in 28–45 minute lessons to prevent 9 PM fatigue, and (3) cleaning up a small set of raw TTS tokens (`FCNR(B)`, spoken `slash`, bare `z`, `NOOPL`), unexpanded non-branch acronyms, and patch-line insertion seams.

### Module-by-Module Average Scores

| Module | Lessons | Overall Satisfaction (/10) | Live-Class Feel (/10) | Understanding & Clarity (/10) | Delivery & Pacing (/10) | Exam Retention (/10) | Ready / Minor Polish / Rework |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Module A** (International Banking) | 28 | 8.65 | 8.79 | 8.66 | 8.35 | 8.89 | 7 / 21 / 0 |
| **Module B** (Risk Management) | 20 | 8.61 | 8.80 | 8.62 | 8.39 | 8.82 | 8 / 12 / 0 |
| **Module C** (Treasury Management) | 15 | 8.61 | 8.83 | 8.78 | 8.22 | 8.95 | 4 / 10 / 1 |
| **Module D** (Balance Sheet Management) | 10 | 8.61 | 8.83 | 8.78 | 8.19 | 8.91 | 2 / 8 / 0 |
| **Course Overall** | **73** | **8.63** | **8.81** | **8.69** | **8.31** | **8.89** | **21 / 51 / 1** |

### Top 5 Recurring Strengths Across the Course

1. **Branch-counter storytelling that makes treasury intuitive:** Every module opens with situations a branch officer actually lives—an 11 AM forex counter dispute (`A00`), a flooded factory (`B01`), WhatsApp rumour branch queues (`B13`), a celebrating FD branch (`D01`), and two ₹50 crore loans at the same 10% rate (`D07b`)—supported by recurring desks and characters (South Bank / Kaveri Commercial Bank, Meera, Imran, Divya, Prakash) that make non-branch topics click without prior treasury exposure.
2. **2025–2026 regulatory currency and explicit "old-book trap" inoculation:** Lessons consistently anchor rules to the 31 December 2026 exam cutoff and warn students when legacy textbooks carry superseded figures (e.g., Feb 2026 ECB overhaul, Oct 2026 export/import/SNFA rules, Apr 2026 TCS and LCR run-offs, discontinued IFR, deleted 0.25% PV01 cap, 90% vs 99% CRR floor, and deferred Apr 2027 Basel/ECL transitions).
3. **High-retention verbal hooks and wrong-option diagnostics:** Crisp one-line anchors (*"B for buying, B for below"*, *"bill means burden"*, *"undo means flip on TT"*, *"funding is deposits, time is loans, call is guarantees"*, *"three, two, three"* TSA betas) paired with exact wrong-answer diagnostics (dividing by 9% instead of multiplying by 12.5, forgetting 4% cess, skipping CCF, typing `12` instead of `0.12` for paise) directly target how marks are won or lost in CAIIB.
4. **Basic-calculator accessibility and verified arithmetic:** Across all 73 scripts, worked numericals—from cross-rate chain rules and forward cancellations to Macaulay/Modified duration, VaR, LCR/NSFR, and RAROC/EVA—are mathematically accurate and explicitly coached for a plain 12-digit calculator, including distractor-stripping and no-options typed numericals.
5. **Tight inter-lesson threading:** Almost every lesson closes with a single take-home calculation or thinking puzzle that the next lesson opens by resolving, creating genuine live-classroom continuity across all four modules.

### Top 5 Remaining Friction Patterns Across the Course

1. **Under-timed `[hold Ns]` buffers and missing *"Pause"* cues on multi-step numericals (all 4 modules):** While flagship quantitative drills give `[hold 14s–18s]` with an explicit *"Pause if you want to key it in"*, dozens of 2-to-5-step calculator sums, date-count puzzles, and 3-statement exam questions drop `[hold 5s–12s]` with no pause cue—forcing a tired 9 PM student to scramble for the spacebar. A few explicit *"pause the video"* prompts (`A00 N075a/N137a`, `A02 N059a`) and homework reveals (`A19b/A21/A22 N002`) also omit `[hold Ns]` tags entirely.
2. **9 PM runtime bloat and stacked end-of-lesson quizzes:** The course's ideal post-shift sweet spot is 19–24 minutes (`A07`, `A10`, `A20`, `B04b`, `B12`, `C04b`, `C07b`, `D06b`, `D07b`). However, roughly a dozen lessons run 28–45+ minutes (`A00` at 6,487 words, `B01` at 6,257 words, `B02` at 5,785 words, `B06` at 5,043 words, `B09b`, `C01`, `C04`, `C07`, `D03`, `D05`) and stack 3–4 separate quiz blocks back-to-back (case study → quick mix → past-exam round → closing recall), peaking at 15–19 consecutive questions in `A12`, `A18`, and `C04`.
3. **Cross-lesson duplication and patch-insertion seams:** `C07` re-teaches ~40% of `C01b`, `C04b`, and `C06` from scratch; `C03` (`N084–N088`) re-teaches CP/CD rules already drilled in `C02`; `D04` (`N020–N043`) re-teaches basic NPA buckets from `D03`. Elsewhere, inserted `N###a` / `N###+1` patch lines occasionally break Q&A flow (`A17 N034 → N034a → N035`), duplicate definitions (`B11b N024a/N025`), or forward-reference untaught concepts (`A00 N112h`, `B01 N065c`, `B02 N141b`, `B14 N025a`, `D07 N081`).
4. **Residual TTS edge tokens:** Although numeric normalization is remarkably clean (zero raw `%`, `₹`, or multi-digit numbers), a few TTS-hostile tokens remain: literal parentheses in `FCNR(B)` / `RFC(D)` (46 times in `A17`–`A19`, plus `C01`, `C01b`, `C04`), literal spoken `slash` in interbank quotes (`A05`, `A11b`, `A12`), raw `USD` before amounts (`A09`), bare `z` risking American *"zee"* (`B05`, `B08`), spaced formula letters `H e / H c / H f x` (`B06`), `NOOPL` (`B07`), `BBB-minus` (`B14`), and `NOP-INR` (`C01b`).
5. **Sporadic unexpanded non-branch acronyms and batched Q-Q-Q quizzes:** A small set of non-branch acronyms appear on first mention without expansion or gloss (`ISO 20022` / `pacs.008` in `A02`, `IFSC` colliding with branch code in `A14`, `FPI`/`ETF`/`G-Sec` in `A19`–`A19b`, `LEC FII`/`FLAIR` in `A19c`, `ReBIT` in `A22`, `IFR`/`CDS` in `C01`). Additionally, `A21` and `D03` break the course's crisp `Q → hold → A` rhythm by asking 2–3 questions in a row before giving any answers.

## 2. Lesson-by-Lesson Scorecard Table

| Lesson | Overall Satisfaction (/10) | Live-Class Feel (/10) | Understanding & Clarity (/10) | Delivery & Pacing (/10) | Exam Retention (/10) | Verdict |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| A00 — Forex Basics, Quotes, Value Dates & Market Regimes | 8.2 | 8.8 | 8.3 | 7.6 | 8.4 | Minor Polish Needed |
| A01 — Counter Rates & The Five-Rung Ladder | 9.2 | 9.3 | 9.3 | 8.8 | 9.3 | Ready to Record |
| A02 — Correspondent Banking, SWIFT & Payment Systems | 8.4 | 8.8 | 8.3 | 8.2 | 8.4 | Minor Polish Needed |
| A03 — Forex Rate Calculations Drill | 9.1 | 9.0 | 9.2 | 8.9 | 9.1 | Ready to Record |
| A04 — Cross Rates & Chain Rule | 8.4 | 8.8 | 8.0 | 8.5 | 8.6 | Minor Polish Needed |
| A05 — Forward Rates, IRP, Option Periods & Usance Bills | 8.3 | 8.6 | 8.4 | 8.1 | 8.6 | Minor Polish Needed |
| A06 — Forward Cancellation, Early Delivery & Rollover | 9.1 | 9.1 | 9.1 | 8.9 | 9.2 | Ready to Record |
| A07 — Incoterms 2020 | 9.4 | 9.3 | 9.5 | 9.3 | 9.4 | Ready to Record |
| A08 — Letters of Credit: Parties, Types & Risks | 8.6 | 8.8 | 8.7 | 8.3 | 8.8 | Minor Polish Needed |
| A09 — UCP 600 Articles, ISBP, Dates & URR 725 | 8.6 | 8.7 | 8.8 | 8.3 | 8.9 | Minor Polish Needed |
| A10 — LC Case Studies & ISP98 Standby Credits | 9.3 | 9.2 | 9.3 | 9.1 | 9.2 | Ready to Record |
| A11 — Export Regulations (FEMA 2026), IEC, EDF & EDPMS | 8.5 | 8.6 | 8.7 | 8.2 | 8.8 | Minor Polish Needed |
| A11b — Export Finance: Packing Credit, Post-Shipment & PCFC | 8.6 | 8.7 | 8.4 | 8.3 | 8.9 | Minor Polish Needed |
| A12 — Export Bill Discounting & Crystallisation | 8.3 | 8.5 | 8.6 | 7.8 | 8.7 | Minor Polish Needed |
| A13 — Imports, Bill Selling, Trade Credit & IDPMS | 8.6 | 8.8 | 8.6 | 8.2 | 8.8 | Minor Polish Needed |
| A14 — Factoring, Forfaiting & Exporter Privileges | 8.6 | 8.8 | 8.4 | 8.4 | 8.9 | Minor Polish Needed |
| A15 — Trade Risks, Country Risk & ECGC Policies | 8.4 | 8.6 | 8.5 | 8.1 | 8.8 | Minor Polish Needed |
| A15b — ECGC Bank Covers (ECIB), Claims & EXIM Bank | 8.6 | 8.7 | 8.7 | 8.3 | 9.0 | Minor Polish Needed |
| A16 — FEMA Remittances, LRS & TCS | 8.9 | 9.0 | 8.6 | 8.5 | 9.1 | Ready to Record |
| A16b — FEMA Sections, Capital LRS (ODI/OPI) & Travel Forex | 8.6 | 8.7 | 8.6 | 8.2 | 8.9 | Minor Polish Needed |
| A17 — NRI Status, Four Account Drawers & Homecoming (RFC) | 8.5 | 8.7 | 8.4 | 8.1 | 9.0 | Minor Polish Needed |
| A18 — FEMA vs. Income-tax Residency, NRI Loans & Property | 8.3 | 8.5 | 8.7 | 7.9 | 8.9 | Minor Polish Needed |
| A19 — ECB (2026 Rules), ADR/GDR/IDR, FCCB & Masala Bonds | 8.5 | 8.6 | 8.4 | 8.1 | 8.8 | Minor Polish Needed |
| A19b — Foreign Investment (NDI Rules), FDI vs. FPI & Caps | 8.4 | 8.6 | 8.4 | 8.1 | 8.8 | Minor Polish Needed |
| A19c — Share Pledges, FIRMS Reporting, LSF & Refunds | 8.6 | 8.7 | 8.3 | 8.4 | 8.9 | Minor Polish Needed |
| A20 — IFSC, GIFT City, IFSCA, IBU Rules & FPI Relaxations | 9.0 | 9.0 | 9.0 | 8.7 | 9.1 | Ready to Record |
| A21 — Forex Referees: RBI, FEMA, AD Categories & FEDAI | 8.4 | 8.3 | 8.6 | 8.2 | 8.8 | Minor Polish Needed |
| A22 — Technology in International Banking & Blockchain | 8.8 | 8.9 | 8.6 | 8.4 | 8.9 | Minor Polish Needed |
| B01 — Risk Types & Banking vs. Trading Book | 8.3 | 9.0 | 8.4 | 7.9 | 8.6 | Minor Polish Needed |
| B02 — Risk Framework, Governance & Stress Testing | 8.2 | 8.9 | 8.2 | 7.8 | 8.4 | Minor Polish Needed |
| B03 — Risk Statistics & Volatility Scaling | 9.0 | 9.1 | 9.2 | 8.6 | 9.1 | Ready to Record |
| B04 — Evolution of Basel Accords (I to III) | 8.8 | 8.9 | 8.9 | 8.6 | 8.8 | Ready to Record |
| B04b — Basel Pillar II (ICAAP/SREP) & Pillar III | 8.9 | 8.8 | 9.0 | 8.8 | 8.9 | Ready to Record |
| B05 — Basel III Capital Stack, Buffers & Leverage | 8.4 | 8.7 | 8.4 | 8.1 | 8.6 | Minor Polish Needed |
| B06 — Credit Risk Capital, CCF & Collateral (CRM) | 8.2 | 8.5 | 8.2 | 7.9 | 8.3 | Minor Polish Needed |
| B07 — Market Risk Capital (Duration, Equity & Forex) | 8.4 | 8.6 | 8.4 | 8.4 | 8.5 | Minor Polish Needed |
| B07b — Operational Risk Capital & Total RWA | 9.1 | 9.0 | 9.2 | 9.0 | 9.1 | Ready to Record |
| B08 — Full-Bank Capital Adequacy Case Study Drill | 8.6 | 8.8 | 8.8 | 8.2 | 8.9 | Minor Polish Needed |
| B09 — Market Risk Fundamentals & Governance | 8.3 | 8.7 | 8.2 | 8.2 | 8.6 | Minor Polish Needed |
| B09b — VaR, Back-Testing & Stress Testing | 8.3 | 8.6 | 8.5 | 7.8 | 8.9 | Minor Polish Needed |
| B10 — Credit Risk Governance, EL & Models | 8.5 | 8.7 | 8.4 | 8.2 | 8.8 | Minor Polish Needed |
| B11 — Credit Risk Control, LEF & LRM | 8.6 | 8.8 | 8.5 | 8.2 | 8.9 | Minor Polish Needed |
| B11b — CRM, Securitisation & Credit Derivatives | 8.6 | 8.7 | 8.4 | 8.6 | 8.9 | Minor Polish Needed |
| B12 — Operational Risk & Resilience | 9.1 | 9.0 | 9.0 | 9.2 | 9.1 | Ready to Record |
| B13 — Liquidity Risk Fundamentals & Stress | 8.9 | 8.9 | 8.9 | 8.8 | 9.0 | Ready to Record |
| B13b — Stock Ratios, SLS & Overseas Norms | 8.6 | 8.7 | 8.6 | 8.5 | 9.0 | Ready to Record |
| B14 — Liquidity Coverage Ratio (LCR) | 8.5 | 8.7 | 8.4 | 8.3 | 9.0 | Minor Polish Needed |
| B14b — Net Stable Funding Ratio (NSFR) & BLR | 8.9 | 9.0 | 8.8 | 8.7 | 9.1 | Ready to Record |
| C01 — Integrated Treasury & Forex Basics | 8.3 | 8.6 | 8.4 | 7.8 | 8.8 | Minor Polish Needed |
| C01b — Treasury Organisation, Limits & Forex Risks | 8.4 | 8.7 | 8.5 | 8.0 | 8.8 | Minor Polish Needed |
| C02 — Domestic Money Market Instruments | 8.3 | 8.6 | 8.5 | 7.9 | 8.8 | Minor Polish Needed |
| C02b — RBI Liquidity Corridor, Global Links & Benchmarks | 8.6 | 8.8 | 8.7 | 8.3 | 8.9 | Minor Polish Needed |
| C03 — Government Auctions, T-Bills & Short-Term Pricing | 8.6 | 8.7 | 8.8 | 8.3 | 8.9 | Minor Polish Needed |
| C04 — NDTL, CRR, SLR & Monetary Policy | 8.2 | 8.5 | 8.2 | 7.7 | 8.7 | Minor Polish Needed |
| C04b — Payment Systems, NDS-OM, CCIL & PSS Act | 9.0 | 9.0 | 9.0 | 8.8 | 9.1 | Ready to Record |
| C05 — Bond Varieties, Pricing, Yields & Yield Curve | 8.8 | 8.9 | 9.0 | 8.4 | 9.1 | Minor Polish Needed |
| C06 — Duration, Modified Duration, BPV & Portfolio Risk | 8.7 | 8.8 | 9.0 | 8.1 | 9.0 | Minor Polish Needed |
| C07 — Treasury Risk Control, Limits & VaR | 8.0 | 9.2 | 9.1 | 7.4 | 8.6 | Rework Needed |
| C07b — Investment Buckets, Valuation & Market Risk Capital | 9.2 | 9.2 | 9.3 | 9.1 | 9.3 | Ready to Record |
| C08 — Derivatives, Currency Futures, IRFs & Bond Forwards | 8.6 | 9.1 | 9.0 | 8.0 | 8.9 | Minor Polish Needed |
| C08b — FRAs, Interest Rate Swaps, ALM Hedging & Currency Swaps | 8.9 | 8.8 | 8.8 | 8.5 | 9.1 | Ready to Record |
| C09 — Options: Calls, Puts, Moneyness, Payoffs & Hedging | 8.9 | 8.9 | 8.8 | 8.6 | 9.1 | Ready to Record |
| C09b — Derivative Regulations, Market Bodies & 2026 Updates | 8.7 | 8.7 | 8.6 | 8.4 | 9.1 | Minor Polish Needed |
| D01 — Bank Balance Sheet & P&L (Form A & B) | 8.6 | 8.9 | 8.8 | 8.2 | 8.9 | Minor Polish Needed |
| D01b — ALM, ALCO, Policies & Transfer Pricing | 8.3 | 8.7 | 8.4 | 7.9 | 8.8 | Minor Polish Needed |
| D02 — IRAC, SMA & NPA Classification | 8.6 | 9.0 | 8.6 | 8.1 | 9.0 | Minor Polish Needed |
| D03 — Provisioning, UFCE, Wilful Defaulters & PCR | 8.2 | 8.6 | 8.4 | 7.6 | 8.5 | Minor Polish Needed |
| D04 — NPA Case Studies, Guarantees & Resolution | 8.5 | 8.7 | 8.8 | 8.0 | 8.9 | Minor Polish Needed |
| D05 — Interest Rate Risk, Gap Analysis & NIM | 8.4 | 8.8 | 8.9 | 7.8 | 8.9 | Minor Polish Needed |
| D06 — Duration Gap Analysis, MCLR & EBLR | 8.8 | 8.9 | 8.9 | 8.4 | 9.0 | Minor Polish Needed |
| D06b — IRR Management, Governance & IRRBB | 9.0 | 9.0 | 9.1 | 8.7 | 9.1 | Ready to Record |
| D07 — Profit Planning, Bank Models & Economic Capital | 8.6 | 8.7 | 8.8 | 8.4 | 8.8 | Minor Polish Needed |
| D07b — RAROC, Loan Pricing, RAPM, WACC & EVA | 9.1 | 9.0 | 9.1 | 8.8 | 9.2 | Ready to Record |

## 3. Detailed Friction Log (Lessons Scoring Below 8.5 on Any Metric)

### Module A

#### A00 — Forex Basics, Quotes, Value Dates & Market Regimes
- **9 PM length & density (`N001`–`N170`):** At 6,487 words (191 lines, ~45+ min), A00 is nearly twice the length of every other Module A lesson on Day 1. **Fix:** Split into `A00a` (FEMA, Quotes, Market & Value Dates) and `A00b` (Rate Drivers, Parity & India's Regime), or trim the 4-step branch case (`N088a`–`N088i`) and 6-question past-exam block (`N159a`–`N159l`).
- **Premature concept jump (`N112h`, tested in `N159c`–`N159d`):** States that a forward discount is deducted from "both the buying rate and the selling rate" before buying/selling rates (`A01`) or forward points (`A05`) are taught. **Fix:** Move `N112h` and `N159c`–`N159d` to `A05`, or add a one-line gloss ("the bank's two board rates—buying and selling—which we unpack next class").
- **Abrupt topic insertion (`N053a`–`N055a`):** Drops transaction, translation, and economic forex risk between the arbitrage sum (`N057a`) and interbank/merchant floors (`N058`) without a transition. **Fix:** Place `N053a`–`N055a` right after hedging (`N055`) or add a one-line bridge.
- **Missing pause holds & tight date-count hold (`N075a`, `N137a`, `N089`):** `N075a` and `N137a` tell the student to "pause the video and jot them down" with no `[hold Ns]` tag; `N089` gives only `[hold 4s]` for a Wednesday spot deal skipping a Thursday holiday and weekend. **Fix:** Add `[hold 4s]` to `N075a`/`N137a` and bump `N089` to `[hold 6s]`.

#### A02 — Correspondent Banking, SWIFT & Payment Systems
- **Unexplained jargon on first mention (`N032`):** Introduces `ISO two zero zero two two`, `pacs dot zero zero eight`, and `pacs dot zero zero nine` without a plain-English gloss. **Fix:** Gloss inline ("the newer global payment-messaging standard, ISO two zero zero two two, where customer payments use the code pacs dot zero zero eight...").
- **High factual density (`N040`–`N043b`, `N062e`–`N062g`):** At 4,212 words, packing seven payment/messaging systems plus SRVA and nine ACU member countries in one breath (`N062f`) strains 9 PM recall. **Fix:** Group the nine ACU members with a quick geography hook ("seven SAARC neighbours excluding Afghanistan, plus Myanmar and Iran").
- **Missing hold on pause prompt (`N059a`):** Says "Pause the video if you want a moment with your calculator and rough sheet" with no `[hold Ns]` tag before `N059b`. **Fix:** Add `[hold 3s]` to `N059a`.

#### A04 — Cross Rates & Chain Rule
- **Terminology clash on indirect quotes (`N009a`–`N009b`, `N012c`–`N012d`):** `N009a` defines `indirect bid = 100 / direct ask` (the *lower* number, `1.1680`), then `N009b` says when the bank buys dollars it wants the *higher* figure (`1.1682`) — "buy high, sell low" — without clarifying that in an INR/USD indirect quote, "bid" means buying *rupees* (selling dollars), not buying dollars. **Fix:** Add one clarifying line between `N009a` and `N009b`: "Remember, here the rupee is the base, so the indirect bid is where the bank buys rupees—meaning selling dollars—and the indirect ask is where the bank sells rupees to buy dollars."
- **Unexplained departure from A03's rounding rule (`N046r`, `N046u`):** Multiplies margins onto rounded 4-decimal cross rates (`105.4651`, `53.9249`) after `A03` hammered "round to show, keep full to build." **Fix:** Either multiply the full calculator display first or state in one phrase that interbank cross rates are rounded to four decimals before applying merchant margins.

#### A05 — Forward Rates, IRP, Option Periods & Usance Bills
- **Mechanical TTS "slash" phrasing (`N023a`, `N025b`, `N059a`, `N059s`, `N059t`):** Reading `slash` aloud (`eighty-three point two five zero zero slash eighty-three point three three zero zero`, `cash-slash-spot`) sounds robotic compared to A01–A04. **Fix:** Replace `slash` with comma pauses and use "cash-to-spot".
- **Dense, under-explained insertions (`N040a`, `N053b`):** `N040a` buries "non-deliverable derivative contracts" in a 68-word sentence; `N053b` lists "three, seven, or twenty days... depending on where reimbursement happens" without mapping which case gets which number, and mentions "UN guidelines" without context. **Fix:** Split `N040a` (or move NDDCs to the derivatives lesson) and either trim `N053b` to the 20-day rupee non-LC figure or briefly name the 3/7/20-day split.
- **Tight hold on table-reading numerical (`N059s`):** `[hold 10s]` with no pause cue to parse a 4-line table, ignore cash/spot, add 45p, and deduct 5p. **Fix:** Add "Pause if you want a moment" and bump to `[hold 14s]`.

#### A08 — Letters of Credit: Parties, Types & Risks
- **Unexplained acronym (`N051a`):** Mentions quarterly reporting "in Form GRN" without glossing what GRN is. **Fix:** Add "Form GRN, RBI's quarterly guarantee return."
- **End-of-lesson quiz stacking (`N062a`–`N066`):** Chains a 5-step branch case (`N055a`–`N055l`), a 6-question past-exam round (`N062a`–`N062m`), and an extra 3-question mini-quiz (`N063`–`N066`)—14 consecutive questions at 9 PM. **Fix:** Drop the 3 redundant questions in `N063`–`N066`.
- **Brisk numerical hold (`N062h`):** Asks for credit type + `15% of 90,000` in `[hold 10s]` with no pause cue. **Fix:** Add a pause cue or extend to `[hold 12s]`.

#### A09 — UCP 600 Articles, ISBP, Dates & URR 725
- **Raw TTS acronym (`N075a`, `N075e`, `N089h`, `N089i`):** Uses `USD` before dollar figures (`USD two hundred thousand`), which TTS reads as "U-S-D" instead of "two hundred thousand US dollars." **Fix:** Standardize to `<amount> US dollars`.
- **Tight cross-month date-count hold (`N075f`):** Counting five banking days across Oct 31 / Nov 1–2 (`Tue Oct 28` to `Tue Nov 4`) gets `[hold 10s]` with no pause cue. **Fix:** Add "Pause if you want to count it on your fingers" and bump to `[hold 12s]`.
- **End-of-lesson quiz stacking (`N089a`–`N094`):** Places a 3-question "Quick mix" (`N091`–`N094`) directly after a 6-question past-exam round (`N089a`–`N089m`). **Fix:** Trim `N091`–`N094` and move straight from `N089m` into the 5-shelf map.

#### A11 — Export Regulations (FEMA 2026), IEC, EDF & EDPMS
- **Cluttered end-of-lesson sequencing (`N077`–`N083o`):** Flows from 2 EDPMS checks (`N077`–`N079`) → late DGFT-licence sidebar (`N050a`–`N050b`) → 3-question Quick mix (`N080`–`N083`) → 3-file branch case (`N079a`–`N079i`) → 7 past-exam questions (`N083a`–`N083o`). **Fix:** Drop the redundant `N080`–`N083` Quick mix and move `N050a`–`N050b` up into the realisation section around `N042`.
- **Tight multi-part hold (`N079e`):** `[hold 10s]` with no pause cue for a 12-month due date plus `20,000 × 600` rupee conversion and ₹10 lakh comparison. **Fix:** Add a pause cue and bump to `[hold 12s]`.

#### A11b — Export Finance: Packing Credit, Post-Shipment & PCFC
- **Unexplained jargon (`N062`, tested in `N065`):** States PCFC is "for cash exports only" without defining "cash exports" (regular exports paid in normal course, not deferred-payment or project exports). **Fix:** Add a brief inline gloss in `N062`.
- **End-of-lesson quiz stacking (`N065`–`N071m`):** Chains 2 PCFC checks (`N065`–`N067`), a 3-question Quick mix (`N068`–`N071`), and 6 past-exam questions (`N071a`–`N071m`). **Fix:** Drop the redundant `N068`–`N071` Quick mix.
- **Spoken "slash" TTS quirk (`N058f`):** `eighty-four point three zero slash eighty-four point four zero`. **Fix:** Replace `slash` with a comma pause.

#### A12 — Export Bill Discounting & Crystallisation
- **End-of-lesson assessment gauntlet (`N053c`–`N068`):** Packs **19 consecutive questions** into the final 40% of the lesson (4-step Pune case, 5 True/False packing credit checks + 2 module Qs, 5 past-exam Qs, and 3 Quick mix Qs). **Fix:** Cut the redundant `N065`–`N068` Quick mix and trim `N054`–`N064` (packing credit was already drilled in `A11b`) to 2–3 quick recall checks.
- **Repeated spoken "slash" TTS phrasing (`N015c`, `N053e`, `N053k`, `N064b`, `N064d`, `N064j`):** Six quotes read `slash` aloud. **Fix:** Replace `slash` with comma pauses.
- **Tight multi-step numerical holds (`N053l`, `N053n`, `N064j`):** `[hold 10s]`–`[hold 12s]` without pause cues for multi-step exchange loss, overdue interest, and tick rounding. **Fix:** Add pause cues and extend `N053n` to `[hold 15s]` and `N053l`/`N064j` to `[hold 12s]`.
- **Unexplained jargon (`N038b`):** Uses "externalisation problems" without glossing it. **Fix:** Gloss inline ("when the buyer's country blocks foreign-currency remittances").

#### A13 — Imports, Bill Selling, Trade Credit & IDPMS
- **End-of-lesson quiz stacking (`N069`–`N074`):** Chains 2 proof-of-import checks, a 4-check trade credit case (`N057a`–`N057k`), 7 past-exam questions (`N070a`–`N070o`), and 3 Quick mix questions (`N071`–`N074`)—16 consecutive questions. **Fix:** Remove the redundant `N071`–`N074` Quick mix.
- **Tight dual-calculation hold (`N057h`):** `[hold 8s]` with no pause cue to check all-in-cost ceilings on both the dollar and rupee offers. **Fix:** Add a pause cue and bump to `[hold 12s]`.
- **Minor shorthand (`N012b`, `N056b`):** `N012b` drops "The Euro is suspended" abruptly; `N056b` uses `Form TC` without expanding "Trade Credit." **Fix:** Say "currently suspended for ACU settlement" (`N012b`) and "Form TC, the trade credit return" (`N056b`).

#### A14 — Factoring, Forfaiting & Exporter Privileges
- **Unanswered cliffhanger (`N008a` → `N009`):** `N008a` asks whether forfaiting is with or without recourse `[hold 4s]`, then `N009` pivots immediately to exam frequency without telling the student to hold their guess (payoff arrives at `N031`). **Fix:** Add "Hold your guess—we'll check when we reach Coimbatore" at the end of `N008a`.
- **Unexpanded acronym with branch collision (`N067a`):** Uses "an IFSC, like GIFT City" without expanding **International Financial Services Centre** (branch officers reflexively hear NEFT/RTGS IFSC code). **Fix:** Expand on first mention.
- **Untaught abbreviation in recap (`N081`):** Uses "DDA for diamonds" in the closing recall even though `DDA` was never introduced in `N068`–`N068e`. **Fix:** Say "Diamond Dollar Account" in `N081` or introduce `DDA` in `N068`.
- **Tight calculation hold (`N072c`):** Averaging `2.4 + 3.1 + 3.8 ÷ 3` in `[hold 6s]` with no pause cue. **Fix:** Bump to `[hold 10s]` or add a pause cue.

#### A15 — Trade Risks, Country Risk & ECGC Policies
- **Dense sentences & quiz stacking (`N063b`, `N065b`, `N074`–`N077`):** `N063b` packs five Standard Policy rules into one breath and `N065b` packs four SEP figures into one sentence; `N074`–`N077` places a quick mix right before a 6-question past-exam round (`N077a`–`N077m`). **Fix:** Split `N063b` and `N065b` into two shorter lines each and trim `N074`–`N077`.
- **Abrupt topic insert (`N024`):** Appends the confirmed-LC rule onto transfer-risk vs war-risk without a transition. **Fix:** Move under risk mitigation (`N016`) or frame cleanly as "How do you shield against country risk?"
- **Tight numerical holds (`N042`, `N046`, `N077h`, `N077l`):** `N042` (`[hold 5s]`) and `N046` (`[hold 6s]`) are short for division at 9 PM; `N077h` (`[hold 10s]`) and `N077l` (`[hold 8s]`) need pause cues. **Fix:** Bump `N042`/`N046` to `[hold 8s]` and add pause cues to `N077h`/`N077l`.

#### A15b — ECGC Bank Covers (ECIB), Claims & EXIM Bank
- **Unspoken board range (`N020`):** Says "The bands stay on the board" without voicing the numbers. **Fix:** Briefly voice the standard whole-turnover band before moving to the 90% tier in `N021`.
- **Untaught detail surfacing in quiz (`N058` → `N071a`):** `N058` gives January 1982 for EXIM Bank's Act, then `N071a` adds "work started that March" for the first time inside a quiz answer. **Fix:** Mention "operations started in March eighty-two" in `N058`.
- **Tight multi-step case holds (`N072b`, `N072f`, `N072j`) & CBT phrasing (`N077j`):** `N072b` (`[hold 8s]`), `N072f` (`[hold 10s]`), and `N072j` (`[hold 8s]`) lack pause cues; `N077j` says "Type ECGC's share, in lakh." **Fix:** Add pause cues, bump `N072j` to `[hold 10s]`, and change `N077j` to "Work out ECGC's share, in lakh."

#### A16b — FEMA Sections, Capital LRS (ODI/OPI) & Travel Forex
- **Too-short calculator holds (`N066`, `N068`, `N078g`, `N078i`):** `N066` (`590 × 84.60`) and `N068` (`890 × 84.60`) give only `[hold 6s]` with no pause cue; `N078g`/`N078i` are two-part case sums at `[hold 8s]` without pause cues. **Fix:** Raise `N066`/`N068` to `[hold 10s]` with pause cues and add pause cues to `N078g`/`N078i`.
- **Cryptic phrasing (`N034b`):** "Below ten per cent without control, none needed" is easy to mishear. **Fix:** Clarify to "For an unlisted stake below ten per cent without control, no yearly performance report is needed."
- **Triple-stacked closing quizzes (`N079`–`N082k`):** Runs Quick Mix (`N079`–`N082`), then a 3-step branch case (`N078a`–`N078k`), then 5 past-exam Qs (`N082a`–`N082k`). **Fix:** Cut the redundant Quick Mix (`N079`–`N082`).

#### A17 — NRI Status, Four Account Drawers & Homecoming (RFC)
- **Raw TTS parenthesis tokens (31× across `N025`–`N103`):** `FCNR(B)` (27×, e.g., `N025`, `N030`, `N052`, `N093e`) and `RFC(D)` (4×: `N081`, `N082`, `N090`, `N092`) retain literal parentheses. **Fix:** Normalize to `FCNR B` and `RFC D`.
- **Broken Q&A splice (`N034` → `N034a` → `N035`):** `N034` asks "What about her Kochi flat rent? [hold 3s]", then `N034a` interrupts with a tangent on dollar notes brought in person before `N035` finally answers `N034`. **Fix:** Move `N034a` *before* `N034`'s question.
- **Unexplained term (`N086`) & tight hold (`N093c`):** Mentions "Nidhis" without a gloss; `N093c` asks for `31.2%` TDS and net interest in `[hold 8s]` without a pause cue. **Fix:** Gloss "Nidhis, or mutual-benefit societies" in `N086` and add a pause cue + `[hold 10s]` in `N093c`.

#### A18 — FEMA vs. Income-tax Residency, NRI Loans & Property
- **Raw TTS parenthesis tokens (14× across `N002`–`N073h`):** `FCNR(B)` appears with literal parentheses in `N002`, `N041`, `N041a`, `N047`–`N049`, `N054`–`N057`, `N060e`, `N069`, and twice in `N073h`. **Fix:** Normalize to `FCNR B`.
- **Heavy 9 PM end-of-lesson quiz fatigue (`N061`–`N077`):** Stacks **15 consecutive test questions** across four blocks (Vikram's 5-Q case, Farida & Rahul's 4-step case, 4 past-exam Qs, and 2 mixed checks) with heavy overlap on Deemed Resident and LTV. **Fix:** Trim the overlapping `N067`–`N072` portion of Vikram's case and drop the 2-item mixed check (`N074`–`N077`).
- **Tight calculation holds (`N053`, `N072c`):** `N053` (`80%` LTV + margin in `[hold 5s]`) and `N072c` (`9.5 + 11.5` + Deemed Resident + RNOR + taxable income in `[hold 6s]`) lack pause cues. **Fix:** Bump `N053` to `[hold 8s]` and `N072c` to `[hold 10s]` with a pause cue.

#### A19 — ECB (2026 Rules), ADR/GDR/IDR, FCCB & Masala Bonds
- **Raw TTS token (`N003`) & unexpanded forward acronym (`N061`):** One leftover `FCNR(B)` in `N003`; `N061` uses `FPIs` before FPI is taught in `A19b`. **Fix:** Normalize `FCNR B` in `N003` and expand "Foreign Portfolio Investors, or FPIs" in `N061`.
- **Tight ECB-limit calculation holds (`N018`, `N021`, `N073c`):** `[hold 6s]`–`[hold 8s]` with no pause cues for 3-to-4-step ECB headroom math. **Fix:** Add pause cues and raise `N018`/`N073c` to `[hold 10s–12s]`.
- **High compression on non-ECB instruments (`N054`–`N066`):** Packs ADR, GDR, Form DRR, two-way fungibility, FCCB, IDR, partial fungibility, Masala Bonds, and AT1 PDI into 13 dense lines. **Fix:** Add one quick midpoint check after FCCBs (`N058`).

#### A19b — Foreign Investment (NDI Rules), FDI vs. FPI & Caps
- **Zero pause on homework check (`N002`):** Reveals the A19 homework answer (`67,500`) immediately with no `[hold 5s]` pause. **Fix:** Ask "What was the Late Submission Fee? [hold 5s]" first.
- **Unexpanded acronyms (`N001`, `N013`, `N014`):** `FPI` (`N001`), `ETFs` (`N013`), and `G-Secs` (`N014`) appear without full forms on first mention. **Fix:** Expand inline on first mention.
- **Tight calculation holds (`N112b`, `N112f`) & rushed closing recall (`N113`):** `N112b` and `N112f` give `[hold 6s]` with no pause cue; `N113` lumps all four branches into one `[hold 8s]` prompt. **Fix:** Raise `N112b`/`N112f` to `[hold 10s]` with pause cues and split `N113` into four quick node prompts.

#### A19c — Share Pledges, FIRMS Reporting, LSF & Refunds
- **Alphabet-soup acronyms without expansion (`N048`, `N049`):** Drops `LEC FII`, `Form LEC IFI` (`N048`), and `FLAIR portal` (`N049`) without expanding them. **Fix:** Expand `FLAIR` (Foreign Liabilities and Assets Information Reporting) and briefly gloss `LEC FII`/`LEC IFI`.
- **Tight LSF `n` and closing holds (`N062`, `N063`, `N068`, `N097`):** `4/12`, `2 crore × 0.00025`, and `8/12` each get `[hold 4s]`, and `N097` gives `[hold 5s]` for three trays plus rules. **Fix:** Bump `N062`/`N063`/`N068` to `[hold 6s]` and `N097` to `[hold 8s]`.

#### A21 — Forex Referees: RBI, FEMA, AD Categories & FEDAI
- **Zero pause on homework check (`N002`):** Gives the A20 homework answer immediately with no `[hold 5s]` pause. **Fix:** Add a prompt + `[hold 5s]`.
- **Bundled multi-question quizzes (`N048`–`N050`, `N076`–`N078`, `N096`–`N098`, `N102`–`N104`):** Asks 2–3 questions in a row before giving any answers, straining 9 PM working memory. **Fix:** Answer each question immediately after its own hold (`Q1 → hold → A1`).
- **Tight calculation/multi-part holds (`N072`, `N104c`, `N104e`):** `N072` (`15 × 2,000 + 10,000` in `[hold 5s]`) and `N104c`/`N104e` (`[hold 4s]`) are rushed. **Fix:** Extend `N072` to `[hold 8s]` and `N104c`/`N104e` to `[hold 6s–7s]`.

#### A22 — Technology in International Banking & Blockchain
- **Zero pause on homework check (`N002`):** Gives the A21 homework penalty (`75,30,000`) immediately with no pause. **Fix:** Add a prompt + `[hold 5s]`.
- **Unexpanded IT acronym (`N089`):** Mentions "its arm ReBIT" without expanding **Reserve Bank Information Technology Private Limited**. **Fix:** Expand briefly in `N089`.
- **Untaught rule surfacing in case (`N045` → `N100b`):** The $50,000 daily fee-free limit on FX-Retail is not mentioned when FX-Retail is taught in `N045`, appearing first inside Meena's case (`N100b`). **Fix:** Add "free of platform charges up to fifty thousand dollars a day" in `N045`.
- **Short closing recall (`N101`):** Naming all six technology building blocks in `[hold 6s]` is rushed. **Fix:** Extend to `[hold 8s–10s]` or split into two groups of three.

### Module B

#### B01 — Risk Types & Banking vs. Trading Book
- **Premature jargon (`N065c`–`N065d`):** Uses "trading book" and "banking book" nearly 60 lines before they are defined (`N122`–`N124`). **Fix:** Add a brief inline gloss in `N065c` ("investments bought to trade short term vs. hold-to-maturity banking book, which we unpack shortly").
- **Unexpanded acronym (`N089`):** Uses `T-bill yields` without expanding it on first mention. **Fix:** Say "Treasury bill yields."
- **Tight holds on 3-statement exam questions (`N157b`, `N157d`, `N157l`):** Each gives only `[hold 6s]` to evaluate three statements. **Fix:** Bump to `[hold 8s–10s]`.
- **9 PM cognitive sprawl (`N105a`–`N105d`, 6,257 words / ~43–48 min):** Longest lesson in Module B. **Fix:** Add a breather beat before `N120` and tighten redundant mini-recaps in `N034`–`N037` and `N113`–`N119`.

#### B02 — Risk Framework, Governance & Stress Testing
- **Forward-reference logic jump (`N141b`–`N141b+1`):** The capstone stress-test case uses "eight thousand crore rupees of risk-weighted assets" and "eleven point five per cent, the regulator's minimum with its buffer" before RWA (`B04`) or the 11.5% bar (`B05`) are taught. **Fix:** Add a one-line plain-English gloss of RWA in `N141b` and frame 11.5% as "a given regulatory floor for this case."
- **Abrupt acronym drop-in (`N135a`–`N135b`):** Introduces `PCA, Prompt Corrective Action` without stating what it does. **Fix:** Add one 10-word clause explaining that PCA restricts weak banks' lending or dividends when capital/NPA triggers breach.
- **Tight holds (`N141j`, `N147a`, `N147g`) & 9 PM fatigue (~5,785 words):** `[hold 6s]` is short for 3-statement/two-part prompts, and stacking the 3-Q mixed round (`N142`–`N145`) right before the 6-Q exam round (`N147a`–`N147l`) drags. **Fix:** Bump holds to `[hold 8s]` and drop `N142`–`N145`.

#### B05 — Basel III Capital Stack, Buffers & Leverage
- **Unexplained jargon (`N018`, `N068`):** Drops "deferred tax assets arising from past losses" (`N018`) and "repo-style transactions" (`N068`) with no gloss. **Fix:** Gloss both in 6–8 words inline.
- **TTS pronunciation risk on bare `z` (`N081`, `N082`, `N101`):** Standalone `z` risks American *"zee"* instead of Indian *"zed"*. **Fix:** Spell phonetically as `zed`.
- **Compressed numerical/lookup holds (`N039`, `N071`, `N087`, `N091`, `N094`, `N095`):** `N087` asks for three separate ratios in `[hold 8s]` (compare `B08 N029` at `[hold 18s]`); `N071`/`N091`/`N094` give `[hold 5s–8s]` with no pause cue. **Fix:** Bump `N087` to `[hold 15s]`, `N071`/`N091` to `[hold 10s]` with pause cues, and `N039`/`N094`/`N095` to `[hold 8s]`.

#### B06 — Credit Risk Capital, CCF & Collateral (CRM)
- **Awkward spoken formula tokens (`N067`, `N078`) & accented name (`N018`):** Spaced letters `H e`, `H c`, `H f x` (`N067`) and `P a / small t / capital T` (`N078`) risk TTS garbling; `Acuité` (`N018`) has an accented `é`. **Fix:** Keep the verbal formula in plain words and refer to the board for the symbols; verify `Acuité` pronunciation.
- **Unexplained jargon (`N036`):** "Capital market exposure" is unglossed. **Fix:** Add "(such as loans against shares or equity investments)."
- **Missing pause cues & 9 PM density (`N030`, `N051`, `N070`, `N075`, `N086`, `N088`, `N090`, 5,043 words):** Add brief pause cues on the heavier multi-step sums (`N070`, `N075`, `N088`, `N090`) and a breather beat before `N061`.
- **April 2027 memory interference (`N081`–`N081+1`):** Dropping five future numbers right before the Godavari Steels case risks number mixing. **Fix:** Move `N081`–`N081+1` to a 2-line postscript *after* the exam round (`N101`).

#### B07 — Market Risk Capital (Duration, Equity & Forex)
- **Unexplained treasury derivatives (`N027`):** Lists interest-rate swaps, FRAs, forex forwards, and interest-rate futures without a unifying gloss. **Fix:** Add "contracts that lock in or swap future interest rates rather than buying one company's bond."
- **TTS acronym risk (`N060`):** `NOOPL` may be read as *"noople"* and is never reused in the lesson. **Fix:** Space as `N O O P L` or drop the acronym.
- **Tight hold (`N050`) & future-rule interference (`N072`):** Bump 4-decimal addition in `N050` from `[hold 6s]` to `[hold 8s]`; move the specific April 2027 scaling factors in `N072` after the exam round so they don't collide with today's factors from `N067`.

#### B08 — Full-Bank Capital Adequacy Case Study Drill
- **No mid-lesson breather across 35+ minutes of continuous math (4,685 words):** Insert two 5-second breather beats—one before the stress pushes (`N044`) and one before the 8-question exam round (`N090`).
- **TTS bare `z` (`N039`, `N041`, `N063`, `N096`):** Standardize to `zed`.
- **Tight calculation/audit holds (`N037`, `N061`, `N067`):** Bump `N037`/`N061` from `[hold 6s]` to `[hold 8s]`, and bump `N067` (spotting three separate colleague worksheet errors) from `[hold 8s]` to `[hold 12s]` with a pause cue.

#### B09 — Market Risk Fundamentals & Governance
- **Conflicting limit-approval authority (`N023`, `N041` vs `N043`, `N055`):** `N023`/`N041` assign stop-losses/limits to RMC, while `N043`/`N055` say "approved by top management." **Fix:** Add one reconciling clause in `N043` clarifying RMC policy limits vs top-management operational triggers.
- **Segregation slip in phrasing (`N052`):** "receiving a daily risk report from Kiran's trading desk" contradicts the middle-office independence rule in `N047`/`N070`. **Fix:** Change to "a daily risk report *on* Kiran's trading desk" (from Lata's middle office).
- **Partially expanded acronym (`N033`) & tight holds (`N017`, `N074`):** Expand `PVBP` fully as "Price Value of a Basis Point"; bump `N017` (`[hold 4s]`) and `N074` (`[hold 5s]`) to `[hold 6s–8s]`.
- **9 PM theory fatigue (`N081`–`N095`):** Trim 2 redundant quiz items or tighten the 6-line closing recap (`N091`–`N094`).

#### B09b — VaR, Back-Testing & Stress Testing
- **Heavy 9 PM length & redundant closing quiz (`N106`–`N108`):** At ~35 min (4,640 words), stacking a 3-Q rapid-fire drill (`N106`–`N108`) right after a 7-Q exam round (`N105a`–`N105n`) drags. **Fix:** Drop `N106`–`N108`.
- **Tight numerical holds without pause cues (`N047`, `N058`, `N066e`, `N105c`):** Extend `N066e` (5-point variance calculation) from `[hold 15s]` to `[hold 20s]`, `N105c` from `[hold 12s]` to `[hold 15s]`, and add pause cues to `N047`/`N058`.
- **Unexpanded acronym (`N098`) & run-on phrasing (`N050b`):** Expand `ICAAP` on first mention in `N098`; split the comma-spliced sentence in `N050b` into two clean sentences.

#### B10 — Credit Risk Governance, EL & Models
- **Unexplained treasury/statistical jargon (`N089`, `N091`):** Gloss KMV's "equity as a call option on assets" (`N089`) and Altman's "multiple discriminant analysis" (`N091`) in one plain-English sentence each.
- **Tight 3-factor EL holds (`N073e`, `N073i`, `N073m`):** Bump `N073i` (`[hold 6s]`) and `N073e`/`N073m` (`[hold 8s]`) to `[hold 10s]`.
- **Trailing tie-breaker (`N109`–`N110`):** At ~32 min, fold `N109` into the exam round or drop it.

#### B11 — Credit Risk Control, LEF & LRM
- **Threshold avalanche (`N039`–`N048+1`):** Packs ~15 distinct numbers into 10 lines, with `N039+1` (₹150 cr / 60% WCL) and `N048+1` (₹1,500 cr ICA/RP) flashing past with zero checks. **Fix:** Add a 4s breather/micro-check after `N039+1` and split `N048+1` into two crisp sentences.
- **Brisk two-step hold (`N077e`):** Bump `[hold 12s]` to `[hold 15s]` or add a pause cue.

#### B11b — CRM, Securitisation & Credit Derivatives
- **Duplicate MRR introduction (`N024a`, `N025`):** `N024a` cites "ten percent Minimum Retention Requirement, MRR" one line before `N025` introduces MRR as "skin in the game." **Fix:** Move `N024a` after `N027`.
- **Untagged acronyms before reuse (`N061`/`N073`, `N062`/`N066`, `N068+1`/`N070`):** Tag `SFBs`, `RRBs`, `AIFs`, `FPIs`, and `OTC` when their full forms are first spoken.
- **Double transition (`N071`–`N074`):** "Two quick trap checks" (`N071`, no pauses) immediately precedes "One quick warm-up" (`N074`). **Fix:** Merge `N074` into the practice round.

#### B14 — Liquidity Coverage Ratio (LCR)
- **Forward reference to untaught rule (`N025a` vs `N055`):** `N025a` mentions FALLCR's "ninety-day tenure" 30 lines before `N055` actually teaches it. **Fix:** State "available for up to ninety days" in `N024+1` or remove the phrase from `N025a`.
- **Inconsistent TTS rating token (`N027`, `N059`):** Spells out "double A minus" beside raw `BBB-minus`. **Fix:** Standardize to "triple B minus."
- **Tight multi-step holds without pause cues (`N047c+2`, `N062q`):** Add pause cues and bump both from `[hold 14s]` to `[hold 16s–18s]`.

### Module C

#### C01 — Integrated Treasury & Forex Basics
- **Length & 9 PM fatigue (`N001`–`N108`):** At ~32+ min (4,259 words), trim the redundant mixed check (`N102`–`N103`) or trim the closing exam round from 6 questions to 4.
- **Unexplained jargon (`N046`, `N079`):** Gloss *Investment Fluctuation Reserve* (`N046`, not taught until `C07b`) and *credit default swaps* (`N079`) in 6–8 words each.
- **Rounding mismatch (`N052`–`N053`):** `N052` truncates `$1,025,235.85` to `$1,025,235` (`$5,235` profit), while `N053` converts the unrounded figure to ₹4,44,000. **Fix:** Say "about one million twenty-five thousand two hundred and thirty-six dollars" in `N052` or note "before rounding" in `N053`.
- **Raw TTS token (`N096`):** Change `FCNR(B)` to `FCNR B`.

#### C01b — Treasury Organisation, Limits & Forex Risks
- **Stacked closing drills (`N077a`–`N100+4`, ~29 min):** Fold the two mixed checks (`N096`–`N097+1`) into the exam round or trim the exam round to 3–4 questions.
- **Tight hold without pause cue (`N077d`):** 4-deal net dollar position + crore conversion in `[hold 8s]`. **Fix:** Add a pause cue and bump to `[hold 12s]`.
- **Unglossed first mention (`N068+1`) & raw TTS tokens (`N065`, `N065a`, `N074`):** Add a 7-word plain-English gloss for `VaR` in `N068+1`; replace `NOP-INR` with `NOP INR` and `FCNR(B)` with `FCNR B`.

#### C02 — Domestic Money Market Instruments
- **Triple-stacked closing tests (`N102a`–`N106`, ~29.5 min):** Runs a 4-step Friday desk case, a 5-Q exam round, and 3 rapid-fire checks (`N103`–`N106`). **Fix:** Drop `N103`–`N106` (already quizzed earlier).
- **Un-paused multi-step numericals (`N079`, `N102f`, `N102h`):** Add "Hit pause if you need a moment" and bump `N102f`/`N102h` from `[hold 10s]` to `[hold 12s]`.
- **Minor unglossed jargon (`N045`):** Gloss `Debt Exchange-Traded Funds` as "exchange-traded bond funds."

#### C02b — RBI Liquidity Corridor, Global Links & Benchmarks
- **Un-paused numerical holds (`N062e`, `N062g`, `N074`):** Add pause cues on `N062e`/`N062g` and bump `N074` from `[hold 8s]` to `[hold 10s]`.
- **Back-to-back closing drills (`N101`–`N104i`) & TTS phrasing (`N089`, `N096`):** Merge `N101`–`N104` and `N104a`–`N104i` into one 5-Q round; write `euro short-term rate, euro S T R` (`N089`) and `MIBOR OIS` (`N096`).

#### C03 — Government Auctions, T-Bills & Short-Term Pricing
- **Redundant re-teaching of C02's CP/CD rules (`N084`–`N088`, `N093`–`N095`):** Condense `N084`–`N088` into a 2-sentence callback to `C02` and jump straight into Sum 4 (`N089`).
- **Un-paused numerical hold (`N099l`):** Add "Hit pause to press it out" on the 4-step CMB yield sum (`[hold 12s]`).

#### C04 — NDTL, CRR, SLR & Monetary Policy
- **Severe end-of-lesson fatigue (`N087`–`N098m`):** Runs two full multi-part cases back-to-back (`N087`–`N096` and `N096a`–`N096m`), a mixed check (`N097`–`N098`), and a 6-Q exam round (`N098a`–`N098m`)—17+ consecutive prompts. **Fix:** Keep the December 2026 fortnight-ledger case (`N096a`–`N096m`), fold the SLR opportunity-cost sum (`N093`–`N094`) into it, and drop the overlapping first case and mixed check.
- **Acronym density & raw TTS token (`N025`, `N026`, `N030`):** Split `N026`'s five acronyms (`ACU`, `OBU`, `GIFT City`, `IFSC`, `IBU`) into two sentences; gloss `Bankers Acceptance Facility` (`N025`); expand `NRE` and change `FCNR(B)` to `FCNR B` (`N030`).
- **Un-paused multi-step holds (`N096f`, `N098f`):** Add pause cues and bump `N096f` from `[hold 10s]` to `[hold 12s]`.

#### C05 — Bond Varieties, Pricing, Yields & Yield Curve
- **Tight un-paused calculator holds (`N108b`, `N108g`, `N108m`, `N108u`):** Add "Pause if you need a moment" on all four and bump `N108b` (`8.10 / 98`) from `[hold 6s]` to `[hold 8s]`.

#### C06 — Duration, Modified Duration, BPV & Portfolio Risk
- **Insufficient holds without pause cues (`N045`, `N075`, `N083d`, `N083h`, `N083r`, `N083t`):** `N083d` asks for four PV multiplications, a sum, division by `103.72`, and division by 2 in `[hold 14s]` without a pause cue; `N075`, `N083h`, `N083r`, and `N083t` also omit pause cues. **Fix:** Add "Hit pause to work this out" to all five, bump `N083t` to `[hold 10s]`, and bump `N083d` to `[hold 15s]`.

#### C07 — Treasury Risk Control, Limits & VaR *(Rework Needed)*
- **Heavy cross-lesson duplication & 33-minute bloat (`N006`–`N009`, `N027`–`N036`, `N048`–`N056`, `N079`–`N107`, `N109`–`N129a`, `N151`–`N158`):** Re-teaches ~40% of `C01b`, `C04b`, and `C06` from scratch (Front/Mid/Back walls, MD/BPV derivation, NOOPL 25%, shorthand method, 9% capital, AGL 6×, Herstatt/CLS/CCIL DvP 1–3, 2-week leave, 5% broker cap), pushing runtime to ~33 minutes before reaching new material (stop-loss trigger math, VaR/back-testing/stress-testing, liquidity/currency/credit-spread taxonomy). **Fix:** Collapse the repeated `C01b`/`C04b`/`C06` sections into 1–2 line callbacks, bringing `C07` down to ~2,500–2,700 words (~20 min) focused on net-new risk-control mechanics.
- **Displaced homework check (`N057`–`N061`):** Move `C06`'s practice sum check from a quarter of the way in up to the opening (`N003`–`N005`).
- **Tight un-paused holds (`N190b`, `N190d`, `N190h`):** Add a pause cue on `N190b` and bump `N190d`/`N190h` from `[hold 6s]` to `[hold 8s]`.

#### C08 — Derivatives, Currency Futures, IRFs & Bond Forwards
- **Triple-stacked closing assessments (`N144`–`N174`, ~28 min):** Fold Farhan's 3-item audit (`N164`–`N169`) into the 5-Q exam round (`N169a`–`N169j`) or trim the exam round to 3 numerical/case items.
- **Un-paused multi-step IRF sum (`N169e`):** Add "Pause if you need a calculator" (matching `N169a`) on `[hold 12s]`.

#### C09b — Derivative Regulations, Market Bodies & 2026 Updates
- **Three un-paused FERR numericals (`N092`, `N093f`, `N106g`):** Add "Hit pause if you need a calculator" to all three (`[hold 10s–12s]`).
- **Minor timeline gap (`N055`) & unglossed jargon (`N017a`):** Align `N055` with `C08 N117` ("first arrived in two thousand three and returned in two thousand nine"); gloss `upper and middle layer NBFCs` in `N017a` as "(the larger RBI-categorised NBFCs)."

### Module D

#### D01 — Bank Balance Sheet & P&L (Form A & B)
- **Tight un-paused multi-line sums (`N066b`, `N111c`, `N111e`, `N111g`, `N111r`):** Add explicit "Pause if you want to key it in" cues and bump `N066b` to `[hold 10s]` and `N111c`/`N111g` to `[hold 14s]`.
- **Missing breather (`N111i`) & unglossed term (`N038a`):** Insert `"Take a short breath." [hold 3s]` before the 5-Q sprint at `N111i`; gloss `liquidity coverage ratio` in `N038a` ("enough easy-to-sell assets for thirty days of stress").

#### D01b — ALM, ALCO, Policies & Transfer Pricing
- **Dense 9 PM runtime (~27.3 min, 3,524 words):** Trim 2–3 redundant mid-lesson recall checks or cut the final sprint (`N093l`–`N093y`) from 7 questions to 5.
- **Unexplained jargon (`N026a`–`N026b`, `N045`):** Add one plain-English sentence before `N026b` explaining "net cumulative negative mismatch" (cumulative cash outflows exceeding cumulative inflows up to that bucket), and gloss `HQLA` in `N045` as "cash and unencumbered Government securities."
- **Tight multi-step holds (`N084a`, `N093d`, `N093h`, `N093r`):** Add pause cues on `N084a` and `N093h` and bump holds to `[hold 12s–14s]`.

#### D02 — IRAC, SMA & NPA Classification
- **Exact-day wording slip (`N053`):** `N048` teaches counting the due date as day 1 so day 31 is SMA-1, then `N053` says "Thirty exact days from thirtieth June end at day-end on thirtieth July," which sounds like day 30. **Fix:** Align `N053` to "Thirtieth July—day thirty-one, counting thirtieth June as day one."
- **Insufficient date-counting / multi-part holds (`N052`, `N090`, `N119b`, `N119d`):** Bump `N052` (`[hold 6s]`) and `N090` (`[hold 5s]`) to `[hold 8s–10s]`, and add a pause cue + `[hold 14s]` on `N119b`.
- **Missing breather (`N119h`) & crammed double-question (`N119q`):** Add a 3s breather at `N119h` and simplify `N119q` to one clean scenario.

#### D03 — Provisioning, UFCE, Wilful Defaulters & PCR
- **Heaviest 9 PM runtime in Module D (~29.1 min, 3,722 words):** Either split into `D03` (Standard, UFCE & Basic NPA Ladder) and `D03b` (Fraud, Wilful Defaulters, Resolution Delays & PCR), or trim ~600 words of overlapping mid-chapter checks.
- **Batched Q-Q-Q → A-A-A blocks (`N037`–`N039`, `N061`–`N063a`, `N090`–`N091`):** Give each answer immediately after its own hold (`Q1 → A1`) rather than stacking three questions before answering.
- **Pronoun ambiguity (`N085b`–`N086`):** Replace `"They"` in `N086` with `"Floating provisions"`.
- **Tight multi-step holds (`N036d`, `N036f`, `N055b`, `N072`, `N092h`, `N092w`):** Add pause cues and bump `N055b`, `N072`, `N092h`, and `N092w` to `[hold 12s–14s]`.

#### D04 — NPA Case Studies, Guarantees & Resolution
- **Un-paused 4-to-5-step numericals (`N063`, `N093h`, `N093j`, `N093m`, `N093o`):** Add explicit pause cues to all five and bump `N093h`/`N093o` to `[hold 14s]`.
- **Chapter 1 repeats D03 basics (`N020`–`N043`):** Tighten by ~2–3 minutes into a brisk warm-up before guarantees and resolution roads.
- **Merged answer + chapter takeaway (`N043`, `N091`):** Split each into two lines with a brief pause before the summary rule.

#### D05 — Interest Rate Risk, Gap Analysis & NIM
- **High word count & missing breather (~29.0 min, 3,777 words; `N120l`):** Add `"Take a short breath." [hold 3s]` before `N120l` and trim 2 of the 7 closing questions (`N120u`, `N120w`).
- **Tight multi-step holds (`N075`, `N120c`, `N120e`, `N120i`, `N120y`):** Add pause cues and raise `N120c`, `N120i`, and `N120y` from `[hold 8s]` to `[hold 12s]`.
- **Minor count mismatch (`N018` vs `N030`) & merged takeaway (`N099`):** Frame `N018` as "six main sources—plus one extra on RBI's list" and split `N099` into two lines.

#### D06 — Duration Gap Analysis, MCLR & EBLR
- **Un-paused multi-step calculations (`N033`, `N089b`, `N089d`, `N089j`):** Add pause cues on `N033`, `N089d`, and `N089j`, and bump `N089j` to `[hold 12s–14s]`.
- **Unannounced rounding (`N045`):** State `9.45 × 1.5` as "fourteen point one seven five, rounded to fourteen point one eight per cent" so calculator users don't second-guess their display.

#### D07 — Profit Planning, Bank Models & Economic Capital
- **Untaught acronym quizzed (`N081`–`N082`):** Quizzes `RAPM` as a "preview of next class's acronym" before it is taught. **Fix:** Swap `RAPM` in `N081` for a taught acronym (`ICAAP`, `CRAR`, or `ANBC`) and keep `RAPM` solely as the closing teaser in `N098`.
- **Tight multi-desk EL hold (`N079b`):** Add a pause cue and extend `[hold 10s]` to `[hold 12s–14s]`.
- **Abrupt syllabus transition (`N023`–`N041`):** Add a one-sentence bridge at `N023` linking Form B profit levers to the bank's licence model (universal vs SFB vs payments bank).
