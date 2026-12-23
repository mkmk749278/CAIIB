# C03 · "T-Bills, CMBs, CP and CD: auctions and the sums" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_C1.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (2026-12-13, batch 6)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch6.md`), every edit checked; content review `course/bfm/_batches/review_batch6.md` 0 H / 1 M, fixed (N089 cue 'Sum 4'); Claude moved Gemini's inline holds into the cues (quizzes hold 8 s). Previous version kept as `script_class_c3.md`. Earlier: **c3 locked**, 2026-12-06: re-review `review_c2.md` ADOPT (0 H, 0 M, 4 L); Lows applied. **c2**, 2026-12-06: review `review_c1.md` ADOPT WITH FIXES (1 H, 5 M, 10 L) applied (CRR 90 % preview; warm-up answers C02b homework; CD loans voiced; greeting; N101; T-Bill calendar; traps); fact-sheet table rebuilt as a c2 section. Re-review c2 pending. Earlier: **c1 GEMINI DRAFT, gate PASS (after Gemini cut it from about 3,300 words), full review pending** (owner, 2026-11-24: "save as drafts, check later"). Not locked: do not voice until reviewed.
- **pq6 (2026-12-14) LOCKED: past-question pass, batch 6** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq6.md` 1 H / 5 M / 9 L fixed).
* Plan: course/bfm/C/plans_C.md §C03 (v3 depth pass; both v3 additions covered: C2.2 T-Bill auction/CMB features and C2.3 G-sec auction methods taught here once). Course order v4: C02b → C03 → C04.
* Syllabus: C2.2 (Money market products — T-Bills, CMBs, CP & CD discount/yield sums and auction rules), C2.3 (Securities market products — G-sec auction methods, taught here once and recalled later in bond valuation).
* Facts: C03_fact_sheet, rows cited as [F1]–[F30]. Sums: C03_numericals (verified two independent ways in Python Decimal). Practice: C03_practice.
* Rule version (opening card): "RBI Act, 1934 (ss. 20–21) · Government Securities Act, 2006 · GoI Consolidated General Notification (26 Mar 2025) · RBI NCB Scheme (12 Nov 2021) · RBI Multiple Price Auction Policy (1 Apr 2024; verified Oct–Nov 2026) · RBI CRR & SLR Directions, 2025 (updated 27 Nov 2026; 90 % daily minimum from 1 Dec 2026, RBI/2026-27/310) · T-Bill GN (26 May 2016) · RBI CP & NCD Master Direction, 2024 (eff. 1 Apr 2024) · RBI CD Master Direction, 2021 & AIFI Resource Raising Directions, 2025 (Nov 2025) · FIMMDA Handbook of Market Practices 2026 · as at 31 December 2026".
* Greeting / goodbye (new, verified unused in greetings.md and A21): greeting "Welcome in, everyone. Today the government borrows from us, one auction at a time, so keep your basic calculator out."; goodbye "Your auction board and discount bar are set. Close your calculator, take a breather, and I will meet you next class."
* Story: A bank officer checks the morning paper showing a 91-day Treasury Bill auction result at ₹98.75 (illustrative). Two colleagues disagree on the yield: one divides ₹1.25 by ₹100 face value; the other divides by ₹98.75 purchase price. Who is right, and what does the bank actually earn? All names, prices, yields, and amounts are illustrative.
* Holds: questions 3–5 s; one-step sums 8 s; "your turn" numerical 15 s; blank mind map 5 s.
* Say it right: "T-Bill" as "Tee-Bill"; "C-M-B"; "I-T-B"; "G-Sec" as "Gee-Sek"; "S-L-R"; "C-R-R"; "E-Kuber" as "Ee-Koo-ber"; "C-C-I-L"; "N-C-B"; "F-R-B"; "C-P"; "C-D"; "I-P-A"; "A-I-F-I"; "FIMMDA" as "FIM-da"; "ninety-eight seventy-five" for ₹98.75.
* Not in this video: Call, notice, term money limits, repo collateral, and TREPS (earlier in this module); LAF corridor, Oct 2025 liquidity framework, and SOFR benchmarks (last class); CRR/SLR/NDTL calculation and 90 % daily CRR minimum (99 % from 16 Oct to 30 Nov 2026) (next class); dated G-Sec clean/dirty price, YTM, and STRIPS (later in this module).
* Length: 1,860 spoken words (exact count verified by linter; 0 lines > 25 words; 0 spoken lesson codes) + ~2.6 min of holds ≈ 14.8 min at 150 wpm. Chapters: warm-up (~1.2 min) · opening (~0.5 min) · Ch 1 Discount instruments & tenors (~3.1 min) · Ch 2 The auction (~3.7 min) · Ch 3 Yield & price sums (~3.3 min) · Ch 4 CP & CD sums and traps (~2.1 min) · close (~1.1 min).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable picture: a discount bar rising from Purchase Price to ₹100 Face Value beside an auction board with competitive bids stacked in a column.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 15 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · Thursday morning at your treasury desk. The auction sheet shows a ninety-one-day Treasury Bill allotted at ninety-eight rupees seventy-five paise, say, so you earn one rupee twenty-five paise in ninety-one days.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "T-Bills, CMBs, CP & CD: Auctions and Sums"

N002 · Two colleagues pull out calculators to annualise that return. One divides by face value one hundred. The other divides by the purchase price, ninety-eight point seven five. Which divisor gives the true yield?
> 1 S: homework card "₹100 cr · 1 day · SDF 5.75 % vs MSF 6.25 % (MPC 4 Dec 2026)" · H: 4 s

N003 · Hold your side of that debate. First, last class's interest gap on one hundred crore rupees for one night: at SDF, five point seven five percent, the bank earns one lakh fifty-seven thousand five hundred thirty-four rupees.
> 1 S: keys "1000000000 × 5.75 ÷ 100 ÷ 365 = 1,57,534.25"

N004 · At MSF, six point two five percent, it pays one lakh seventy-one thousand two hundred thirty-three rupees.
> 1 S: keys "1000000000 × 6.25 ÷ 100 ÷ 365 = 1,71,232.88"

N005 · That is a thirteen thousand six hundred ninety-nine rupee daily gap. Tonight's discount bills give a treasury another place to park cash and earn.
> 1 N: "gap ₹13,698.63 a day ✓"

N006 · Treasury Bill sums came up in July twenty twenty-four and June twenty twenty-six, and Cash Management Bills appeared across four cycles through June twenty twenty-six.
> 1 C: Evidence badge "T-Bill sums: Jul 2024, Jun 2026 · CMBs: 4 cycles (Jun 2023 → Jun 2026)"

N007 · By the close, you will read any government auction board and price every short-term discount bill cleanly.
> 1 S: stable picture — discount bar (Price → ₹100 Par) beside auction board

## Opening

N012 · Let us place the bills on the auction table first, then settle the ninety-eight seventy-five debate with exact numbers.
> 1 S: zoom out to full notebook page

## Chapter 1 · Discount instruments and tenors: T-Bills and CMBs

N013 · Every bill we price today, Treasury Bills, Cash Management Bills, Commercial Paper, and Certificates of Deposit, is usually issued at a discount and redeemed at face value.
> 1 S: discount bar diagram "Issue Price (Discount) → Maturity (₹100 Par)" · 2 N: "issued at discount · redeemed at par (CDs may also pay a fixed or floating coupon)" [F5, F10, F25, F29]

N014 · Treasury Bills are short-term debt issued only by the Central Government. State Governments never issue T-Bills.
> 1 N: "T-Bills = Central Govt ONLY (no State T-Bills)" [F3]

N015 · RBI's Internal Debt Management Department manages them under Sections twenty and twenty-one of the RBI Act and the Government Securities Act, twenty oh six.
> 1 N: "Legal basis: RBI Act ss. 20–21 · G-Sec Act 2006 · GoI Notif 26 Mar 2025" [F1, F2]

N016 · Since March twenty twenty-five, one consolidated General Notification covers dated Government securities, T-Bills, and Cash Management Bills together.
> 1 G: "GoI Notif 26 Mar 2025" [F2]

N017 · Which three standard T-Bill tenors does RBI auction to the public every week?
> 1 S: three blank tenor boxes · H: 4 s

N018 · Ninety-one-day, one-hundred-eighty-two-day, and three-hundred-sixty-four-day. Auctions usually run every Wednesday on e-Kuber, RBI's core banking auction platform, with T plus one settlement directly in RBI books.
> 1 N: "Auction tenors: 91d · 182d · 364d | Wed on E-Kuber | T+1 at RBI" [F3, F7, F13]

N018a · RBI notifies each quarter's T-Bill calendar in the last week of the previous quarter.
> 1 N: "T-Bill calendar: notified in the last week of the previous quarter (RBI FAQ 3.3)" [F31]

N019 · What about fourteen-day Intermediate T-Bills?
> 1 N: "14-day ITB = non-marketable · States/UTs surplus cash only" [F4] · H: 3 s

N019a · They are non-marketable, reserved strictly for State Governments and Union Territories to park surplus cash.
> 1 N: "They are non-marketable reserved strictly"

N020 · Older textbooks still print twenty-five thousand rupees as the minimum T-Bill bid. That figure is out of date.
> 1 C: Trap card "OLD: ₹25,000" [F6]

N021 · Today, the minimum bid and multiple is ten thousand rupees, for both competitive and non-competitive bids.
> 1 C: Trap card right side "CURRENT (31 Dec 2026): ₹10,000 & multiples" · B: strike "₹25,000" [F6]

N022 · Next come Cash Management Bills, or CMBs, announced in August twenty oh nine and first issued in May twenty ten.
> 1 N: "CMB = Cash Management Bill (announced Aug 2009 · first issue May 2010)" [F9]

N023 · The Government of India issues CMBs for temporary cash flow mismatches, with non-standard maturities under ninety-one days.
> 1 N: "Purpose: temporary GoI cash mismatch · Tenor: < 91 days" [F9, F10]

N023a · And the smallest amount? Ten thousand rupees, and then in multiples of ten thousand, the same as for a T-Bill.
> 1 C: "CMB: minimum ₹10,000 · multiples of ₹10,000"

N024 · Like T-Bills, CMBs are discounted, settle on T plus one, qualify for repo, and count as SLR, Statutory Liquidity Ratio, securities.
> 1 N: "CMB: discount · T+1 · repo-eligible · SLR-eligible (BR Act s. 24)" [F8, F10]

N024a · Watch one trap the examiner keeps planting: CMBs count for SLR, never for CRR. Cash Reserve Ratio is held only as cash with RBI, so any option calling CMBs eligible for CRR is wrong.
> 1 T: "CMB eligible for CRR ✗ · SLR only (CRR = cash with RBI)"

N025 · Exam favourite exception: can a retail investor place a non-competitive bid for a Cash Management Bill?
> 1 G: "CMB" · H: 4 s

N026 · No. The Non-Competitive Bidding Scheme is not extended to CMBs, so there is no non-competitive window at all.
> 1 B: box "CMB = NO Non-Competitive window" [F11]

N027 · Quick check on the bills. First: which three T-Bill tenors are auctioned weekly?
> 1 S: Pause Check 1 card (3 questions) · H: 4 s

N028 · Ninety-one, one-hundred-eighty-two, and three-hundred-sixty-four days, because fourteen-day bills are non-marketable. Second: what is the minimum T-Bill bid today?
> 1 N: "Q1: Auction tenors? · Q2: Min bid? · Q3: CMB SLR-eligible?" · H: 4 s

N029 · Ten thousand rupees, not twenty-five thousand. Third: are Cash Management Bills eligible for SLR?
> 1 N: "A1: 91, 182, 364 days ✓ · A2: ₹10,000 ✓" [F3, F4, F6] · H: 4 s

N030 · Yes, under Section twenty-four of the Banking Regulation Act.
> 1 N: "A3: Yes, SLR-eligible ✓" [F8]

N031 · Hold the bills in one clean line: T-Bills run ninety-one, one-eighty-two, and three-sixty-four days from ten thousand rupees, while CMBs run under ninety-one days for SLR with no non-competitive window.
> 1 M: add node "Money market → T-Bill auction" [F8, F10, F11]

## Chapter 2 · The auction: competitive, non-competitive, and pricing methods

N032 · Now let us open the auction board for T-Bills and dated G-secs. Quick bridge first: do CMBs have a non-competitive window?
> 1 S: auction board scene · H: 4 s

N033 · No, competitive only. Now look at the two lanes on RBI's e-Kuber auction board.
> 1 N: "E-Kuber lanes: Competitive (10:30–11:30) | Non-Competitive (10:30–11:00)" [F7, F11, F13]

N034 · Competitive bidders, meaning banks, Primary Dealers who underwrite government debt, mutual funds, and insurers, quote exact prices or yields and may submit multiple bids.
> 1 N: "Competitive = institutions · quote price/yield · multiple bids" [F14]

N035 · Non-competitive retail investors without a Subsidiary General Ledger, or SGL, RBI's electronic gilt ledger, bid for amount only, through an aggregator or RBI Retail Direct.
> 1 N: "Non-Competitive (NCB) = retail · amount only · 1 bid (min ₹10,000)" [F15]

N036 · Retail Direct also provides a mobile app with UPI payment.
> 1 N: "Retail Direct: mobile app + UPI" [F12]

N037 · What share of the notified amount is reserved for retail non-competitive bidders in G-secs and T-Bills?
> 1 G: "Non-Competitive (NCB)" · H: 4 s

N038 · Up to five percent within the notified amount. For dated G-secs, a single retail bid is capped at two crore rupees.
> 1 N: "Retail NCB: up to 5% within notified · Dated G-Sec max ₹2 cr/bid" [F16]

N039 · Two sharp exceptions. State Governments, eligible Provident Funds, and designated foreign central banks bid in T-Bill non-competitive bidding outside the notified amount, with no cap.
> 1 N: "T-Bill institutional NCB (States/PFs): OUTSIDE notified · no cap" [F17]

N039a · And when a State Government sells its own bonds, the State Development Loans? The auction is usually on a Tuesday, and the small investors get more room. Ten percent of the issue is kept for them, and one bid may take at most one percent of the issue.
> 1 S: two columns "Central G-sec: 5 % for retail · ₹2 crore a bid" "State loan: 10 % for retail · 1 % of the issue a bid" [G-Sec Primer 4.4]

N039b · So: ten percent reserved for retail. Is that a bond of the Centre, or of a State?
> 1 C: "10 % for retail: Centre or State?" · H: 4 s

N039c · Of a State. The Centre keeps five.
> 1 C: "State 10 % · Centre 5 %"

N040 · And Regional Rural Banks and Co-operative Banks use non-competitive bidding only in dated G-secs, never in T-Bills.
> 1 N: "RRBs & Co-op banks: NCB in dated G-Secs ONLY" [F17]

N041 · Does a non-competitive bidder pay the cut-off price?
> 1 C: Trap card "Cut-off price vs Weighted Average Price?" · H: 4 s

N042 · No, though that is the usual guess. They are always allotted at the weighted average price or yield of successful competitive bids.
> 1 B: circle "Weighted Average Price / Yield (WAP/WAY)" [F18]

N043 · Now separate two auction pairs that papers love to mix up. First: yield-based versus price-based.
> 1 S: 2x2 auction grid on board

N044 · A yield-based auction issues a brand-new dated G-sec, where the cut-off yield becomes the bond's coupon rate.
> 1 N: "Yield-based = NEW dated G-Sec (cut-off yield = coupon)" [F19]

N045 · A price-based auction re-issues an existing G-sec whose coupon is already fixed, and auctions all T-Bills. New Floating Rate Bonds, or FRBs, are spread-based, where bidders quote the margin over a benchmark.
> 1 N: "Price-based = RE-ISSUE dated G-Sec & all T-Bills · New FRB = spread-based" [F19]

N046 · Second pair: Uniform Price versus Multiple Price. In Uniform Price, every winning bidder pays the same cut-off price.
> 1 N: "Uniform Price (Dutch) = all winners pay cut-off" [F20]

N047 · In Multiple Price, each winner pays the exact price they bid: bid higher, pay more. Overbidding costs real money.
> 1 N: "Multiple Price (French) = each winner pays own bid" [F20]

N048 · Older classes still teach the July twenty twenty-one split where benchmark G-secs used Uniform Price.
> 1 C: Trap card "OLD (Jul 2021): 2–14 yr G-Secs = Uniform Price" [F21]

N049 · From the first of April twenty twenty-four, RBI reversed that. All Government of India market borrowing securities, both dated G-secs and T-Bills, use Multiple Price.
> 1 C: Trap card right side "CURRENT (from 1 Apr 2024): ALL GoI borrowing = Multiple Price" · B: strike "Uniform Price" [F21] · H: 3 s

N050 · Quick auction sum on the board. Cut-off on a ninety-one-day T-Bill is ninety-eight point four zero.
> 1 S: auction sum box "Cut-off = ₹98.40 | Face Value = ₹10 cr each (illustrative)"

N051 · Bank A bids ninety-eight point five zero and Bank B bids ninety-eight point four zero for ten crore rupees each. What does each pay under Multiple Price?
> 1 N: "Bank A bid: ₹98.50 · Bank B bid: ₹98.40" · H: 5 s

N052 · Bank A pays nine point eight five crore rupees, while Bank B pays nine point eight four crore rupees, one lakh less.
> 1 N: "A: ₹9.85 cr | B: ₹9.84 cr (diff ₹1 lakh)" [F20, F21]

N053 · Under Uniform Price, both would pay nine point eight four crore. That one lakh rupee gap is why overbidding hurts in Multiple Price.
> 1 N: "If Uniform: both pay ₹9.84 cr" [F20]

N054 · Primary auctions settle T plus one directly in RBI books; CCIL, the Clearing Corporation of India, clears secondary trades on Delivery versus Payment Three, DvP-three, where both bonds and cash net out simultaneously.
> 1 N: "Primary: T+1 at RBI | Secondary: T+1 DvP-III via CCIL" [F13]

N055 · Quick check on auctions. First: what price do non-competitive bidders pay?
> 1 S: Pause Check 2 card (3 questions) · H: 4 s

N056 · The weighted average price or yield of successful competitive bids. Second: is a re-issued G-sec auctioned on a yield basis or a price basis?
> 1 N: "Q1: NCB price? · Q2: Re-issue basis? · Q3: 10-yr G-Sec method?" · H: 4 s

N057 · Price-based, because its coupon is already fixed. Third: which method applies to ten-year G-secs today?
> 1 N: "A1: Weighted average ✓ · A2: Price-based ✓" [F18, F19] · H: 4 s

N058 · Multiple Price, because RBI moved all Government of India borrowing to Multiple Price from the first of April twenty twenty-four.
> 1 N: "A3: Multiple Price (from 1 Apr 2024) ✓" [F21]

N059 · Keep the auction rule in one line: every Government of India auction today is Multiple Price, and retail non-competitive bidders get up to five percent at weighted average.
> 1 M: highlight node "T-Bill auction" [F16, F18, F21]

## Chapter 3 · Yield from price and price from yield: the sums

N060 · Now the arithmetic. Quick bridge: are T-Bills auctioned on a yield basis or a price basis?
> 1 S: calculator & discount bar scene · H: 4 s

N061 · Price-based, using Multiple Price. Now back to our opening ninety-one-day T-Bill at ninety-eight rupees seventy-five paise.
> 1 S: recall opening clipping "91-Day T-Bill at ₹98.75 (illustrative)" [F19, F21]

N062 · Indian money-market bills use Actual over three hundred sixty-five, always three hundred sixty-five days in the denominator, never three hundred sixty.
> 1 N: "Day count = Actual / 365 (NEVER 360; 30/360 is for dated G-Secs)" [F22]

N063 · Discount is rear-ended, meaning you earn return on the cash you actually paid, so you divide by purchase price P, never by one hundred.
> 1 N: "Yield = [(100 − P) ÷ P] × (365 ÷ D) × 100" · B: underline "÷ P" [F23]

N064 · So the second colleague was right. Dividing by one hundred understates yield because you invested ninety-eight point seven five, not one hundred.
> 1 B: strike "Colleague A: ÷ 100" · G: "Colleague B: ÷ 98.75" [F23]

N065 · Sum one, worked in full. Key one hundred minus ninety-eight point seven five, equals one point two five.
> 1 N: "Sum 1 (91d, P=98.75): 100 − 98.75 = 1.25" [F23]

N066 · Divide by ninety-eight point seven five: zero point zero one two six five eight.
> 1 N: "1.25 ÷ 98.75 = 0.0126582..."

N067 · Times three hundred sixty-five, divided by ninety-one, times one hundred: five point zero seven seven two percent.
> 1 N: "× 365 ÷ 91 × 100 = 5.0772%" · B: box "5.0772%" [F22, F23]

N068 · Watch the two traps: dividing by one hundred gives five point zero one three seven percent, and using three hundred sixty days gives five point zero zero seven seven percent. Both are wrong.
> 1 C: Error card "÷ 100 → 5.0137% (✗) | 360 days → 5.0077% (✗)" [F22, F23]

N068a · Since June twenty twenty-three, some of these sums come without options, so you type the answer directly. Divide by one hundred instead of price, and nothing on the screen saves you.
> 1 N: "Typed answers since Jun 2023 · ÷ price, never ÷ 100"

N069 · Now flip it to find price from yield: take yield times days, divide by thirty-six thousand five hundred, add one, and divide one hundred by that whole total.
> 1 N: "Price = 100 ÷ [1 + (Y × D) ÷ 36500]" [F24]

N070 · Sum two, press alongside me. Target yield is six point five zero percent on a one-hundred-eighty-two-day T-Bill.
> 1 N: "Sum 2 (182d, Y=6.50%): 6.50 × 182 ÷ 36500 = ?" · H: 5 s

N071 · Key six point five zero times one hundred eighty-two, divided by thirty-six thousand five hundred: zero point zero three two four one one. Add one to get one point zero three two four one one.
> 1 N: "1 + 0.032411 = 1.032411" [F24]

N072 · Now one hundred divided by one point zero three two four one one: ninety-six point eight six zero seven rupees.
> 1 N: "100 ÷ 1.032411 = ₹96.8607" · B: box "₹96.8607" [F24]

N073 · Subtracting the discount straight from one hundred gives ninety-six point seven five eight nine rupees, which is front-ended and wrong.
> 1 C: Error card "Front-ended 100 − 3.2411 = ₹96.7589 (✗)" [F24]

N074 · Sum three, your turn. Hit Press it through yourself first, and pause me if you're mid-way. A forty-two-day Cash Management Bill is issued at ninety-nine rupees thirty paise. Compute its annualised yield.
> 1 S: "YOUR TURN: 42-day CMB · P = ₹99.30 · Find Yield (%)" · H: 12 s

N075 · Check your screen: zero point seven zero divided by ninety-nine point three zero, times three hundred sixty-five, divided by forty-two, times one hundred.
> 1 N: "(0.70 ÷ 99.30) × (365 ÷ 42) × 100" [F10, F22, F23]

N076 · Six point one two six two percent. If you got six point zero eight three three percent, you divided by one hundred instead of ninety-nine point three zero.
> 1 N: "= 6.1262% ✓ (Trap ÷100 = 6.0833% ✗)" · B: box "6.1262%" [F23]

N077 · Two quick checks without a calculator. First: if a T-Bill's price rises, does its yield rise or fall?
> 1 S: Pause Check 3 card (2 questions) · H: 4 s

N078 · Yield falls, because the discount shrinks on a larger base. Second: in a leap year, what day-count denominator do we still use?
> 1 N: "Q1: Price ↑ → Yield? · Q2: Leap year denominator?" · H: 4 s

N079 · Three hundred sixty-five, because Actual over three hundred sixty-five fixes the year.
> 1 N: "A1: Yield falls ✓ · A2: 365 (fixed) ✓" [F22, F23]

N080 · Keep the math hook tight: price up means yield down, always divide by purchase price, and always use three hundred sixty-five days.
> 1 M: add node "Money market → T-Bill yield" [F22, F23]

## Chapter 4 · Commercial Paper and Certificate of Deposit sums and traps

N081 · Last piece: Commercial Paper and Certificates of Deposit. Quick check: what day-count basis do money-market discount bills follow?
> 1 S: CP & CD comparison board · H: 4 s

N082 · Actual over three hundred sixty-five. Under the twenty twenty-six Handbook of FIMMDA, the market body for fixed income and money markets, Commercial Paper and Certificates of Deposit use the exact same rear-ended formulas, rounded to four decimals.
> 1 N: "CP & CD = same Actual/365 formulas · price to 4 decimals (FIMMDA market practice; benchmarks: FBIL, e.g. the T-Bill curve)" [F22, F23, F24]

N083 · Before our Commercial Paper sum, clear four twenty twenty-four to twenty twenty-six traps from older notes.
> 1 S: 2-column Trap Card "CP (2024 MD) vs CD (2021 MD / 2025 AIFI)"

N084 · Both Commercial Paper, CP, and Certificates of Deposit, CD, are demat only, in multiples of five lakh rupees. The old one-lakh CD minimum ended in twenty twenty-one.
> 1 N: "CP & CD: demat only · min ₹5 lakh & multiples (old ₹1L CD gone)" [F25, F29]

N084s · And a CD is a negotiable paper. The holder can sell it to someone else before it matures, which you can't do with a fixed deposit. Banks usually pay a little more on it, because they want big money quickly.
> 1 C: "CD: negotiable · usually a higher rate than a fixed deposit · ₹5 lakh and multiples · 7 days to 1 year"

N085 · CP runs seven days to one year, needs a Scheduled Commercial Bank as Issuing and Paying Agent, or IPA, and carries a minimum rating of A-three.
> 1 N: "CP: 7d–1y · IPA = Scheduled Commercial Bank · min rating A3" [F25, F26, F27]

N085a · A five-mark Commercial Paper case came up in June twenty twenty-six, blending these features with a yield calculation.
> 1 N: "Past exam: Jun 2026 · five-mark CP case"

N086 · Two twenty twenty-four CP changes: mandatory dual rating above one thousand crore rupees ended, and buyback is now allowed after seven days, not thirty.
> 1 B: box "CP (eff. 1 Apr 2024): 1 CRA mandatory · Buyback after 7 days (not 30)" [F27, F28]

N087 · Commercial banks, Regional Rural Banks, and Small Finance Banks issue CDs for seven days to one year, and may buy them back after seven days.
> 1 N: "Bank CD (SCB/RRB/SFB): 7d–1y · buyback after 7 days" [F29, F30] · 2 C: trap card "banks: no buyback ✗ (pre-2021) · after 7 days ✓ · AIFIs: no buyback ✓"

N087a · And no bank may lend against a CD unless RBI specifically permits it.
> 1 B: underline "no loans against CDs" [F30]

N088 · All India Financial Institutions, AIFIs, issue CDs for one to three years, and under November twenty twenty-five Directions cannot buy back their own CDs.
> 1 B: box "AIFI CD: 1–3 yrs · Buyback PROHIBITED · No loans against any CD" [F30] · H: 3 s

N089 · Sum four, worked together. A company issues a ninety-day CP of fifty lakh rupees face value at seven point three zero percent.
> 1 S: Sum 4 box "90-day CP · FV = ₹50,00,000 · Y = 7.30% (illustrative)" [F24, F25]

N090 · Key seven point three zero times ninety, divided by thirty-six thousand five hundred: zero point zero one eight exact. Add one to get one point zero one eight.
> 1 N: "7.30 × 90 ÷ 36500 = 0.018 → 1 + 0.018 = 1.018" [F24]

N091 · Divide one hundred by one point zero one eight: price per hundred is ninety-eight point two three one eight rupees, rounded to four decimals.
> 1 N: "Price/₹100 = 100 ÷ 1.018 = ₹98.2318" [F24]

N092 · Multiply fifty lakh by zero point nine eight two three one eight: issue proceeds are forty-nine lakh eleven thousand five hundred ninety rupees.
> 1 N: "Proceeds = 50,00,000 × 98.2318 ÷ 100 = ₹49,11,590.00" · B: box "₹49,11,590" [F24]

N093 · Same calculator routine, no new formula. Quick check: after how many days can a company buy back its CP?
> 1 S: Pause Check 4 card (2 questions) · H: 4 s

N094 · After seven days under the twenty twenty-four Direction, not thirty. And can an All India Financial Institution buy back its own CD?
> 1 N: "Q1: CP buyback after ___ days? · Q2: AIFI CD buyback?" · H: 4 s

N095 · No. AIFI buyback is barred, even though banks may buy back their CDs after seven days.
> 1 N: "A1: 7 days ✓ · A2: No (banks yes after 7d, AIFIs no) ✓" [F28, F30]

N096 · One clean rule for the close: one formula prices T-Bills, CMBs, CP, and CD, and seven days is the buyback floor for CP and bank CDs.
> 1 M: highlight node "T-Bill yield" [F23, F28, F30]

N096a · Now a desk case like June twenty twenty-six. Your Mumbai treasury compares two Wednesday quotes. Quote A: a one-hundred-eighty-two-day T-Bill of twenty-five crore rupees face value for a total cost of twenty-four point two two crore rupees. Quote B: a sixty-day CP rated A-three, twenty-five lakh rupees face value, at ninety-eight rupees ninety paise.
> 1 C: "Case · A: 182-day T-Bill ₹25 cr for ₹24.22 cr · B: 60-day CP A3 ₹25 lakh @ ₹98.90"

N096b · Step one: find the T-Bill's price per hundred and its annualised yield. Hit pause to work it out.
> 1 N: "Step 1: T-Bill price? yield?" · H: 12 s

N096c · Twenty-four point two two divided by twenty-five, times one hundred, is ninety-six point eight eight, so the discount is three point one two. Divide three point one two by ninety-six point eight eight, times three hundred sixty-five, divided by one hundred eighty-two, times one hundred: six point four five eight seven percent, about six point four six percent.
> 1 N: "24.22 ÷ 25 × 100 = 96.88 · 3.12 ÷ 96.88 × 365 ÷ 182 × 100 = 6.46%"

N096d · Step two: Pause here if you'd like a little longer.
> 1 N: "Step 2: CP yield? cash today?" · H: 12 s

N096e · One hundred minus ninety-eight point nine is one point one. Divide by ninety-eight point nine, times three hundred sixty-five, divided by sixty, times one hundred: six point seven six six one percent, about six point seven seven percent, thirty-one basis points above the T-Bill. Cash paid today: twenty-five lakh times zero point nine eight nine gives twenty-four lakh seventy-two thousand five hundred rupees, with twenty-five lakh coming back at maturity.
> 1 N: "1.1 ÷ 98.9 × 365 ÷ 60 × 100 = 6.77% (+31 bps) · ₹24,72,500 today"

## Close

N097 · Quick mixed check. First: which government bill has no non-competitive window?
> 1 S: Mixed Check card (3 questions) · H: 4 s

N098 · Cash Management Bills. Second: what is the current Government of India auction method?
> 1 N: "Q1: No NCB? · Q2: Current GoI method? · Q3: Loan against CD?" · H: 4 s

N099 · Multiple Price since the first of April twenty twenty-four. Third: can a bank grant a loan against a CD?
> 1 N: "A1: CMB ✓ · A2: Multiple Price ✓ · A3: No ✓" [F11, F21, F30] · H: 4 s

N099n · No, loans against CDs are prohibited unless RBI permits.
> 1 N: "No loans against CDs are"

N099a · Now a short exam-style round with fresh figures.
> 1 C: "Past-exam round"

N099b · Question one, three statements. One: T-Bills are money-market instruments issued by the Central Government for short-term borrowing. Two: State Governments auction ninety-one-day T-Bills every Wednesday. Three: T-Bills are issued at a discount and redeemed at par. Which are correct?
> 1 C: "Q1 · 1 Centre issues T-Bills · 2 States auction 91-day · 3 discount, redeemed at par" · H: 6 s

N099c · One and three. Only the Central Government issues marketable T-Bills through RBI.
> 1 N: "Q1 → 1 and 3"

N099d · Question two, typed answer to two decimals. A ninety-one-day T-Bill is bought at ninety-eight rupees thirty-five paise. Pause the video and press it out: what is its annualised yield?
> 1 C: "Q2 · typed · 91-day T-Bill @ ₹98.35: yield?" · H: 12 s

N099e · Six point seven three percent. The discount, one point six five, divided by ninety-eight point three five, times three hundred sixty-five over ninety-one, times one hundred gives six point seven two nine two.
> 1 N: "1.65 ÷ 98.35 × 365 ÷ 91 × 100 = 6.73%"

N099f · Question three, pick the false statement about Cash Management Bills: A, maturity under ninety-one days; B, issued for temporary mismatches in the Government's cash; C, eligible for CRR; D, eligible as SLR securities. Which option is false?
> 1 C: "Q3 · NOT true of CMBs? A < 91 days · B cash mismatch · C CRR · D SLR" · H: 5 s

N099g · Option C. They count for SLR, while CRR is held only as cash with RBI.
> 1 N: "Q3 → C"

N099h · Question four, a mini-case. In a one-hundred-eighty-two-day T-Bill auction, successful competitive bids are six hundred crore rupees at ninety-six point eight zero and four hundred crore rupees at the cut-off, ninety-six point seven zero. A retail investor places a five-lakh-rupee non-competitive bid. Hit pause if you like: what price does the investor pay, and how much cash?
> 1 C: "Q4 · competitive 600 cr @ 96.80 + 400 cr @ 96.70 (cut-off) · NCB ₹5 lakh: price? cash?" · H: 12 s

N099i · Ninety-six point seven six, the weighted average, not the cut-off. Six hundred times ninety-six point eight plus four hundred times ninety-six point seven, divided by one thousand. Five lakh times zero point nine six seven six gives four lakh eighty-three thousand eight hundred rupees.
> 1 N: "(600 × 96.80 + 400 × 96.70) ÷ 1,000 = 96.76 · ₹4,83,800"

N099j · Question five, typed answer. A bank issues a seventy-three-day CD of twenty lakh rupees face value at a seven percent yield. Hit pause if you like: find the price per hundred to four decimals, and the proceeds.
> 1 C: "Q5 · typed · 73-day CD ₹20 lakh @ 7%: price? proceeds?" · H: 12 s

N099k · Ninety-eight point six one nine three, and nineteen lakh seventy-two thousand three hundred eighty-six rupees. Seven times seventy-three over thirty-six thousand five hundred is zero point zero one four; one hundred divided by one point zero one four gives the price; scale it to twenty lakh.
> 1 N: "100 ÷ 1.014 = 98.6193 · ≈ ₹19,72,386"

N099l · Question six, typed answer to two decimals. A bank buys a fifty-six-day Cash Management Bill at ninety-nine rupees ten paise. What is its annualised yield? Run the keys once on your own; I can wait if you pause.
> 1 C: "Q6 · typed · 56-day CMB @ ₹99.10: yield?" · H: 12 s

N099m · Five point nine two percent. Zero point nine zero divided by ninety-nine point one, times three hundred sixty-five over fifty-six, times one hundred gives five point nine one nine three.
> 1 N: "0.90 ÷ 99.10 × 365 ÷ 56 × 100 = 5.92%"

N100 · Back to Thursday morning's desk debate: always divide by the purchase price, ninety-eight point seven five, on a fixed three-hundred-sixty-five-day year.
> 1 M: blank Money Market branch (2 empty slots) · H: 5 s

N101 · Both halves of tonight's board are set: every Government of India auction is Multiple Price on e-Kuber with up to five percent retail at weighted average, and one rear-ended Actual over three-sixty-five formula prices T-Bills, CMBs, CP, and CD.
> 1 M: reveal "T-Bill auction" and "T-Bill yield" with key tags; card note "no non-competitive window for CMBs" [F11, F16, F18, F21, F22, F23]

N102 · Dated bond pricing, accrued interest, and Yield to Maturity, YTM, come later in this module, where we will recall these auction rules once.
> 1 C: "You can now" checklist (C2.2, C2.3)

N104 · One practice sum to try before next time: a bank issues a one-hundred-forty-six-day CD of ten lakh rupees at seven point five zero percent. Find the price per hundred and the issue proceeds.
> 1 C: Homework card "146-day CD · FV ₹10,00,000 · Y = 7.50% (illustrative) → Find P/100 & proceeds" [F24, F29]

N105 · Next time, we put those SLR bills to work: how much CRR and SLR a bank must hold, and its ninety percent daily CRR floor.
> 1 S: preview card "Next class: CRR, SLR, NDTL & 90 % daily minimum (from 1 Dec 2026)"

N106 · Your auction board and discount bar are set. Take a breather, and bring that CD proceeds figure to the next OfficerOS class.
> 1 S: fade out on completed Module C Mind Map