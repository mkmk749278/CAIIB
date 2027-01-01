{"id": "A12", "title": "Export Bill Discounting and Crystallisation", "line": "Discount export bills, compute upfront interest, and crystallise unpaid bills.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Export bill: discount to unpaid", "arms": [
      ["Three terms and rate", ["Sight purchased, usance discounted, LC negotiated", "Use bill buying rate or forward rate", "Usance adds completed months of premium"]],
      ["Interest up front", ["After sight adds 25 days NTP", "Fixed date skips transit period", "Early payment: bank refunds extra interest"]],
      ["Crystallisation", ["Bank policy sets the crystallisation day", "Unpaid turns to rupees on TT selling", "Overdue interest runs from due date"]],
      ["Late money and EDPMS", ["Late dollars land on TT buying", "Value date stops interest clock", "Rupee payoff leaves EDPMS open"]]]}}]},
  {"t": "Three words for export bills", "at": 65, "b": [
    {"head": ["Bill type", "Bank word", "Short form"], "row": [
      ["Sight / demand bill", "Purchased", "EDBP (Export Documentary Bills Purchased)"],
      ["Usance bill (non-LC)", "Discounted", "EBD (Export Bill Discounting)"],
      ["Bill under an LC", "Negotiated", "Bank buys against LC documents"]]},
    {"p": "All three pay the exporter now and collect later. The bank does **not** buy the buyer’s risk: if unpaid, the exporter owes the dollars."},
    {"key": "Sight is purchased, usance discounted, LC negotiated."}]},
  {"t": "Building the bill buying rate", "at": 131, "b": [
    {"p": "Bank receives dollars, so pick **spot buying** (lower side) and **subtract** margin. Sight adds no premium; usance adds **completed months’** premium first. Forward rate beats board."},
    {"calc": {"t": "Spot 85.50 + 2m premium 0.4375, less 0.16% margin", "keys": ["85.50", "+", "0.4375", "=", "×", "0.9984", "="], "a": "85.80", "note": "Round to nearest 0.0025 if asked. USD 100,000 × 85.80 = ₹85,80,000."}}]},
  {"t": "Interest up front and NTP", "at": 281, "b": [
    {"p": "Interest is taken **up front**. Add **NTP** (Normal Transit Period, 25 days) to find the **notional due date**."},
    {"sides": [
      ["Sight or after-sight", "Add 25d NTP", "60d after sight = 85d. Sight = 25d."],
      ["Fixed date from shipment", "Skip NTP", "Due date is already known."]]},
    {"key": "After sight adds transit, fixed date skips it. Early payment gets a refund."}]},
  {"t": "When a bill goes unpaid", "at": 477, "b": [
    {"p": "Unpaid on due date (usance) or after NTP plus grace (sight) means **overdue**. The bank **crystallises** the unpaid dollar debt into a fixed **rupee debt**."},
    {"p": "**Each bank’s policy** sets the crystallisation day (old rule: 30 days). Even with country **externalisation** blocks, crystallisation still applies."},
    {"trap": "“Collection bills are crystallised on day 30.” Wrong. No advance was paid, so nothing is crystallised; proceeds convert at TT buying when credited to Nostro."}]},
  {"t": "Crystallisation rate and dues", "at": 572, "b": [
    {"p": "On crystallisation day, the dollars never arrived, so the bank **sells** dollars to the exporter at **TT selling** (higher spot plus selling margin)."},
    {"p": "Overdue interest runs from the due date to crystallisation day on the original advance, then on the **crystallised rupee debt** after that."},
    {"key": "Unpaid turns to rupees on TT selling."},
    {"trap": "“Crystallisation uses bill buying because it is an export bill.” Wrong. The exporter owes missing dollars, so the bank sells at TT selling."}]},
  {"t": "Late dollars, dishonour, EDPMS", "at": 700, "b": [
    {"p": "Late dollars after crystallisation convert at **TT buying**. Interest stops on the **Nostro value date**, even if advice comes later."},
    {"p": "**Dishonoured before crystallisation**: recover bill plus foreign charges at **TT selling**."},
    {"p": "Clearing a rupee advance from own rupees leaves **EDPMS** open until forex arrives. After a **guarantee default**, export proceeds close EDPMS first, then the bank may **set off** dues."},
    {"key": "Late dollars land on TT buying, value date stops the clock."}]},
  {"t": "Worked case: discount & credit", "at": 882, "b": [
    {"p": "Pune exporter: **USD 200,000**, 60d after sight, 25d NTP (85d). Spot **84.70 / 84.80**, 2m premium **0.30**, buy margin **0.20%**, interest **7.3%** (365d)."},
    {"calc": {"t": "Bill buying rate and rupee value", "keys": ["84.70", "+", "0.30", "=", "×", "0.998", "=", "×", "200000", "="], "a": "₹1,69,66,000", "note": "Rate is 84.83 exact."}},
    {"calc": {"t": "Upfront interest (85d at 7.3%)", "keys": ["16966000", "×", "0.073", "×", "85", "÷", "365", "="], "a": "₹2,88,422", "note": "Net credit: ₹1,69,66,000 − ₹2,88,422 = ₹1,66,77,578."}}]},
  {"t": "Worked case: crystallisation", "at": 1014, "b": [
    {"p": "Bill unpaid; crystallised **30 days** later. Spot **85.90 / 86.00**, sell margin **0.25%**, overdue rate **10.95%** on ₹1,69,66,000."},
    {"calc": {"t": "TT selling debt (86.00 × 1.0025 = 86.215)", "keys": ["86", "×", "1.0025", "=", "×", "200000", "="], "a": "₹1,72,43,000", "note": "Exchange loss: ₹1,72,43,000 − ₹1,69,66,000 = ₹2,77,000."}},
    {"calc": {"t": "30-day overdue interest (10.95%)", "keys": ["16966000", "×", "0.1095", "×", "30", "÷", "365", "="], "a": "₹1,52,694", "note": "Total dues on crystallisation day: ₹1,73,95,694."}}]},
  {"t": "Packing credit quick check", "at": 1125, "b": [
    {"head": ["Statement", "True or False?"], "row": [
      ["Unclosed in 360d: loses export status ab initio", "True"],
      ["No export: bank keeps export interest rate", "False (domestic + penal)"],
      ["Any exporter can open a running account", "False (good record, EOU/SEZ)"],
      ["RBI fixes limit as lower of FOB and cost", "False (RBI says need-based)"],
      ["Failed PCFC settles at TT selling", "True (must buy dollars)"]]},
    {"trap": "“RBI mandates lower of FOB and cost.” Wrong. RBI says need-based; lower of FOB and cost is bank practice."}]},
  {"t": "Your turn: five questions", "at": 1246, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Demand export bill USD 50,000; spot 83.40 / 83.50; buy margin 0.10%. Buying rate rounded to 0.0025?",
      "Unpaid USD 80,000 bill crystallised; spot 84.90 / 85.00; sell margin 0.25%. Rupee debt?",
      "90d export bill; spot 82.60 / 82.70; 3m premium 0.40; buy margin 0.15%. Rate rounded to 0.0025?",
      "Sight bill USD 60,000 bought at 85.50. Interest at 7.3% for 25d NTP?",
      "Fixed-date bill due 90d from shipment: add 25d NTP? Does rupee payoff close EDPMS?"]}]},
  {"t": "The answers, with the reason", "at": 1246, "b": [
    {"ask": [
      "**83.3175.** No premium on demand bill: 83.40 × 0.999 = 83.3166, rounds to 83.3175.",
      "**₹68,17,000.** TT selling: 85.00 × 1.0025 = 85.2125, × 80,000.",
      "**82.8750.** (82.60 + 0.40) × 0.9985 = 82.8755, rounds to 82.8750.",
      "**₹25,650.** ₹51,30,000 × 0.073 × 25 ÷ 365. Net credit ₹51,04,350.",
      "**No and no.** Fixed-date skips NTP; EDPMS closes only when forex arrives."]},
    {"p": "Got one wrong? Go back to that page, not the whole class."}]},
  {"t": "The night before the exam", "at": 1480, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Sight, usance, LC words?", "Purchased, discounted, negotiated"],
      ["Rate for discounting?", "Bill buying (or forward rate)"],
      ["When to add 25d NTP?", "Sight and after-sight; skip for fixed date"],
      ["Who sets crystallisation day?", "Each bank’s own published policy"],
      ["Crystallisation rate?", "TT selling (higher side + margin)"],
      ["Late dollars after crystallisation?", "TT buying; Nostro value date stops clock"],
      ["Collection bill unpaid?", "Not crystallised (no advance paid)"],
      ["Rupee payoff of overdue bill?", "Stops interest, but EDPMS stays open"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
