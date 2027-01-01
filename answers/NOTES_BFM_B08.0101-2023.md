{"id": "B08", "title": "Full Capital Adequacy Case: CRAR to Dividend", "line": "Build clean capital layers, test shortfalls, leverage, and dividend caps.", "video": "URE2zz-VFQY", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Capital sheet: CRAR to dividend", "arms": [
      ["Four upfront checks", ["Sort capital layers; deduct goodwill", "Multiply only charges by 12.5, never RWA", "Check bar: minimum, CCB, Pillar 2, D-SIB"]],
      ["Clean Tier 2 & ratios", ["Specific provisions 0%; general cap 1.25% credit RWA", "Last-5y Tier 2 bond: −20% discount per year", "Extra AT1/T2 count, but T2 never fixes T1"]],
      ["Pushes & dividends", ["Largest rupee gap governs; CCB needs CET1", "Adjusted PAT = PAT − 50% of Net NPA", "D-SIB zed: SBI 0.8%, HDFC 0.4%, ICICI 0.2%"]],
      ["Leverage & Pillar 2", ["Leverage = Tier 1 ÷ unweighted exposure", "Floors: 4% D-SIB, 3.5% others", "Pillar 1: credit, market, operational only"]]]}}]},
  {"t": "Four checks before any key", "at": 91, "b": [
    {"steps": [
      ["1. Layers", "Sort capital into CET1, AT1, Tier 2; deduct goodwill/intangibles/losses from CET1."],
      ["2. Labels", "Ready RWA enters as is; only **capital charges** multiply by **12.5** (never old 11.11)."],
      ["3. Bar", "Check whether plain minimums, +2.5% CCB, Pillar 2 add-on, or D-SIB zed applies."],
      ["4. Ask", "Read exact ask; ignore decoys like Total Assets."]]},
    {"key": "Multiply only a capital charge by 12.5, never ready RWA."}]},
  {"t": "Godavari Bank: clean layers", "at": 147, "b": [
    {"p": "Credit RWA **₹10,000 cr**; market charge **₹80 cr**; op charge **₹120 cr** -> Total RWA = 10,000 + 12.5 × 200 = **₹12,500 cr**."},
    {"head": ["Layer", "Items counted (Godavari Bank)", "₹ crore"], "row": [
      ["CET1", "Equity 300 + premium 250 + statutory 280 + free 245 − goodwill 50", "1,025"],
      ["AT1", "Perpetual non-cumulative preference shares (Tier 1 = 1,275)", "250"],
      ["Tier 2", "General prov. 150 capped at 1.25% of 10k credit RWA = 125; specific prov. 90 = 0; 3.5y bond 250 × 60% = 150", "275"]]},
    {"p": "Ratios on ₹12,500 cr: CET1 **8.2%**, Tier 1 **10.2%**, Total **12.4%** (all clear 8 / 9.5 / 11.5%)."}]},
  {"t": "Tier 2 traps & layer slots", "at": 413, "b": [
    {"p": "**General provisions** (standard/floating/unhedged FX/country) cap at **1.25% of credit RWA**; **specific provisions** = **0**."},
    {"p": "Last-5y Tier 2 bonds take **20% discount/year** (3.5y left = 40% off, **60%** counts)."},
    {"p": "Inside 9% minimum, max AT1 slot is **1.5%** of RWA. Extra AT1/T2 count, but **Tier 2 never plugs Tier 1**. Zero AT1 forces CET1 to plug Tier 1, shrinking CCB."},
    {"trap": "“Count the 40% discount or apply 1.25% to total RWA.” Wrong. 60% counts, and 1.25% is on **credit RWA**."}]},
  {"t": "2026 Dividend Directions", "at": 752, "b": [
    {"p": "**Adjusted PAT** = PAT − **50% of Net NPA**. Godavari: PAT ₹200 cr − half of ₹120 cr Net NPA = **₹140 cr**."},
    {"p": "First dividend band: CET1 **above 8% + zed** up to **10% + zed** -> max **20% of Adjusted PAT** (overall cap: **75% of PAT**). Godavari (non-D-SIB, zed = 0, CET1 8.2%): 20% × ₹140 cr = **₹28 crore**."},
    {"p": "**D-SIB surcharges (zed)**: **SBI 0.8%**, **HDFC Bank 0.4%**, **ICICI Bank 0.2%** (all CET1). If Godavari were bucket 2 (zed 0.4%), floor shifts to **8.4%**, cutting dividend to **zero**."}]},
  {"t": "Worked push: 20% RWA growth", "at": 892, "b": [
    {"p": "RWA grows 20% to **₹15,000 cr** (CET1 1,025; T1 1,275; Total 1,550)."},
    {"steps": [
      ["Ratios", "CET1 **6.83%**, T1 **8.5%**, CRAR **10.33%** (breaks CCB)."],
      ["Gaps", "CET1 short **175**; T1 short **150**; CRAR short **175**. Largest gap (**₹175 cr**) governs, in **CET1** only."],
      ["Conserve", "6.83% sits in 3rd CCB quarter (6.75 to 7.375%): retain **60%**; equity dividend **0**."]]}]},
  {"t": "Pillar 2 add-on & D-SIB push", "at": 1127, "b": [
    {"p": "At ₹12,500 cr RWA (CET1 8.2%, CRAR 12.4%):"},
    {"sides": [
      ["+1% Pillar 2 add-on", "₹12.5 cr", "Bar rises to 12.5%; 0.1% gap = ₹12.5 cr. Includes stress tests."],
      ["D-SIB Bucket 2 (+0.4%)", "₹25 cr CET1", "CET1 bar rises to 8.4%; 0.2% gap = ₹25 cr; dividend = 0."]]},
    {"trap": "“AT1 bonds fix a CCB breach.” Wrong. Only **CET1** cures a CCB shortfall."}]},
  {"t": "Leverage ratio & Pillar 1 vs 2", "at": 1376, "b": [
    {"p": "**Leverage Ratio** = **Tier 1 Capital ÷ Unweighted Exposure** (never total capital, never RWA). Floors: **4%** for **D-SIBs**, **3.5%** for **non-D-SIBs**."},
    {"calc": {"t": "Godavari: Tier 1 ₹1,275 cr ÷ ₹34,000 cr exposure", "keys": ["1275", "÷", "34000", "×", "100", "="], "a": "3.75%", "note": "Passes non-D-SIB (3.5%); fails D-SIB (4%, needs ₹1,360 cr T1, short ₹85 cr)."}},
    {"p": "**Pillar 1** captures only **credit, market, operational** risk. **Pillar 2** covers IRRBB, credit concentration, liquidity, **settlement**, reputational, and **strategic** risk."}]},
  {"t": "Your turn: six questions", "at": 1660, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "CET1 ₹520 cr on ₹8,000 cr RWA. Ratio and minimum earnings conservation %?",
      "₹200 cr Tier 2 bond with 1.5 years left. Amount in Tier 2?",
      "Credit RWA ₹9,000 cr, market RWA ₹1,500 cr, operational charge ₹100 cr. Total RWA?",
      "Bucket-1 D-SIB (zed 0.2%) has 10.1% CET1. Max dividend % of Adjusted PAT?",
      "Tier 1 ₹1,350 cr (AT1 ₹270 cr), T1 ratio 9%, total assets ₹22,000 cr. CET1 and RWA?",
      "Between settlement, credit, operational, and strategic risk, which two are Pillar 1?"]}]},
  {"t": "The answers, with the reason", "at": 1660, "b": [
    {"ask": [
      "**6.5%; retain 80%.** Sits in 2nd CCB quarter (above 6.125% to 6.75%).",
      "**₹40 crore.** 1 to 2 years left = 80% discount, so 20% counts.",
      "**₹11,750 crore.** Market ₹1,500 is ready RWA; only op charge ₹100 × 12.5 = 1,250.",
      "**Up to 20%.** Band shifts to >8.2% up to 10.2%; 10.1% sits inside.",
      "**CET1 ₹1,080 cr; RWA ₹15,000 cr.** 1,350 − 270; 1,350 ÷ 0.09 (ignore total assets).",
      "**Credit and operational.** Settlement and strategic sit in Pillar 2."]},
    {"p": "Got one wrong? Go back to that page, not the whole class."}]},
  {"t": "The night before the exam", "at": 1920, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["RWA vs capital charge?", "Ready RWA enters as is; charges × 12.5"],
      ["General provisions Tier 2 cap?", "1.25% of credit RWA (specific prov. = 0)"],
      ["Tier 2 bond last-5y rule?", "20% discount/year (3.5y -> 60% counts)"],
      ["Adjusted PAT for dividends?", "PAT minus 50% of Net NPA"],
      ["D-SIB surcharges (zed)?", "SBI 0.8%, HDFC 0.4%, ICICI 0.2% (CET1)"],
      ["Multiple ratio shortfalls?", "Largest rupee gap governs; CCB needs CET1"],
      ["Leverage ratio formula & floor?", "Tier 1 ÷ unweighted exposure; 4% D-SIB, 3.5% others"],
      ["Pillar 1 vs settlement risk?", "Pillar 1: credit, market, op; settlement is Pillar 2"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
