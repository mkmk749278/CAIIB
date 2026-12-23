# AR · Proof & Verification File (from_gemini_SCRIPT_AR_r1_part2.md)

## 1. Machine Check (script_check.py) Output

$ python3 downloads/script_check_latest.py bfm_ar/from_gemini_SCRIPT_AR_r1.md

96 lines, 3307 spoken words, average 34 a line, 0 lines over 60 words

PASS



## 2. Fact-Line Source Map (Strictly from module_A_spoken_1.md–_4.md)

| **AR Line ID** | **Fact / Content Covered**                                                                                                                                                                                                                                     | **Source Class & Line ID(s)**                             |
|----------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------|
| N002–N005      | A22 homework: Meena's 6-step blockchain LC flow (smart contract, digital LC, hashed e-docs + signatures, auto discrepancy check, payment instruction, settlement still via Nostro/RTGS/SWIFT)                                                                  | A22 · N069–N077, N104–N105                                |
| N006           | Three headline rule changes (no forward rebooking, ECB cap, Apr 2026 TCS)                                                                                                                                                                                      | A06 · N043; A19 · N015–N017; A16 · N050–N053a             |
| N008–N009      | Bank's side of counter (father sending dollars = bank selling); colour code (green buy/bid, red sell/ask, amber reversal)                                                                                                                                      | A01 (revision card); mindmap_A.md                         |
| N010–N011      | TT buying (funds already in Nostro) vs Bill buying (pays first, collects later); rate ladder (Bill Selling top, Bill Buying bottom)                                                                                                                            | A01 (revision card); A02 · N053–N054; A03 (revision card) |
| N012–N015      | Cross rate method (opposite sides multiply bid×bid; same side divides small over big for bid; bid < ask check)                                                                                                                                                | A04 · N015–N020, N024–N030a, N035                         |
| N016–N017      | Cancelled rupee forward cannot be rebooked (10 Oct 2026); rollover on maturity at current rate; silence cancels within 3 working days (customer pays loss, bank keeps gain)                                                                                    | A06 · N042–N045a, N054–N058a                              |
| N018–N022      | Forward purchase cancellation method (TT selling = ask × (1 + margin); cancellation rate > contract rate → customer pays)                                                                                                                                     | A06 · N008–N015a                                          |
| N023–N025      | LRS limit USD 2,50,000/FY; current + capital shared jar; refills never count; resident individuals only (including minors; not companies/firms/HUFs/trusts); medical, studies, emigration may exceed on estimates                                              | A16 · N022–N025a, N029a, N031–N035, N071                  |
| N026           | PAN mandatory for every LRS remittance (old pre-2018 books exempt up to USD 25,000); Form A2; no bank credit for capital-account LRS                                                                                                                           | A16 · N038, N042–N045                                     |
| N027–N028      | Apr 2026 TCS: > Rs 10 lakh threshold; 2% education/medical (old 5%); 20% gifts/investments; nil on bank education loan; tour package 2% from rupee 1 (old 5% up to 10L / 20% above)                                                                           | A16 · N048–N053a, N073                                    |
| N029–N031      | TCS calculation method (deduct Rs 10 lakh threshold first; TCS is tax credit, not lost fee)                                                                                                                                                                    | A16 · N048, N057–N061, N068–N069                          |
| N032–N034      | NRE (foreign income, rupees, freely repatriable, tax-free) vs NRO (Indian income like rent/flat sale, taxable, USD 1M/FY cap on balances & sales; current income freely repatriable outside cap)                                                               | A17 · N001, N007, N034–N039                               |
| N035           | FCNR(B) fixed deposit only in freely convertible currency (1–5 yrs); SNRR in rupees, freely repatriable, non-interest-bearing                                                                                                                                  | A17 · N030–N031                                           |
| N036           | SNRR 7-year cap ended Jan 2025; NRO-to-SNRR transfers allowed within USD 1M from Jun 2026                                                                                                                                                                      | A17 · N032–N033                                           |
| N037           | Income-tax Rules 2026: Rule 220 replaced Rule 37BB; Forms 145 & 146 replaced Forms 15CA & 15CB above Rs 5 lakh                                                                                                                                                 | A17 · N040–N041                                           |
| N038–N039      | FEMA residency (>182 days preceding FY; permanent leave/return flips Day 1) vs Income-tax Act 2025 (eff. Apr 2026: "tax year" replaces "previous year"; counts current physical days)                                                                         | A18 · N009–N014, N022–N024b                               |
| N040–N041      | CIF Rotterdam storm example: risk passes on board at port of shipment (Chennai); banks deal in documents, not goods (UCP 600 Art. 5)                                                                                                                           | A07 · N01–N10                                             |
| N042           | Incoterms 2020: 11 rules in 4 groups (7 any mode, 4 sea); DPU replaced DAT                                                                                                                                                                                     | A07 · N35–N36                                             |
| N043–N044      | UCP 600: 39 articles (old UCP 500: 49), all LCs irrevocable by default (old UCP 500 allowed revocable); 5 banking days, single notice, 21 calendar days for transport docs                                                                                     | A08 · N012–N012b; A09 · N009, N025, N065a                 |
| N045–N046      | Export realisation: 9 months from shipment normally, 12 months if invoiced/settled in INR; EDPMS (replaced XOS) vs IDPMS                                                                                                                                       | A11 · N043–N047, N066; A13 · N067a                        |
| N047–N049      | Oct 2026 export rules: document submission by bank policy (old 21 days); warehouse export 9m from sale (old 15m from shipment); self write-off Rs 10 lakh/shipping bill (old 5%/10%)                                                                           | A11 · N036–N036a, N048–N049a, N070; A14 · N060, N076k     |
| N050           | Oct 2026 import payment period follows contract (old 6 months from shipment); ACU route for neighbours like Sri Lanka/Bangladesh                                                                                                                               | A13 · N009, N012a, N013–N015, N023–N024                   |
| N051–N054      | Packing credit limit method: strip freight & insurance from CIF to get FOB, convert to INR, take lower of FOB and domestic cost, deduct margin                                                                                                                 | A11b · N018–N028, N058c                                   |
| N055           | Export bill liquidates packing credit into post-shipment credit; unpaid bill crystallises at TT selling + overdue interest; late dollars after crystallisation land at TT buying                                                                               | A11b · N036, N039b; A12 · N042, N053–N053b, N072–N073     |
| N056–N058      | Feb 2026 ECB cap: higher of USD 1B outstanding or 300% audited standalone net worth (old USD 750M/yr & 7:1 ratio gone); mfg 1–3 yr ECB cap USD 150M (old 50M); convertible notes 10 yrs (old 5 yrs)                                                            | A19 · N015–N017a, N025; A19b · N084a                      |
| N059           | ECB (foreign debt, MAMP, repayment) vs FDI (equity ownership, Form FC-GPR within 30 days)                                                                                                                                                                      | A19 · N001–N025; A19c · N039                              |
| N060–N061      | ECGC sells policy to exporter vs cover (ECIB) to bank; Surety Cover & EF Cover replace EPG & EFG; 90% whole-turnover cover for eligible small exporters                                                                                                        | A15b · N011–N014, N021, N029                              |
| N062–N064      | Bank sets own forex margin; FEDAI frames rules and is SRO (Jan 2026) but does not supervise banks (RBI supervises, ED investigates); May 2026 PRAVAAH 3 categories & Forex Correspondents (buy & sell) replace franchisees (buy only, wind down by 6 May 2028) | A01 (revision card); A21 · N030, N055, N065–N067, N084    |
| N065–N067      | IFSCA unified regulator (merged RBI/SEBI/IRDAI/PFRDA Oct 2020); parent capital USD 20M (IBU) / USD 50M (IBC); old 1-IBU limit omitted Jul 2023; RBI gives NOL only, no LOLR; non-individual CRR/SLR exempt, RDRR 3%                                            | A20 · N036–N040, N049–N050, N056–N061                     |
| N068–N070      | Nostro (ours), Vostro (yours), Loro (theirs), mirror account; never a shell bank even with Board approval; old rupee Vostro cannot convert into SRVA (opened fresh)                                                                                            | A02 · N009–N020, N024, N065–N066                          |
| N071           | SWIFT carries message only; ISO 20022 replaced MT (Nov 2025); T2 replaced TARGET2 (Mar 2023); EDPMS & IDPMS now cover services too                                                                                                                             | A02 · N030, N032, N071h, N073; A22 · N035d                |
| N073–N074      | Mixed Q1: London draft payable in INR = foreign exchange (Pocket 3)                                                                                                                                                                                            | A00 · N015, N025–N027                                     |
| N075–N076      | Mixed Q2: Friday spot deal settles Tuesday (T+2 working days)                                                                                                                                                                                                  | A00 · N066–N081                                           |
| N077–N078      | Mixed Q3: CHIPS is private and net (Fedwire/CHAPS/T2 are gross)                                                                                                                                                                                                | A02 · N038–N040b                                          |
| N079–N080      | Mixed Q4: UCP 600 max 5 banking days; applies only if written into LC                                                                                                                                                                                          | A09 · N008, N016–N017, N024–N025                          |
| N081–N082      | Mixed Q5: Packing credit max 360 days; post-shipment usance max 365 days from shipment                                                                                                                                                                         | A11b · N034a, N071j–N071k                                 |
| N083–N084      | Mixed Q6: Pure collection bill unpaid — no advance, nothing crystallised                                                                                                                                                                                       | A12 · N049b, N064h–N064i                                  |
| N085–N086      | Mixed Q7: No gold import advance for ordinary trader; only qualified jewellers via IIBX up to 11 days ahead                                                                                                                                                    | A13 · N019–N019a                                          |
| N087–N088      | Mixed Q8: Vikram permanent return 1 Nov — FEMA flips Day 1, NRE must redesignate right away                                                                                                                                                                    | A18 · N001, N012–N014                                     |
| N089–N090      | Mixed Q9: FDI Valuation Certificate at most 90 days old on investment date                                                                                                                                                                                     | A19c · N078, N096q–N096r                                  |
| N091–N092      | Mixed Q10: Crypto excluded from RBI Sandbox; domestic payment data stored only in India                                                                                                                                                                        | A22 · N091, N095, N099–N100                               |

