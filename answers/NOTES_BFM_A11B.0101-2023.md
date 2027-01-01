{"id": "A11b", "title": "Export Finance: Packing Credit and PCFC", "line": "Compute packing credit limits, liquidate bills, and apply PCFC rules.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Export finance: before and after", "arms": [
      ["Packing credit limit", ["Lower of FOB and cost, less margin", "Never use CIF; strip freight and insurance", "Staged drawals: never deduct margin twice"]],
      ["Time and liquidation", ["360 days max; ab initio if missed", "Export bill liquidates; never sister concerns", "EEFC or rupees only to exports done"]],
      ["Post-shipment credit", ["Bills bought, collection advance, duty drawback", "Sight: transit period; usance: 365 days", "Overdue paid in rupees: EDPMS stays open"]],
      ["PCFC and EBR", ["Dollar loan for cash exports only", "No export on PCFC means TT selling", "EBR rediscount: up to 180 days"]]]}}]},
  {"t": "What packing credit covers", "at": 63, "b": [
    {"p": "**Pre-shipment credit** (or **packing credit**, started by RBI in 1967) funds buying, making, or packing goods, or working costs for services."},
    {"p": "Before releasing funds, banks check an **LC** or **confirmed irrevocable export order**, valid IEC, and no RBI caution or **ECGC** (Export Credit Guarantee Corporation) specific approval list."},
    {"p": "Banks waive order-by-order checks for good-record exporters. **Pre-shipment and post-shipment limits** must be interchangeable. Separate account per packing credit, released in one go or stages."}]},
  {"t": "Running account and sub-supply", "at": 118, "b": [
    {"sides": [
      ["Before any order", "Running account", "For good-record exporters, or EOU (export-oriented) and SEZ units. Export bills mark off the oldest loan first (FIFO)."],
      ["Export house supplier", "Inland LC only", "Sub-suppliers get packing credit against an inland LC for the first stage of production only."]]},
    {"trap": "“Sub-suppliers of an export house can get a running account.” Wrong. Running account facility is barred for sub-suppliers."}]},
  {"t": "How much: FOB vs domestic cost", "at": 173, "b": [
    {"p": "RBI requires **need-based** limits. Practice: **lower of FOB and domestic cost, less margin**. Never use CIF; strip freight and insurance."},
    {"calc": {"t": "FOB ₹102L vs cost ₹90L; 10% margin", "keys": ["90", "×", "0.9", "="], "a": "₹81 lakh", "note": "Drawn ₹35L + ₹28L = ₹63L. Balance left: ₹18L (never deduct margin twice)."}},
    {"trap": "“Use CIF value, and deduct margin on each tranche.” Wrong. Strip freight and insurance first, and deduct margin once."}]},
  {"t": "Tenure: 360 days and ab initio", "at": 378, "b": [
    {"p": "The bank fixes packing credit tenure **case by case** (no fixed 180+180 slab today) and sets rupee interest under its Board policy."},
    {"p": "Outer limit is **360 days** from the advance (450 days applied only to credit disbursed up to 30 June 2026)."},
    {"p": "If no export bill closes it in 360 days, it stops being export credit **ab initio** (from day one). If no export happens, the bank charges its **domestic lending rate plus penal charges**."},
    {"key": "Three-sixty before shipment, three-sixty-five after."}]},
  {"t": "Liquidation and substitution", "at": 482, "b": [
    {"p": "Normally, buying or discounting the export bill **liquidates** (repays) packing credit and turns it into post-shipment credit."},
    {"head": ["Allowed route", "Condition"], "row": [
      ["Export bill proceeds", "Normal route; partial shipment repays part"],
      ["EEFC account or own rupees", "Only to the extent exports actually happened"],
      ["Substitution of contract", "Good record, unavoidable, no packing credit taken elsewhere"]]},
    {"trap": "“Packing credit can be liquidated with a sister concern’s export order.” Wrong. Substitution is never allowed with sister, associate, or group concerns."}]},
  {"t": "Post-shipment: three forms", "at": 612, "b": [
    {"head": ["Post-shipment form", "How it works"], "row": [
      ["Bills bought / discounted / negotiated", "Bank pays now against export bill"],
      ["Advance on collection bills", "Loan against bills sent for collection"],
      ["Duty drawback advance", "Loan once Customs certifies input-duty refund provisionally"]]},
    {"p": "Banks may also finance **undrawn balances** (when bills cover 90% to 98% of FOB) and **consignment exports** (same interest as cash sales)."},
    {"p": "**Sight bill** runs for the **normal transit period** (e.g., 25 days non-LC). **Usance bill** runs up to **365 days from shipment**, transit and grace included. Paying an overdue loan in rupees keeps **EDPMS open** until the buyer pays."}]},
  {"t": "PCFC and EBR in dollars", "at": 1052, "b": [
    {"p": "**PCFC** (Pre-shipment Credit in Foreign Currency) funds domestic and imported inputs for **cash exports only**, priced on a dollar benchmark, up to **360 days**."},
    {"p": "If no export happens in 360 days, the exporter buys dollars to repay the loan at the **TT selling** rate."},
    {"p": "After shipment, the bank discounts the dollar bill and rediscounts it abroad under **EBR** (Export Bills Rediscounting): up to **180 days from shipment** (transit and grace included), usually **with recourse** (limit restored only on realisation)."},
    {"key": "No export on PCFC means TT selling."}]},
  {"t": "Worked case: limit and drawal", "at": 810, "b": [
    {"p": "Coimbatore exporter: CIF **USD 160,000** (freight USD 6,500, insurance USD 3,500), rate **₹84**, domestic cost **₹125 lakh**, margin **15%**."},
    {"calc": {"t": "FOB value in rupees (USD 150,000 × ₹84)", "keys": ["150000", "×", "84", "="], "a": "₹1,26,00,000", "note": "Cost ₹125 lakh is lower than FOB ₹126 lakh."}},
    {"calc": {"t": "Sanctioned limit (85% of ₹125 lakh)", "keys": ["125", "×", "0.85", "="], "a": "₹106.25 lakh", "note": "Drawn ₹42L + ₹38L = ₹80L. Next request ₹30L: release max ₹26.25L."}}]},
  {"t": "Worked case: bill liquidation", "at": 932, "b": [
    {"p": "Full ₹106.25 lakh drawn; interest **₹2.15 lakh**. She ships CIF **USD 160,000**. Spot **84.30 / 84.40**, bill buying margin **₹0.10**."},
    {"calc": {"t": "Bill proceeds (bank buys: 84.30 − 0.10 = 84.20)", "keys": ["160000", "×", "84.20", "="], "a": "₹1,34,72,000"}},
    {"calc": {"t": "Net credit (dues ₹106.25L + ₹2.15L = ₹108.40L)", "keys": ["134.72", "−", "108.40", "="], "a": "₹26.32 lakh", "note": "If zero export in 360 days: fails ab initio, domestic rate + penalty."}}]},
  {"t": "Your turn: five questions", "at": 1160, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "CIF USD 80,000 (freight and insurance USD 5,000), rate ₹82, cost ₹64 lakh, margin 20%. Packing credit limit?",
      "Limit after margin is ₹54 lakh. Drawn ₹19 lakh and ₹23 lakh. Max next release on a ₹16 lakh request?",
      "State the max days for packing credit, usance post-shipment credit, and EBR.",
      "PCFC of USD 50,000 has no export in 360 days. TT buying 83.90, TT selling 84.35. Rupees payable?",
      "Can an exporter liquidate packing credit with her own unfinanced London order?"]}]},
  {"t": "The answers, with the reason", "at": 1160, "b": [
    {"ask": [
      "**₹49.20 lakh.** FOB USD 75,000 × ₹82 = ₹61.50L (lower than ₹64L); × 0.80 = ₹49.20L.",
      "**₹12 lakh.** ₹54L − (₹19L + ₹23L) = ₹12L. Never deduct margin twice.",
      "**360, 365, and 180 days.** Usance and EBR count from shipment, including transit and grace.",
      "**₹42,17,500.** No dollars came in, so bank sells at TT selling: 50,000 × 84.35.",
      "**Yes**, if good record and bank verifies no packing credit was taken elsewhere on it."]},
    {"p": "Got one wrong? Go back to that page, not the whole class."}]},
  {"t": "The night before the exam", "at": 1417, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Packing credit limit rule?", "Lower of FOB and cost, less margin (never CIF)"],
      ["Who cannot get running account?", "Sub-suppliers of an export house"],
      ["Packing credit outer limit?", "360 days; fails ab initio if missed"],
      ["If no export happens?", "Domestic lending rate plus penal charges"],
      ["Substitution barred for?", "Sister, associate, or group concerns"],
      ["Post-shipment usance cap?", "365 days from shipment (transit + grace)"],
      ["No export on PCFC?", "Settle at TT selling rate"],
      ["EBR maximum period?", "180 days from shipment, usually with recourse"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
