{"id": "C07", "title": "Stop-Loss, BPV, VaR, NOOPL & Settlement Risk", "line": "Set desk limits, compute stop-loss triggers, NOOPL, VaR, and settlement losses.", "video": "gH6gHhGG-Lw", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Treasury risk limits & controls", "arms": [
      ["Offices & stop-loss", ["Front deals, Back settles, Mid watches", "Board RMC sets limits; ALCO enforces", "Trigger bps = Stop-loss ÷ BPV"]],
      ["Forex desk limits", ["NOOPL ceiling 25% of capital; 9% charge", "AGL ceiling 6× capital across buckets", "Daylight limit exceeds overnight limit"]],
      ["Credit & settlement", ["Pre-settlement loss = replacement cost", "Settlement loss = full principal paid", "CLS (PvP) and CCIL (DvP) cure Herstatt"]],
      ["VaR & risk rules", ["VaR warns ahead; never worst loss", "Basel capital: 99%, 10-day (× √10)", "2-week leave; 5% ordinary broker cap"]]]}}]},
  {"t": "Why trading desks need brakes", "at": 55, "b": [
    {"p": "**Market risk** is loss from moving prices (interest rates, forex, bonds, shares, gold). Unlike a branch loan capped at principal plus interest, trading losses have no natural ceiling due to huge deal sizes, **leverage** (10× borrowed funds means a 10% drop wipes out equity), and rapid price moves."},
    {"head": ["Office", "Role"], "row": [
      ["Front Office", "Deals in bonds, forex, and derivatives"],
      ["Back Office", "Settles and confirms (no self-confirmation)"],
      ["Mid-Office", "Measures risk daily; reports independently to ALCO"]]}]},
  {"t": "Stop-loss and who sets it", "at": 171, "b": [
    {"p": "A **stop-loss** is a pre-fixed loss amount where a position must be cut, like a fuse. The **Board’s Risk Management Committee** approves limits yearly; **ALCO** (Asset Liability Committee) enforces them; Mid-Office watches and escalates."},
    {"calc": {"t": "₹100 cr bond, MD 5 (BPV ₹5 lakh), stop-loss ₹2 cr", "keys": ["20000000", "÷", "500000", "="], "a": "40 bps", "note": "Bigger BPV means fewer basis points to blow the fuse."}},
    {"trap": "Neither the dealer nor RBI sets stop-loss. Taking 1 bp as 0.1% instead of 0.01% gives 4 bps instead of 40."}]},
  {"t": "NOOPL and 9% capital charge", "at": 413, "b": [
    {"p": "Net Overnight Open Position Limit (**NOOPL**) caps currency risk left open overnight. RBI’s outer ceiling is **25% of total capital** (₹250 crore on ₹1,000 crore capital). Inside this ceiling, the Board sets limits and informs RBI; no prior RBI approval is needed."},
    {"p": "Multi-currency rule: convert each currency to rupees, sum all net longs, sum all net shorts, and take the **higher** total. Hold **9%** capital on that open position."},
    {"trap": "Never subtract shorts from longs, and never add longs and shorts together."}]},
  {"t": "Gap limits and daylight limit", "at": 472, "b": [
    {"p": "**Aggregate Gap Limit (AGL)** caps mismatched currency dates across months, up to **6× total capital** (strong-system banks may use PV01 and VaR buckets instead). A bucket gap = inflows minus outflows."},
    {"p": "Example: Month 1 (+8 million), Month 2 (−10 million). With an Individual Gap Limit of 9 million, **Month 2** breaches (ignore sign). Aggregate ignoring signs = 18 million."},
    {"key": "Daylight limit is larger than overnight limit (dealer can close at screen), while stop-loss caps intraday loss."}]},
  {"t": "Pre-settlement vs settlement", "at": 637, "b": [
    {"p": "**Credit risk** is the counterparty failing to pay. Deal: buy USD 1 million at ₹85 (₹8.50 crore) in 1 month."},
    {"sides": [["Fails before settlement day", "Pre-settlement risk", "Loss = replacement cost. At ₹86, loss is ₹10 lakh; at ₹84, loss is zero."], ["Fails on settlement day", "Settlement risk", "You paid ₹8.50 crore and got no dollars. Loss = full ₹8.50 crore principal."]]},
    {"p": "**Herstatt risk** (1974) is cured by **CLS** (Payment versus Payment) for forex, and **CCIL DvP** (I: gross/gross; II: gross bonds, net money; III: net/net) for Indian bonds. Counterparty limits cap credit risk."}]},
  {"t": "Value at Risk: advance warning", "at": 794, "b": [
    {"p": "**Value at Risk (VaR)** estimates how much a desk could lose tomorrow on a bad day (internal confidence: 95%–99%). A 1-day 99% VaR of ₹1 crore means on 99 of 100 normal days loss stays ≤ ₹1 crore; on 1 day it can exceed ₹1 crore."},
    {"sides": [["Looks back", "Back-testing", "Compares each day’s VaR with the desk’s actual loss."], ["Looks ahead", "Stress testing", "Tests rare crashes, like yields jumping 2% overnight."]]},
    {"trap": "“VaR is the worst possible loss and replaces stop-loss.” False. VaR warns before a loss, stop-loss acts after, and bank capital absorbs extreme crashes."}]},
  {"t": "Basel 10-day VaR scaling", "at": 1121, "b": [
    {"p": "For regulatory capital under **Basel** rules, VaR is fixed at **99% confidence** over a **10-day holding period**. Good and bad days partly cancel out, so multiply 1-day VaR by **√10** (≈ 3.16), never by 10."},
    {"calc": {"t": "1-day VaR ₹1 crore scaled to 10 days", "keys": ["10", "√", "×", "1", "="], "a": "₹3.16 crore"}},
    {"key": "Stretch 1-day VaR to 10 days by multiplying by square root of 10."}]},
  {"t": "Desk safeguards & control names", "at": 924, "b": [
    {"head": ["Control / Rule", "Requirement"], "row": [
      ["Mandatory dealer leave", "Continuous 2-week leave each year so another pair of eyes runs the book"],
      ["Deal-size cap", "Stops a single ticket from blowing the stop-loss fuse"],
      ["Ordinary broker cap", "Max 5% of yearly brokered deal value; breach recorded & reported to Board"],
      ["Primary Dealers (PDs)", "Exempt from 5% broker cap (trade for themselves, not as middlemen)"],
      ["Three exam control groups", "Organisational (3 offices); Position/stop-loss (desk); Exposure ceilings (outsiders)"]]}]},
  {"t": "Liquidity, FX & bond risks", "at": 982, "b": [
    {"head": ["Risk type", "Meaning"], "row": [
      ["Market liquidity risk", "Cannot sell an asset quickly without a steep discount"],
      ["Funding liquidity risk", "Bank itself runs short of cash to repay on time (ALCO watches)"],
      ["Transaction exposure", "Unsettled FX deals on the desk (covered by desk limits)"],
      ["Translation exposure", "Foreign branch books converted to rupees in accounts"],
      ["Economic exposure", "Long-term currency moves hurting borrowers’ future earnings"],
      ["Specific vs general risk", "Credit rating cut widens credit spread (specific); whole market move (general)"]]}]},
  {"t": "Worked case: Coastal Bank", "at": 1182, "b": [
    {"p": "Capital ₹800 crore, Board NOOPL 20% (₹160 crore). Bond desk: ₹60 crore, MD 4, stop-loss ₹1.20 crore. FX longs: USD ₹95 cr, GBP ₹45 cr; shorts: EUR ₹60 cr, JPY ₹50 cr."},
    {"steps": [
      ["Bond BPV", "60 crore × 4 × 0.0001 = **₹2,40,000** per bp."],
      ["Stop-loss trigger", "1,20,00,000 ÷ 2,40,000 = **50 bps**."],
      ["Net open position", "Longs ₹140 cr vs shorts ₹110 cr; higher = **₹140 crore** (within ₹160 cr)."],
      ["Capital charge (9%)", "140 crore × 0.09 = **₹12.60 crore**."]]}]},
  {"t": "Your turn: five questions", "at": 1339, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "Three statements: (1) NOOPL and AGL need prior RBI approval; (2) Board RMC approves market-risk limits and ALCO ensures they are kept; (3) Mid-Office reports to ALCO independently. Which are correct?",
      "Capital is ₹1,200 crore. Longs: USD ₹110 cr, GBP ₹70 cr; shorts: EUR ₹135 cr, CHF ₹65 cr. Find open position and 9% capital charge.",
      "A ₹50 crore bond book has MD 6 and stop-loss ₹75 lakh. How many basis points trigger it?",
      "Three statements: (1) CLS uses PvP; (2) DvP I is gross bonds, net money; (3) DvP III is net for both. Which are correct?",
      "Yearly brokered deals total ₹4,000 crore. What is the maximum for one ordinary broker?"]}]},
  {"t": "The answers, with the reason", "at": 1339, "b": [
    {"ask": [
      "**2 and 3 only.** The Board sets limits inside RBI’s ceilings and only informs RBI.",
      "**₹200 crore open; ₹18 crore capital.** Longs ₹180 cr vs shorts ₹200 cr (within 25% ceiling ₹300 cr); 9% of 200 = ₹18 crore.",
      "**25 bps.** BPV = 50 cr × 6 × 0.0001 = ₹3 lakh; 75 lakh ÷ 3 lakh = 25 bps.",
      "**1 and 3 only.** DvP I is gross for both; gross bonds with net money is DvP II.",
      "**₹200 crore.** 5% of ₹4,000 crore = ₹200 crore (Primary Dealers are exempt)."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1493, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Who sets vs enforces stop-loss?", "Board RMC sets; ALCO enforces; Mid-Office watches"],
      ["Stop-loss trigger formula?", "Stop-loss ÷ BPV"],
      ["NOOPL & AGL RBI outer ceilings?", "NOOPL 25% of capital; AGL 6× capital"],
      ["Multi-currency NOOPL & capital %?", "Higher of total longs or shorts; 9% capital"],
      ["Pre-settlement vs settlement loss?", "Replacement cost vs full principal paid"],
      ["What is VaR NOT?", "Never the worst possible loss"],
      ["Basel VaR confidence & scaling?", "99%, 10-day: multiply 1-day VaR by √10"],
      ["Ordinary broker cap & exemption?", "5% of yearly brokered value; PDs exempt"],
      ["Mandatory dealer leave?", "Continuous 2 weeks every year"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
