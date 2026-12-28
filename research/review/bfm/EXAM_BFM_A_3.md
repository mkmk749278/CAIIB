Listener: Gemini 2 · Model: not known

```csv
no,answer,class and line,how sure,what was missing
94,"Covers TT buying/selling, bill buying/selling (percentage or flat-paise margins), yen per-100 scaling, and unpaid export bill recovery",A03 N011-N053x,HALF,"Forward-rate numericals and export-bill transit interest calculations are deferred to later classes (A03 N018b, N031)."
97,"Build GBP TT/bill rate from interbank quote and margins (e.g., 114.55 x 1.0012 x 1.0015 = 114.8595), then multiply GBP amount by the 4-decimal rounded rate",A03 N024-N027,SURE,
107,"Used for retiring an import bill without forward cover; built in two steps on unrounded TT selling rate (ask x (1 + TT selling %) x (1 + bill selling %))",A03 N018,SURE,
111,"79.8075 (79.5075 + 0.30)",A03 N053m-N053n,SURE,
344,"TT buying = bid minus margin (bid x (1 - %) or bid - paise); TT selling = ask plus margin (ask x (1 + %) or ask + paise)",A03 N010a-N017,SURE,
414,"A03 and A04 cover spot TT/bill rate and cross-rate case studies, but forward-rate and transit-interest cases are deferred",A03 N053a-N053k,HALF,"Forward premium/discount sums and export-bill transit interest sums are deferred to later classes."
664,"Percent margin: multiply bid by (1 - %) or ask by (1 + %); flat paise margin: convert paise/100 and subtract from bid or add to ask",A03 N006-N010e,SURE,
695,"Covers spot TT/bill rates, margins, yen scaling, cross rates, chain rule, and returned export bills; forward arithmetic deferred",A03 N053a-N053k,HALF,"Forward-rate arithmetic is deferred to the forwards class (A03 N018b, A04 N035a)."
855,"Covers spot merchant rates, margins, cross rates, and chain rule; forward and early cancellation sums deferred",A03 N053a-N053k,HALF,"Forward-rate and early forward-cancellation numericals are deferred to later classes."
948,"TT buying when funds are already in Nostro (inward remittance, maturing FCNR B into INR, cheque on collection); Bill buying when bank pays first (export bill bought at sight, foreign cheque purchased today)",A03 N038-N047,SURE,
1072,"79.8075 (79.5075 + 0.30)",A03 N053m-N053n,SURE,
1152,"TT buying (inward) = 79.7525; TT selling (outward) = 80.2575",A03 N010d-N010e,SURE,
1168,"Rs 20,78,000 (25,000 x 83.1200)",A03 N053o-N053p,SURE,
1394,"83.4846 ((83.2500 + 0.36) x 0.9985 = 83.484585)",A03 N018b,HALF,"A03 N018b states forward premium/discount goes on spot bid/ask before margin, but defers whether premium is added/subtracted and worked forward sums to the forwards class."
1395,"83.5151 ((83.2800 + 0.11) x 1.0015 = 83.515085)",A03 N018b,HALF,"A03 N018b states forward premium/discount goes on spot ask before margin, but defers forward-premium rules and worked forward sums to the forwards class."
1396,"Apply 3-month forward premium/discount to spot ask first, then add TT selling margin (keep full unrounded figure), then add bill selling margin on top of that unrounded forward TT selling rate",A03 N018b,SURE,
1561,"Covers spot merchant-rate and cross-rate case studies, but not forward-rate or transit-interest cases",A03 N053a-N053k,HALF,"Forward-rate, cancellation, and export-bill transit interest cases are deferred to later classes."
1584,"Covers spot merchant-rate and cross-rate case studies, but not forward-rate or transit-interest cases",A03 N053a-N053k,HALF,"Forward-rate, cancellation, and export-bill transit interest cases are deferred to later classes."
1667,"Export bill bought at sight uses Bill buying (returned unpaid flips to TT selling); ECB rules and applicable rate are not taught here",A03 N030-N031,HALF,"ECB (External Commercial Borrowing) rules and applicable forex rate for ECB are not taught in A03 or A04."
1691,"Start from spot ask, add TT selling margin (multiply by 1 + % or add flat paise), round to 4 decimals, multiply by FCY amount",A03 N016-N017,SURE,
1793,"Covers 4-step spot TT/bill and cross-rate cases, but forward-rate cases are deferred",A03 N053a-N053k,HALF,"Forward-rate and cancellation case studies are deferred to later classes."
1840,"Full worked USD/INR case covering TT buying, TT selling, two-step bill selling, and unpaid export bill recovery",A03 N053a-N053k,SURE,
1956,"Spot TT/bill and cross-rate numericals are taught; forward numericals are deferred",A03 N053a-N053x,HALF,"Forward-rate numericals are deferred to later classes."
2118,"Apply buying/selling margin to USD/INR bid/ask, round to 4 decimals, multiply by USD amount",A03 N011-N018a,SURE,
2291,"Spot merchant-rate, yen, and cross-rate numericals are taught; forward and interest numericals are deferred",A03 N011-N053x,HALF,"Forward-rate and transit-interest numericals are deferred to later classes."
2320,"TT buying = bid minus margin (inward remittance); TT selling = ask plus margin (outward remittance or returned unpaid export bill)",A03 N053a-N053k,SURE,
2340,"Outward remittance uses bank's TT selling (ask) rate, so choose the bank quoting the lower rupee rate (outward wants cheaper)",A03 N035a-N035c,SURE,
18,"Opposite USD sides: multiply like with like (bid x bid, ask x ask); same USD side: divide and cross sides (small over big for bid)",A04 N015-N035,SURE,
55,"112.5000 (90 x 1.25)",A04 N016,SURE,
121,"106.2400 (1.2800 x 83.00)",A04 N216-N217,SURE,
402,"Chain rule is taught in A04 (link currency rings, right side on top / left side below); forex settlement date calculation is not taught in A03 or A04",A04 N037-N043,HALF,"Value/settlement date calculation (Cash/Tom/Spot and holiday rules) is not taught in A03 or A04."
413,"Spot merchant-rate margins (A03) and cross-rate multiply/divide via USD (A04) are both taught",A03 N011-N018a,SURE,
490,"100.8033 (1.2212 x 82.5445 = 100.8033434)",A04 N208-N209,SURE,
500,"100.8033 (1.2212 x 82.5445 = 100.8033434)",A04 N208-N209,SURE,
504,"Chain rule (produces a cross rate)",A04 N011a,SURE,
623,"Cross-rate calculation is taught in A04; forward-rate calculation is deferred to the next class",A04 N035a,HALF,"Forward bid/ask rate calculation from spot and forward points is deferred to the forwards class."
643,"Multiply GBP/USD and USD/INR (bid x bid, ask x ask), then multiply GBP amount by the 4-decimal GBP/INR rate",A04 N022-N023,SURE,
663,"Opposite USD sides multiply like with like: GBP/INR = GBP/USD x USD/INR; then multiply by GBP units",A04 N022-N023,SURE,
701,"Opposite USD sides (e.g., GBP/USD and USD/INR) multiply like with like; same USD side (e.g., USD/INR and USD/JPY) divide and cross sides (small over big for bid)",A04 N016-N027a,SURE,
796,"Opposite USD sides multiply (bid x bid, ask x ask); same USD side divides (small over big for bid); round final rate to 4 decimals",A04 N015-N035,SURE,
809,"Compute ask (or cross ask), apply selling margin, round to 4 decimals, multiply by FCY amount (divide yen by 100)",A03 N016-N027,SURE,
950,"Multiply GBP/USD x USD/INR (or link chain rings: right side on top, left side below)",A04 N022-N023,SURE,
982,"112.5000 (90 x 1.25)",A04 N016,SURE,
1082,"106.2400 (1.2800 x 83.00)",A04 N216-N217,SURE,
1167,"Bid = 105.4651 (1.2670 x 83.2400); Ask = 105.5737 (1.2680 x 83.2600)",A04 N046n-N046p,SURE,
1232,"Chain rule (method) / Cross rate (resulting exchange rate)",A04 N011a,SURE,
1283,"Derives rate indirectly via an intermediary currency, produces a cross rate, used when no direct quote exists, and works with 2 links (does not require 3+ links)",A04 N037a-N037b,SURE,
1301,"Chain rule (producing a cross rate)",A04 N011a,SURE,
1307,"100.8033 (1.2212 x 82.5445)",A04 N208-N209,SURE,
1328,"Cross buying (bid) rate = 105.2480; INR received = Rs 1,05,24,800",A04 N212-N213,SURE,
1467,"Chain rule / cross rate via a third currency (usually USD)",A04 N011a,SURE,
1589,"Opposite USD sides multiply (bid x bid, ask x ask); same USD side divides (small over big for bid)",A04 N015-N035,SURE,
1622,"Rate between two currencies fixed through a third currency (usually USD) via multiply/divide rules",A04 N011-N035,SURE,
1833,"Cross rate is the rate between two currencies fixed through a third currency when no direct quote exists; chain rule is the arithmetic method",A04 N011-N011a,SURE,
1845,"Link currency rings so each starts with the currency the last ended in; multiply right-hand numbers and divide by left-hand numbers",A04 N037-N043,SURE,
1866,"Cross rate",A04 N011,SURE,
2203,"Chain rule",A04 N011a,SURE,
2208,"Bid = 102.3552 (82.5445 x 1.2400); Ask = 102.5345 (82.6025 x 1.2413)",A04 N016-N021e,SURE,
2226,"True: indirect via intermediary, produces cross rate, used when direct quote absent; False: 'always requires more than 3 currencies / 3+ links' (2 links across 3 currencies suffice)",A04 N037a-N037b,SURE,
2284,"Opposite USD sides multiply (bid x bid, ask x ask); same USD side divides (small over big for bid)",A04 N015-N035,SURE,
```

