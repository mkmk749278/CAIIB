Listener: Gemini 2 · Model: not known

```csv
no,answer,class and line,how sure,what was missing
116,"Rebooking after cancellation is barred since 10 Oct 2026 (only rollover on maturity is allowed); using 1M rollover selling arithmetic: (85.23 + 0.17) x 1.0020 = 85.5708",A06 N042c,SURE,
374,"Forward = Spot x (1 + r_INR x months/12) / (1 + r_FCY x months/12), or Spot +/- tenor forward points",A05 N029d,SURE,
521,"68.4871 ((68.14 + 0.45) x 0.9985 = 68.487115; or 68.4875 if rounded to nearest 0.0025)",A05 N057b,HALF,"The recalled question stem is truncated before '000', though the figures match the buying-rate formula and quarter-paisa rounding example in A05 N057b."
1075,"Rs 0.10 per USD (85.40 - 85.30)",A06 N015-N015a,SURE,
1166,"Rs 16,74,50,000 (20,00,000 x 83.7250)",A05 N044a,SURE,
1180,"87.55 (85.85 x 1.03 / 1.01)",A05 N029d,SURE,
1181,"22.8577 or 22.86 (22.90 x 1.014375 / 1.01625)",A05 N031i,SURE,
1182,"Rs 3.36 (85.85 x 1.0625 / 1.0225 = 89.2084; 89.2084 - 85.85 = 3.3584)",A05 N031j,SURE,
1184,"Because SAR pays a higher interest rate (6.50%) than INR (5.75%), putting SAR at a forward discount under Interest Rate Parity",A05 N031i,SURE,
1279,"Bid = 83.2528; Ask = 83.3332 (0.0028 and 0.0032 added to 4-decimal spot)",A05 N023a,SURE,
1332,"85.0433 or 85.04 (83.40 x 1.035 / 1.015)",A05 N029c-N029d,SURE,
1335,"2.98% ((90.67 - 90.00) / 90.00 x 4 x 100 = 2.9778%)",A05 N059q-N059r,SURE,
1426,"Forward = Spot + Forward Premium (or Spot - Forward Discount); via IRP: Spot x (1 + r_domestic x t) / (1 + r_foreign x t)",A05 N029c,SURE,
1476,"Spot rate plus forward premium (ascending points) or spot rate minus forward discount (descending points)",A05 N021-N023,SURE,
1638,"82.90 (82.50 + 0.45 - 0.05; ignore Cash/Spot)",A05 N059s-N059t,SURE,
1663,"3M export = 82.90 (82.50 + 0.45 - 0.05); 1M export = 82.69 (82.50 + 0.24 - 0.05); 6M import = 83.58 (82.52 + 1.01 + 0.05)",A05 N025b,SURE,
1713,"Scale annual interest rates by months/12 in IRP or add/subtract tenor forward points to spot",A05 N029-N031j,SURE,
1869,"Not taught in A05 or A06",—,NOT TAUGHT,"Describe SWIFT services (messaging for payments, trade finance/LC, and forex)."
1977,"Forward = Spot + Forward Premium (or Spot - Forward Discount)",A06 N030a,SURE,
2159,"Add ascending forward points (premium) to spot bid and ask",A05 N021-N025a,SURE,
2317,"75.2104 or 75.21 (73.75 x 1.03 / 1.01)",A05 N029c-N029d,SURE,
2318,"19.2844 or 19.28 (19.32 x 1.014375 / 1.01625)",A05 N031i,SURE,
112,"85.23 (spot selling/ask rate, because bank undoes its purchase contract by selling at TT selling)",A06 N009-N009b,SURE,
113,"85.4005 (85.23 x 1.0020 = 85.40046; or 85.40 to 2 decimals)",A06 N013,SURE,
114,"Rs 0.10 per USD (85.40 - 85.30)",A06 N015-N015a,SURE,
115,"Rs 20,000 (2,00,000 x 0.10)",A06 N015-N015b,SURE,
174,"Opposite TT rate at today's rate for the same date: purchase contract cancelled at TT selling; sale contract cancelled at TT buying (spot TT on maturity, forward TT before maturity)",A06 N008-N011,SURE,
605,"In a forex swap, the spot deal today is the first leg (near leg) and the opposite forward deal on original maturity is the second leg (far leg or forward leg)",A06 N027a-N027b,SURE,
879,"Opposite TT rate: TT selling for bank's purchase contract (exporter's forward sale); TT buying for bank's sale contract (importer's forward purchase); forward TT before maturity",A06 N008-N011,SURE,
1073,"85.23 (spot selling/ask rate)",A06 N009-N009b,SURE,
1074,"85.4005 (85.23 x 1.0020 = 85.40046; or 85.40 to 2 decimals)",A06 N013,SURE,
1076,"Rs 20,000 (2,00,000 x 0.10)",A06 N015-N015b,SURE,
1077,"Rebooking after cancellation is barred since 10 Oct 2026 (rollover on maturity only); using the 1M rollover selling formula: (85.23 + 0.17) x 1.0020 = 85.5708",A06 N042c,SURE,
1183,"Rs 87,55,000 (1,00,000 x 87.55)",A06 N009c,SURE,
1240,"Forward = Spot + Forward Premium (or Spot - Forward Discount)",A06 N030a,SURE,
1402,"Current replacement exposure plus potential future exposure",A06 N047c,SURE,
1404,"Bank prices the date best for the bank: start of option period when buying at premium or selling at discount; end of option period when selling at premium or buying at discount",A06 N002a,SURE,
1619,"Covers maturity settlement, opposite TT cancellation, per-USD and total gain/loss, early delivery swap/outlay interest, rollover, and automatic cancellation",A06 N058b-N058n,SURE,
1761,"Opposite TT rate (TT selling for bank's purchase contract; TT buying for bank's sale contract)",A06 N008-N011,SURE,
2220,"Covers maturity settlement, opposite TT cancellation, gain/loss, early delivery swap/outlay interest, rollover, and 3-working-day automatic cancellation",A06 N058b-N058n,SURE,
```

