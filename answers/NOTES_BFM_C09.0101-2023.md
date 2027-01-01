{"id": "C09", "title": "Options: calls, puts, payoffs & hedging", "line": "Split option premiums, compute payoffs and profits, and pick hedging strategies.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Options: right vs obligation", "arms": [
      ["Basics & style", ["Buyer holds right; seller holds obligation", "Call = buy; Put = sell at strike", "Indian exchange & OTC vanilla = European"]],
      ["Moneyness & premium", ["Moneyness compares spot and strike only", "Premium = Intrinsic Value + Time Value", "Higher volatility lifts both calls & puts"]],
      ["Payoffs & profit", ["Buyer net profit = Payoff − Premium", "Naked short call has unlimited loss", "Check per-unit vs total premium"]],
      ["Hedging & RBI rules", ["Protective put floors loss; covered call caps gain", "Retail may only buy (zero-cost collar exception)", "Structured = non-retail; leveraged = barred"]]]}}]},
  {"t": "Call, put and European style", "at": 85, "b": [
    {"p": "Forwards and futures bind both sides. An **option** gives the buyer a **right** (no obligation) for an upfront **premium**, while the seller (writer) accepts the binding **obligation**."},
    {"sides": [["Right to buy at strike", "Call option", "Buy a call when you expect prices to rise. Max buyer loss = premium."], ["Right to sell at strike", "Put option", "Buy a put when you expect prices to fall. Max seller gain = premium."]]},
    {"p": "**European** options exercise only on expiry day; **American** options on any day up to expiry. India’s exchange currency/equity options and RBI plain-vanilla OTC options are **European** (7 currency pairs; lots of 1,000 USD/EUR/GBP or 1,00,000 JPY; rupee settlement)."}]},
  {"t": "Moneyness: spot vs strike only", "at": 234, "b": [
    {"head": ["Status", "Call (right to buy)", "Put (right to sell)"], "row": [
      ["In-the-Money (ITM)", "Spot > Strike", "Spot < Strike"],
      ["At-the-Money (ATM)", "Spot = Strike", "Spot = Strike"],
      ["Out-of-the-Money (OTM)", "Spot < Strike", "Spot > Strike"]]},
    {"trap": "Premium is a distractor for moneyness: compare **only** spot and strike. Also, ITM is not breakeven (a call breaks even at strike + premium)."}]},
  {"t": "Intrinsic value & time value", "at": 324, "b": [
    {"p": "**Premium = Intrinsic Value + Time Value**. Intrinsic value is `Spot − Strike` (call) or `Strike − Spot` (put), never below zero. Every ATM and OTM option has **zero** intrinsic value. Time value is highest at ATM and drops to **zero** on expiry day."},
    {"calc": {"t": "Call: Spot ₹525, Strike ₹510, Premium ₹22", "keys": ["525", "−", "510", "="], "a": "₹15 intrinsic", "note": "Time value = 22 − 15 = ₹7. Reverse: ITM call K = Spot − IV; ITM put K = Spot + IV."}}]},
  {"t": "Five drivers, Greeks & parity", "at": 400, "b": [
    {"p": "Five drivers: spot, strike, time, **volatility**, interest rates. More time and higher volatility lift **both** calls and puts (unlike forward premiums, which use interest gaps alone). Five Greeks: **Delta** (price; call 0 to 1, put −1 to 0; delta 0.6 × ₹5 = ₹3), **Gamma** (delta speed), **Theta** (time decay), **Vega** (volatility), **Rho** (rates)."},
    {"calc": {"t": "Put-call parity: Call ₹7, K ₹105 (1 yr, 5%), Spot ₹102", "keys": ["105", "÷", "1.05", "+", "7", "−", "102", "="], "a": "₹5 Put", "note": "Formula: Call + PV(Strike) = Put + Spot."}}]},
  {"t": "Payoff vs net profit (4 sides)", "at": 603, "b": [
    {"p": "At expiry, time value is zero so payoff = intrinsic value. Buyer net profit = `Payoff − Premium`; seller net profit = `Premium − Payoff`."},
    {"head": ["Position", "Breakeven", "Max profit / Max loss"], "row": [
      ["Long Call", "Strike + Premium", "Unlimited / Premium"],
      ["Long Put", "Strike − Premium", "Strike − Premium / Premium"],
      ["Short Call", "Strike + Premium", "Premium / Unlimited"],
      ["Short Put", "Strike − Premium", "Premium / Strike − Premium"]]},
    {"trap": "Stopping at gross payoff without subtracting premium is the commonest error. Always check if premium is per unit or total."}]},
  {"t": "Worked option profit sums", "at": 700, "b": [
    {"p": "Importer buys 10 lots (USD 10,000) USD-INR call: strike ₹84, premium ₹0.60/USD, expiry FBIL rate ₹85.20. (An exporter buys a dollar put.)"},
    {"calc": {"t": "Importer’s net profit", "keys": ["85.20", "−", "84", "−", "0.60", "=", "×", "10000", "="], "a": "₹6,000", "note": "Seller loses ₹6,000. Gross payoff was ₹12,000."}},
    {"p": "Share examples: 100-share put (K ₹500, P ₹18, spot ₹465) nets `(35 − 18) × 100 = **₹1,700**`. 100-share call (K ₹520, P ₹14, spot ₹505) lapses: net loss **₹1,400**."}]},
  {"t": "Protective put & covered call", "at": 866, "b": [
    {"sides": [["Hold asset + buy put", "Protective put", "Sets a safety floor on loss while keeping upside open."], ["Hold asset + sell call", "Covered call", "Earns premium to cushion small drops, but caps upside at strike."]]},
    {"p": "Mr. Iqbal buys 100 shares at ₹500 and sells 100 calls at K ₹520, P ₹15. At ₹540: stock +₹4,000, call −₹500 = **+₹3,500** (capped). At ₹490: stock −₹1,000, call lapses (+₹1,500) = **+₹500** (breakeven ₹485)."}]},
  {"t": "RBI rules: vanilla vs structured", "at": 967, "b": [
    {"head": ["Category", "RBI rule"], "row": [
      ["Plain-vanilla (generic)", "European calls/puts, interest rate caps & floors"],
      ["Retail users", "May only buy options (cannot write covered FX calls)"],
      ["Interest-rate collar", "Retail may buy cap + sell floor (or reverse) if no net premium earned"],
      ["Structured (barrier, digital)", "Non-retail users only, after enhanced due diligence"],
      ["Leveraged derivatives", "Payout exceeding notional is barred for users"]]},
    {"key": "Callable and putable bonds carry embedded options inside the debt."}]},
  {"t": "Worked case: two desk clients", "at": 1097, "b": [
    {"p": "Client A (importer): 20,000 GBP calls, K ₹108.50, P ₹1.25/GBP; FBIL ₹110.60. Client B (exporter): 15,000 USD puts, K ₹86.40, **total** premium ₹12,000; FBIL ₹85.20."},
    {"steps": [
      ["Client A status", "ITM (110.60 > 108.50); breakeven = 108.50 + 1.25 = **₹109.75**."],
      ["Client A profit", "(110.60 − 108.50 − 1.25) × 20,000 = **₹17,000**."],
      ["Client B profit", "(86.40 − 85.20) × 15,000 = ₹18,000 − ₹12,000 total = **₹6,000**."],
      ["If USD ₹87.10", "Client B’s put lapses; loses only **₹12,000** premium."]]}]},
  {"t": "Your turn: five questions", "at": 1236, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Call: strike ₹600, premium ₹50, spot ₹635. Statements: (1) intrinsic value is ₹35; (2) time value is ₹15; (3) buyer’s max loss is ₹600. Which are correct?",
      "An ITM call has spot ₹92.40 and intrinsic value ₹1.65. What is its strike?",
      "Spot the false statement: (1) higher volatility lifts calls and puts; (2) spot and put value move opposite; (3) higher premium turns an OTM call into ITM.",
      "A put has strike ₹400 and premium ₹22. Find buyer’s max profit and seller’s max profit.",
      "Dealer buys a call on 200 shares at strike ₹310, paying ₹2,600 total premium. Expiry spot is ₹332. Find net profit."]}]},
  {"t": "The answers, with the reason", "at": 1236, "b": [
    {"ask": [
      "**1 and 2 only.** Buyer’s maximum loss is the ₹50 premium.",
      "**₹90.75.** For an ITM call, strike = spot − intrinsic value (92.40 − 1.65).",
      "**Statement 3 is false.** Moneyness compares only spot and strike.",
      "**Buyer ₹378 (if price hits 0); Seller ₹22 (the premium).**",
      "**₹1,800.** Gross payoff = (332 − 310) × 200 = ₹4,400; subtract ₹2,600 total premium once."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1380, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Who holds the obligation?", "Option seller (writer)"],
      ["India exchange currency option style?", "European (expiry day only)"],
      ["When is a put In-the-Money?", "Spot below strike"],
      ["Intrinsic value of OTM / ATM?", "Zero (all premium is time value)"],
      ["Higher volatility affects calls & puts?", "Lifts both"],
      ["Put-call parity equation?", "Call + PV(Strike) = Put + Spot"],
      ["Position with unlimited loss?", "Naked short call"],
      ["Covered call caps upside or downside?", "Caps upside at strike"],
      ["May retail write covered FX calls?", "No; retail may only buy FX options"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
