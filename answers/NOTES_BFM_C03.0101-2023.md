{"id": "C03", "title": "T-Bills, CMBs, auctions and discount yields", "line": "Read RBI auctions and price any T-Bill, CMB, CP, or CD cleanly.", "video": "_d2fJqTKv4U", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Discount bills & auctions", "arms": [
      ["T-Bills & CMBs", ["Central Govt only; weekly 91, 182, 364d", "Minimum ₹10,000; CMBs < 91d, SLR only", "No non-competitive window for CMBs"]],
      ["RBI e-Kuber auctions", ["All GoI issues: Multiple Price (Apr 2024)", "Retail non-comp: 5% GoI, 10% SDL, weighted avg", "Yield (new) vs price (re-issue/T-Bill)"]],
      ["Yield & price sums", ["Actual / 365 always, even leap years", "Rear-ended: divide by purchase price P", "Price = 100 ÷ (1 + Y × D ÷ 36,500)"]],
      ["CP & CD rules", ["Demat only, multiples of ₹5 lakh", "7-day buyback floor for CP & bank CDs", "No bank loans on CDs; AIFIs cannot buy back"]]]}}]},
  {"t": "T-Bills and CMBs side by side", "at": 81, "b": [
    {"p": "Issued at discount, redeemed at par; managed by RBI’s Internal Debt Management Department (Mar 2025 General Notification covers dated G-secs, T-Bills, CMBs)."},
    {"sides": [
      ["Central Govt only", "Treasury Bills", "Weekly Wednesday e-Kuber auctions (T+1 in RBI books): **91, 182, 364 days**; min **₹10,000** (not ₹25,000). **14-day Intermediate T-Bills** are non-marketable (States/UTs only)."],
      ["Temporary cash gaps", "Cash Management Bills", "First issued May 2010; **< 91 days**; min **₹10,000**; T+1; repo & **SLR-eligible** (BR Act Sec 24); **no non-competitive window**."]]},
    {"trap": "“CMBs count for CRR, or retail can place non-competitive CMB bids.” Wrong! CMBs count for **SLR only**, and are **competitive only**."}]},
  {"t": "Auction lanes and bidding", "at": 296, "b": [
    {"p": "Competitive bidders (banks, Primary Dealers, mutual funds, insurers) quote price/yield. Non-competitive retail investors (no SGL) bid amount only via aggregator or **RBI Retail Direct** (mobile app + UPI)."},
    {"head": ["Non-competitive group", "Reservation & cap"], "row": [
      ["Retail in GoI G-secs & T-Bills", "Up to **5%** within notified amount (dated G-sec single bid cap **₹2 crore**)"],
      ["Retail in State Dev Loans (SDLs)", "**10%** reserved (Tuesday auctions); single bid cap **1%** of issue"],
      ["States, PFs, foreign central banks", "T-Bill non-competitive **outside** notified amount, no cap"],
      ["RRBs & Co-op Banks", "Non-competitive in **dated G-secs only**, never T-Bills"]]},
    {"key": "Non-competitive bidders always pay the **weighted average price or yield** of winning competitive bids, never the cut-off."}]},
  {"t": "Multiple Price & auction types", "at": 423, "b": [
    {"p": "**Yield-based**: brand-new G-sec (cut-off yield = coupon). **Price-based**: re-issued G-sec (fixed coupon) and **all T-Bills**. **Spread-based**: new Floating Rate Bonds."},
    {"key": "From **1 April 2024**, **all Government of India auctions** (dated G-secs and T-Bills) use **Multiple Price**: each winner pays their own bid (overbidding costs money)."},
    {"p": "Example (₹10 cr T-Bill, cut-off 98.40): Bank A bids 98.50 (pays ₹9.85 cr); Bank B bids 98.40 (pays ₹9.84 cr, ₹1 lakh less). Secondary trades clear on CCIL via **DvP-3**."},
    {"trap": "“Benchmark 10-year G-secs still use Uniform Price.” That July 2021 rule ended on **1 April 2024**; all GoI issues are **Multiple Price**."}]},
  {"t": "Yield from price: Actual/365", "at": 595, "b": [
    {"p": "Always use **Actual / 365** (even in leap years) and **rear-ended** yield: divide discount by **purchase price P**, never 100. Price up -> yield down."},
    {"calc": {"t": "91-day T-Bill at ₹98.75 (discount ₹1.25)", "keys": ["1.25", "÷", "98.75", "×", "365", "÷", "91", "×", "100", "="], "a": "5.0772%"}},
    {"calc": {"t": "42-day CMB at ₹99.30 (discount ₹0.70)", "keys": ["0.70", "÷", "99.30", "×", "365", "÷", "42", "×", "100", "="], "a": "6.1262%"}},
    {"trap": "Dividing by 100 (5.0137%) or using 360 days (5.0077%) are both wrong. Always divide by **P** on **365 days**."}]},
  {"t": "Price from yield: the reverse", "at": 685, "b": [
    {"p": "**Price = 100 ÷ (1 + Yield × Days ÷ 36,500)**. Example: 182-day T-Bill at 6.50% target yield:"},
    {"calc": {"t": "Step 1: build the divisor", "keys": ["6.5", "×", "182", "÷", "36500", "+", "1", "="], "a": "1.032411"}},
    {"calc": {"t": "Step 2: divide 100 by the divisor", "keys": ["100", "÷", "1.032411", "="], "a": "₹96.8607"}},
    {"trap": "Subtracting discount straight from 100 gives ₹96.7589 (front-ended and wrong)."}]},
  {"t": "CP & CD rules (2024–2026)", "at": 819, "b": [
    {"p": "Under FIMMDA’s 2026 Handbook, CP and CD use the exact same rear-ended Actual/365 formula (4 decimals)."},
    {"head": ["Instrument", "Current RBI rules"], "row": [
      ["Both CP & CD", "Demat only, multiples of **₹5 lakh** (old ₹1 lakh CD minimum ended 2021)"],
      ["Commercial Paper (CP)", "**7d to 1y**, SCB as IPA, min rating **A3**; dual rating > ₹1,000 cr ended; buyback after **7 days** (not 30)"],
      ["Bank CDs (SCB/RRB/SFB)", "Negotiable (unlike FD); **7d to 1y**; buyback after **7 days**; **no bank loans against CDs**"],
      ["AIFI CDs (Nov 2025)", "**1 to 3 years**; AIFIs **cannot buy back** their own CDs"]]},
    {"p": "Worked CP: 90-day ₹50 lakh at 7.30% -> divisor 1.018 -> price ₹98.2318 -> proceeds **₹49,11,590**."}]},
  {"t": "One full case: T-Bill vs CP", "at": 1020, "b": [
    {"p": "Quote A: 182-day T-Bill, ₹25 cr face value, cost ₹24.22 cr. Quote B: 60-day CP (A3), ₹25 lakh face value, price ₹98.90."},
    {"steps": [
      ["T-Bill price/100", "24.22 ÷ 25 × 100 = **₹96.88** (discount ₹3.12)."],
      ["T-Bill yield", "3.12 ÷ 96.88 × 365 ÷ 182 × 100 = **6.4587%** (~6.46%)."],
      ["CP yield", "(100 − 98.90 = 1.10) ÷ 98.90 × 365 ÷ 60 × 100 = **6.7661%** (~6.77%, +31 bps)."],
      ["CP cash paid", "₹25,00,000 × 0.989 = **₹24,72,500** (₹25,00,000 back at maturity)."]]}]},
  {"t": "Your turn: six questions", "at": 1166, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "A 91-day T-Bill is bought at ₹98.35. Find its annualised yield to 2 decimals.",
      "182-day T-Bill winning bids: ₹600 cr at 96.80 and ₹400 cr at cut-off 96.70. What price and cash does a ₹5 lakh retail non-competitive bidder pay?",
      "A bank issues a 73-day CD of ₹20 lakh at 7% yield. Find price per 100 (4 decimals) and proceeds.",
      "A bank buys a 56-day CMB at ₹99.10. Find its annualised yield to 2 decimals.",
      "A bank issues a 146-day CD of ₹10 lakh at 7.50%. Find price per 100 and proceeds.",
      "Can an AIFI buy back its own CD, or can a bank lend against a CD?"]}]},
  {"t": "The answers, with the reason", "at": 1166, "b": [
    {"ask": [
      "**6.73%.** (1.65 ÷ 98.35) × (365 ÷ 91) × 100 = 6.7292%.",
      "**96.76; ₹4,83,800.** Weighted avg = (600×96.8 + 400×96.7) ÷ 1,000 = 96.76 (not cut-off); × 5,00,000 ÷ 100.",
      "**₹98.6193; ₹19,72,386.** 7 × 73 ÷ 36,500 = 0.014; 100 ÷ 1.014 = 98.6193; × 20 lakh ÷ 100.",
      "**5.92%.** (0.90 ÷ 99.10) × (365 ÷ 56) × 100 = 5.9193%.",
      "**₹97.0874; ₹9,70,874.** 7.5 × 146 ÷ 36,500 = 0.03; 100 ÷ 1.03 = 97.0874; × 10 lakh ÷ 100.",
      "**No to both.** AIFI CD buyback is barred (Nov 2025), and loans against CDs are prohibited unless RBI permits."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1400, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Three weekly T-Bill tenors & min bid?", "91, 182, 364 days; ₹10,000 minimum"],
      ["CMBs: tenor, SLR/CRR, non-comp?", "< 91 days; SLR only (never CRR); no non-comp window"],
      ["Retail non-comp share: GoI vs SDL?", "5% GoI (₹2 cr G-sec cap); 10% SDL (1% single cap)"],
      ["Price paid by non-competitive bidders?", "Weighted average of winning competitive bids"],
      ["Current GoI auction pricing method?", "Multiple Price for all GoI issues (since 1 Apr 2024)"],
      ["Day-count & divisor for bill yield?", "Actual / 365 (always); divide by purchase price P"],
      ["CP & CD minimum lot size?", "₹5 lakh and multiples (demat only)"],
      ["Buyback floor for CP & bank CDs?", "After 7 days (AIFIs cannot buy back their CDs)"],
      ["Minimum CP rating & IPA?", "A3 rating; Scheduled Commercial Bank as IPA"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
