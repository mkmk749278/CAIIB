{"id": "A10", "title": "LC Case Study, Solved with a Checklist", "line": "Use a five-item checklist to solve any LC or standby case.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "LC case: checklist first", "arms": [
      ["Five-item checklist", ["Is UCP 600 applied?", "Name every bank and its job", "Payment mode, three dates, what is asked"]],
      ["Dates and papers", ["21 calendar days or expiry, whichever earlier", "5 banking days after presentation", "Insurance dated on or before shipment"]],
      ["Disputes and loss", ["Only a court order stops payment", "Waiver request never stops the clock", "Pay on bad paper, carry the loss"]],
      ["Two key variants", ["Transferable LC: once only", "Standby under ISP 98: statement suffices", "ISP 98: 3 safe, over 7 late, 30 days"]]]}}]},
  {"t": "Five checks before options", "at": 107, "b": [
    {"p": "Before reading options, run a five-item checklist on every Letter of Credit (LC) case."},
    {"steps": [
      ["1. Rules", "Is the LC subject to UCP 600?"],
      ["2. Banks", "Name applicant, beneficiary, and every bank’s job."],
      ["3. Payment", "How is it paid, such as by negotiation?"],
      ["4. Dates", "Latest shipment, expiry, and shipment plus 21 days."],
      ["5. Question", "Check what is actually asked."]]},
    {"key": "Checklist first, options second."}]},
  {"t": "Who does what in an LC", "at": 115, "b": [
    {"head": ["Party", "Job in the LC"], "row": [
      ["Applicant", "Buyer who opens the LC (Anand)"],
      ["Beneficiary", "Seller who gets paid (Mei)"],
      ["Issuing bank", "Buyer’s bank; honours complying papers"],
      ["Advising bank", "Forwards LC, checks apparent authenticity; no duty to pay"],
      ["Confirming bank", "Adds its own guarantee on complying papers"],
      ["Negotiating bank", "Buys seller’s documents and pays early"]]},
    {"trap": "“The overseas exporter is the applicant, and the advising bank guarantees payment.” Wrong. The importer is the applicant, and an advising bank has no obligation to pay."}]},
  {"t": "Two ceilings on presentation", "at": 221, "b": [
    {"p": "Present within **21 calendar days** of shipment or by **expiry**, whichever is earlier. Presentation to the nominated bank counts."},
    {"sides": [
      ["Ordinary closure", "Next banking day", "UCP 600 shifts expiry."],
      ["Force majeure", "No extension", "UCP 600 gives none."]]},
    {"trap": "“21 days beats expiry.” Wrong. Ship 1 June, expiry 15 June: 18 June is refused even inside 21 days."}]},
  {"t": "Goods trouble vs bad paper", "at": 332, "b": [
    {"p": "Anand says his lathe is a cheaper model. Must his bank stop payment? **No.** Banks deal in **documents, not goods**."},
    {"sides": [
      ["Goods complaint", "Bank pays", "Only a court order for established fraud or a sanction stops it."],
      ["Bad paper", "Bank refuses", "Insurance dated after shipment, with no cover from shipment, fails."]]},
    {"key": "Bank decides on paper; buyer argues on goods."}]},
  {"t": "Five banking days and waivers", "at": 364, "b": [
    {"p": "The bank gets **five banking days** after presentation (excluding closed days) to decide."},
    {"p": "It may ask the buyer to **waive** (accept) a defect, but the **bank** decides. Send **one refusal notice** listing every defect and if papers are **held pending waiver**."},
    {"p": "Miss day five and the bank must pay. No second notice can add defects."},
    {"trap": "“Asking for a waiver pauses the five-day clock.” Wrong. The clock never stops while waiting for the buyer."}]},
  {"t": "Who bears the loss?", "at": 461, "b": [
    {"p": "Singapore missed the bad insurance date and paid Mei. Chennai refuses to pay, so **Singapore** bears the loss."},
    {"head": ["Situation", "Who carries the loss?"], "row": [
      ["Paid on bad paper", "Paying bank; issuer pays only complying papers"],
      ["Confirmed, complying, issuer fails", "Confirming bank (without recourse)"],
      ["Unconfirmed negotiation, unpaid", "Seller (bank usually keeps recourse)"]]},
    {"p": "Recovery from the seller needs payment **with recourse** (right to recover), **under reserve**, or a **written indemnity**. When papers comply, the issuer relies on margin, limit, and bill of lading to its order."},
    {"key": "Pay on bad paper, carry the loss."}]},
  {"t": "Worked case: two shipments", "at": 572, "b": [
    {"p": "South Bank, Pune issues a **USD 120,000** LC (UCP 600, CIF, partial shipments allowed, **110%** insurance). Latest shipment 20 Aug; expiry **4 Sep**."},
    {"calc": {"t": "Minimum insurance on Shipment 1 (USD 50,000)", "keys": ["50000", "×", "1.1", "="], "a": "USD 55,000", "note": "Policy is USD 56,000, dated 3 Aug (before 4 Aug shipment): passes."}},
    {"calc": {"t": "Balance left for Shipment 2", "keys": ["120000", "−", "50000", "="], "a": "USD 70,000"}}]},
  {"t": "Worked case: both deadlines", "at": 679, "b": [
    {"p": "Bank closes weekends. Check each shipment against **21 days** and **4 Sep** expiry."},
    {"steps": [
      ["Ship 1", "Shipped 4 Aug (limit 25 Aug). Presented 24 Aug to nominated bank: **Honour**."],
      ["Ship 2", "Shipped 19 Aug (limit 9 Sep). Presented 7 Sep, past 4 Sep expiry: **Refuse**."],
      ["Notice", "5 banking days after Mon 7 Sep (8 to 11, 14): **Mon 14 Sep**."]]},
    {"key": "Each shipment runs its own clock, shares one expiry."}]},
  {"t": "Transferable LC: once only", "at": 820, "b": [
    {"p": "A Mumbai trader holds a **USD 100,000** transferable LC, partial shipments allowed. He transfers USD 40,000 to a Surat mill and USD 45,000 to a Ludhiana mill."},
    {"p": "Both transfers are allowed because **partial drawings or shipments are allowed**, and his bank agrees to transfer."},
    {"p": "Can the Ludhiana mill transfer its part to its cotton supplier? **No.** A credit can be transferred **only once**."},
    {"key": "Second beneficiaries are the end of the line, though a part may go back to the first beneficiary."}]},
  {"t": "Standby LC under ISP 98", "at": 862, "b": [
    {"p": "A standby LC under **ISP 98** (International Standby Practices) is documentary and independent. A **signed, dated statement of default** is enough; the bank does not investigate."},
    {"head": ["Rule", "UCP 600", "ISP 98"], "row": [
      ["Time to refuse", "Hard 5 banking days", "3 business days always safe; over 7 always too late"],
      ["Closed on expiry", "Next banking day", "30 calendar days after reopening (unless stated otherwise)"]]},
    {"trap": "“A standby gives only the next banking day on closure, or a hard 5-day limit.” Wrong. ISP 98 gives neither."}]},
  {"t": "Your turn: five questions", "at": 1019, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "German exporter gets an LC forwarded by Frankfurt bank. Is the exporter the applicant? Must Frankfurt pay?",
      "Shipped 10 Oct, LC expires 28 Oct. Last date to present complying papers?",
      "Bad papers arrive Tue 3 Nov (weekends off). Waiver asked 5 Nov, no reply. Last refusal date?",
      "ISP 98 standby expires on a closed Friday. How many days after reopening to present?",
      "21 days ended 2 Jun, expiry is 15 Jun. Can seller send a corrected insurance policy on 4 Jun?"]}]},
  {"t": "The answers, with the reason", "at": 1019, "b": [
    {"ask": [
      "**No and no.** Exporter is beneficiary; an advising bank only checks apparent authenticity.",
      "**28 Oct.** 10 + 21 is 31 Oct, but expiry comes earlier.",
      "**Tue 10 Nov.** Waiver never pauses 5 banking days: 4, 5, 6, 9, 10 Nov.",
      "**30 calendar days.** ISP 98 gives 30 days after reopening, not next banking day.",
      "**No.** Her 21-day presentation period ended on 2 Jun, even though expiry is later."]},
    {"p": "Got one wrong? Go back to that page, not the whole class."}]},
  {"t": "The night before the exam", "at": 1170, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Five-item checklist?", "UCP 600, banks, payment, dates, question"],
      ["Presentation deadline?", "21 calendar days or expiry, whichever earlier"],
      ["UCP 600 exam clock?", "5 banking days after presentation"],
      ["Does waiver stop clock?", "No; bank decides, one notice only"],
      ["Goods are poor quality?", "Bank pays; only court fraud order stops"],
      ["Paying bank misses defect?", "Paying bank carries the loss"],
      ["Transferable LC limit?", "Once only; several only if partial allowed"],
      ["ISP 98 clock and closure?", "3 safe, over 7 late, 30 days after reopening"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