## 3. All Four Short Sums Worked Twice (New Amounts, Same Class Methods)

### Sum 1 · Cross Rate EUR/INR Bid (N012–N015 · Method: A04)

- **Given:** EUR/USD = 1.0920 / 1.0925; USD/INR = 86.2000 / 86.2400.

- **Method 1 (Opposite sides multiply, bid × bid):** 1.0920 × 86.2000 = 94.1304.

- **Method 2 (Ask check & reverse division):** Ask = 1.0925 × 86.2400 = 94.2172 (94.1304 < 94.2172 ✓); Reverse check: 94.1304 ÷ 86.2000 = 1.0920 ✓.

### Sum 2 · Cancelled Forward Purchase Contract (N018–N022 · Method: A06)

- **Given:** Bank forward purchase contract USD 60,000 at 86.3000; maturity spot 86.4000 / 86.4500; TT selling margin 0.10%.

- **Method 1 (Per-dollar spread × amount):**

  - TT selling = 86.4500 × 1.001 = 86.53645 → rounded to 4 decimals = **86.5365**.

  - Difference per dollar = 86.5365 − 86.3000 = 0.2365.

  - Rupee difference = 0.2365 × 60,000 = Rs 14,190 (cancellation rate > contract rate on purchase contract → **Meena pays Rs 14,190**).

