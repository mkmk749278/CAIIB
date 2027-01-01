{"id": "A15", "title": "Country risk provisioning and ECGC policies", "line": "Classify trade risks, compute RBI country provisions, and pick ECGC policies.", "video": "", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Who carries export risk?", "arms": [
      ["Trade risks", ["Buyer vs seller risk", "Marine insures cargo", "ECGC insures payment"]],
      ["Country risk & RBI", ["Transfer and sovereign risk", "7 ECGC grades, A1 to D", "1% net funded trigger, India nil"]],
      ["ECGC basics", ["1957 ERIC, GoI owned, IRDAI", "Policies to exporters, covers to banks", "Never insures foreign sellers"]],
      ["ECGC policies", ["Whole turnover SCR pays 90%", "Pick-and-choose SSP, BWP pay 80%", "Small SEP pays 95% or 100%"]]]}}]},
  {"t": "Risks in an export deal", "at": 78, "b": [
    {"p": "Risk is the chance things go wrong and someone loses money. Insurers group risks into **commercial** (buyer’s side) and **political** (country’s side)."},
    {"head": ["Risk", "What fails"], "row": [
      ["Buyer (credit) risk", "Buyer does not pay; exporter’s worry"],
      ["Seller risk", "Paid in advance, goods never arrive"],
      ["Country risk", "Events in the buyer’s country"],
      ["Exchange risk", "Rate moves before conversion"],
      ["Legal risk", "Contract cannot be enforced abroad"]]},
    {"p": "Advance payment shifts risk to the importer; open account or collection leaves it on the exporter; a Letter of Credit (LC) puts the issuing bank in between."},
    {"trap": "“An old, honest buyer means no risk.” Wrong. Trust lowers buyer risk, never country risk."}]},
  {"t": "Shipping risk vs ECGC", "at": 119, "b": [
    {"p": "Transport, shipping, or shipment risk means loss, damage, or delay to goods in transit. Whoever holds risk under the agreed **Incoterm** bears it."},
    {"sides": [
      ["Physical goods", "Marine insurance", "Covers loss, damage, or delay to cargo in transit."],
      ["Export payment", "ECGC policy", "Covers non-payment for commercial or political reasons."]]},
    {"key": "Marine insures the cargo, ECGC insures the payment."},
    {"trap": "“War along a sea lane is all shipping risk.” Wrong. Cargo damage is marine insurance, but extra freight from a forced diversion outside India is political risk under ECGC."}]},
  {"t": "Country and transfer risk", "at": 235, "b": [
    {"p": "Buyer insolvency is **commercial risk**. Country risk is a loss caused by the buyer’s country, not the buyer."},
    {"sides": [
      ["Government blocks remittance", "Transfer risk", "Buyer is willing and able, but cannot send money out."],
      ["Government itself defaults", "Sovereign risk", "The state borrows and fails to pay, as in Greece’s debt crisis."]]},
    {"key": "Every transfer-risk loss is country risk, but war is country risk without being transfer risk."},
    {"p": "Countries are rated on political stability, economic strength, and foreign debt."}]},
  {"t": "ECGC seven country grades", "at": 296, "b": [
    {"p": "Export Credit Guarantee Corporation of India (**ECGC**) grades countries into seven rungs on two lists: **short-term** and **medium-to-long-term**. A country can sit on different rungs in each."},
    {"head": ["Grade", "Risk level", "Examples"], "row": [
      ["A1", "Insignificant", "US, UK"],
      ["A2", "Low", "UAE"],
      ["B1 / B2", "Moderately low / Moderate", "Mid-tier"],
      ["C1 / C2", "Moderately high / High", "Higher risk"],
      ["D", "Very high", "Afghanistan, Yemen"]]},
    {"p": "Lists come out **quarterly**, with mid-quarter revisions if a major event hits."}]},
  {"t": "RBI country risk rules", "at": 344, "b": [
    {"p": "RBI places country risk inside **credit risk**. Banks must follow three rules:"},
    {"steps": [
      ["Policy", "Board-approved country risk policy with exit plans."],
      ["Rating", "Rate countries at least yearly, never better than an international agency. Until then, use ECGC’s 7 grades."],
      ["Monitor vs provide", "Monitor all funded and non-funded exposure (Indian and foreign branches). Provide only on **net funded exposure** (loans, deposits, investments; no LCs) at **1% of total assets**."]]},
    {"key": "No country-risk provision on India, however large the exposure."},
    {"trap": "“Country risk is market risk, with flat standard-asset provisioning.” Wrong. RBI puts it under credit risk with graded rates from 0.25% to 100%."}]},
  {"t": "RBI provision rates by grade", "at": 418, "b": [
    {"head": ["ECGC grade", "Normal rate", "Old RBI label (pre-late 2025)"], "row": [
      ["A1, A2", "0.25%", "Insignificant / Low"],
      ["B1", "5%", "Moderate"],
      ["B2", "20%", "High"],
      ["C1", "25%", "Very high"],
      ["C2, D", "100%", "Restricted / Off-credit"]]},
    {"p": "For **short-term exposure** (under 180 days), the bank may hold just **25% of the normal provision**."},
    {"key": "Grades by ECGC, provisions by RBI, go by the letter. Letters and rates never moved."}]},
  {"t": "Provision sum with trigger", "at": 472, "b": [
    {"p": "Bank assets: ₹2,00,000 crore. Country Y (**B2**, 20%) net funded exposure: ₹3,000 crore (₹1,000 crore short-term)."},
    {"calc": {"t": "Trigger check (needs 1%)", "keys": ["3000", "÷", "200000", "×", "100", "="], "a": "1.5%"}},
    {"calc": {"t": "Long-term ₹2,000 cr at 20%", "keys": ["2000", "×", "0.20", "="], "a": "₹400 crore"}},
    {"calc": {"t": "Short-term ₹1,000 cr (25% of 20%)", "keys": ["1000", "×", "0.20", "×", "0.25", "="], "a": "₹50 crore", "note": "Total provision: ₹450 crore."}},
    {"trap": "Country X (C1) has ₹1,500 crore exposure: 1,500 ÷ 2,00,000 = 0.75% (below 1%). Provision is **nil**, though the bank still monitors it."}]},
  {"t": "What ECGC is and does", "at": 764, "b": [
    {"p": "Started in **1957** as ERIC (Export Risks Insurance Corporation). Fully owned by the Government of India, under the **Commerce Ministry**, registered with **IRDAI** (Insurance Regulatory and Development Authority of India)."},
    {"head": ["Core job", "Who it serves"], "row": [
      ["Policies", "Indian exporters"],
      ["Covers", "Indian banks financing exports"],
      ["Investment insurance", "Indian investments abroad"]]},
    {"p": "ECGC also publishes country ratings, shares buyer credit-worthiness data, and helps recover bad debts."},
    {"key": "Policies to exporters, covers to banks."},
    {"trap": "“ECGC insures foreign sellers exporting to India.” Wrong. It only protects Indian exporters and Indian banks."}]},
  {"t": "Covered vs excluded risks", "at": 822, "b": [
    {"sides": [
      ["Covered by ECGC", "Commercial & political", "Buyer insolvency, default over 4 months past due, refusal of goods; blocked transfer, war, new import ban, forced voyage diversion."],
      ["Not covered", "Exclusions", "Quality disputes, exporter’s fault, exchange loss, cargo damage, buyer’s missing import permit, collecting bank or agent default."]]},
    {"p": "Political cover per country is **open cover** (no limit) for most countries, or **restricted** (yearly limit or case by case) for riskier ones."},
    {"trap": "“ECGC’s Exchange Fluctuation Risk Cover hedges currency loss.” Wrong. That product is no longer offered; hedge currency risk with a forward contract."}]},
  {"t": "Standard policy (SCR) rules", "at": 883, "b": [
    {"p": "**Shipments Comprehensive Risks (SCR)** policy: for exports **above ₹5 crore/year**, short credit **up to 180 days**, **whole turnover** (LC shipments may be excluded). Cover starts at shipment (post-shipment only)."},
    {"head": ["Rule", "Limit"], "row": [
      ["Loss share", "ECGC 90%, exporter 10%"],
      ["Term & declarations", "12 months; declare by 15th of next month"],
      ["Overdue report", "Report bills overdue by 30 days"],
      ["Claim window", "360 days from due date or 540 days from expiry (earlier)"],
      ["No-claim bonus", "5% per year, up to 50%"]]},
    {"calc": {"t": "Country Z loss of USD 80,000", "keys": ["80000", "×", "0.90", "="], "a": "USD 72,000", "note": "Exporter bears USD 8,000 (risk-sharing)."}}]},
  {"t": "Other ECGC policies", "at": 981, "b": [
    {"head": ["Policy", "Who / Scope", "Cover"], "row": [
      ["SEP (Small Exporters)", "Exports up to ₹5 crore", "95% comm. / 100% pol."],
      ["MEP (Micro Exporters)", "Exports up to ₹1 crore", "Micro tier"],
      ["ETP (Export Turnover)", "₹20 lakh+ premium", "Large exporters"],
      ["SSP / BWP", "1 shipment / chosen buyers", "80%"],
      ["Exposure (Buyer / Multi)", "Many shipments; premium on max liability", "Exposure cap"]]},
    {"p": "**SEP** halves waiting period to **2 months**, allows **60 days** for overdue reports, caps liability at **₹2 crore**, minimum premium **₹5,000**."},
    {"p": "Also covers consignment, services, software, construction abroad, and **IT-Enabled Services Policy** (single overseas customer)."},
    {"key": "Whole turnover pays 90%, pick-and-choose pays 80%, small reaches up to 100%."}]},
  {"t": "One full case, step by step", "at": 555, "b": [
    {"p": "Bank assets: **₹2,50,000 crore**. Country M (**C1**, 25%) gross exposure: ₹4,600 crore (₹1,000 crore LCs/guarantees + ₹3,600 crore net funded, with ₹1,200 crore under 180 days). India net funded: ₹8,000 crore."},
    {"steps": [
      ["Strip LCs", "Net funded = ₹3,600 crore. Trigger: 3,600 ÷ 2,50,000 × 100 = **1.44%** (above 1%)."],
      ["Long-term", "3,600 − 1,200 = ₹2,400 crore × 25% = **₹600 crore**."],
      ["Short-term", "₹1,200 crore × 25% × 25% = **₹75 crore**. Total Country M: **₹675 crore**."],
      ["India", "₹8,000 crore (3.2% of assets) = **Nil** (home country exempt)."]]}]},
  {"t": "Your turn: six questions", "at": 1124, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Bank assets ₹1,50,000 crore, net funded exposure ₹2,400 crore to a B1 country (all long-term). Find the country-risk provision.",
      "An Indian exporter ships under an irrevocable LC confirmed by an Indian bank. Which risk still remains: buyer, issuing-bank, country, or exchange?",
      "A small exporter (turnover ₹3 crore) buys SEP and faces a USD 60,000 commercial loss from buyer insolvency. What does ECGC pay?",
      "An exporter suffers a USD 50,000 loss under the Specific Shipment Policy (SSP). How much does ECGC pay?",
      "True or false: Shipping risk is always solely the importer’s responsibility.",
      "A buyer goes insolvent. Is this commercial risk or country risk?"]}]},
  {"t": "The answers, with the reason", "at": 1124, "b": [
    {"ask": [
      "**₹120 crore.** 2,400 ÷ 1,50,000 = 1.6% (above 1% trigger); B1 rate is 5%; 5% of 2,400 = 120.",
      "**Exchange risk.** The confirming bank absorbs buyer, issuing-bank, and country risk, not currency moves.",
      "**USD 57,000.** Turnover up to ₹5 crore qualifies for SEP, which pays 95% on commercial loss (60,000 × 0.95).",
      "**USD 40,000.** SSP is pick-and-choose and pays 80% (50,000 × 0.80).",
      "**False.** Transit risk follows the agreed Incoterm, not automatically the importer.",
      "**Commercial risk.** Insolvency comes from the buyer, not the buyer’s country."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1329, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Marine vs ECGC?", "Marine: cargo. ECGC: payment"],
      ["RBI puts country risk under?", "Credit risk, 1% net funded trigger"],
      ["Provision on India?", "Nil, however large"],
      ["RBI rates A1/A2, B1, B2, C1, C2/D?", "0.25%, 5%, 20%, 25%, 100%"],
      ["Short-term (<180 days) provision?", "25% of the normal rate"],
      ["ECGC born in & owned by?", "1957 (ERIC), Government of India"],
      ["SCR cover, wait, overdue report?", "90%, 4 months, 30 days"],
      ["SEP cover, wait, cap?", "95% comm. / 100% pol., 2 months, ₹2 cr"],
      ["SSP and BWP cover?", "80% (pick-and-choose)"]]}]}
 ]}
MODEL: Gemini 3
DOUBTS: None