### Five questions where the class could mislead me
1. **Q2226 (Chain rule: "3+ currencies" vs "more than 3 currencies")**: `A04 N037b` says "claiming the chain rule always requires more than three currencies or three-plus links is false, because even a two-link pound-to-dollar-to-rupee cross rate uses the chain rule." A two-link GBP–USD–INR cross rate involves *three* currencies (3+ currencies is true if "3+" means 3 or more, whereas "more than 3" is false), so the phrasing could mislead a student reading an exam statement that says "involves 3 or more currencies."
2. **Q1394 & Q1395 (Forward TT buying/selling with premium)**: `A03 N018b` says "The forward premium or discount goes onto the spot bid or ask first, and the margin comes after" without explicitly stating that a forward premium is *added* to both bid and ask in a direct quote. A student relying solely on A03 could be unsure whether to add or subtract the premium on the buying side.
3. **Q107 & Q1396 (Bill selling built on unrounded TT selling vs rounded TT selling)**: `A03 N017a-N018` stresses keeping the unrounded TT selling rate when multiplying by the bill margin (`round to show, keep full to build`), whereas `A04 N046p-N046r` rounds the intermediate cross rate to 4 decimals (`105.4651`) *before* applying the `0.10%` TT buying margin. That difference in intermediate rounding between A03 and A04 could mislead a student in a no-options typed box.
4. **Q701 (Multiply vs divide phrasing: "same-side direct quotes")**: The recalled question describes "multiply for same-side direct quotes; divide for direct and indirect quotes", whereas `A04 N016` and `N025` teach the exact opposite phrasing based on where USD sits ("opposite sides multiply; same side divides"). A student could misread "same side" if they mix up quote type (direct/indirect) with USD position (left/right).
5. **Q2340 (Two-bank quote comparison without explicit margin)**: `A03 N035b` teaches "outward wants cheaper, inward wants richer" using TT selling vs TT buying, and `A03 N053u-N053v` applies it to two-way quotes with no extra margin. If an exam question gives two banks with *different* margins on top of different interbank quotes, a student comparing only the raw ask rates would pick the wrong bank.

### Three topics where I would lose most marks
1. **Forward-rate arithmetic and forward premiums/discounts (Q1394, Q1395, Q623, Q414, Q695, Q855)**: A03 (`N018b`) and A04 (`N035a`) both defer forward-rate computation to the forwards class, leaving forward TT/bill/cross numericals incomplete here.
2. **Export-bill transit interest and ECB forex rules (Q1667, Q94, Q414)**: `A03 N031` defers export-bill transit interest to a later class, and ECB is completely untaught in A03–A04.
3. **Value/settlement dates mixed into cross-rate questions (Q402)**: Settlement-date counting (Cash/Tom/Spot and holiday shifts) is not covered in A03 or A04.
