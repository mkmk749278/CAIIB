repo: CAIIB id: C09 clarity_before: 7 flow_before: 7 clarity_after: 9 flow_after: 9 exam_prep: 9 keep_watching: 9 stops_left: 0 verdict: PASS

## What the student lost

1. **N077** — *"Sum three, faded: a put on one hundred shares, strike five hundred, premium eighteen, expiry spot four sixty-five."* — **STOPS**: `"faded"` is instructional-design jargon, not everyday Indian bank-branch English, and the line never states what to solve (`Find the buyer's net profit`) before the 8-second pause.
2. **N110–N111** — *"Blank map on screen. Five seconds: name our four branches before they appear."* -> *"You can now read calls and puts..."* — **STOPS**: Visual-only cue (`"Blank map on screen... before they appear"`) with no spoken list of the four branches after the pause.
3. **N037 / N040** — *"buy at K"* / *"sell at K"* — **POLISH**: Saying `"strike price K"` ensures the letter `K` is never heard as an unexplained symbol.
4. **N065** — *"Picture four hockey-stick lines: Long Call, Long Put, Short Call, and Short Put."* — **POLISH**: Adding a quick bridge (`Long means buyer, Short means seller`) connects cleanly to earlier buyer/seller wording.
5. **N100–N101** — *"interest rate caps and floors"* and *"barriers or digitals"* — **POLISH**: Brief 4-word glosses help a branch officer who has not worked on a derivatives desk.

```
N037 | Start with a call, the right to buy at strike price K. When is a call immediately valuable?
N040 | Flip it. A put is the right to sell at strike price K. Selling at five hundred when market is four eighty wins.
N065 | Picture four hockey-stick payoff lines — Long means buyer, Short means seller: Long Call, Long Put, Short Call, and Short Put.
N077 | Sum three, guided: a put on one hundred shares, strike five hundred, premium eighteen, expiry spot four sixty-five. Find the buyer's net profit. [hold 8s]
N100 | Plain-vanilla European calls and puts, and interest rate caps and floors — options that cap or floor a floating rate — are generic. Retail users may only buy options.
N101 | Anything else, like barrier or digital options that trigger on a set price level, is structured: only for non-retail users, after enhanced due diligence.
N110 | Before we close, pause five seconds and recall today's four branches from memory. [hold 5s]
N110 + | One: calls, puts, and European style. Two: moneyness and premium split. Three: payoffs and profit. Four: hedging strategies and RBI's vanilla-versus-structured rule.
```

## Facts to check

none

## Numbers checked

- **N003–N004 (Homework FRA)**: Raw `10 crore * (6.20% - 5.80%) * 92 / 365 = ₹1,00,821.92`; discounted `1,00,821.92 / (1 + 0.058 * 92 / 365) = ₹99,369.22` (buyer pays seller) — **right**.
- **N047–N048 (Sum 1 Call Premium)**: Intrinsic `525 - 510 = ₹15`; time value `22 - 15 = ₹7` — **right**.
- **N054–N055 (Moneyness quiz)**: Put `500 - 480 = ₹20` intrinsic value — **right**.
- **N070–N076 (Sum 2 Importer USD Call)**: 10 lots = `$10,000`; unit payoff `85.20 - 84.00 = ₹1.20`; net profit `1.20 - 0.60 = ₹0.60`; total `0.60 * 10,000 = ₹6,000` (gross `₹12,000` minus `₹6,000` premium) — **right**.
- **N077–N078 (Sum 3 Put)**: `(500 - 465 - 18) * 100 = 17 * 100 = ₹1,700` — **right**.
- **N079–N080 (Sum 4 Call lapses)**: Spot `505 < 520` → payoff `0`, net loss `14 * 100 = ₹1,400` — **right**.
- **N082–N083 (Quiz)**: Put breakeven `90 - 4 = 86` — **right**.
- **N094–N098a (Sum 5 Covered Call)**: Scenario A (540): stock `+₹4,000`, short call `(15 - 20) * 100 = -₹500`, net `+₹3,500`; Scenario B (490): stock `-₹1,000`, call lapses `+₹1,500`, net `+₹500`, breakeven `500 - 15 = 485` — **right**.
- **N107–N109 (Mixed check)**: Put strike `85`, spot `84`, premium `1` → payoff `1`, net profit `1 - 1 = 0` — **right**.
