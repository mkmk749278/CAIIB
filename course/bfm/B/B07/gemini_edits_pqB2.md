repo: CAIIB id: B07 rows: 11 covered_before: 9 partly_before: 2 missing_before: 0 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. COVERED (N026, N028, N035, N064): RBI-prescribed Standardised Duration Approach for market-risk capital.
2. COVERED (N026, N028, N035, N064): RBI-adopted Standardised Duration Approach for market-risk capital adequacy.
3. COVERED (N063, N070): Vertical disallowance defined under four components of general market risk.
4. PARTLY (N062, N065): Weighted-position formula given, missing negative sign in price-sensitivity formula.
5. COVERED (N063, N070): Vertical disallowance described as small proportion of matched time-band positions.
6. COVERED (N026, N028, N035, N064): RBI-prescribed Standardised Duration Approach for market-risk capital charge.
7. COVERED (N026, N028, N035, N064): RBI-adopted Standardised Duration Approach for market-risk capital adequacy.
8. COVERED (N026, N028, N035, N064): Standardised Duration Method/Approach adopted in India for market risk.
9. COVERED (N026, N028, N035, N064): RBI Standardised Duration Approach for market-risk capital adequacy calculation.
10. PARTLY (N079–N088): Covers cross-zone horizontal disallowance, lacks full case with within-zone disallowance.
11. COVERED (N026, N028, N035, N064): RBI-recommended Standardised Duration Approach for market-risk capital adequacy.

