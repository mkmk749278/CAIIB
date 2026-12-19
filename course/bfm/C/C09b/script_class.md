# C09b · "The rulebook on the desk: RBI's derivative rules and 2026 changes" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_C2.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (13 Dec 2026, batch 8)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch8.md`), every edit checked (MIBOR = Mumbai Interbank Outright Rate; recall lines varied); content review `course/bfm/_batches/review_batch8.md` 0 H / 0 M / 1 L fixed. Previous version kept as `script_class_c3.md`. Earlier: **c3 (2026-12-07): reviews c1 (REWORK, fixed in place), c2 (ADOPT WITH FIXES), fixes applied; LOCKED.**
- **pq8 (2026-12-14) LOCKED: past-question pass, batch 8** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq8.md` 0 H / 5 M / 11 L fixed).
* Plan: course/bfm/C/plans_C.md §C09b (v4 split: C6.5 RBI's derivative rules and Indian market developments; v3 additions (1)–(4)). Course order v4: C09 → C09b → D01.
* Syllabus: C6.5 (Developments in Indian markets and RBI guidelines on risk exposure).
* Facts: `research/bfm/facts/C6.5_C09b.md`, rows [F1]–[F39] by position. Sums, practice, map: `numericals.md`, `practice.md`, `map_nodes.md`.
* Rule version (opening card): "RBI MD – Risk Management and Inter-Bank Dealings (updated 3 Dec 2026) · A.P. (DIR) Circulars 07 (20 Apr 2026), 25 & 26 (10 Oct 2026), 27 (12 Oct 2026), 30 (3 Dec 2026, FERR amendment) · RBI FERR FAQs (15 Oct 2026) · RBI MD – Market-makers in OTC Derivatives 2021 (updated 21 Feb 2025) · RBI MD – Rupee IRD Directions 2025 (updated 22 Sep 2026) · RBI MD – Credit Derivatives 2026 (updated 22 Sep 2026) · RBI MD – Unique Identifiers 2026 · Novation circular RBI/2026-27/263 (22 Sep 2026) · RBI/2026-27/294 (19 Oct 2026) · as at 31 December 2026".
* Greeting / goodbye (c2, checked unused in greetings.md): greeting "Welcome along, everyone. The rulebook I promised is open on the desk, and today we read it, one tab at a time."; goodbye "Rulebook read, and our treasury module is complete. Take a proper break; a fresh module is waiting for you."
* Story: South Bank, Chennai (Meera at the dealing desk). An exporter, Mr. Thomas, cancels a USD-INR forward in November 2026 and asks Meera to rebook at a better rate (answered in ch 3). In ch 3, Ms. Kavitha, a large importer, hedges a current-account machinery import of USD 3 m at ₹86.00 in mid-December 2026 (FERR). All names, amounts, rates and dates illustrative.
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 3–5 s per node; homework 5 s; warm-up homework 5 s.
* Say it right: "R-B-I"; "O-T-C"; "I-S-D-A"; "F-E-R-R"; "P-V-zero-one"; "C-R-R"; "C-C-I-L"; "I-F-S-C"; "N-S-E"; "A-I-Fs"; "F-B-I-L"; "FIMMDA" (FIM-da); "FEDAI" (FAY-dai); "Modified MIFOR" ('MY-for'); "MIBOR" ('MY-bor'); "dollar-rupee" for USD-INR; "section forty-five V"; "Mr. Thomas", "Ms. Kavitha"; years in words.
* Not in this video: Option pricing and payoffs (last class); swaps and FRAs (earlier derivatives class); forward cancellation FEDAI arithmetic (Module A forex); CDS pricing and capital charges (Module B credit risk); detailed ALM and IRRBB (next module); currency-option and futures mechanics (earlier classes); market-maker lists, the user-class thresholds and the USD 5 m limit in detail (recalled from the futures class).
* Length (c3): 109 spoken lines, 1,803 spoken words ÷ 140 wpm + 80 s holds ≈ 14.21 min (≈ 14.88 read aloud); 0 lines > 25 words. Chapters ≈ Opening 0.6 · Ch 1 2.7 · Ch 2 2.7 · Ch 3 4.9 min.
* Cue sheet: S scene · N note · G glow · B board mark (circle/box/underline/strike) · M map node · C card · H hold. Picture: a rulebook on the trading desk with five tabs (Who, Protection, Documents, Bodies, 2026), plus a reserve jar at RBI for FERR.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 14 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · One November morning at South Bank's dealing desk in Chennai, exporter Mr. Thomas cancels his dollar-rupee forward after the rupee moves his way, and immediately asks Meera to book a fresh forward at the better rate.
> 1 C: rule-version card "RBI MD – Risk Management and Inter-Bank Dealings (updated 3 Dec 2026) · A.P. (DIR) Circulars 07 (20 Apr 2026), 25 & 26 (10 Oct 2026), 27 (12 Oct 2026), 30 (3 Dec 2026, FERR amendment) · RBI FERR FAQs (15 Oct 2026) · RBI MD – Market-makers in OTC Derivatives 2021 (updated 21 Feb 2025) · RBI MD – Rupee IRD Directions 2025 (updated 22 Sep 2026) · RBI MD – Credit Derivatives 2026 (updated 22 Sep 2026) · RBI MD – Unique Identifiers 2026 · Novation circular RBI/2026-27/263 (22 Sep 2026) · RBI/2026-27/294 (19 Oct 2026) · as at 31 December 2026" · S: notebook page; title "RBI's derivative rulebook"

N002 · Can South Bank rebook that cancelled forward under RBI's October twenty twenty-six rule?
> 1 S: desk + 8-function calculator icon · H: 4 s

N003 · Keep your answer in mind for our final part. First, last class's protective put sum: Mr. Iqbal bought one hundred shares at five hundred, bought puts at five hundred for twelve, and the shares ended at four hundred fifty. What was his net result?
> 1 S: homework card "100 shares @ ₹500 · long put K ₹500, premium ₹12 · S_T ₹450 · net result?" · H: 4 s

N004 · A net loss of one thousand two hundred rupees: the shares lose five thousand, the put pays five thousand back, and the premium costs twelve hundred.
> 1 N: "Shares (450 − 500) × 100 = −5000 · Put (500 − 450) × 100 = +5000 · Premium 12 × 100 = −1200 · −5000 + 5000 − 1200 = −₹1,200 · floor (500 − 500 − 12) × 100 = −₹1,200: the most he can lose ✓" · H: 3 s

N005 · And from the futures class: when is a resident company a non-retail user, and how much may it hedge without showing underlying papers?
> 1 S: recall card "Non-retail resident? · No-proof hedging limit?" · H: 5 s

N006 · Five hundred crore net worth, or one thousand crore turnover. And five million dollars without proof, with a separate limit on the exchanges.
> 1 N: "Non-retail: ≥ ₹500 cr net worth OR ≥ ₹1,000 cr turnover (RMIBD 2.1(ii)) · no-proof limit USD 5 m: OTC across all ADs; exchanges, a separate USD 5 m across all exchanges (A.P. (DIR) 25, 10 Oct 2026) ✓" [F4, F28] · H: 3 s

N007 · Why this rulebook matters: in one recent full paper, treasury carried twenty-seven of one hundred questions, including when currency futures began.
> 1 C: exam-signal card "Dec 2025 memory-based full paper: Module C 27 / 100 · Q93: currency futures commenced in…"

N008 · And RBI rewrote several of these rules in late twenty twenty-six, the last one in December. Each change gives a clean exam answer.
> 1 S: rulebook opens on five tabs: Who · Protection · Documents · Bodies · 2026

## Opening Branch Moment (~0.7 min)

## Chapter 1 · Who May Deal and User Protection (~2.9 min)

N015 · Part one: who may deal in derivatives in India.
> 1 S: Rulebook Tab 1 "Who may deal" opens on "Tab One"

N016 · Under Section forty-five V of the RBI Act, an OTC derivative is legally valid only if at least one party is an RBI-regulated entity or authorised central counterparty.
> 1 N: "s. 45V RBI Act: valid if ≥ 1 party is RBI, a scheduled bank or another RBI-regulated entity" [F1]

N017 · You met the two camps in the futures class: market-makers quote prices and need no underlying; everyone else is a user.
> 1 N: "Recall: market-maker = quotes prices, no underlying needed · FX: AD Cat-I banks + SPDs as AD Cat-III · Rupee IRD: Scheduled Banks, SPDs, NBFC-UL, EXIM / NABARD / NHB / SIDBI / NaBFID (RIRD 5.1(i)) · everyone else = user" [F2, F3]

N017a · Credit derivatives have four groups of market-makers: scheduled commercial banks, leaving out small finance, payments, local area, and regional rural banks; standalone primary dealers; upper and middle layer NBFCs, the larger RBI-categorised non-bank lenders, including housing finance companies; and five All India Financial Institutions, EXIM Bank, NABARD, NHB, SIDBI, and NaBFID. Regulators like RBI or SEBI never make markets.
> 1 N: "CD market-makers: SCBs (not SFB / PB / LAB / RRB) · SPDs · NBFC-UL / ML incl. HFCs · EXIM, NABARD, NHB, SIDBI, NaBFID · regulators ✗" [F40]

N017b · December twenty twenty-three asked repeatedly who can be a market-maker in credit derivatives: the answer wanted was NABARD. A commercial bank qualifies too; a regulator never does.
> 1 C: card "Dec 2023 (many shifts): CD market-maker? → NABARD ✓ · commercial bank also ✓ · RBI / SEBI ✗" [F40]

N020 · Every user then goes into one of two buckets, retail or non-retail, using the thresholds you just recalled.
> 1 N: "Users → Retail vs Non-retail · non-retail also: AIFIs, NBFCs, insurers, pension funds, MFs, AIFs, non-resident non-individuals (RMIBD 2.1(ii))" [F4]

N023 · Quick check: can a non-retail company choose to be treated as retail?
> 1 S: check card "Non-retail → retail: allowed?" · H: 4 s

N024 · Yes, freely. A retail user moves up only on request, and only if the bank is satisfied with its risk management.
> 1 N: "Opt down: free (RMIBD 2.1(iv)) · Opt up: on request, AD satisfied on risk management (2.1(v))" [F5]

N025 · Before any deal, a retail user must be told the mid-market mark, the fair middle price, and it goes on the confirmation.
> 1 N: "Retail: mid-market mark / bid-ask disclosed before the deal + shown in the confirmation (RMIBD 2.4(v))" [F7]

N026 · Non-retail users may also write covered options, meaning sell options backed by an underlying asset, and take customised structured products; leveraged ones, as you saw last class, are barred for all.
> 1 N: "Retail: plain vanilla; options bought only · Non-retail: + covered options, structured · leveraged derivatives: barred (RMIBD 2.2(ii)–(iii))" [F6]

N027 · Insurers, mutual funds, pension funds, and Alternative Investment Funds, or AIFs, deal only as far as their own sectoral regulators allow.
> 1 N: "Insurers / MFs / pension funds / AIFs: within their own regulator's permission (IRDAI, SEBI, PFRDA)" [F13]

N028 · Credit default swaps on corporate bonds are allowed too, but never for individuals, and never on a related company.
> 1 N: "Credit Derivatives Directions 2026: CDS / TRS on eligible corporate bonds & money-market debt · NOT for individuals (4.3.1(vi), 4.3.2(iv)) · retail non-individuals: hedging only · no related-party reference entity (4.5.1(i))" [F14]

N029 · Part two: protection. Every market-maker needs a Board-approved derivative policy, and a front office kept apart from the back office.
> 1 S: tab 2 "Protection" · N: "Board policy · CCO + CRO sign-off on new products · front office ≠ back office (MM-OTC 3.2, 4.3, 7.2)" [F8, F12]

N030 · Before a deal, the bank checks suitability, does the product fit the goal, and appropriateness, can this user understand and bear it.
> 1 N: "Suitability = fits objective & risk appetite · Appropriateness = knowledge, financial ability, risk framework · + Product & Risk Disclosure Statements (MM-OTC 5.1.2–5.1.3)" [F9, F10, F12] · B: box "suitability" / "appropriateness"

N031 · Do suitability and appropriateness checks apply to every forex forward?
> 1 C: trap card "Wrong: every FX forward needs the checks" · H: 4 s

N032 · They don't. Plain-vanilla forex forwards and European forex options up to thirteen months are exempt.
> 1 C: trap card right side "Right: exempt up to 13 months (MM-OTC 5.1.3)" · B: box "13 months" [F11]

N033 · If a product is unsuitable yet the user insists, the bank must document it and escalate approval on both sides.
> 1 N: "Unsuitable + user insists → document + escalate both sides" on "escalate" · [F9]

N034 · Quick check on users and protection.
> 1 C: pause-check card "Ch 1 Check (2 Qs)"

N035 · First: four hundred crore net worth and nine hundred crore turnover. Retail or non-retail?
> 1 S: check card "₹400 cr net worth · ₹900 cr turnover → ?" · H: 4 s

N036 · Retail. It misses both tests, five hundred crore net worth and one thousand crore turnover.
> 1 N: "✓ Retail (₹400 cr < ₹500 cr · ₹900 cr < ₹1,000 cr)" [F4]

N037 · Second: a retail exporter books a six-month plain-vanilla dollar-rupee forward. Is the suitability check mandatory?
> 1 S: check card "6-month plain-vanilla forward · check mandatory?" · H: 4 s

N038 · No. Plain-vanilla forex forwards up to thirteen months are exempt.
> 1 N: "✓ Exempt (≤ 13 months)" [F11]

N039 · Hold the first part in one line: classify the user, protect the retail user, and remember the thirteen-month exemption for plain-vanilla forex forwards and European options.
> 1 B: underline "classify · protect · 13-month exempt" · M: add node "Derivatives: rules"

## Chapter 2 · Documents, Market Bodies, and Milestones (~2.6 min)

N040 · Next, parts three and four. Quick bridge: can an individual take a credit default swap?
> 1 S: recall card "Individual + CDS?" · H: 4 s

N041 · No. Market-makers cannot offer credit default swaps, or total return swaps that pass on a bond's full return and price risk, to individuals.
> 1 N: "Recall ✓ no CDS / TRS for individuals" [F14]

N042 · Part three: legal documents. To control legal risk, RBI expects standard contracts, such as the Master Agreement of ISDA, the International Swaps and Derivatives Association.
> 1 S: tab 3 "Documents" · N: "Legal risk → standard documentation, e.g. ISDA Master Agreement (MM-OTC 6.6)" [F15]

N043 · The ISDA chain has three layers: the printed Master Agreement, the negotiated Schedule, and each trade's Confirmation.
> 1 N: "3 layers: Master Agreement → Schedule → Confirmation" on "three layers" · [F16]

N044 · When the Schedule and the Confirmation clash on a specific trade, which one wins?
> 1 C: trap card "Wrong: Schedule beats Confirmation" · H: 4 s

N045 · Under Section one-b of the ISDA agreement, the Schedule beats the printed Master Agreement, and the Confirmation beats both for its own trade.
> 1 C: trap card right side "Right: Confirmation > Schedule > Master Agreement (ISDA 2002 s. 1(b))" · B: circle "Confirmation" [F17]

N046 · Picture a lease: standard printed form, custom schedule, and a signed memo for one room's rent.
> 1 N: "Analogy: form < schedule < trade memo (limit: one trade only)" on "signed memo"

N047 · That analogy stops at one trade: a Confirmation overrides the Schedule only for that specific transaction.
> 1 G: Glow "that specific transaction" on "specific transaction" · [F17]

N048 · Part four: three market bodies, FEDAI, FIMMDA, and FBIL.
> 1 S: tab 4 "Market bodies" · N: "FEDAI · FIMMDA · FBIL"

N049 · FEDAI, the Foreign Exchange Dealers' Association of India, set up in nineteen fifty-eight, is the self-regulatory body of India's forex market and its authorised dealers.
> 1 N: "FEDAI (1958): forex SRO · rules for inter-bank & customer forex, broker accreditation" [F18]

N050 · FIMMDA, the Fixed Income Money Market and Derivatives Association of India, for bonds, money markets, and derivatives, came forty years later, in nineteen ninety-eight, never fifty-eight.
> 1 C: trap card "FEDAI = 1958 · FIMMDA = 1998 (4 May), not 1958" [F19]

N050a · A favourite trap swaps the years: FEDAI is nineteen fifty-eight, FIMMDA nineteen ninety-eight.
> 1 C: trap card "FEDAI 1958 · FIMMDA 1998" [F18, F19]

N051 · FIMMDA sets market conventions for bonds and rupee derivatives, and accredits brokers in those markets.
> 1 N: "FIMMDA (1998): bond / money market / derivatives association · conventions, broker accreditation" [F19]

N052 · FBIL, Financial Benchmarks India Private Limited, was set up in December twenty fourteen by FIMMDA, FEDAI, and the Indian Banks' Association to run benchmarks independently.
> 1 N: "FBIL (Dec 2014): FIMMDA + FEDAI + IBA · independent benchmark administrator" [F20]

N053 · RBI regulates FBIL, and its six significant benchmarks include Overnight MIBOR, Modified MIFOR, and the dollar-rupee reference rate.
> 1 N: "FBIL: RBI-authorised benchmark administrator (s. 45W) · significant benchmarks: O/N MIBOR, MMIFOR, USD-INR Reference Rate, T-Bill rates, G-Sec & SDL valuation" [F20]

N054 · Two milestones from the futures class: currency futures began on NSE on twenty-ninth August two thousand eight.
> 1 N: "Currency futures, NSE: 29 Aug 2008 · IRF: Jun 2003 (first) · Aug 2009 (relaunch) · Jan 2014 (cash-settled 10-yr), as in the futures class" [F21, F22]

N055 · Rate futures first arrived in two thousand three and came back in two thousand nine. And before all this, only forwards existed, until nineteen ninety-eight.
> 1 C: timeline card "≤ 1998 forwards only · 7 Jul 1999 FRA / IRS · 2003 USD-INR options · 29 Aug 2008 currency futures · 31 Aug 2009 IRF relaunch · 31 Jan 2017 IR options · 1 Jun 2020 banks' IBUs in offshore rupee NDFs" [F38]

N055a · Then came rate swaps in ninety-nine, currency options in two thousand three, and rate options in twenty seventeen.
> 1 G: timeline dots light in turn [F38]

N056 · Quick check on documents and bodies.
> 1 C: pause-check card "Ch 2 Check (2 Qs)"

N057 · First: a swap Confirmation clashes with the ISDA Schedule. Which one governs that swap?
> 1 S: check card "Confirmation vs Schedule?" · H: 4 s

N058 · The Confirmation. Under section one-b, it wins for its own trade.
> 1 N: "✓ Confirmation (s. 1(b))" [F17]

N059 · Second: which body dates from nineteen fifty-eight, and which publishes the dollar-rupee reference rate?
> 1 S: check card "1958? · USD-INR reference rate?" · H: 4 s

N060 · FEDAI dates from nineteen fifty-eight, and FBIL publishes the reference rate.
> 1 N: "✓ FEDAI (1958) · FBIL (USD-INR Reference Rate)" [F18, F20]

N061 · Hold the middle parts in one line: the Confirmation wins its trade, FEDAI is nineteen fifty-eight, FIMMDA nineteen ninety-eight, and FBIL runs the benchmarks.
> 1 B: underline "Confirmation · 1958 · 1998 · benchmarks"

## Chapter 3 · The 2025–2026 RBI Changes and FERR (~4.5 min)

N062 · Part five: the twenty twenty-six rule changes. Quick bridge: which three bodies set up FBIL?
> 1 S: tab 5 "2026 changes" · H: 4 s

N063 · FIMMDA, FEDAI, and the Indian Banks' Association. Now back to Mr. Thomas at Meera's desk.
> 1 N: "Recall ✓ FIMMDA + FEDAI + IBA" [F20]

N064 · He cancelled that forward in November, and now he wants to rebook at a better rate.
> 1 S: South Bank desk; split card returns

N065 · On tenth October twenty twenty-six, RBI barred banks from letting users rebook any cancelled rupee forex derivative, deliverable or non-deliverable.
> 1 N: "A.P. (DIR) 25, 10 Oct 2026: NO rebooking of a cancelled INR FX derivative, with any AD (RMIBD 2.4(ii))" · B: strike "YES" [F27]

N066 · So Meera has to say no. What's still allowed is rolling a contract over on maturity.
> 1 C: trap card "Rebook after cancelling = BARRED, with any AD · rollover on maturity = ALLOWED (RMIBD 2.4(ii))" [F27]

N067 · The same circular set the no-proof limit at five million dollars, not a hundred million, and added an undertaking against double hedging.
> 1 C: trap card "Old USD 100 m ✗ → USD 5 m (10 Oct 2026): OTC across all ADs; exchanges, a separate limit across all exchanges · undertaking: not hedged with another AD · documents kept ≥ 2 years (A.P. (DIR) 25)" · B: strike "100 m" [F28, F29]

N071 · Rupee non-deliverable derivative contracts, or NDDCs, which settle in dollars rather than exchanging rupees, run only through banks' units in the International Financial Services Centre, the IFSC, or standalone primary dealers.
> 1 N: "INR NDDCs: AD Cat-I banks with an IBU + SPDs (AD Cat-III) only (RMIBD 2.2(vi)) · banks' IBUs in offshore NDFs since 1 Jun 2020 (A.P. (DIR) 23, 27 Mar 2020)" [F23, F38]

N072 · And since twelve October twenty twenty-six, non-residents may use them only for hedging.
> 1 B: box "HEDGING ONLY" · N: "12 Oct 2026 (A.P. (DIR) 27): INR NDDCs to non-residents = hedging only" [F23]

N073 · Since twenty April twenty twenty-six, banks can't do rupee forex derivatives with their own related parties.
> 1 N: "20 Apr 2026 (A.P. (DIR) 07): related-party bar, Ind AS 24 meaning (RMIBD 2.4(vii)(a))" [F24]

N074 · Two exceptions: cancelling or rolling over existing deals, and back-to-back deals for unrelated non-resident users.
> 1 N: "Exceptions: (1) cancel / roll over existing · (2) back-to-back with non-related non-resident users" [F24] · H: 2 s

N075 · For reporting, a twenty-character Legal Entity Identifier, or LEI, is already compulsory for every non-individual's OTC deal.
> 1 N: "LEI (20 characters): live for all non-individual OTC deals (G-secs, money market, FX, derivatives; non-derivative FX ≥ USD 1 m)" [F25]

N075a · Banks also report these OTC deals to CCIL's trade repository, with rupee rate swaps reported within thirty minutes.
> 1 N: "OTC FX / IRD / credit derivatives → CCIL Trade Repository (RMIBD Part E; RIRD 5.7(a): IRD within 30 min; novations too)" [F39]

N076 · The Unique Transaction Identifier, or UTI, up to fifty-two characters, is issued and takes effect on first January twenty twenty-seven.
> 1 C: status badge "UTI (≤ 52 characters): ISSUED (27 Mar 2026), COMING 1 Jan 2027" [F26]

N077 · Two more changes: on nineteenth October twenty twenty-six, RBI deleted the gross PV zero one cap of zero point two five percent of net worth, which used to limit a bank's total rate-sensitivity risk on swaps.
> 1 C: trap card "Old: gross PV01 of non-option rupee derivatives ≤ 0.25 % of net worth → DELETED 19 Oct 2026 (RBI/2026-27/294)" [F34]

N078 · And since twenty-second September twenty twenty-six, novation, handing a deal to a new counterparty, runs market-maker to market-maker only, never between two users.
> 1 N: "Novation (RBI/2026-27/263, 22 Sep 2026): transferor & transferee = market-makers · remaining party = user / market-maker / CCP · no user-to-user" [F35]

N079 · It needs the remaining party's consent, the mark-to-market paid upfront, a three-way agreement, and a report to the trade repository.
> 1 N: "Consent + MTM upfront + tripartite agreement + CCIL-TR" [F36] · H: 2 s

N080 · Now the big numerical of late twenty twenty-six: the Foreign Exchange Risk Reserve, or FERR.
> 1 S: reserve jar at RBI labelled "FERR" [F30]

N081 · Since tenth October twenty twenty-six, banks keep twenty percent of the rupee notional in zero-interest cash with RBI on certain user hedges.
> 1 N: "FERR = 20 % of the INR equivalent of the notional · cash with RBI, daily, till the contract ends (A.P. (DIR) 26; RMIBD Sec III para 8)" [F30]

N082 · It applies when a user buys foreign currency against rupees to hedge a current-account payment, such as an import.
> 1 N: "User FERR: INR contract · user BUYS FC against INR · current-account hedge (not a flow from a capital-account deal, e.g. ECB interest)" [F30, F32]

N082a · October's rule also had a size test: only deals above two million dollars. For deals after the third of December, that line is gone.
> 1 C: trap card "'Only above USD 2 m' = contracts booked 10 Oct – 3 Dec 2026 · after 3 Dec 2026: any size (A.P. (DIR) 30, RBI/2026-27/320)" · B: strike "> USD 2 m" [F37]

N082b · Now the reserve applies whatever the size, except on deals with micro and small enterprises.
> 1 N: "Exempt: deals with Micro & Small Enterprises (MSMED Act 2006) · older contracts keep the old rule till they end · a rollover after 3 Dec 2026 = a fresh contract" [F37] · B: underline "micro and small"

N083 · Banks also keep it on hedges of their own balance sheet where they buy foreign currency, but not on trading positions.
> 1 N: "12 Oct 2026 (A.P. (DIR) 27): AD's own A/L hedges buying FC → 20 % FERR · not market-making / proprietary positions (FAQ)" [F31]

N084 · FERR earns no interest, sits on top of CRR, does not count as high-quality liquid assets, and is reported daily.
> 1 N: "0 % interest · over and above CRR (same current account) · not HQLA · daily CIMS report by 5 PM" [F33]

N084a · It sits in the bank's current account with RBI from the next working day until a day after the contract ends, reported to RBI by five in the evening.
> 1 N: "FERR: RBI current a/c · T+1 → a day after termination · reported daily by 5 PM" [F33]

N084b · A user's hedges on the capital account stay outside it, and so do the outflows that come from them, such as interest on a foreign loan or a dividend.
> 1 N: "Outside FERR: a user's capital-account hedges + their outflows (ECB interest, dividends)" [F32]

N085 · And an exporter selling dollars is outside it altogether: the user has to be buying foreign currency.
> 1 C: trap card "Exporter SELLING USD = no FERR · the user must BUY FC" [F32]

N086 · Let's work one. Ms. Kavitha, a large importer, buys three million dollars forward at eighty-six for machinery, in mid-December.
> 1 N: "Worked sum (illustrative): Ms. Kavitha, large importer (not MSE) · buys USD 3 m forward @ ₹86 · booked mid-Dec 2026"

N087 · She's buying dollars for a current-account import, and she isn't a small enterprise, so the reserve applies.
> 1 N: "INR ✓ · buys FC ✓ · current account ✓ · not MSE ✓ → FERR applies, any size" [F30, F37]

N088 · Notional first: three million times eighty-six is twenty-five crore eighty lakh rupees.
> 1 N: "Keys: 3000000 × 86 = 258000000 → ₹25,80,00,000"

N089 · Then times twenty percent: five crore sixteen lakh rupees, held in cash with RBI.
> 1 N: "258000000 × 20 % = 51600000 → ₹5,16,00,000 (₹5.16 cr)" · B: box "₹5.16 cr"

N090 · Commonest slip: still using October's two-million-dollar line. For deals after the third of December, every size counts, on the full notional.
> 1 C: error card "✗ no FERR below USD 2 m (old line, contracts to 3 Dec 2026) · ✗ 20 % of the excess only (₹1.72 cr) · ✓ 20 % of the FULL notional" [F30, F37]

N091 · Check it another way: twenty percent of three million is six lakh dollars; times eighty-six, again five crore sixteen lakh.
> 1 N: "Check: 3000000 × 20 % = 600000 × 86 = 51600000 ✓"

N092 · Your turn: an importer buys four million dollars at eighty-five fifty for a current-account import. What is the FERR reserve? Your calculator, your pace; pause whenever you need to.
> 1 N: "Your turn: importer buys USD 4 m @ ₹85.50 · current account · not MSE · FERR = ?" · H: 12 s

N093 · Thirty-four crore twenty lakh notional, so the reserve is six crore eighty-four lakh rupees.
> 1 N: "4000000 × 85.5 = 342000000 × 20 % = 68400000 → ₹6,84,00,000 ✓"

N093a · Now one trade blotter, a desk's daily deal log, in today's exam style: sort first, then calculate. On fifteen December twenty twenty-six, South Bank's forex desk books four dollar forwards, all at eighty-six fifty.
> 1 S: blotter "15 Dec 2026 · South Bank · 4 USD forwards @ 86.50" [F30]

N093b · Deal A: a large manufacturer, not a small enterprise, buys one point eight million dollars for raw-material imports. Deal B: a registered micro and small enterprise buys two point four million for a machine import.
> 1 N: "A: large importer buys $1.8 m · B: MSE buys $2.4 m" [F30, F32]

N093c · Deal C: a software exporter sells three point five million against its receipts. Deal D: South Bank itself buys one point two million to hedge its own foreign-currency borrowing.
> 1 N: "C: exporter sells $3.5 m · D: South Bank own hedge buys $1.2 m" [F31, F32]

N093d · Step one: between the large importer, the micro and small enterprise, the exporter, and the bank's own borrowing hedge, which deals carry FERR, and on how many dollars in total?
> 1 N: "Which deals? how many $?" · H: 10 s

N093e · A and D, three million dollars. A is a buyer of dollars, booked after the third of December, so any size counts. B is a small enterprise, exempt. C sells dollars, outside it. D is the bank's own balance-sheet hedge, which carries it. The capital-account exclusion is for users, not for the bank's own hedges.
> 1 N: "A + D = $3 m ✓ · B MSE exempt · C sells $ · D: bank's own hedge carries FERR (user exclusion ≠ own hedge)" [F30, F31, F32]

N093f · Step two: what is the rupee FERR reserve? Press it through yourself first, and pause me if you're mid-way.
> 1 N: "Reserve?" · H: 10 s

N093g · Three million times eighty-six fifty is twenty-five crore ninety-five lakh rupees. Twenty percent of that is five crore nineteen lakh rupees, kept from the next working day.
> 1 N: "3 m × 86.50 = ₹25.95 cr × 20% = ₹5.19 cr ✓" [F30]

N094 · Quick check on the twenty twenty-six rules.
> 1 C: pause-check card "Ch 3 Check (2 Qs)"

N095 · First: what is RBI's cap today on gross PV zero one in rupee swaps?
> 1 S: check card "PV01 cap?" · H: 4 s

N096 · None. RBI deleted it on nineteenth October twenty twenty-six.
> 1 N: "✓ No cap (deleted 19 Oct 2026)" [F34]

N097 · Second: can two group companies novate a swap directly between themselves?
> 1 S: check card "User ↔ user novation?" · H: 4 s

N098 · No. Novation moves a deal from one market-maker to another, never from user to user.
> 1 N: "✓ No (market-maker to market-maker only)" [F35]

N099 · Hold the twenty twenty-six changes in one line: no rebooking, five million dollars without proof, twenty percent FERR on import-side hedges of any size except MSEs, and no PV zero one cap.
> 1 B: underline "no rebooking · USD 5 m · 20 % FERR (any size, not MSE) · PV01 gone" · M: add node "2026 changes"

## Close

N106a · Five exam-style questions to close Module C. Question one: among RBI, SEBI, the insurance regulator, and NABARD, who may be a market-maker in credit derivatives?
> 1 S: board "Past-exam forms" · 2 N: "CD market-maker? RBI · SEBI · IRDAI · NABARD" [F40] · H: 4 s

N106b · NABARD. Regulators do not make markets.
> 1 N: "NABARD ✓"

N106c · Question two, two statements. One: a non-retail user may choose to be treated as retail. Two: a nine-month plain-vanilla dollar forward needs a full suitability check. Which is correct?
> 1 N: "1 non-retail may opt to retail · 2 9-month vanilla forward needs suitability check" [F5, F11] · H: 6 s

N106d · Only one. Plain-vanilla forwards and European options up to thirteen months are exempt from that check.
> 1 N: "Only 1 ✓ · vanilla ≤ 13 months exempt" [F11]

N106e · Question three: all of these are outside FERR except one. An exporter selling dollars forward, a hedge of interest on a foreign loan, a micro and small enterprise's import, or a large company buying one million dollars for an import on twentieth December. Which one carries FERR?
> 1 N: "FERR except: exporter sells · ECB interest hedge · MSE import · large co. buys $1 m (20 Dec)" [F32] · H: 6 s

N106f · The large company's import hedge. After the third of December, every size counts.
> 1 N: "Large co. import ✓ (any size after 3 Dec)" [F30]

N106g · Question four, no options: on eighteenth December, a large importer buys two point two million dollars forward at eighty-five. What is the FERR reserve, in crore? Run the keys once on your own; I can wait if you pause.
> 1 N: "$2.2 m @ 85 · reserve in ₹ cr?" [F30] · H: 12 s

N106h · Three point seven four crore rupees. Two point two million times eighty-five is eighteen crore seventy lakh, and twenty percent of that is three crore seventy-four lakh.
> 1 N: "2.2 m × 85 = ₹18.70 cr × 20% = ₹3.74 cr ✓"

N106i · Question five, three statements. One: under the ISDA master agreement, the Schedule overrides a trade's Confirmation. Two: FIMMDA was set up in nineteen fifty-eight. Three: FBIL publishes the dollar-rupee reference rate. Which is correct?
> 1 N: "1 Schedule beats Confirmation · 2 FIMMDA 1958 · 3 FBIL publishes USD-INR rate" [F17, F19] · H: 6 s

N106j · Only three. The Confirmation wins for its own trade, and nineteen fifty-eight is FEDAI.
> 1 N: "Only 3 ✓" [F17, F18]

N107 · Two final branches close out Module C tonight. Name them to yourself before checking mine.
> 1 M: blank branch on the Module C map · H: 5 s

N108 · First, derivative rules: user classes, the thirteen-month exemption, ISDA precedence, and FEDAI, FIMMDA, and FBIL.
> 1 M: fill node "Derivatives: rules"

N109 · Second, the twenty twenty-six changes: no rebooking, five million dollars, FERR, related parties, novation, LEI and UTI, and no PV zero one cap.
> 1 M: fill node "2026 changes"

N110 · You can now answer questions on Indian market developments and RBI's derivative rules as at thirty-first December twenty twenty-six.
> 1 C: "You can now" card "C6.5 · scope: rules, bodies, milestones & 2026 changes (pricing and payoffs: earlier classes)"

N111 · One practice sum before the next module: a large importer buys one point five million dollars at eighty-seven in late December. Work out whether FERR applies and how much.
> 1 C: homework card "Import hedge USD 1.5 m @ ₹87 · booked late Dec 2026 · not MSE · FERR?" · H: 5 s

N112 · Next class opens Module D on balance-sheet management by checking whether customer deposits sit on the asset side or the liability side.
> 1 S: preview card "Next: the bank's balance sheet · deposits: asset or liability?"

N113 · Rulebook read, and our treasury module is complete. Take a proper break; a fresh module is waiting for you on OfficerOS.
> 1 S: rulebook closes on the desk; end card "See you in the next class"
