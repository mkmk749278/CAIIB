{"id": "D04", "title": "NPA provisioning, restructuring, IBC & NARCL", "line": "Compute NPA provisions with suspense and guarantees, and trace recovery roads.", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Provisions & recovery roads", "arms": [
      ["NPA provisions", ["Use realisable value, never book value", "Split doubtful: 100% unsecured + secured %", "Exclude standard provisions from PCR"]],
      ["Suspense & covers", ["Order: suspense, then security, then cover", "ECGC works only in Doubtful", "CGTMSE works at any NPA stage"]],
      ["Restructuring watch", ["Upgrade needs ≥ 10% repaid & ≥ 1 yr clean", "Specified period runs until 20% repaid", "≥ ₹100 cr needs BBB−; ≥ ₹500 cr needs 2"]],
      ["IBC, SARFAESI & NARCL", ["IBC Sec 7 bank; Sec 12 max 330 days", "SARFAESI: 60-day notice, no court", "NARCL: 15% cash + 85% Govt-backed SRs"]]]}}]},
  {"t": "Realisable value & 3-loan split", "at": 108, "b": [
    {"p": "Use **realisable value** (what a sale fetches now), never book value. The doubtful clock starts when the loan turns **doubtful**, not NPA. (ECL starts 1 April 2027.)"},
    {"head": ["Loan (balance, age, security)", "Class & rate", "Provision"], "row": [
      ["Aruna: ₹80L, 6m NPA, ₹60L", "Sub-std secured (15% whole; unsecured 25%)", "₹12L"],
      ["Bala: ₹120L, 2.5y NPA (18m D), ₹50L", "D-2: ₹70L×100% + ₹50L×40%", "₹90L"],
      ["Chitra: ₹40L, auditor loss", "Loss (100% if still in books)", "₹40L"]]},
    {"trap": "Taking 40% of ₹120L (₹48L) is the classic trap: always split doubtful loans (D-1 25%, D-2 40%, D-3 100% on secured; 100% on unsecured)."}]},
  {"t": "Gross NPA, Net NPA & PCR", "at": 360, "b": [
    {"p": "From the three loans: Gross NPA = ₹240L, Specific Provisions = ₹142L, Net NPA = `240 − 142 = **₹98 lakh**`. Provisioning Coverage Ratio (**PCR**) = `142 ÷ 240 × 100 = **59.17%**`."},
    {"calc": {"t": "Net NPA % (Gross advances ₹8,000L − ₹142L = ₹7,858L)", "keys": ["98", "÷", "7858", "×", "100", "="], "a": "1.25%"}},
    {"trap": "Standard provisions sit in Schedule 5 and **never** enter Net NPA or PCR. Also, RBI has **no** 70% minimum PCR today (70% was a one-time Sep 2010 target)."}]},
  {"t": "ECGC vs CGTMSE: timing trap", "at": 496, "b": [
    {"sides": [["Export Credit Guarantee Corp", "ECGC cover", "Counts **only in Doubtful**. Ignored in Sub-standard and Loss assets."], ["Credit Guarantee Fund (MSE)", "CGTMSE cover", "Counts at **any NPA stage** (Sub-standard, Doubtful, or Loss)."]]},
    {"p": "Example: ₹40L sub-standard MSE loan with ₹24L CGTMSE cover needs `16 × 15% = **₹2.4 lakh**`. **LGD** (Loss Given Default) never enters today’s sums (belongs to ECL from April 2027)."}]},
  {"t": "Order: suspense, security, cover", "at": 560, "b": [
    {"p": "Chilakaluripet Castings (MSME, D-2, 75% CGTMSE): ₹60L balance, ₹4L interest suspense; security ₹20L book less 25% haircut (₹15L) less ₹1L costs = ₹14L realisable."},
    {"steps": [
      ["Deduct suspense", "60 − 4 = ₹56L net balance."],
      ["Deduct security", "56 − 14 = ₹42L unsecured."],
      ["Apply 75% cover", "42 × 0.75 = ₹31.5L covered; ₹10.5L uncovered at 100%."],
      ["Add secured 40%", "14 × 0.40 = ₹5.6L; Total = **₹16.1 lakh**."]]},
    {"p": "If realisable security falls to ₹4L (< 10% of ₹60L), ignore security (Loss): 75% CGTMSE covers ₹42L of ₹56L, leaving **₹14 lakh**."},
    {"trap": "Interest suspense is **never** a provision; deduct it first, then security, then cover."}]},
  {"t": "Restructuring & upgrade watch", "at": 789, "b": [
    {"p": "A standard loan restructured drops to **Sub-standard** at once; a restructured NPA keeps its class and keeps ageing."},
    {"head": ["Rule", "Requirement"], "row": [
      ["Monitoring period (upgrade)", "≥ 10% repaid (incl. capitalised interest) AND ≥ 1 clean year"],
      ["MSME < ₹25 crore", "1 year clean payment from first instalment"],
      ["CC / OD clean test", "Balance not above limit/DP > 30 consecutive days"],
      ["Rating (large loans)", "≥ ₹100 cr: 1 agency ≥ BBB−; ≥ ₹500 cr: 2 agencies"],
      ["Specified period & default", "Watch runs to 20% repaid; default adds 15% extra provision after 30d review"]]}]},
  {"t": "IBC 2016 & SARFAESI Act 2002", "at": 928, "b": [
    {"p": "Insolvency and Bankruptcy Code (**IBC**, 2016; amended May 2026) starts CIRP at **NCLT** (National Company Law Tribunal; decides in 14 days). Promoters lose control to an Insolvency Professional; Committee of Creditors decides."},
    {"head": ["Section / Law", "What it does"], "row": [
      ["IBC Sec 7 / 9 / 10", "Filing by Financial creditor (bank) / Operational creditor / Corporate debtor"],
      ["IBC Sec 14", "Moratorium freezes suits, asset sales, and SARFAESI recovery"],
      ["IBC Sec 12", "180 days for plan, max **330 days** incl. court time (old 270d trap), else liquidation"],
      ["SARFAESI Act, 2002", "Recover secured NPA without court after a **60-day notice**"]]}]},
  {"t": "ARCs, NARCL and IDRCL", "at": 1040, "b": [
    {"p": "Every Asset Reconstruction Company (**ARC**) registers with RBI, needs **₹300 crore** own funds, and must recover in **5 years** (max **8 years**)."},
    {"head": ["Feature", "NARCL / IDRCL rule"], "row": [
      ["Target loans & ownership", "Large bad loans > ₹500 crore; PSBs hold 51% in NARCL"],
      ["IDRCL (recovery agent)", "PSBs/FIs hold ≤ 49%; private lenders hold the rest"],
      ["Payment structure", "15% cash + 85% Security Receipts (SRs)"],
      ["Govt of India guarantee", "Up to ₹30,600 crore on NARCL SRs for 5 years"]]},
    {"key": "NARCL follows all RBI ARC rules; only the Government guarantee on its SRs sets it apart."}]},
  {"t": "Worked case: branch portfolio", "at": 1193, "b": [
    {"p": "Guntur branch, 31 Mar 2026 (₹ crore). Standard: Farm/housing 200 (0.25%), Small/micro 100 (0.25%), Medium 50 (0.40%), CRE-RH 40 (0.75%), CRE 60 (1%)."},
    {"steps": [
      ["Standard provision", "0.50 + 0.25 + 0.20 + 0.30 + 0.60 = **₹1.85 crore** (stays out of PCR)."],
      ["NPA 1: ₹20 cr (Sep 2025, unsec)", "6m Sub-std unsecured (25%) = ₹5 cr."],
      ["NPA 2: ₹40 cr (Mar 2023, ₹15 cr sec)", "D-2: 25×100% + 15×40% = ₹31 cr."],
      ["NPA 3: ₹10 cr (Mar 2021, ₹6 cr sec)", "D-3 (4y doubtful): 100% = ₹10 cr. Total = **₹46 cr**."],
      ["Gross, Net & PCR", "Gross ₹70 cr; Net **₹24 cr**; PCR = 46 ÷ 70 = **65.71%**."]]}]},
  {"t": "Your turn: five questions", "at": 1401, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Export loan ₹90L, interest suspense ₹6L, doubtful 9 months, realisable security ₹34L, ECGC cover 60%. Find total provision.",
      "MSME loan ₹40L, interest suspense ₹4L, CGTMSE cover 75%, realisable security ₹3L. Find total provision.",
      "A loan turned NPA on 31 December 2022. Which asset class is it in on 31 March 2026?",
      "Gross NPAs ₹250 crore, specific provisions ₹150 crore, standard provisions ₹20 crore. Find PCR.",
      "A ₹150 crore restructured loan repays 12% in 14 clean months; one agency rates it BB+. Can it be upgraded?"]}]},
  {"t": "The answers, with the reason", "at": 1401, "b": [
    {"ask": [
      "**₹28.5 lakh.** Net ₹84L − ₹34L = ₹50L unsecured; 60% ECGC leaves ₹20L at 100%; plus 25% (D-1) of ₹34L (₹8.5L).",
      "**₹9 lakh.** ₹3L < 10% of ₹40L → Loss, ignore security. Net ₹36L; 75% CGTMSE covers ₹27L, leaving ₹9L at 100%.",
      "**D-2.** Sub-standard to Dec 2023, then 2 years 3 months in doubtful.",
      "**60%.** 150 ÷ 250 × 100 = 60%; exclude ₹20 crore standard provisions.",
      "**No.** Loans ≥ ₹100 crore require investment grade (BBB− or better); BB+ is below that."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1556, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Deduction order in NPA sums?", "Interest suspense → realisable security → guarantee"],
      ["Secured rates: D-1, D-2, D-3?", "25%, 40%, 100% (unsecured always 100%)"],
      ["ECGC vs CGTMSE stage rule?", "ECGC: Doubtful only; CGTMSE: any NPA stage"],
      ["Standard provisions in Net NPA/PCR?", "Never included (sit in Schedule 5)"],
      ["Restructured upgrade & watch end?", "Upgrade: ≥ 10% & 1 yr; watch ends at 20%"],
      ["IBC bank filing & outer cap?", "Section 7; 330 days incl. court time"],
      ["SARFAESI notice period?", "60 days"],
      ["ARC min funds & recovery cap?", "₹300 crore; 5 years (max 8)"],
      ["NARCL payment & Govt guarantee?", "15% cash + 85% SRs; ₹30,600 cr for 5 yrs"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
