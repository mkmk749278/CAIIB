# A11b · "The money before the money" · CLASS EDITION (script c3, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_A1.md`, all fixes applied. **LOCKED (craft).**

- **pq2 (2026-12-14) LOCKED: past-question pass, batch 2** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq2.md` 0 H / 10 M / 12 L fixed).
- **Status**: **c5 locked (2026-12-12, batch 2)**: strict Gemini listen-and-adjust 7/6 → 9/9 (`gemini_edits_batch2.md`), every edit and figure checked; content review `course/bfm/_batches/review_batch2.md` 0 H / 0 M / 2 L, fixed. Previous version kept as `script_class_c4.md`. Earlier: **c4 locked**, 2026-12-02: IIBF-book check (`research/bfm/depth/book_check_A5.md`): trap 'LIBOR ✗ · ARR ✓' (S2); cue sheet only, spoken lines and voice page unchanged. **c3**, 2026-11-22: re-review c2 ADOPT WITH FIXES (0 H, 1 M), the Medium (practice key spread) and Lows applied. c2, 2026-11-22: every High and Medium of the three c1 reviews fixed (`review_ack_c1.md`). c1, 2026-11-22. Standard style (`course/spec/lesson_spec.md`): concepts plus two short sums.
- **Plan**: `course/bfm/A/plans_A.md` §A11 (split v4: A11 rules, **A11b finance**). Course order v4: A11 → **A11b** → A12.
- **Syllabus**: A5.3 (export finance); feeds A12 (discounting, crystallisation, the full case).
- **Facts**: `research/bfm/facts/A5.3_A11b.md`; rows cited as [F3]. NTP from `research/bfm/sources/fedai_rules_cutoff.md`
  (FEDAI Rule 2.3) cited as [FEDAI 2.3]. Sums: `numericals.md`, checked by `tools/check/export_pcl.py`. Practice:
  `practice.md`.
- **Rule version (opening card)**: "RBI (Commercial Banks – Credit Facilities) Directions, 2025, Chapter XV Export
  Credit (updated 1 Oct 2026) · FEDAI Rules · as at 31 December 2026".
- **How much a bank lends** (fact sheet "Leads"): RBI sets no formula; limits are need-based (CF 389). "Lower of FOB
  value and domestic cost, less margin" is how banks commonly size a packing credit, and how the exam's limit sums
  are set. The script always says "banks usually", never "RBI says" (N021–N024).
- **Greeting / goodbye** (in `course/bfm/greetings.md`): greeting "Hi again, everyone. Keep a calculator near; today we
  lend to our exporter."; goodbye "That's export finance done for today. Well done, and I'll see you in the next
  class."
- **Story**: A08/A11's Tiruppur exporter and her Hamburg buyer: 40,000 shirts, order CIF USD 125,000 (freight and
  insurance USD 5,000), domestic cost ₹90 lakh; she invoices CIF, so her bill is USD 125,000; rates and interest
  illustrative.
- **Money**: the order in US dollars; the loan in rupees (and PCFC in dollars), because that is how it is booked.
- **Holds**: questions at least 3 s; sums 8 s; map 3–5 s per node.
- **Say it right**: "P-C" for packing credit after first use; "P-C-F-C"; "F-O-B"; "C-I-F"; "N-T-P"; "E-B-R"; "rupees
  ninety lakh".
- **Not in this video**: margin on bills not under an LC (bank practice, not in RBI's Chapter XV; card only, A12);
  crystallisation, transit-period interest, early and late payment (A12); Gold Card, DDA (A14);
  ECGC policies (A15).
- **Length target**: about 13 minutes (~1,710 spoken words + ~2.5 min of holds and sums). Chapters: 1 packing credit and
  how much (~4 min) · 2 time and liquidation (~3 min) · 3 after shipment (~3 min) · 4 in foreign currency (~1.5 min) ·
  close (~1.5 min).
- **Cue sheet**: S scene · N note · G glow · M map · C card · B board mark · H hold. Picture: A11's export trail, now
  with a **money lane** under the road: a blue band "pre-shipment" from order to ship, a green band "post-shipment"
  from ship to money in, and the hand-over point at the shipment milestone.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 21 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · Our Tiruppur exporter walks into your branch with a Hamburg order for forty thousand shirts. She needs fabric today, and Hamburg pays months later.
> 0 C: rule-version card · 1 S: notebook page; title "A11b · The money before the money"

N002 · Before we fund her, one quick check from last class. Goods invoiced in dollars, shipped on the tenth of March. Realise by when?
> 1 S: A11's export trail, faint · H: 4 s

N003 · The tenth of December, nine months. Last class was the rules. Today, the money that keeps her running until then.
> 1 N: "10 Dec ✓ (9 months)" · 2 S: a money lane appears under the road, empty

N004 · Why it matters: packing credit showed up in June twenty twenty-three as a five-mark limit and drawdown case, and again in December twenty twenty-three in statement questions on liquidation and tenure.
> 1 N: "asked: PC limit sum (5 marks) · drawdown case · liquidation · total period" · badges "Jun 2023 · Dec 2023"

N005 · Put her Hamburg order on the board: forty thousand shirts, cash needed upfront, export dollars months away.
> 1 S: the order card "40,000 shirts · CIF USD 125,000 (illustrative)"; a fabric roll with a price tag; an empty wallet

N006 · She asks your branch for a loan. Do you lend the full order value, or only what the shirts cost to make?
> 1 S: two buttons "full order value" · "cost to make" · H: 4 s

N007 · Keep your answer. The numbers will settle it in a minute.
> 1 G: both buttons; a calculator icon

## Chapter 1 · Packing credit, and how much

N008 · A loan to an exporter before shipment has two names. Pre-shipment credit, or packing credit.
> 1 S: chapter title "1 · Packing credit, and how much" · 2 S: blue band "pre-shipment = packing credit" from "order" to "ship" [F2]

N009 · It pays to buy, process, make or pack the goods. For a service exporter, the working costs.
> 1 C: card "packing credit: buy · process · make · pack goods before shipment (or service working costs)" [F2]

N010 · RBI started this export finance scheme in nineteen sixty-seven, to give exporters working capital at rates like the world's.
> 1 N: "RBI export credit scheme: 1967 · internationally comparable rates · rupees or foreign currency" [F1]

N011 · Before your branch releases a single rupee, what does the bank want to see first?
> 1 S: an empty in-tray on the bank desk · H: 4 s

N012 · An LC in her favour, or a confirmed, irrevocable export order. Or other proof of an order.
> 1 C: card "against: LC · confirmed irrevocable order · other evidence of an order" [F2]

N012a · Banks also check she has an IEC, and isn't on RBI's caution list or the specific approval list of ECGC, the Export Credit Guarantee Corporation of India. That's bank practice.
> 1 C: card "bank checks: IEC · not caution-listed · not on ECGC's Specific Approval List (bank practice)"

N013 · For exporters with a good record, banks shall waive showing each order. Orders exist; she just sends a regular list of them.
> 1 N: "good track record → order / LC waived; periodic statement of orders" [F9]

N014 · Some exporters must buy cotton in season, before any order arrives. For them there's the running account.
> 1 S: a cotton field, "season"; the blue band extends left of "order"

N015 · A running account goes further: packing credit before any order exists, for exporters with a good track record, or EOU and SEZ units, that is, export-oriented units and units in special economic zones. Bills mark off the oldest loan first. Running account facility is barred for sub-suppliers of an export house, who receive packing credit against an inland LC for the first stage of production only.
> 1 C: card "running account: no prior order · good track record, EOU / SEZ · orders within a reasonable time · FIFO · not for sub-suppliers (they get PC through an inland LC)" [F8] · 2 N: "waiver: orders exist, list sent · running account: no order yet · FIFO = first in, first out" · H: 3 s

N016 · The bank keeps a separate account for each packing credit, and releases it in one go, or in stages.
> 1 N: "separate account per PC · lump sum or stages" [F5]

N016a · If a maker supplies an export house, she can still get packing credit. The export house's bank opens an inland LC for her.
> 1 C: card "sub-supplier: inland LC by the export-order holder's bank · first stage only · no running account" [F11]

N016b · And her pre-shipment and post-shipment limits are interchangeable. Banks must allow that.
> 1 N: "pre ⇄ post-shipment limits interchangeable" [F24]

N017 · Now, how much? RBI gives no formula. It says limits must be need-based, and not refused just for want of collateral.
> 1 C: card "RBI: limits need-based · not denied only for lack of collateral" [F24]

N018 · In practice, banks usually lend the lower of two numbers, the FOB value and her domestic cost, less a margin. Hold this short rule: lower of FOB and cost, less margin, never CIF.
> 1 C: card "lower of FOB value and domestic cost, less margin" (label "bank practice · exam method")

N018a · The margin is her own share. The bank won't fund every rupee; she puts in some herself. This is the method exam sums use.
> 1 N: "margin = exporter's own share, not lent"

N019 · FOB, free on board, is the goods' value at our port. No freight, no insurance.
> 1 N: "FOB = value at the Indian port, without freight and insurance" (A07)

N020 · Her order is CIF a hundred and twenty-five thousand dollars. Freight and insurance cost five thousand. What's the FOB?
> 1 S: order card; "CIF 125,000" and "freight + insurance 5,000" · H: 4 s

N021 · A hundred and twenty thousand dollars. It's tempting to take the CIF value. Don't: freight and insurance aren't her export.
> 1 C: trap card "use CIF ✗ · use FOB ✓" · 2 B: cross out "125,000"; box "120,000"

N022 · Take a rate of eighty-five rupees, for illustration. Her domestic cost is ninety lakh, with a ten per cent margin. Work it on your own first; the pause button is yours.
> 1 S: sum card "FOB USD 120,000 × ₹85 (illustrative) · domestic cost ₹90 lakh = 90,00,000 · margin 10%" · H: 12 s

N023 · Let's walk the board. FOB in rupees: one twenty thousand times eighty-five, one crore two lakh. Compare with her domestic cost, ninety lakh. The lower figure is ninety lakh.
> 1 S: keys "120000 × 85 = 10200000" · 2 B: box "lower: ₹90,00,000" [numericals S1]

N024 · Less ten per cent: ten per cent of ninety lakh is nine lakh. The bank funds ninety per cent, so on your calculator press ninety lakh, times zero point nine, equals eighty-one lakh.
> 1 S: keys "9000000 × 10 % = 900000 · 9000000 − 900000 = 8100000" · 2 B: box "PC limit ₹81,00,000" [numericals S1]

N025 · So our opening question. Neither the full order, nor the full cost. The lower value, less her own margin.
> 1 G: both opening buttons dim; "lower, less margin" lights

N025a · She doesn't take it all at once. Yarn first, thirty-five lakh. Stitching, twenty-eight lakh. Each drawal in its own account.
> 1 S: drawals "₹35,00,000 · ₹28,00,000" stack under the ₹81 lakh bar [F5]

N025b · Now she asks for twenty-five lakh for packing. How much can the branch release?
> 1 S: request "₹25,00,000?" · H: 8 s

N025c · Thirty-five plus twenty-eight is sixty-three lakh already drawn. Eighty-one minus sixty-three: eighteen lakh, not twenty-five. The margin is already taken; never take it twice.
> 1 S: keys "8100000 − 3500000 − 2800000 = 1800000" · 2 B: box "available ₹18,00,000"; strike "25,00,000" [numericals S1b]

N025d · Watch how the examiner frames these limit sums. You will often get a CIF value with freight and insurance listed separately, so your first job is stripping them out to find FOB.
> 1 S: CIF card split "CIF − freight − insurance = FOB"

N025e · And when a limit question comes without options, don't round halfway; carry the exact rupee figure to the end.
> 1 N: tag "no options: carry exact rupees to the end"

N026 · Now you set the limit. One. Packing credit is given before, or after, shipment?
> 1 S: card "PC: before or after?" · H: 3 s

N027 · Before. Two, the numbers flip. Domestic cost ninety-five lakh, FOB value eighty lakh, margin ten per cent. The limit?
> 1 N: "before ✓" · 2 N: "cost ₹95 L · FOB ₹80 L · margin 10%" · H: 8 s

N028 · Seventy-two lakh: this time the lower is the FOB, eighty lakh less ten per cent. Back to that one line: lower of FOB and cost, less margin, never CIF.
> 1 N: "8000000 × 10 % = 800000 · 8000000 − 800000 = 7200000 → ₹72 lakh ✓" [numericals twist] · 2 S: the blue band; chapter-one parts dim to grey

## Chapter 2 · Time, and paying it back

N029 · Next, how the loan comes back. First: which value do we never use for the limit?
> 1 S: chapter title "2 · Time, and paying it back" · H: 3 s

N030 · CIF. Now time. How long may her packing credit run?
> 1 S: a clock on the blue band · H: 4 s

N031 · The bank sets the period case by case: time to buy, make and ship. It can extend for a genuine delay, but never past the outer line.
> 1 N: "period: set by the bank per case · extension for genuine delay, within 360 days" [F3]

N032 · If no export bill closes it within three hundred and sixty days from the loan, it stops being export credit from the start. Exam word: ab initio.
> 1 C: card "not adjusted by export documents in 360 days → not export credit from the start (ab initio)" [F3] · 2 B: circle "360"

N032a · Released on the fifteenth of January twenty twenty-seven? Day three sixty is the tenth of January twenty twenty-eight. Miss it, and it fails from the fifteenth.
> 1 S: calendar "15 Jan 2027 + 360 days = 10 Jan 2028" · 2 N: "fails ab initio, from 15 Jan 2027" [F3]

N033 · And if she never exports at all? The bank charges its domestic lending rate, plus any penal charge in its Board policy.
> 1 C: card "no export → domestic lending rate + penal charges (Board policy)" [F4]

N034 · You may have read four hundred and fifty days. Banks could allow that, as trade relief, only on credit disbursed up to thirtieth June twenty twenty-six.
> 1 C: trap card "450 days: banks may allow, only for credit disbursed till 30 Jun 2026 · new PC: 360 ✓ · '180 days + extension': old books" [F25]

N034a · For any new packing credit, it's three sixty.
> 1 B: circle "360"

N034b · Under the current RBI directions there is no fixed slab. The bank fixes the period case by case to match buying, making, and shipping, and sets rupee export credit interest under its Board-approved policy.
> 1 N: "period: case by case · interest: Board policy"

N034c · Some older notes, and recalled answers from twenty twenty-three, still say one-eighty days, extendable by another one-eighty to three-sixty. That split is not in today's directions.
> 1 S: trap card "180 + 180 = 360 ✗ (old notes)"

N034d · Today's rule: period case by case, three-sixty days from the advance as the outer line. Put one crisp line on the board: three-sixty before shipment, three-sixty-five after.
> 1 N: three tags "PC 360 from advance" | "usance 365 from shipment"

N035 · How is packing credit repaid? Not from her own pocket, normally.
> 1 S: the hand-over point at "ship"; blue band ends, green band begins

N036 · When she ships, the bank buys or discounts her export bill. Those proceeds repay the packing credit. The exam word is liquidation.
> 1 C: card "liquidation: proceeds of the export bill → pre-shipment turns into post-shipment" [F6] · 2 S: an arrow from the green band pays off the blue band

N037 · By agreement, she may also repay from her EEFC account, her Exchange Earners' Foreign Currency account, or from her rupees, but only as far as she has exported.
> 1 N: "or EEFC balance / own rupees, to the extent exported" [F6] · 2 N: "EEFC = exporter's foreign currency account in India"

N038 · Hamburg cancels part of the order. Can a bill for a Dubai order repay this loan?
> 1 S: a second order card "Dubai (illustrative)" · H: 4 s

N039 · Yes, for a good-record exporter, if truly unavoidable. It's called substitution of contract. But not with sister or group concerns. Hold one simple rule here: export bill liquidates, never a sister concern.
> 1 N: "substitution of contract: good record · commercially necessary · not for group concerns" [F7]

N039a · Liquidation is where the statement questions live, so get every permitted route clear.
> 1 S: title strip "liquidation routes"

N039b · First, when the bank buys or discounts the export bill, those proceeds liquidate the packing credit and turn pre-shipment credit into post-shipment credit.
> 1 N: arrow "bill bought → PC closed → post-shipment credit"

N039c · Second, a good-track-record exporter can also mark off packing credit with export documents of another order on which no packing credit was drawn: after the bank checks no packing credit was taken from another bank on those bills. For example, if our Tiruppur exporter funded a separate London shipment from her own cash, her bank can let those bill proceeds close the Hamburg packing credit.
> 1 N: London bill (no PC drawn) → closes Hamburg PC ✓ · tag "check: no PC from another bank"

N039d · Two traps to watch: substitution is never allowed with sister, associate or group concerns, and repaying from EEFC or rupees is allowed only to the extent exports have actually taken place.
> 1 S: trap card "sister / group order ✗ · EEFC or rupees only to the extent exported"

N040 · The repayment rules, tested. One. The outer limit for packing credit: three sixty or three sixty-five days?
> 1 S: card "PC outer limit?" · H: 3 s

N041 · Three sixty. Two, the bad day. Her export never happens. Which rate?
> 1 N: "360 ✓" · H: 4 s

N042 · Domestic lending rate, plus penal charges. In normal life, though, the export bill repays the packing credit.
> 1 N: "domestic rate + penal ✓" · 2 S: the money lane; chapter-two parts dim to grey

## Chapter 3 · After shipment

N043 · After shipment, a new loan takes over. What normally liquidates, that is, repays, packing credit?
> 1 S: chapter title "3 · After shipment" · H: 3 s

N044 · The export bill. Now, post-shipment credit, the finance after she ships. Three main forms. Can you name one?
> 1 S: green band with three empty slots · H: 4 s

N045 · One, the bank purchases, discounts or negotiates her export bill. Two, an advance against a bill sent for collection. Three, an advance against her duty drawback.
> 1 C: card "post-shipment: bills purchased / discounted / negotiated · advance against collection bills · advance against duty drawback" [F13] · 2 N: "margin on bills not under LC: bank practice (A12)"

N046 · Duty drawback is the Customs refund of duties on her inputs. The bank lends against it once Customs certifies it provisionally.
> 1 N: "duty drawback = refund of duties on inputs · advance once provisionally certified" [F19]

N047 · Let's repay her packing credit on the board. She sold CIF, so her bill is the full hundred and twenty-five thousand dollars. Bill buying rate: eighty-four rupees eighty paise, illustrative. Work out the rupee proceeds.
> 1 S: sum card "bill USD 125,000 (CIF invoice) × bill buying ₹84.80 (illustrative)" · H: 10 s

N048 · One crore six lakh. Her packing credit was eighty-one lakh, fully drawn. Add interest of, say, one lakh thirty-five thousand, and she owes eighty-two lakh thirty-five thousand.
> 1 S: keys "125000 × 84.8 = 10600000" · 2 S: keys "8100000 + 135000 = 8235000" · 3 N: "PC ₹81,00,000 + interest ₹1,35,000 (given; working interest for days: A12)" [numericals S2]

N049 · So the bank keeps eighty-two lakh thirty-five, and credits her the rest: twenty-three lakh sixty-five thousand.
> 1 S: keys "10600000 − 8235000 = 2365000" · 2 B: box "to her account ₹23,65,000" [numericals S2] · 3 N: "transit-period interest: A12"

N049a · Suppose she ships only half: a bill of sixty-two thousand five hundred dollars. Proceeds, fifty-three lakh.
> 1 S: keys "62500 × 84.8 = 5300000" [numericals S2b]

N049b · That repays part. Eighty-one minus fifty-three leaves twenty-eight lakh as packing credit for her next shipment, inside the three sixty days.
> 1 S: keys "8100000 − 5300000 = 2800000" · 2 N: "interest aside · rest stays as PC, within 360 days" [F3, F6]

N050 · How long can post-shipment credit run? For a sight bill, the normal transit period. FEDAI sets it, for example twenty-five days for a foreign currency bill not under an LC.
> 1 C: card "demand / sight bill → normal transit period (FEDAI), e.g. 25 days, foreign-currency bill not under LC" [F14; FEDAI 2.3] · 2 N: "NTP = time a bill normally takes to be paid"

N051 · For a usance bill, up to three hundred and sixty-five days from shipment, transit and grace included.
> 1 C: card "usance bill → max 365 days from shipment, incl. NTP and grace" [F14] · 2 B: circle "365"

N052 · Hold that line again: three-sixty before shipment, three-sixty-five after. Keep those two ceilings apart.
> 1 C: trap card "PC 360 · post-shipment usance 365 (from shipment)" [F3, F14] · H: 3 s

N053 · Two smaller forms, quickly. First, the undrawn balance. Some trades draw bills for ninety to ninety-eight per cent of FOB; the rest may be financed too.
> 1 N: "undrawn balance: bills for 90–98% of FOB; rest paid after the buyer checks; advance at bank's judgement" [F16]

N054 · Second, consignment exports, sent to be sold abroad later. They carry the same interest as cash sales.
> 1 N: "consignment: interest at par with cash-term sales" [F18]

N055 · Hamburg is late. Can she pay off the overdue loan from her own rupees? Yes. But her export entry stays open in EDPMS until Hamburg pays.
> 1 C: card "overdue post-shipment credit: may repay from own rupees · Export Declaration Form (EDF) and EDPMS entry stay open" [F15] · 2 N: "forms: 3 main + undrawn balance + consignment" · H: 3 s

N056 · Post-shipment, tested. One. Name the three forms of post-shipment credit.
> 1 S: card "three forms?" · H: 5 s

N057 · Bills bought or discounted, advance on collection bills, advance on duty drawback. Two, mind the start date. A usance bill: three sixty-five days from what?
> 1 N: "✓" · H: 4 s

N058 · From shipment, not from the bill date. The periods side by side: sight bills get the transit period; usance bills, up to a year from shipment.
> 1 N: "from shipment ✓" · 2 S: the green band; chapter-three parts dim to grey

N058a · Now a full branch case, pre-shipment to post-shipment, the way today's paper sets a five-mark block. A Coimbatore engineering exporter holds a confirmed irrevocable order for machine parts worth CIF one lakh sixty thousand dollars. Ocean freight is six thousand five hundred dollars, and marine insurance is three thousand five hundred dollars. Her domestic cost of production is one crore twenty-five lakh rupees, the bank's margin is fifteen per cent, and the notional conversion rate is eighty-four rupees per dollar.
> 1 S: title "Branch case · 5 marks" · card "CIF $160,000 · freight $6,500 · insurance $3,500 · cost ₹1.25 cr · margin 15 % · ₹84"

N058b · Step one. Derive her FOB value and calculate her packing credit limit. Give the keys a go yourself before I go on.
> 1 S: "Step 1: FOB and PC limit?" · H: 12 s

N058c · Strip freight and insurance: one lakh sixty thousand, minus six thousand five hundred, minus three thousand five hundred, equals one lakh fifty thousand dollars FOB. Times eighty-four, equals one crore twenty-six lakh rupees. Domestic cost is one crore twenty-five lakh, the lower figure. Fifteen percent margin is eighteen point seven five lakh, so the bank funds eighty-five percent: press one twenty-five, times zero point eight five, equals a limit of one hundred and six point two five lakh rupees.
> 1 N: keys "160000 − 6500 − 3500 = 150000 · × 84 = 1,26,00,000" · lower ₹1.25 cr · "125 × 15 % = 18.75 → 106.25 lakh" boxed

N058d · Step two. She draws forty-two lakh rupees for raw steel and thirty-eight lakh rupees for machining, each in a separate account. Now she requests thirty lakh rupees for export packing. How much can the branch release?
> 1 S: "Step 2: drawn 42 + 38 · asks 30 · release?" · H: 10 s

N058e · Forty-two plus thirty-eight: eighty lakh already drawn. One hundred and six point two five, minus eighty: twenty-six point two five lakh. That is the cap, not thirty, and the margin is not taken again.
> 1 N: "106.25 − 80 = 26.25 lakh" · strike "30"

N058f · Step three. She draws the full one hundred and six point two five lakh and ships the entire CIF one lakh sixty thousand dollar order. The branch purchases her sight bill. Interbank spot is eighty-four point three zero, eighty-four point four zero, and the bank's bill buying margin is zero point one zero rupees. Accrued packing credit interest is two point one five lakh rupees. How much net rupee amount is credited to her current account? Pause the video to run all four steps, and check which side of the counter the bank is on.
> 1 S: "Step 3: spot 84.30 / 84.40 · margin 0.10 · interest 2.15 lakh · net credit?" · H: 14 s

N058g · She hands over dollars, so the bank buys, at the lower side, eighty-four point three zero, less its margin of ten paise: a bill buying rate of eighty-four point two zero. One lakh sixty thousand, times eighty-four point two, equals one crore thirty-four lakh seventy-two thousand rupees. Dues: one hundred and six point two five plus two point one five, equals one hundred and eight point four lakh. Proceeds minus dues: twenty-six point three two lakh. Twenty-six lakh thirty-two thousand rupees go to her account.
> 1 N: "bank buys: 84.30 − 0.10 = 84.20" · keys "160000 × 84.2 = 1,34,72,000" · "134.72 − 108.40 = 26.32 lakh" boxed

N058h · Step four. Suppose instead she fails to lodge export documents within three-sixty days from the date of advance, and the order is cancelled with zero exports. How does the branch treat the advance?
> 1 S: "Step 4: no documents in 360 days, order cancelled" · H: 5 s

N058i · It ceases to be export credit ab initio, from day one. And because no export took place, the branch charges its domestic lending rate plus penal charges under its Board-approved policy.
> 1 N: stamp "not export credit ab initio · domestic rate + penal"

N058j · That chain, FOB, compare with cost, staged drawals, then the bank's buying side to liquidate, is the backbone of a packing credit case.
> 1 N: chain "FOB → lower of cost → drawals → buying side"

## Chapter 4 · In foreign currency

N059 · Last, the dollar version. First: a sight bill's post-shipment period is called?
> 1 S: chapter title "4 · In foreign currency" · H: 3 s

N060 · The normal transit period. Now, her loan could be in dollars, not rupees: PCFC, pre-shipment credit in foreign currency.
> 1 S: the blue band splits: "₹ PC" · "USD PCFC" [F22]

N061 · Why? Dollar loans often cost less than rupee loans. Her bank prices it on a dollar benchmark rate, and funds it from foreign currency deposits or lines abroad.
> 1 C: card "PCFC: any convertible currency · priced on an alternative reference rate (ARR) · funded from EEFC, FCNR(B), lines of credit" [F21, F22] · 2 C: trap card "PCFC / EBR over 'LIBOR' ✗ ended (USD, 30 Jun 2023) · ARR (e.g. SOFR) ✓" [F22] (c4, book check S2)

N062 · It covers domestic and imported inputs, for cash exports only. Same three sixty days. Keep one short line on the board: no export on PCFC means TT selling.
> 1 C: card "PCFC: domestic + imported inputs (imported inputs on supplier's credit → domestic inputs only) · cash exports · max 360 days · no export → TT selling rate" [F22] · 2 B: circle "TT selling"

N062a · Why selling? No dollars came in. To repay a dollar loan she must buy dollars, and the bank sells them.
> 1 B: arrow OUT, red (A01's counter)

N063 · After shipment, her export bill in dollars repays the PCFC. Her bank discounts the bill, then sells it on to a bank abroad.
> 1 S: the bill travels from her bank to a bank abroad

N063a · That second discount is a rediscount. The scheme is EBR, Export Bills Rediscounting, mainly for usance bills up to a hundred and eighty days.
> 1 N: "EBR = rediscounting of export bills abroad · mainly usance ≤ 180 days from shipment" [F23]

N063b · That one-eighty-day cap for EBR runs from the date of shipment, including normal transit period and grace period, and is usually with recourse, so the exporter's limit is restored only when the bill is actually realised.
> 1 N: EBR tag "180 days from shipment, transit + grace in · usually with recourse"

N064 · Dollars in, dollars out; the rupee waits outside.
> 1 S: the USD lane runs from order to Hamburg's payment

N065 · Two on PCFC. One. Cash exports only?
> 1 S: card "PCFC: cash exports only?" · H: 3 s

N066 · Yes. Two, the failed export again. No export in three sixty days. Which rate settles it?
> 1 N: "yes ✓" · H: 3 s

N067 · TT selling. No export on PCFC means TT selling. In short, PCFC follows the rupee rules, in dollars.
> 1 N: "TT selling ✓" · 2 S: the money lane; chapter-four parts dim to grey

## Close

N071a · Before we draw our closing map, six past-exam questions, fresh numbers, mixed formats.
> 1 S: title "Past-exam round · 6 questions"

N071b · Question one, statements. Statement one: purchasing or discounting the export bill liquidates packing credit and converts it into post-shipment credit. Statement two: a good-track-record exporter can mark off packing credit with export documents of another order on which no packing credit was drawn from any bank. Statement three: packing credit may be liquidated using an export order of a sister concern. Which statements are correct?
> 1 S: Q1 card three statements on liquidation · H: 6 s

N071c · Statements one and two only; substitution or cross-liquidation is never allowed with sister, associate, or group concerns.
> 1 N: ✓ 1, ✓ 2, ✗ 3

N071d · Question two, spot the false one. Which of the following is not true about a running account for packing credit? A, credit can be released before a firm export order arrives. B, export bills mark off drawals on a first-in, first-out basis. C, it can be granted to sub-suppliers of an export house. D, each drawal is limited to the sanction period or three-sixty days, whichever is earlier.
> 1 S: Q2 card A–D on running account · H: 6 s

N071e · C is not true; running account facility is barred for sub-suppliers, who receive packing credit against an inland LC for the first stage of production only.
> 1 N: C ✗ "sub-suppliers: inland LC, first stage, no running account"

N071f · Question three, no options. A Moradabad brassware exporter holds a CIF order of eighty thousand dollars, including five thousand dollars of freight and insurance. The notional rate is eighty-two rupees per dollar, domestic cost is sixty-four lakh rupees, and margin is twenty per cent. How much packing credit can she get, in lakh rupees? Pause here if you'd like a little longer.
> 1 S: Q3 card "CIF $80,000 · F+I $5,000 · ₹82 · cost ₹64 lakh · margin 20 %" · H: 12 s

N071g · Forty-nine point two zero lakh rupees. FOB is seventy-five thousand dollars, times eighty-two equals sixty-one point five zero lakh, which is lower than sixty-four lakh; less twenty per cent margin of twelve point three zero lakh leaves forty-nine point two zero lakh.
> 1 N: "75,000 × 82 = 61.50 lakh · − 12.30 = 49.20 lakh"

N071h · Question four, no options. An exporter's sanctioned packing credit limit after margin is fifty-four lakh rupees. She has drawn nineteen lakh and twenty-three lakh in two tranches, and now asks for sixteen lakh more. What is the maximum the branch can release, in lakh rupees?
> 1 S: Q4 card "limit ₹54 lakh · drawn 19 + 23 · asks 16" · H: 8 s

N071i · Twelve lakh rupees. Nineteen plus twenty-three is forty-two lakh already drawn, leaving fifty-four minus forty-two equals twelve lakh; never deduct margin twice.
> 1 N: "54 − 42 = 12 lakh"

N071j · Question five, quick ceilings match. State the maximum period for packing credit, for post-shipment usance bills, and for Export Bills Rediscounting abroad.
> 1 S: Q5 card "maximum periods: PC · usance · EBR?" · H: 5 s

N071k · Three-sixty days for packing credit, three-sixty-five days from shipment for usance post-shipment credit, and one-eighty days from shipment for EBR, with normal transit period and grace included in the post-shipment caps.
> 1 N: "360 · 365 · 180"

N071l · Question six, foreign currency trap. An exporter draws PCFC of fifty thousand dollars, fails to export within three-sixty days, and settles in rupees. The bank's TT buying rate is eighty-three point nine zero and TT selling rate is eighty-four point three five. Which rate applies, and how many rupees must she pay?
> 1 S: Q6 card "PCFC $50,000 · no export · TT buy 83.90 / TT sell 84.35" · H: 10 s

N071m · TT selling rate of eighty-four point three five, giving forty-two lakh seventeen thousand five hundred rupees; because no export dollars arrived, she must buy dollars from the bank to repay the dollar loan.
> 1 N: "TT selling · 50000 × 84.35 = 42,17,500"

N071n · Now read the five nodes back off the board. First node: packing credit?
> 1 M: branch "Exporters: finance", new nodes "packing credit · how much · time and repayment · post-shipment · PCFC" empty · H: 4 s

N072 · Before shipment, against an order; running account for good records. Second node: how much?
> 1 M: node "packing credit" fills · H: 4 s

N073 · Lower of FOB and cost, less margin, never CIF; need-based. Third node: time and repayment?
> 1 M: node "how much" fills · H: 4 s

N074 · Three-sixty before shipment; export bill liquidates, never a sister concern. Fourth node: post-shipment?
> 1 M: node "time and repayment" fills · H: 4 s

N075 · Bills bought, collection, drawback; transit period, or three-sixty-five after shipment. Fifth node: PCFC?
> 1 M: node "post-shipment" fills · H: 4 s

N076 · Dollars, cash exports, no export on PCFC means TT selling; EBR after, up to one-eighty days. That's the whole board.
> 1 M: node "PCFC" fills; branch completes

N077 · Homework. Make up your own order, and work out its packing credit limit.
> 1 S: notebook page; a blank sum card

N078 · Next class, the full case on our Tiruppur exporter: Hamburg doesn't pay on the due date, and we see what your branch does with her bill.
> 1 S: a bill with a red "overdue" stamp; card face down "A12"

N079 · That's export finance done for today. Keep those four hooks close, give the numbers a night to settle, and come back to OfficerOS for the bills.
> 1 S: the money lane settles; lights dim
