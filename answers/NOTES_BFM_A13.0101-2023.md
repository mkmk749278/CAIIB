{"id": "A13", "title": "Import Bills, Trade Credit and IDPMS", "line": "Retire or crystallise import bills, check trade credit, and close IDPMS.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Import side: pay, credit, prove", "arms": [
      ["Paying rules", ["Contract sets payment time; bank extends", "No gold or silver advance outside IIBX", "ACU for neighbours; Nepal/Bhutan in rupees"]],
      ["Retire & crystallise", ["Bill selling to retire and crystallise", "Import bills never flip sides", "Forward delivers on earlier of both"]],
      ["Trade credit", ["Supplier waits; bank lends (not ECB up to 3y)", "Capital 3y; others lesser of 1y or cycle", "Cap: benchmark + 300 bps (FCY), + 250 (INR)"]],
      ["Proof & IDPMS", ["Bill of entry proves physical import", "Up to ₹10 lakh: own declaration closes", "Merchanting: pay out and in within 6m"]]]}}]},
  {"t": "Import payment rules (2026)", "at": 76, "b": [
    {"p": "Under the **1 October 2026** regulations, first check the importer’s **IEC** and whether goods are free, restricted, or prohibited under Foreign Trade Policy."},
    {"p": "Pay by advance, LC, or collection (documents released on payment or acceptance). Pay **Nepal and Bhutan** in rupees; **ACU** (Asian Clearing Union: Dollar and Yen; Euro currently suspended) for neighbours like Bangladesh and Sri Lanka."},
    {"p": "**Contract** sets the payment timeline (not the old 6-month rule); the bank may extend for good reasons."},
    {"key": "Contract sets the clock, and no gold or silver advance outside IIBX."}]},
  {"t": "Advance remittances & gold", "at": 143, "b": [
    {"p": "Banks set their own threshold for requiring a **standby LC or guarantee** on advances (old USD 200,000 / 5M / 100,000 caps are gone)."},
    {"p": "If goods never come, bring the advance back, or every future advance needs a foreign bank guarantee or standby LC."},
    {"p": "**Gold and silver**: no advance, except **qualified jewellers** via **IIBX** (GIFT City) up to **11 days** ahead."},
    {"trap": "“Any trader may pay in advance for gold.” Wrong. Gold and silver advances are barred outside IIBX."}]},
  {"t": "Retiring an import bill", "at": 238, "b": [
    {"p": "**Retiring an import bill** means the importer pays the bank against import documents. The bank **sells** dollars (higher spot) and handles documents: **bill selling rate** (or forward rate)."},
    {"calc": {"t": "Spot 85.80 / 85.82; TT sell 0.12%, bill sell 0.15%", "keys": ["85.82", "×", "1.0012", "=", "×", "1.0015", "="], "a": "86.0519", "note": "USD 50,000 × 86.0519 = ₹43,02,595. Multiply in two steps; adding 0.27% gives wrong 86.0517."}}]},
  {"t": "Unpaid import bill: no flip", "at": 397, "b": [
    {"p": "If the importer does not pay after the bank pays under its LC, the bank **crystallises** on the day set by its **own policy** (old rule: 10th day)."},
    {"key": "Import bills never flip: bill selling to retire, bill selling to crystallise, or the forward rate."},
    {"p": "A **forward contract** delivers on retirement or crystallisation, whichever is earlier. Interest runs at the bank’s loan rate from the day it paid abroad."},
    {"p": "Loan against goods: **pledge** (bank holds goods) vs **hypothecation** (importer keeps goods; bank holds a charge)."}]},
  {"t": "Trade credit: two kinds", "at": 550, "b": [
    {"p": "Import credit up to **3 years** is **trade credit** (not **ECB**, External Commercial Borrowing)."},
    {"sides": [
      ["Supplier waits", "Suppliers’ credit", "The overseas supplier itself gives time to pay."],
      ["Bank lends", "Buyers’ credit", "Overseas bank, foreign equity holder, IFSC institution, or overseas Indian bank branch (FCY only) pays supplier now."]]},
    {"trap": "“Buyers’ credit for imports is EXIM Bank’s buyer’s credit.” Wrong. EXIM Bank’s buyer’s credit lends to a foreign buyer of Indian exports."}]},
  {"t": "Trade credit: tenures & limits", "at": 610, "b": [
    {"head": ["Parameter", "Rule (from shipment date)"], "row": [
      ["Capital goods tenure", "Up to 3 years"],
      ["Non-capital goods tenure", "1 year or operating cycle, whichever is less"],
      ["Shipyards / shipbuilders", "Non-capital goods up to 3 years (exception)"],
      ["Automatic limit (general)", "USD 50 million per import transaction"],
      ["Oil/gas refining, airlines, shipping", "USD 150 million per import transaction"]]},
    {"trap": "“Non-capital trade credit is 1 year or operating cycle, whichever is more.” Wrong. It is always whichever is **less**."}]},
  {"t": "Cost caps, security, Form TC", "at": 678, "b": [
    {"p": "**All-in-cost cap** (interest plus fees, still capped for trade credit in 2026): **benchmark + 300 bps (3%)** for foreign currency; **G-sec yield + 250 bps (2.5%)** for rupees."},
    {"p": "**Security**: an Indian bank may give a **bank guarantee** within amount and period. **Letters of Undertaking (LoU) and Comfort (LoC)** are **not allowed**."},
    {"p": "**Reporting**: monthly in **Form TC** by the **10th of next month** (includes suppliers’ credit over 180 days). **Currency switch**: FCY can switch to another FCY or rupees, but **rupee trade credit cannot switch to FCY**."}]},
  {"t": "Proof of import and IDPMS", "at": 788, "b": [
    {"p": "**Bill of Entry** (Customs declaration) proves physical import, not Bill of Lading (carrier receipt). **IDPMS** matches payments to Bills of Entry."},
    {"p": "EDI ports flow from Customs; **non-EDI** entries go in within **5 working days** (old 3-month rule is gone)."},
    {"p": "Up to **₹10 lakh**: importer’s declaration closes IDPMS. **Imported services** above ₹10 lakh: businesses only, not resident individuals. **Merchanting**: outlay and receipt within **6 months**."},
    {"key": "Bill of entry proves the goods, IDPMS matches the money."}]},
  {"t": "Worked case: trade credit", "at": 939, "b": [
    {"p": "Pune firm imports **USD 12M** steel (150d cycle) and **USD 45M** press."},
    {"steps": [
      ["Tenures", "Steel: **150 days** (lesser of 1y/cycle). Press: **3 years** (fits USD 50M cap)."],
      ["FCY cap", "Tokyo 4.5% + 3.2% = 7.7% > 7.5% cap (benchmark + 3%): **barred**."],
      ["INR cap", "6.8% + 2.25% = 9.05% <= 9.3% cap (G-sec + 2.5%): **allowed**."],
      ["Terms", "Letter of Comfort and INR-to-USD switch: **both barred**."]]}]},
  {"t": "Your turn: five questions", "at": 1076, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "USD 40,000 sight import bill, no forward. Spot 84.50 / 84.55; TT sell 0.15%, bill sell 0.20%. Bill selling rate and rupees?",
      "Shipbuilder imports steel plates (non-capital) on suppliers’ credit. Max tenure from shipment?",
      "Airline imports USD 120M engines on trade credit. Within automatic route?",
      "Sight LC bill has forward rate 86.10; unpaid on crystallisation day (bill sell 86.80, TT sell 86.65). Which rate?",
      "Must a resident individual’s ₹15 lakh service import be entered in IDPMS?"]}]},
  {"t": "The answers, with the reason", "at": 1076, "b": [
    {"ask": [
      "**84.8462; ₹33,93,848.** 84.55 × 1.0015 × 1.002 = 84.8462, × 40,000.",
      "**Up to 3 years.** Shipyards and shipbuilders are the exception for non-capital goods.",
      "**Yes.** Airlines, shipping, and oil/gas refining get USD 150M per transaction.",
      "**86.10 (forward rate).** Forward delivers on earlier of retirement or crystallisation; import bills never flip.",
      "**No.** Service imports over ₹10 lakh enter IDPMS for businesses only, not resident individuals."]},
    {"p": "Got one wrong? Go back to that page, not the whole class."}]},
  {"t": "The night before the exam", "at": 1303, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Gold / silver advance?", "Barred, except qualified jewellers via IIBX (11d)"],
      ["Retire & crystallise rate?", "Bill selling for both (or forward); never flips"],
      ["Suppliers’ vs buyers’ credit?", "Supplier waits; overseas bank lends"],
      ["Non-capital trade credit?", "1 year or operating cycle, whichever less (shipyards 3y)"],
      ["Automatic trade credit cap?", "USD 50M general; USD 150M oil/airlines/shipping"],
      ["All-in-cost ceilings?", "Benchmark + 300 bps (FCY); G-sec + 250 bps (INR)"],
      ["Allowed trade credit security?", "Bank guarantee only; no LoU or LoC"],
      ["Proof of import & small cap?", "Bill of Entry; ₹10 lakh own declaration in IDPMS"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