### Five questions where the class could mislead me
1. **Q116 & Q1077 (Rebooking vs Rollover after 10 Oct 2026)**: `A06 N043-N045a` explains that RBI barred rebooking a cancelled rupee forward contract from 10 October 2026, while keeping the exact same rollover pricing formula. If an exam question still uses the older "rebooking" wording to test the numerical rate (`85.5708`), a student might hesitate between computing the rate vs marking it "not permitted."
2. **Q112, Q113, Q1073 & Q1074 (Exporter's "forward sale" = Bank's "purchase contract")**: `A06 N009` and `N009b` highlight the perspective flip, while `A06 N013` and `N017` work both directions. Mixing up "exporter's sale" with "bank's sale" flips the cancellation rate from TT selling (`85.23`) to TT buying (`85.17`).
3. **Q113 & Q1074 (2-decimal vs 4-decimal rounding in cancellation cases)**: `A06 N013a` insists on rounding the cancellation rate to 4 decimals (`85.4005`), whereas the recalled follow-up questions (`Q114`, `Q1075`) use the 2-decimal rounded `85.40` to get `Rs 0.10/USD`. A student keying `0.1005` instead of `0.10` in a 2-decimal case could lose the mark if the question didn't state rounding.
4. **Q1279 (Raw forward points `28/32` on 4-decimal spot vs 2-decimal spot)**: `A05 N023a` explains that `28/32` means `0.0028/0.0032` on a 4-decimal spot quote, whereas `45/50` in `A05 N059s` means `0.45/0.50` on a 2-decimal spot quote. Misreading the decimal place shifts the forward rate by `0.28` rupees.
5. **Q1182 (Approximate vs exact 12-month IRP premium)**: `A05 N031j` computes the exact IRP premium (`85.85 x 1.0625 / 1.0225 - 85.85 = 3.3584 -> Rs 3.36`), whereas a student using the approximate interest-differential shortcut (`85.85 x 4% = Rs 3.434`) gets a different figure.

### Three topics where I would lose most marks
1. **SWIFT services (Q1869)**: Completely absent from A05 and A06.
2. **Rounding conventions in multi-step forward cancellation cases (Q113, Q114, Q521)**: Switching between 4-decimal rates, 2-decimal rates, and nearest quarter-paisa (`0.0025` in `A05 N057b`) can cause 1-digit errors in no-options typed boxes.
3. **Rule-change wording traps on cancellation & rebooking (Q116, Q1077)**: Navigating the 10 October 2026 RBI ban on rebooking (`A06 N043-N045a`) when exam questions still test legacy "rebooking rate" numericals.
