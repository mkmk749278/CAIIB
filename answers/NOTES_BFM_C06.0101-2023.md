{"id": "C06", "title": "Duration, Modified Duration, Convexity & BPV", "line": "Measure bond risk in years, percent, and rupees on a basic calculator.", "video": "d8GVmNkZMx4", "rule": "Rules as at 31 December 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Bond risk: years, %, rupees", "arms": [
      ["Macaulay duration", ["PV-weighted balance point in years", "Always ≤ maturity; equals for zero-coupon", "Higher coupon or yield shortens it"]],
      ["Modified duration", ["Macaulay ÷ (1 + periodic yield)", "% price change per 1% yield move", "Match denominator to coupon frequency"]],
      ["Convexity & shortcuts", ["Convexity always adds to return", "Effective duration for callable bonds", "Par-bond shortcut skips the table"]],
      ["BPV & portfolio", ["BPV = Market Value × MD × 0.0001", "Portfolio MD is market-value weighted", "RBI deleted 0.25% PV01 cap Oct 2026"]]]}}]},
  {"t": "Macaulay duration: the pivot", "at": 88, "b": [
    {"p": "Macaulay duration is the present-value-weighted average time, in years, to recover a bond’s purchase price. Think of a plank balanced on a pivot."},
    {"head": ["Lever", "Effect on duration"], "row": [
      ["Zero-coupon bond (e.g. 5-yr STRIP)", "Duration equals maturity (5 years)"],
      ["Higher coupon", "Shorter duration (more early cash)"],
      ["Longer maturity", "Longer duration (bigger price swing)"],
      ["Higher yield", "Shorter duration"]]},
    {"key": "Duration is always ≤ maturity, and equals maturity only for a zero-coupon bond."}]},
  {"t": "Computing duration by table", "at": 154, "b": [
    {"p": "Bond A: ₹100 face, 3 years, 8% annual coupon, 8% yield to maturity (YTM). Discount each cash flow by 1.08."},
    {"head": ["Year", "PV (₹)", "Year × PV"], "row": [
      ["1 (₹8)", "7.41", "7.41"],
      ["2 (₹8)", "6.86", "13.72"],
      ["3 (₹108)", "85.73", "257.20"],
      ["Total", "100.00", "278.33"]]},
    {"p": "Macaulay duration = 278.33 ÷ 100 = **2.78 years** (vs 3 years for zero-coupon Bond B). For half-yearly G-secs: halve coupon and yield, number periods 1 to 2n, divide by price, then divide by 2 for years."}]},
  {"t": "Modified duration: % risk", "at": 291, "b": [
    {"p": "Modified Duration (MD) = Macaulay Duration ÷ (1 + periodic yield). Percentage price change = **−MD × yield change**."},
    {"calc": {"t": "Semi-annual G-sec: MacD 4.2 yrs, 7% YTM", "keys": ["4.2", "÷", "1.035", "="], "a": "4.06", "note": "40 bps rise: −4.06 × 0.40 = −1.62% price change."}},
    {"trap": "Using 1.07 instead of 1.035 gives 3.93, the classic trap. Also ignore the coupon rate; only YTM enters MD."}]},
  {"t": "Convexity: the curved see-saw", "at": 427, "b": [
    {"p": "Duration works best for small, **parallel** yield shifts. Real price-yield curves bend (**convexity**): on big hikes actual falls are smaller, and on big drops actual gains are larger."},
    {"calc": {"t": "Convexity add-back: Conv 30, +1% hike", "keys": ["0.5", "×", "30", "×", "0.01", "×", "0.01", "="], "a": "0.0015 (0.15%)", "note": "With MD 4.5: −4.50% + 0.15% = −4.35% net fall."}},
    {"key": "Convexity adjustment is always added, whether yields rise or fall."}]},
  {"t": "Effective duration for options", "at": 490, "b": [
    {"p": "When a bond lets the issuer repay early, cash flows shift with rates, so Macaulay duration fails. Use **effective duration**: price gap ÷ (2 × current price × yield shift)."},
    {"calc": {"t": "Price ₹100; −0.5% gives ₹102.1, +0.5% gives ₹98.1", "keys": ["102.1", "−", "98.1", "=", "÷", "2", "÷", "100", "÷", "0.005", "="], "a": "4"}},
    {"key": "Test the bond’s price slightly down and slightly up in yield."}]},
  {"t": "Par-bond shortcut for MD", "at": 580, "b": [
    {"p": "For a bond trading **at par** (coupon = yield), skip the table. Example: 5-year 8% semi-annual par bond (10 half-years at 4%). First key `1 ÷ 1.04` ten times = **0.6756**."},
    {"calc": {"t": "Modified Duration directly in years", "keys": ["1", "−", "0.6756", "=", "÷", "0.04", "÷", "2", "="], "a": "4.055 (~4.06)"}},
    {"trap": "This shortcut gives MD directly with no second division, but works **only** when coupon equals yield."}]},
  {"t": "BPV (PV01): risk in rupees", "at": 636, "b": [
    {"p": "Basis Point Value (BPV or PV01) = rupee change for a 1 basis point (0.01%) yield move: **Market Value × MD × 0.0001** (₹1,000 × MD per ₹1 crore)."},
    {"calc": {"t": "₹1 crore bond, MD 4.5, +25 bps loss", "keys": ["10000000", "×", "4.5", "×", "0.0001", "×", "25", "="], "a": "₹1,12,500", "note": "BPV is ₹4,500/bp. Reverse: ₹25,000 ÷ 25 bps = ₹1,000 BPV."}},
    {"p": "RBI deleted its old 0.25% of net worth PV01 cap on rupee derivatives on **19 October 2026**; Board limits now govern."},
    {"trap": "Always use **market value**, never face value, and never drop a zero (0.001 makes BPV 10× too large)."}]},
  {"t": "Portfolio duration & desk swap", "at": 828, "b": [
    {"p": "Portfolio MD is the **market-value-weighted average**, never a plain average. Portfolio BPV is the sum of each bond’s BPV."},
    {"head": ["Bond (₹10 cr desk)", "Weight × MD", "BPV (₹)"], "row": [
      ["Bond X: ₹5 cr, MD 2.4", "0.5 × 2.4 = 1.2", "12,000"],
      ["Bond Y: ₹3 cr, MD 5.0", "0.3 × 5.0 = 1.5", "15,000"],
      ["Bond Z: ₹2 cr, MD 8.0", "0.2 × 8.0 = 1.6", "16,000"],
      ["Portfolio total", "MD = 4.3", "43,000"]]},
    {"p": "+30 bps loss = 43,000 × 30 = **₹12,90,000**. Swapping Z for a 91-day T-Bill (MD 0.25) cuts MD to **2.75**. To **immunise** a 2-year holding period, match portfolio duration to 2 years and rebalance."}]},
  {"t": "Worked case: half-yearly G-sec", "at": 1020, "b": [
    {"p": "₹5 crore face value, 2-year G-sec, 8% semi-annual coupon (₹4 per period), 6% YTM (3% per period, 4 periods)."},
    {"steps": [
      ["Bond price", "PVs at 3%: 3.88 + 3.77 + 3.66 + 92.40 = **₹103.72**."],
      ["Macaulay D", "Weighted PVs (3.88 + 7.54 + 10.98 + 369.61) = 392 ÷ 103.72 = 3.78 half-years ÷ 2 = **1.89 years**."],
      ["Modified D", "1.89 ÷ 1.03 = **1.83** (not ÷ 1.06 = 1.78)."],
      ["BPV & loss", "Market value ≈ ₹5.19 cr × 1.83 × 0.0001 ≈ **₹9,500**/bp; +40 bps ≈ **₹3,80,000**."]]}]},
  {"t": "Your turn: six questions", "at": 1181, "b": [
    {"p": "Answer them on paper first. The next page has the answers."},
    {"ask": [
      "A bond book drops ₹36,000 when yields rise 0.20%. What is its BPV?",
      "An annual bond has 9% coupon, 10% YTM, and Macaulay duration 4.4 years. Find its Modified Duration.",
      "Three statements: (1) zero-coupon duration equals maturity; (2) higher coupon gives longer duration; (3) coupon bond duration can exceed maturity. Which are correct?",
      "A bond has ₹1,000 face value, ₹950 market price, and MD 4. What is its BPV?",
      "A half-yearly G-sec has Macaulay duration 5.20 years and 8% YTM. Yields fall 25 bps. Find % price change.",
      "A desk holds ₹6 crore of MD 3 and ₹4 crore of MD 5.5. Find portfolio MD."]}]},
  {"t": "The answers, with the reason", "at": 1181, "b": [
    {"ask": [
      "**₹1,800.** 0.20% is 20 bps; 36,000 ÷ 20 = ₹1,800.",
      "**4.** 4.4 ÷ 1.10 = 4; ignore the 9% coupon distractor.",
      "**1 only.** Higher coupon shortens duration, and a coupon bond’s duration always stays below maturity.",
      "**₹0.38 (38 paise).** Use market price: 950 × 4 × 0.0001 = ₹0.38.",
      "**+1.25% rise.** MD = 5.20 ÷ 1.04 = 5; −5 × (−0.25%) = +1.25%.",
      "**4.** (0.6 × 3) + (0.4 × 5.5) = 1.8 + 2.2 = 4 (not plain average 4.25)."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1362, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [
      ["Zero-coupon bond duration?", "Equals maturity"],
      ["Higher coupon or yield does what?", "Shortens duration"],
      ["Half-yearly MD denominator?", "1 + (YTM ÷ 2), never 1 + YTM"],
      ["Convexity sign on hikes & drops?", "Always positive (added)"],
      ["Par-bond shortcut condition?", "Coupon = yield; gives MD directly"],
      ["BPV formula & ₹1 cr shortcut?", "Market Value × MD × 0.0001; ₹1,000 × MD"],
      ["RBI 0.25% PV01 derivative cap?", "Deleted on 19 October 2026"],
      ["Portfolio MD weighting?", "Market-value weighted, never plain average"],
      ["How to immunise a holding period?", "Match portfolio duration to period & rebalance"]]}]}
 ]}

MODEL: Gemini 2
DOUBTS: None.
