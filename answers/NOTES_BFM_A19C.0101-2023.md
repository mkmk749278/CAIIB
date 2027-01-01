{"id": "A19c", "title": "FDI Pledges, FIRMS, FLAIR, LSF & Refunds", "line": "Clear share pledges, file FIRMS/FLAIR forms, compute LSF, and handle refunds.", "video": "ygUYlfR3Qg4", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "FDI paperwork at the AD desk", "arms": [
      ["Share pledges", ["4 routes clear at AD without RBI nod", "Sec 19(2) bank cap: lower of 30% / 30%", "Invocation follows creation-date rules"]],
      ["FIRMS & FLAIR", ["30 days to issue; 60 days to transfer", "AD verifies eKYC 3d, SMF in 5 working days", "Annual FLA Return due 15 July"]],
      ["Late Submission Fee", ["Non-flow flat ₹7,500; flow adds 0.025%×A×n", "Round months UP and fee UP to ₹100", "Beyond 3 years goes to compounding"]],
      ["Documents & refunds", ["FIRC, KYC, valuation ≤ 90 days old", "60 days to allot; +15 days to refund", "Companies Act interest never cures FEMA"]]]}}]},
  {"t": "Four AD-cleared pledge routes", "at": 91, "b": [
    {"p": "Under **Rule 9(8)** of NDI Rules, 4 unencumbered share-pledge routes clear at the AD bank **without RBI approval** (existing lenders’ NOC required; other pledges need RBI approval):"},
    {"head": ["Route", "Purpose & key checks"], "row": [
      ["1. ECB promoter", "Co-terminus with ECB; Statutory Auditor end-use cert; prior AD NOC"],
      ["2. To Indian bank", "Investee credit; auditor cert, SEBI disclosures; BR Act Sec 19(2) cap (lower of 30% company capital or 30% bank capital + reserves)"],
      ["3. To overseas bank", "Genuine business **abroad only** (never India investment); yearly CA cert"],
      ["4. To RBI NBFC", "Investee credit; prior Board resolution, post-use auditor cert, SEBI disclosures; cure concentration breach in **30 days** of invocation"]]},
    {"trap": "On invocation, sectoral caps, entry routes, and pricing lock at **creation date**, never invocation date."}]},
  {"t": "FIRMS portal & 30-day forms", "at": 318, "b": [
    {"p": "Single Master Form (**SMF**) on RBI’s **FIRMS** portal covers 9 forms. Entity Master (1 Entity User) → Business User (AD verifies eKYC in **3 working days**). Since 4 Jan 2023, SMF auto-acknowledges; AD verifies in **5 working days**."},
    {"head": ["30-day form", "Who files & trigger"], "row": [
      ["FC-GPR / ESOP", "Company from FDI equity issue (merged old ARF) / ESOP grant"],
      ["DRR", "Domestic Custodian within 30 days of DR issue close"],
      ["LLP-I / InVI", "LLP from receipt of consideration / Investment vehicle from unit issue"],
      ["CN / DI", "Startup on CN issue (resident on CN transfer); DI: DPIIT 30d + Form DI 30d"]]}]},
  {"t": "60-day transfer forms & FLAIR", "at": 410, "b": [
    {"head": ["Form", "Window, filer & exception"], "row": [
      ["FC-TRS", "**60 days** of transfer or payment (earlier); **resident party** files (every tranche if deferred). Non-repatriable NR ↔ resident is **exempt**"],
      ["LLP-II", "Resident transferor/transferee within **60 days** of funds"],
      ["LEC (FII) / LEC (IFI)", "AD banks for exchange FPIs / individual foreign investors (since June 2026)"],
      ["FLA Return (FLAIR)", "Annual by **15 July** (companies, LLPs, AIFs with FDI/ODI; unaudited → provisional + revise with RBI nod; no balance sheet). Skip if only share application money or non-repatriable shares; IFSC files with IFSCA"]]},
    {"key": "Thirty days to issue, sixty days to transfer, fifteen July for annual FLA."}]},
  {"t": "Uniform Late Submission Fee", "at": 544, "b": [
    {"p": "Since **30 Sep 2022**, uniform **LSF** applies up to **3 years** (> 3 yrs → FEMA compounding; pay in 30 days; cap 100% of A): non-flow (FLA) = flat **₹7,500**; flow = `₹7,500 + (0.025% × A × n)` where `n` rounds **up** to nearest month (2 decimals) and fee rounds **up** to next ₹100."},
    {"calc": {"t": "₹5 crore FC-GPR delayed 6 months (n = 0.50)", "keys": ["50000000", "×", "0.00025", "×", "0.50", "+", "7500", "="], "a": "₹13,750 → ₹13,800", "note": "₹2 cr delayed 3m 10d → 4m (0.33) → ₹9,150 → ₹9,200. ₹5,000 filing caps at ₹5,000."}},
    {"trap": "Not rounding partial months up, or not rounding the fee up to the next ₹100, costs the mark."}]},
  {"t": "Receipt documents & channels", "at": 795, "b": [
    {"p": "From **Jan 2025**, FDI funds may arrive via any repatriable FX/INR account or a **Special Rupee Vostro Account (SRVA)**."},
    {"head": ["Checklist item", "Requirement"], "row": [
      ["Onboarding & proof", "Authority Letter + user PAN; FIRC + overseas bank KYC (or debit statement), 60d allotment declaration, MOA"],
      ["Valuation Certificate", "CA, SEBI Merchant Banker, or practicing Cost Accountant; **≤ 90 days old** on investment date"],
      ["Compliance & FC-TRS", "Declaration + CS cert (+ Govt nod if needed); FC-TRS adds transfer extract & consents"],
      ["WOS pre-incorp shares", "Lower of 5% authorised capital or USD 5 lakh; Statutory Auditor cert; report 30d (≤ 1 yr)"]]}]},
  {"t": "60-day allotment & 15-day refund", "at": 904, "b": [
    {"p": "Allot shares within **60 days** of receiving money (partly paid: 60 days from each call). If unallotted, refund within **15 days** after (by **Day 75**)."},
    {"p": "Before refund, the AD bank checks bonafides, permitted receipt mode, and Companies Act interest (collecting reason letter, Board resolution, original FIRC, and interest note). On exit, AD remits sale proceeds net of taxes if held repatriably within pricing rules."},
    {"trap": "“Paying Companies Act delayed-refund interest cures a late refund under FEMA.” False. Missing Day 60/75 remains a FEMA contravention."}]},
  {"t": "Worked case: Nilgiri Precision", "at": 1048, "b": [
    {"p": "Unlisted Nilgiri receives ₹3 crore FDI equity from Kestrel (Singapore), allots on Day 49, and files FC-GPR 4 months and 5 days late."},
    {"steps": [
      ["Allotment", "Day 49 is within **60 days** → compliant."],
      ["LSF calculation", "4m 5d rounds up to 5m (5 ÷ 12 = 0.42). 3 cr × 0.00025 × 0.42 + 7,500 = ₹10,650 → round up to **₹10,700**."],
      ["Later sale to resident", "**Form FC-TRS** by the **resident party** within **60 days** of transfer or payment (earlier)."],
      ["Annual FLA Return", "**Yes**, due **15 July** (holds repatriable FDI shares)."]]}]},
  {"t": "Your turn: five questions", "at": 1163, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Statements: (1) promoter may pledge borrower shares for ECB; (2) pledge may run beyond ECB maturity; (3) BR Act Sec 19(2) caps bank pledgee holding at lower of 30% company capital or 30% bank capital + reserves. Which are correct?",
      "All are 30-day forms except one: Form FC-GPR, Form LLP-I, Form CN (on transfer), Form LLP-II. Which one?",
      "A non-resident holding Indian shares on a non-repatriable basis sells them to a resident. Who files Form FC-TRS?",
      "Statements: (1) AD verifies SMF in 5 working days; (2) Valuation Certificate may be up to 180 days old; (3) unaudited companies file provisional FLA by 15 July and revise with RBI approval. Which are correct?",
      "A company allots ₹8 crore of equity shares and files FC-GPR 9 months late. Calculate the LSF."]}]},
  {"t": "The answers, with the reason", "at": 1163, "b": [
    {"ask": [
      "**1 and 3 only.** An ECB promoter pledge must be co-terminus with ECB maturity.",
      "**Form LLP-II.** Like FC-TRS, it is a 60-day transfer form.",
      "**Nobody.** Sales between a non-repatriable non-resident and a resident are exempt from FC-TRS.",
      "**1 and 3 only.** A Valuation Certificate can be at most **90 days** old.",
      "**₹22,500.** 8 cr × 0.00025 × 0.75 = ₹15,000; plus ₹7,500 fixed = ₹22,500."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1277, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Pledge invocation rules lock on?", "Creation date, never invocation date"],
      ["NBFC concentration breach cure?", "30 days from invocation"],
      ["AD verify eKYC vs SMF form?", "3 working days vs 5 working days"],
      ["FC-GPR vs FC-TRS filing windows?", "30 days vs 60 days (resident files FC-TRS)"],
      ["FLA Return due date & skips?", "15 July; skip if only application money or non-repatriable"],
      ["LSF limit & rounding?", "Up to 3 yrs (> 3 yrs compounding); round months & ₹100 UP"],
      ["Valuation Certificate max age?", "90 days on investment date"],
      ["Allotment & refund windows?", "60 days to allot; +15 days to refund (Day 75)"],
      ["SRVA allowed for FDI receipts?", "Yes, since January 2025"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
