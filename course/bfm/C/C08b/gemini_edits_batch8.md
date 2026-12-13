repo: CAIIB id: C08b clarity_before: 7 flow_before: 7 clarity_after: 9 flow_after: 9 exam_prep: 9 keep_watching: 9 stops_left: 0 verdict: PASS

## What the student lost

1. **N027–N028** — *"Now the discount factor: one plus seven point three per cent for ninety-one days. Divide the first answer by that factor."* — **STOPS**: In audio-only mode, `"seven point three per cent for ninety-one days"` omits the exact calculator formula (`times ninety-one divided by three sixty-five`) and the intermediate factor (`1.0182`), leaving a first-timer unsure what to punch in before dividing.
2. **N038a** — *"except Modified MIFOR swaps: hedging only, for everyone."* — **STOPS**: `Modified MIFOR` (the Mumbai Interbank Forward Outright Rate, a dollar-rupee implied rupee benchmark) is used here and tested at N086–N087 without ever being explained.
3. **N076–N077** — *"So she buys one million, eleven thousand and ninety-six dollars forward, at eighty-five point four five."* -> *"Take away the eight crore fifty lakh she raised: the rupee cost is about thirteen lakh, ninety-eight thousand."* — **STOPS**: The 5-second pause at N076 has no instruction telling the student to multiply by `85.45`, and N077 skips the intermediate outflow (`about eight crore sixty-three lakh, ninety-eight thousand rupees`) before subtracting `eight crore fifty lakh`.
4. **N031** — *"Overnight MY-bor or S-O-R-R."* — **POLISH**: Expanding `MIBOR` (Mumbai Interbank Offered Rate) and briefly glossing `SORR` right here avoids waiting until N034.
5. **N053** — *"shorting an I-R-F"* — **POLISH**: Quick expansion (`Interest Rate Future, or I-R-F`) keeps the line self-contained.
6. **N090** — *"Pull our four map nodes back from memory on a blank screen. Name them before they appear."* — **POLISH**: Visual cue (`"on a blank screen... before they appear"`) for an audio-only listener.

```
N027 | Three lakh, ninety-eight thousand, nine hundred four rupees. Now find the discount factor: one plus seven point three per cent, times ninety-one, divided by three sixty-five, which gives about one point zero one eight two.
N031 | An Overnight Indexed Swap, or O-I-S, swaps a fixed rate against a daily compounded overnight benchmark: Overnight MY-bor, the Mumbai Interbank Offered Rate, or S-O-R-R, FBIL's secured overnight rate.
N038a | Non-retail firms face no purpose limit, except Modified MIFOR swaps — based on the dollar-rupee forward-implied benchmark — which are hedging only, for everyone.
N053 | Why a bond book? Rising yields cut bond prices; paying fixed, or shorting an Interest Rate Future, I-R-F, offsets that loss.
N076 | So she buys one million, eleven thousand and ninety-six dollars forward, at eighty-five point four five. Multiply that on your calculator to find her rupee outflow. [hold 5s]
N077 | That outflow is about eight crore sixty-three lakh, ninety-eight thousand rupees. Take away the eight crore fifty lakh she raised: the rupee cost is about thirteen lakh, ninety-eight thousand.
N090 | Before we close, pause four seconds and recall all four parts of today's swaps map from memory. [hold 4s]
```

## Facts to check

none

## Numbers checked

- **N002–N003 (Homework MTM)**: Short 20 lots (`$20,000`) at `84.80`, settles `84.95` → debit `0.15 * 20,000 = ₹3,000` — **right**.
- **N017–N021 (IRS Sum 1)**: `50 crore * (7.10% - 6.40%) * 182 / 365 = 50,00,00,000 * 0.007 * 182 / 365 = ₹17,45,205.48` (Bank B pays Bank A) — **right**.
- **N022–N023 (IRS Sum 2)**: `40 crore * (6.60% - 6.10%) * 182 / 365 = 40,00,00,000 * 0.005 * 182 / 365 = ₹9,97,260.27` (Bank A pays Bank B) — **right**.
- **N025–N029 (FRA Sum)**: Raw `20,00,00,000 * (7.30% - 6.50%) * 91 / 365 = ₹3,98,904.11`; discount factor `1 + 0.073 * 91 / 365 = 1.0182`; discounted `3,98,904.11 / 1.0182 = ₹3,91,773.83` (seller to buyer) — **right**.
- **N073–N079a (FX Swap Funding)**: `$1,000,000 * 85 = ₹8,50,00,000` raised; USD interest `$1,000,000 * 4.50% * 90 / 365 = $11,095.89` → `$1,011,096`; outflow `1,011,095.89 * 85.45 = ₹8,63,98,143.84`; rupee cost `₹13,98,143.84` (`≈ ₹13.98 lakh`); annualised `(13,98,143.84 / 8,50,00,000) * (365 / 90) * 100 = 6.67%`; quick check `4.50% + ((0.45/85)*(365/90)*100 = 2.15%) = 6.65%` — **right**.