```
N026 + | Which approach RBI prescribes for market-risk capital has come up repeatedly in past exams, including December 2023.
N026 + | The exam often calls this the Standardised Duration Approach rather than Method, and plants Standardised Maturity Method or Internal Models Approach as distractors. [FACT?]
N026 + | Watch the date trap too: on 31 December 2026 India still uses the Standardised Duration Approach, not the Simplified Standardised Approach taking effect from 1 April 2027.
N065 + | Notice the textbook price-sensitivity formula behind this step: percentage price sensitivity equals minus Modified Duration times assumed change in yield. [FACT?]
N065 + | The minus sign is there because bond prices move opposite to yields — when yields rise, bond price falls.
N065 + | Take a quick example: a bond with Modified Duration 3.0 and an assumed yield rise of 0.70 per cent has price sensitivity of minus 2.10 per cent; on a 100 crore bond, that is a 2.10 crore weighted position.
N065 + | Examiners check whether you spot that minus sign in the formula, and often plant positive-sign or face-value distractors.
N070 + | The definition of vertical disallowance as a small proportion of matched positions in each time band has come up in past exams, including December 2024. [FACT?]
N070 + | Expect examiners to ask for that exact phrasing under the four components of general market risk, while trying to bait you with the ten per cent Maturity Method rate or horizontal disallowance.
N081 + | Horizontal disallowance calculations under the duration ladder have come up in past exams as full case studies, including June 2023.
N081 + | In multi-step cases, examiners hand you band-level figures so you must clear vertical and within-zone disallowances first before offsetting across zones, and may omit options in typed-answer numericals.
N088 + | Now work a full treasury branch case from band level to final charge, deriving every intermediate figure yourself.
N088 + | South Bank's treasury desk holds INR bonds across three zones: in Zone one Band one, where assumed yield change is 1.00 per cent, it has a 1,000 crore long bond and a 400 crore short Central Government bond, both with Modified Duration 0.50; in Zone one Band two, its net weighted position is minus 1.00 crore; Zone two's net position is minus 5.00 crore; Zone three's net position is plus 4.00 crore.
N088 + | Step one: compute Band one's weighted long, weighted short, vertical disallowance at 5 per cent, and net position carried forward. [hold 8s]
N088 + | Press 1000 times 0.50 times 1 per cent equals plus 5.00 crore long, and 400 times 0.50 times 1 per cent equals minus 2.00 crore short; the matched 2.00 crore times 5 per cent equals 0.10 crore vertical disallowance, and 5.00 minus 2.00 leaves plus 3.00 crore in Band one.
N088 + | Step two: now clear within-Zone one horizontal disallowance between Band one's plus 3.00 crore and Band two's minus 1.00 crore at 40 per cent, and find Zone one's net position. [hold 6s]
N088 + | Matched within Zone one is 1.00 crore; press 1 times 40 per cent equals 0.40 crore within-zone disallowance, and 3.00 minus 1.00 leaves plus 2.00 crore for Zone one.
N088 + | Step three: offset adjacent Zones one and two, then offset whatever remains in Zone two against Zone three, both at 40 per cent, and find the remaining net open position. [hold 8s]
N088 + | Zones one and two match 2.00 crore — press 2 times 40 per cent equals 0.80 crore, clearing Zone one and leaving minus 3.00 crore in Zone two; Zones two and three match 3.00 crore — press 3 times 40 per cent equals 1.20 crore, clearing Zone two and leaving plus 1.00 crore in Zone three.
N088 + | Step four: add the net open position, vertical disallowance, and all three horizontal disallowances to get the total general market risk capital charge. [hold 6s]
N088 + | Horizontal disallowance totals 0.40 plus 0.80 plus 1.20 equals 2.40 crore; add 1.00 crore net open position plus 0.10 crore vertical disallowance plus 2.40 crore horizontal disallowance equals 3.50 crore total charge.
N088 + | Classic exam trap on this case: jumping straight to cross-zone offsets without charging within-zone disallowance, or forgetting to add the final 1.00 crore net open position.
N102 + | Examiners routinely plant both the 12.5 multiplier answer and the outdated 100 over 9 answer side by side, or ask for Market Risk RWA as a no-options numerical where you must remember 12.5 without a hint.
N112 + | Past-exam round, seven questions across today's exam patterns. One: as at 31 December 2026, which Pillar one approach does RBI prescribe for market-risk capital adequacy in Indian commercial banks — Standardised Maturity Method, Standardised Duration Approach, Internal Models Approach, or Simplified Standardised Approach? [hold 5s]
N112 + | Standardised Duration Approach, also called Standardised Duration Method, because IMA is not permitted for Pillar one in India and Simplified Standardised Approach starts on 1 April 2027.
N112 + | Two, an EXCEPT question: all of the following attract market-risk capital in an Indian bank EXCEPT which one — Held for Trading corporate bonds, banking-book foreign exchange open positions, trading-book equities, or Held to Maturity government bonds? [hold 6s]
N112 + | Held to Maturity government bonds, because interest-rate instruments attract market-risk capital only in the trading book, whereas foreign exchange attracts it across the entire bank.
N112 + | Three, check statements one, two, and three on specific risk: statement one, Central and State Government securities carry zero specific risk; statement two, two bonds of the same company with different maturities can offset each other; statement three, interest-rate swaps carry no specific-risk charge. Which statements are correct? [hold 7s]
N112 + | Statements one and three only, because specific-risk offsetting is permitted strictly within the identical issue, not across different maturities of the same issuer.
N112 + | Four: under the four components of general market risk capital charge, what does vertical disallowance represent, and what percentage applies in India? [hold 5s]
N112 + | A small proportion — 5 per cent — of matched long and short positions within each time band, charged to cover basis risk before any horizontal offsetting.
N112 + | Five: under the Standardised Duration Method, a trading-book bond has Modified Duration of 4.0 and an assumed yield increase of 0.75 per cent. Using the price-sensitivity formula, what is the percentage price change, and why does the formula carry a minus sign? [hold 6s]
N112 + | Minus 3.00 per cent — press 4 times 0.75 per cent equals 3.00 per cent with a minus sign, because bond prices fall when market yields rise.
N112 + | Six, a no-options numerical: after vertical offsetting, a bank has net zone positions of plus 15 crore in Zone one, zero in Zone two, and minus 9 crore in Zone three. Type the total general market risk capital charge in crore, ignoring vertical disallowance. [hold 8s]
N112 + | 15 crore: Zones one and three match 9 crore at 100 per cent horizontal disallowance, giving 9 crore, plus the remaining 6 crore net open position equals 15 crore.
N112 + | Seven, a short treasury case without options: a bank's interest-rate market-risk charge is 12 crore, gross trading-book equities are 20 crore, actual FX net open position is 45 crore, and the approved FX limit is 35 crore. Compute the total Market Risk RWA in crore. [hold 10s]
N112 + | 251.25 crore: equity charge is 20 times 20.25 per cent equals 4.05 crore, FX takes the higher actual 45 times 9 per cent equals 4.05 crore, total charge is 12 plus 4.05 plus 4.05 equals 20.10 crore, and 20.10 times 12.5 equals 251.25 crore.
```

## Facts to add