- **Method 2 (Total rupee leg check):**

  - Cancellation leg = 60,000 × 86.5365 = Rs 51,92,190.

  - Contract leg = 60,000 × 86.3000 = Rs 51,78,000.

  - Difference = 51,92,190 − 51,78,000 = Rs 14,190 ✓.

### Sum 3 · LRS TCS Sum under April 2026 Rules (N029–N031 · Method: A16)

- **Given:** Rs 18,00,000 remitted from own savings for overseas medical treatment (only LRS remittance in the FY); threshold Rs 10,00,000; rate 2%.

- **Method 1 (Threshold subtraction × rate):** (18,00,000 − 10,00,000) = 8,00,000; 8,00,000 × 0.02 = Rs 16,000.

- **Method 2 (1% doubling check):** 1% of Rs 8,00,000 = Rs 8,000; 8,000 × 2 = Rs 16,000 ✓.

### Sum 4 · FOB & Packing Credit Limit (N051–N054 · Method: A11b)

- **Given:** CIF order USD 95,000 including USD 5,000 freight & insurance; rate Rs 85/USD; domestic production cost Rs 74 lakh; margin 10%.

- **Method 1 (Multiplier):**

  - FOB = 95,000 − 5,000 = USD 90,000.

  - FOB in INR = 90,000 × 85 = Rs 76,50,000 (Rs 76.50 lakh).

  - Lower of FOB (76.50 lakh) and domestic cost (74.00 lakh) = **Rs 74.00 lakh**.

  - Less 10% margin: 74.00 × 0.90 = Rs 66.60 lakh (**Rs 66,60,000**).

