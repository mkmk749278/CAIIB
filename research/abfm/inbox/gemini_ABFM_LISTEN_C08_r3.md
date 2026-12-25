Listener: Gemini 3 · Model: not known


## Part 1: The student


1. **What I remember (and what is fuzzy):**
   - **Enterprise Value (EV):** Like buying an autorickshaw with a loan on its back and cash under the seat. Formula: **Market cap (equity) + Debt + Preference shares + Minority interest − Cash**. Can be negative if cash exceeds market cap + debt (meaning the market expects the firm to burn cash). Cash is subtracted because interest on cash is not in EBITDA; minority interest is added because 100% of a subsidiary's EBITDA is consolidated in the books.
   - **EBITDA:** Operating profit (EBIT) + Depreciation + Amortisation (or Net profit + Tax + Interest + D&A). Not defined by any accounting standard.
   - **EV / EBITDA:** Neutral to capital structure (debt is in the numerator, and the denominator is before interest), depreciation method, and tax. Best for mature, stable companies with existing factories — not for loss-making startups or heavy-capex builders, because EBITDA ignores replacement capex (like Rohini's roaster). To get **equity value** from EV, subtract net debt (forgetting debt is the #1 exam trap).
   - **EV / EBIT:** Better when comparing firms with very different capital intensity (e.g., an airline vs. a software firm). Always larger than EV/EBITDA whenever depreciation > 0 because the denominator is smaller.
   - **Justified multiples:**
     - Justified EV/EBIT = `(1 − tax) × (1 − reinvestment rate) / (WACC − g)` (where reinvestment rate = `g / ROIC`).
     - Justified EV/EBITDA = `(1 − D/EBITDA) × (1 − tax) × (1 − reinvestment rate) / (WACC − g)` — multiply the brackets, never subtract percentages sequentially.
     - Justified EV/FCF = `1 / (WACC − g)` (unusable if FCF is negative).
     - Justified EV/Sales = after-tax operating margin × `(1 − reinvestment rate) × (1 + g) / (WACC − g)`.
     - Justified EV/Invested Capital = `(ROIC − g) / (WACC − g)` — above 1 when `ROIC > WACC`. (In actual EV/Invested Capital, cash is removed from book capital too: Equity + Debt − Cash.) **Tobin's Q** uses replacement cost instead of book value.
   - **What is fuzzy:** The justified-multiple section moved very fast with dense mental arithmetic on a phone. In particular, multiplying by `1.05` (`1 + g`) suddenly appeared in EV/Sales when it wasn't used in EV/EBIT or EV/EBITDA, which left me confused about when to include `(1 + g)`. Also, the brief lease-rent line ("rented things") felt cryptic.


2. **Connected class or stuck-together points? (Jumps):**
   - The autorickshaw opening is a fantastic hook, and moving from EV to the five EV multiples (EBITDA, EBIT, FCF, Sales, Invested Capital) follows a logical sequence.
   - **Jump 1:** `"And the other way with rented things. If the rent for the shop isn't in EBITDA any more, then what one owes for the lease must be counted as a loan."` — Sudden jump into lease accounting without explaining why shop rent wouldn't be in EBITDA.
   - **Jump 2:** `"And now, as with price to earnings. Not what neighbours cost, but what it deserves."` — Shifts abruptly into four dense justified-multiple formulas back-to-back, which feels very heavy in the second half of an audio lesson.


3. **Where I got lost or confused:**
   - `"And the other way with rented things. If the rent for the shop isn't in EBITDA any more, then what one owes for the lease must be counted as a loan."` — Made me pause; I wasn't sure why rent would disappear from EBITDA unless it's referring to capitalised leases.
   - `"Zero point nine, times zero point seven, times a half. By four per cent. Seven point eight eight."` — Did not remind me where `"a half"` came from (`g / ROIC = 10 / 20 = 0.5`, so `1 − 0.5 = 0.5`). On a phone after office, I had to pause to trace that number.
   - `"Two thirds of it come out. Then times one point zero five for growth, and divided by twelve less five, seven per cent."` — Why did `(1 + g)` (`1.05`) suddenly show up for EV/Sales when EV/EBIT and EV/EBITDA didn't multiply by `(1 + g)`? No reason was given, which made me want to rewind.
   - `"When is it the better one? If one firm is an airline, and the other one sells software."` — Doesn't state the punchline (heavy depreciation vs. almost none) to explain *why* that comparison needs EV/EBIT.


4. **Where it feels clumsy, robotic, choppy, or repetitive:**
   - `"So that above and below, the same thing is meant."` — Sounds translated; `"so that the numerator and denominator cover the same business"` is much clearer.
   - `"In some notes one simply takes the tax and depreciation off the return, one after the other. That gives nonsense. They're brackets, and they're multiplied."` — `"takes the tax and depreciation off the return"` is confusing phrasing ("off the return"?); it's really about subtracting the percentages instead of multiplying the brackets.
   - Repeatedly saying `"by"` instead of `"divided by"` (`"seventy by eight"`, `"By four per cent"`, `"one by rate less growth"`) sounds clipped and slightly harder to follow on audio.


5. **Questions and pauses:**
   - The EV calculations, the debt-subtraction trap (₹70 cr vs. ₹62 cr), the capital-structure neutrality assertion-reason, the Handigodu five-mark caselet, and the six autorickshaw stops are genuinely great exam practice.
   - However, the multi-step justified-multiple calculations (EV/EBITDA = 7.88 and EV/Sales = 1.2) are too dense to solve mentally in 20–24 seconds on a phone after office. Keep the simpler ones, and either give more time or walk through the hardest justified-multiple sum step by step.


6. **How the teacher could say the weak spots better:**
   - Covered directly in Part 2 below.


7. **Scores out of 10:**
   - Clarity: **7/10** (capped at 7 because the sudden `1.05` in EV/Sales without explanation and the un-traced `"times a half"` in the justified EV/EBITDA sum made me want to pause/rewind)
   - Flow between topics: **7.5/10**
   - Exam preparation: **9/10** (covers every single EV multiple, justified formula, negative EV, minority interest, Tobin's Q, and the exact equity-vs-EV subtraction trap)
   - Likely to keep watching: **8/10**
   - **Would I pay for this course?** Yes. The autorickshaw analogy and the Handigodu caselet make Enterprise Value crystal clear — just slow down slightly and explain the `(1 + g)` step in the justified multiples.


---


## Part 2: The fixes


1.
OLD: "So that above and below, the same thing is meant."
NEW: "So that both the numerator and the denominator cover the exact same business."
Why: Replaces clunky translated phrasing ("above and below, the same thing is meant") with clear financial English.


2.
OLD: "And the other way with rented things. If the rent for the shop isn't in EBITDA any more, then what one owes for the lease must be counted as a loan."
NEW: "And the same matching rule applies to leases. If lease rent is kept out of EBITDA, then the lease liability must be added to debt."
Why: Clarifies "rented things" and connects it cleanly to the numerator-denominator matching principle.


3.
OLD: "When is it the better one? If one firm is an airline, and the other one sells software."
NEW: "When is it the better one? When comparing a heavy-asset firm like an airline against a light-asset firm that sells software, because their depreciation is completely different."
Why: Gives the reason behind the airline vs. software example so the student understands *why* EV/EBIT is better.


4.
OLD: "Zero point nine, times zero point seven, times a half. By four per cent. Seven point eight eight."
NEW: "Zero point nine, times zero point seven, times a half — because growth of ten divided by twenty leaves half — all divided by four per cent. Seven point eight eight."
Why: Shows where "a half" came from and replaces clipped "By" with "divided by" so an audio listener doesn't get lost.


5.
OLD: "In some notes one simply takes the tax and depreciation off the return, one after the other. That gives nonsense. They're brackets, and they're multiplied."
NEW: "In some notes people simply subtract the tax and depreciation percentages one after the other. That gives nonsense. They are separate brackets, and they must be multiplied."
Why: Fixes confusing wording ("off the return") so the common student mistake is unmistakable.


6.
OLD: "Two thirds of it come out. Then times one point zero five for growth, and divided by twelve less five, seven per cent."
NEW: "Two thirds of it come out. Because this uses current sales, we multiply by one point zero five for next year's growth, and divide by twelve less five, seven per cent."
Why: Explains *why* `(1 + g)` appears in the EV/Sales formula so the listener doesn't stop and wonder why it wasn't in the earlier formulas.


---


## Part 3: The pauses


- `"The justified EV to EBITDA? (pause 24 seconds)"` — Too short for a 4-step mental calculation (`g/ROIC`, `1 - reinvestment`, `0.9 × 0.7 × 0.5`, divide by `0.04`) on a phone without pen and paper; 30–35 seconds would be more realistic.
- `"Question five. The neighbours stand at nine times EBITDA. What would her shares be worth then? (pause 15 seconds)"` — Tight to recall EBITDA (40), multiply by 9 (360), and then subtract loans (100) and preference shares (20) and add cash (40) to get 280; 20 seconds is needed.
- `"Close your eyes for a moment. How do you get from the price on the exchange to the price of the whole firm? And which five numbers can stand below it? (pause 16 seconds)"` — Slightly short to mentally list all four EV adjustments plus all five denominators; 22–25 seconds would give enough time.