- `B07_facts.md` is currently empty (`no fact sheet found`). Add the following verified RBI / Basel III facts to `B07_facts.md`:
  1. RBI's prescribed Pillar 1 market-risk approach for commercial banks in India (as at 31 December 2026) is referred to interchangeably as the Standardised Duration Method or Standardised Duration Approach (N026 edit).
  2. Under the Standardised Duration Method, the percentage price-sensitivity formula for bonds is `Price sensitivity = -Modified Duration x Assumed change in yield`, carrying a negative sign to reflect the inverse price-yield relationship (N065 edit).
  3. Under the four components of General Market Risk capital charge, Vertical Disallowance is defined as a small proportion (5% in India under the Duration Method) of matched long and short positions in each time band to capture basis risk (N070 edit).

## Facts to check

- `B07_recalls.csv` Row 4 claimed answer states `Modified duration x Assumed change in yield (with negative sign)` as the formula for "capital charge". Technically, `-Modified Duration x Assumed change in yield` computes percentage price sensitivity (duration weight), which is multiplied by Market Value to obtain each band's weighted position before summing net open position and disallowances into the general market-risk capital charge.
- `B07_lines.txt` N051 lists India's 9%-scaled legacy investment-grade specific-risk bands as `0.28%`, `1.14%`, and `1.80%`. Note that `1.00% x (9/8) = 1.125%` (commonly published as `1.12%` or `1.13%` in RBI's Basel III Master Circular); verify whether `1.14%` is an intentional textbook figure or a typo.

## Numbers checked

- **N065 example (price sensitivity & weighted position)**:
  - Pass 1: Modified Duration `3.0` × assumed yield rise `0.70%` = `2.10%` → `-2.10%`; on `100 crore`: `100 × 2.10% = 2.10 crore`.
  - Pass 2: `3 × 0.007 = 0.021` (`-2.10%`); `100 × 0.021 = 2.10 crore`. Verified.
- **N088 branch case study (West Bank duration ladder)**:
  - Pass 1: Band 1 long = `1000 × 0.50 × 1% = +5.00 crore`; Band 1 short = `400 × 0.50 × 1% = -2.00 crore`; vertical matched = `2.00 crore`; vertical disallowance = `2.00 × 5% = 0.10 crore`; Band 1 net = `+5.00 - 2.00 = +3.00 crore`. Within-Zone 1 (`+3.00` vs `-1.00`): matched = `1.00 crore`; disallowance = `1.00 × 40% = 0.40 crore`; Zone 1 net = `+2.00 crore`. Adjacent Zones 1 & 2 (`+2.00` vs `-5.00`): matched = `2.00 crore`; disallowance = `2.00 × 40% = 0.80 crore`; Zone 2 remaining = `-3.00 crore`. Adjacent Zones 2 & 3 (`-3.00` vs `+4.00`): matched = `3.00 crore`; disallowance = `3.00 × 40% = 1.20 crore`; Zone 3 remaining = `+1.00 crore` (NOP). Total horizontal = `0.40 + 0.80 + 1.20 = 2.40 crore`. Total General Market Risk charge = `1.00 + 0.10 + 2.40 = 3.50 crore`.
  - Pass 2: Raw net across all positions = `(+5.00 - 2.00) - 1.00 - 5.00 + 4.00 = +1.00 crore` (NOP confirmed). Disallowances = `0.10 + 0.40 + 0.80 + 1.20 = 2.50 crore`. Total = `1.00 + 2.50 = 3.50 crore`. Verified.
- **N112 Past-exam round Q5**:
  - Pass 1: `4.0 × 0.75% = 3.00%` → `-3.00%`.
  - Pass 2: `4 × 0.0075 = 0.03 = 3.00%` → `-3.00%`. Verified.
- **N112 Past-exam round Q6**:
  - Pass 1: Zone 1 `+15`, Zone 2 `0`, Zone 3 `-9`; far-zone match = `9 crore`; disallowance = `9 × 100% = 9 crore`; remaining NOP = `15 - 9 = 6 crore`; total = `9 + 6 = 15 crore`.
  - Pass 2: `min(15, 9) × 1.00 + |15 - 9| = 9 + 6 = 15 crore`. Verified.
- **N112 Past-exam round Q7**:
  - Pass 1: IRR = `12.00 crore`; Equity = `20 × 20.25% = 4.05 crore`; FX = `max(45, 35) × 9% = 45 × 9% = 4.05 crore`; Total charge = `12.00 + 4.05 + 4.05 = 20.10 crore`; RWA = `20.10 × 12.5 = 251.25 crore`.
  - Pass 2: `20 × 0.2025 = 4.05`; `45 × 0.09 = 4.05`; `12 + 8.10 = 20.10`; `20.10 / 0.08 = 251.25 crore`. Verified.