- **Method 2 (Margin subtraction):** 10% of 74.00 lakh = 7.40 lakh; 74.00 − 7.40 = Rs 66.60 lakh (**Rs 66,60,000**) ✓.

## 4. Complete List of Old Rules vs. Today's Rules (18 Shifts Spread Across All Branches)

| **#** | **Branch**                       | **Old Rule**                                                            | **Today's Rule (as at 31 Dec 2026)**                                        | **AR Line** | **Source Class & Line**           |
|--------|----------------------------------|-------------------------------------------------------------------------|-----------------------------------------------------------------------------|-------------|-----------------------------------|
| 1      | Rates (12)                       | Cancelled rupee forward could be rebooked                               | Cancelled rupee forward cannot be rebooked with any bank (eff. 10 Oct 2026) | N016        | A06 · N043, N045a                 |
| 2      | People who send money (1)        | Pre-2018: no PAN up to USD 25,000                                       | PAN mandatory for every LRS remittance                                      | N026        | A16 · N038                        |
| 3      | People who send money (1)        | 2025–26 TCS: 5% education/medical > Rs 10L                             | Apr 2026 TCS: 2% education/medical > Rs 10L                                | N027        | A16 · N050, N053                  |
| 4      | People who send money (1)        | 2025–26 TCS tour package: 5% up to 10L, 20% above                       | Apr 2026 TCS tour package: flat 2% from rupee 1                             | N028        | A16 · N052, N053a                 |
| 5      | People abroad (2)                | SNRR 7-year tenure cap                                                  | 7-year cap ended Jan 2025; NRO-to-SNRR allowed within USD 1M (Jun 2026)     | N036        | A17 · N032–N033                   |
| 6      | People abroad (2)                | Income-tax Rule 37BB, Forms 15CA / 15CB                                 | Income-tax Rules 2026: Rule 220, Forms 145 / 146 (> Rs 5L)                 | N037        | A17 · N040–N041                   |
| 7      | People abroad (2)                | Income-tax phrase "previous year"                                       | Income-tax Act 2025 (Apr 2026): "tax year"                                  | N039        | A18 · N022                        |
| 8      | Trade documents (3)              | Incoterms 2010: DAT (Delivered at Terminal)                             | Incoterms 2020: DPU (Delivered at Place Unloaded)                           | N042        | A07 · N36                         |
| 9      | Trade documents (3)              | UCP 500: 49 articles, revocable LCs allowed                             | UCP 600: 39 articles, all LCs irrevocable by default                        | N043        | A08 · N012–N012b; A09 · N009      |
| 10     | Exporters & Importers (4–5)      | Export shipping-doc submission within 21 days                           | Bank's own published policy sets timeline (Oct 2026)                        | N047        | A11 · N036–N036a                  |
| 11     | Exporters & Importers (4–5)      | Overseas warehouse realisation: 15m from shipment                       | 9 months from date of sale from warehouse (12m in INR)                      | N048        | A11 · N048–N049a                  |
| 12     | Exporters & Importers (4–5)      | Export self write-off: 5% / 10% of prior realisations                   | Rs 10 lakh per shipping bill (Oct 2026)                                     | N049        | A11 · N070; A14 · N060, N076k     |
| 13     | Exporters & Importers (4–5)      | Import payment time limit: 6 months from shipment                       | Follows the contract (Oct 2026)                                             | N050        | A13 · N013–N015                   |
| 14     | Borrowing & Investment (7)       | ECB cap USD 750M/FY & 7:1 equity ratio                                  | Higher of USD 1B outstanding or 300% standalone net worth (Feb 2026)        | N057        | A19 · N015–N017a                  |
| 15     | Borrowing & Investment (7)       | Mfg 1–3 yr ECB cap USD 50M; convertible notes 5 yrs                     | Mfg 1–3 yr ECB cap USD 150M; convertible notes 10 yrs                       | N058        | A19 · N025; A19b · N084a          |
| 16     | Insurance & risk (8)             | ECGC Export Performance / Export Finance Guarantee                      | Surety Cover & EF Cover                                                     | N061        | A15b · N029                       |
| 17     | Referees (9) & Special zone (10) | Buy-only franchisees; 1-IBU-per-bank limit                              | Forex Correspondents (buy & sell, May 2026); 1-IBU cap omitted (Jul 2023)   | N064, N067  | A21 · N065–N067; A20 · N057–N057a |
| 18     | Pipes & plumbing (11)            | MT cross-border payment messages; TARGET2; services outside EDPMS/IDPMS | ISO 20022 (Nov 2025); T2 (Mar 2023); EDPMS & IDPMS cover services too       | N071        | A02 · N032, N071h; A22 · N035d    |

## 5. Blind Listening Review (Tired Officer on a Phone)

- **Pass 1 (Initial draft — Clarity 7.5/10, Flow 7.5/10):**

  - *Where I would have stopped:* 23 lines ran over 60 words (some up to 91–103 words, especially in the forward cancellation sum N015, packing credit sum N036, and TCS overview N019), and 7 lines stacked 7–11 commas in a single breath (N017, N019, N023, N029, N047, N049, N050). Two lines also used banned phrases ("lock in" in N029/N045, "crisp" in N040).

  - *Fixes applied:* Split every multi-step sum and multi-rule block cleanly into one-step / one-rule spoken lines (moving from 76 dense lines to 96 breathable lines, average 34 words/line, **0 lines over 60 words**), trimmed comma chains so every line flows smoothly by ear, and removed all banned words.

- **Pass 2 (Final read-aloud — Clarity 9/10, Flow 9/10):** Smooth clockwise walk round the mind map; every branch starts with a clean question + pause before revealing the answer; all 4 sums step through one calculator action per line; zero class codes spoken aloud; zero overlap between branch questions and the 10 closing mixed questions; script_check.py prints **PASS**.

## 6. Scope Note on Ten vs. Eleven Clock Positions

mindmap_A.md states "ten branches in clock positions" in its heading while its table lists eleven clock rows (splitting Syllabus Unit A5 into 4 o'clock Exporters and 5 o'clock Importers). In AR, all eleven clock stops are covered clockwise by pairing 4 and 5 o'clock together as Branch Five ("Exporters and Importers"), so nothing from any of the 28 classes is omitted while the closing recall matches the exact ten branches requested in to_gemini.md.
