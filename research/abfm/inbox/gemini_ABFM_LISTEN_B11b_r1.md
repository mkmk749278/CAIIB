# Blind Listening Review — ABFM B11b ("Two Roads to the Same House")

## Part 1: The Student

### 1. What I actually remember after listening once (and what is fuzzy)

**What stuck:**

- Dattatreya's metaphor of **two coloured pencils** is unforgettable: **blue = rupees, red = dollars**, and the **"swamp"** in the middle is mixing them (discounting dollar cash flows at a rupee discount rate, which ruins the NPV).
- **Two roads to the same NPV (when parity holds):**
  - **Blue road (Home Currency Approach):** Convert each future foreign cash flow into rupees at that year's forward rate, then discount at the home (rupee) discount rate (12%).
  - **Red road (Foreign Currency Approach):** Keep cash flows in dollars, find the equivalent dollar discount rate using the **International Fisher Effect** ((1 + r_home) × (1 + i_foreign) / (1 + i_home)), discount in dollars, and convert the dollar NPV once at today's **spot rate**.
  - Both gave ₹1.036 crore for Shailaja's Kenya factory (though in real life, if parity doesn't hold, the two roads can give different numbers).
- **Blocked funds ("behind the fence"):** If a foreign government blocks part of the cash flows until the end of the project, that money counts only in the year it is actually released — and if it earns no interest while blocked, it loses present value. What matters is cash reaching the **parent company**, not the foreign subsidiary.
- **Adjusting discount rates / country risk premium:** Multiplicative formula (1 + r_adjusted) = (1 + r_free) × (1 + premium) (e.g., 5% risk-free + 2.8% premium = 7.94%; 6% + 9% = 15.54%, not 15%). Only add/subtract directly when the question explicitly says **Fisher approximation** (e.g., 10% − 4% + 7% = 13%).
- **Project-specific financing / separate discount rates:** Don't just tack on an arbitrary 2% country risk; adjust cash flows via insurance or probabilities. Discount business cash flows at the unlevered rate, safer tax shields at the borrowing rate, and include a subsidised government loan only if it is tied specifically to this project.

**What is fuzzy:**

- **Where 1.0785 came from in the red-road sum:** You read out 1.12 × 1.04 / 1.08, jumped into naming the International Fisher Effect, and then suddenly started dividing 600,000 by 1.0785 without ever saying what 1.12 × 1.04 / 1.08 equals!
- **The Indonesian Rupiah sum:** You literally skipped years 2 and 3 by saying "The next two on the card", so on audio I had no idea how 26.63 came out.
- **The official exam names:** You never said **"Home Currency Approach"** or **"Foreign Currency Approach"** while teaching the blue and red roads (only sprang them in the quiz!), never said **"Payback Period"** when calculating 1.54 years, and never named **"Adjusted Present Value (APV)"** at the end.
- **Mixing lakhs and millions for US dollars:** Hearing "Eleven lakh fifteen thousand dollars. Less a million" made my brain stall trying to convert lakhs to millions mid-sentence.

---

### 2. Connected class or separate points stuck together?

The core of the lesson (blue road -> red road -> swamp -> rupiah practice -> blocked funds -> Meghana's Texas caselet) feels tightly connected around cross-border capital budgeting.

Two places where it jumps abruptly:

1. **Sudden jump from blocked funds to risk-free + country risk premium sums:**

   > "What counts is the money that arrives at the mother. One last kind of sum, and it came more than ten times. An investment in India must bring twelve per cent." Feels like a bolted-on formula drill rather than a continuation of Shailaja's Kenya project.

2. **Sudden jump from country risk guessing to APV (without naming it):**

   > "It is better to put the risk into the payments themselves, an insurance, or a probability. And each stream has its own rate. The money from the business, at the rate that a firm without debts would need." Three dense sentences introducing Adjusted Present Value (unlevered cash flows, tax shield at borrowing rate, subsidised loan) dropped in right before the caselet with no transition and no name.

---

### 3. Where I got lost or confused

1. **Skipped result before using it — instant stop-and-rewind moment:**

   > "So one point one two, times one point nought four, divided by one point nought eight. This bridge has a name. The international Fisher effect. One may take interest rates for it, or inflation. Now six hundred thousand by one point nought seven eight five." You never stated the result ("which gives one point zero seven eight five, or seven point eight five per cent")! Hearing "one point nought seven eight five" three sentences later forced me to stop and rewind.

2. **Explicitly screen-dependent line:**

   > "So the first payment is nine and a half million rupees. The next two on the card. Discounted at twelve per cent, together twenty-six point six three." "The next two on the card" makes no sense on audio without looking at the screen.

3. **Impossible 6-second mental calculation in blocked funds:**

   > "And behind the fence lie two lakh each year. After four years eight lakh. Divided by one point one, four times. Together? (pause 6 seconds) Fourteen lakh ninety-seven thousand." Nobody can compute 8,00,000 / 1.1^4 and add 9,51,000 in 6 seconds on a phone!

4. **Untaught exam approach names tested in the caselet and closing quiz:**

   > "Question two. Which approach is that? (pause 5 seconds) The foreign currency approach." "One. Convert at forward rates, discount at home. Which approach? (pause 4 seconds) Home currency." Throughout the teaching section you only called them "blue" and "red" — never once "home currency approach" or "foreign currency approach".

5. **Mixing Indian lakhs with US millions in the same dollar sentence:**

   > "Eleven lakh fifteen thousand dollars. Less a million. One lakh fifteen thousand are left." And later: "In dollars, the net present value is one lakh fifty thousand." / "Four lakh dollars from the second year may only leave in the fifth." Switching between "six hundred thousand" / "a million" and "eleven lakh" / "four lakh" for US dollars is disorienting on audio.

---

### 4. Clumsy, robotic, choppy, or unnatural phrasing when heard aloud

- **"nought" used over ten times** ("Ninety-seven nought six", "ten point nought three six", "one point nought four", "nought point nought nought five", "nought point nought nought four seven five"): Nobody in India says "nought" — Indian teachers say **"zero"**. Hearing "nought point nought nought four seven five" on audio sounds jarring and foreign.
- "A project can be good over there, and bad for the mother at home. What counts is the money that arrives at the mother." — "mother" (and "daughter abroad" in Q6) sounds translated; we say **"parent company"** and **"foreign subsidiary"**.
- "And if it earns nothing meanwhile, it only gets thinner." — "gets thinner" sounds translated ("loses value" is natural).
- "First, fetch the premium." — "fetch" sounds translated ("find the risk premium").
- "A cheap loan which the State over there gives only for this factory belongs into its sum." — "belongs into its sum" is ungrammatical/translated ("belongs in the project's valuation").
- "The money from the business, at the rate that a firm without debts would need." — Clumsy way to avoid saying "unlevered cost of equity" / "Adjusted Present Value".

---

### 5. Questions and pauses: helpful or flow-breaking?

Mostly **very good** — the short conceptual checks ("And red?", "What's wrong?", Meghana's Texas caselet, and the 6 closing checks) keep you awake through heavy international-finance math.

- **Must fix:**
  - The 6-second pause on "Divided by one point one, four times. Together?" is far too short even with a calculator.
  - Meghana Q2 ("Which approach is that?") and Closing Q1 ("Which approach?") test formal names (foreign currency approach / home currency approach) that were never taught earlier.
  - Several pauses (10s for 6,00,000 × 93.46, 10s for 1.05 × 1.028, 16s for 1.13 × 1.04 / 1.07) really require a calculator handy; mentioning "keep your calculator ready" early on would help.

---

### 6. How the teacher could say those places better

- **Name both approaches up front:** "On the left is the blue road — the home currency approach. On the right is the red road — the foreign currency approach."
- **State 1.0785 right after the formula:** "So one point one two, times one point zero four, divided by one point zero eight — that gives one point zero seven eight five, or seven point eight five per cent. This bridge has a name: the International Fisher Effect."
- **Fix "The next two on the card":** "So the first payment is nine and a half million rupees. Doing the same five per cent drop for years two and three, and discounting all three at twelve per cent, gives twenty-six point six three million rupees in total."
- **Fix blocked funds 6-second pause:** "And behind the fence lie two lakh each year — eight lakh after four years. At ten per cent, the four-year present value factor is zero point six eight three, so eight lakh becomes five lakh forty-six thousand. Together with nine lakh fifty-one thousand, what do we get?"
- **Name APV clearly:** "And in what is called Adjusted Present Value, or A-P-V, each cash stream gets its own discount rate: operating cash flows at the all-equity rate, safer tax savings at the borrowing rate, and a subsidised government loan only if it comes specifically with this factory."

---

### 7. Scores out of 10 & would I pay for this course?

- **Clarity:** **7/10** (capped at 7 because of the unexplained jump to 1.0785, "The next two on the card", "nought" throughout, and the impossible 6-second blocked-funds calculation).
- **Flow between topics:** **7.5/10** (the blue-road / red-road / swamp metaphor is genuinely brilliant; only the last two topics — country-risk rate drill and unnamed APV — feel squeezed in).
- **Exam preparation:** **8.5/10** (covers the exact CAIIB ABFM international capital budgeting numericals, the old-key rupiah trap, blocked funds, Fisher exact vs approximation, and Meghana's 5-mark caselet).
- **Likelihood to keep watching:** **8/10** (international capital budgeting is usually a nightmare in textbooks, and Dattatreya's red/blue pencils make it actually click — plus the closing transfer-pricing cliffhanger is great!).

**Would I pay for a course like this?** **Yes.** The red-vs-blue-pencil framing alone is worth it for one of the hardest topics in ABFM. Fix the missing 1.0785 step, replace "nought" with "zero", name the Home/Foreign Currency Approaches and APV, and give a fairer step on blocked funds — and this becomes a 9/10 lesson.

---

## Part 2: The Fixes

1. OLD: "On the left a blue road, on the right a red one." NEW: "On the left is the blue road, the home currency approach; on the right is the red road, the foreign currency approach." WHY: Teaches the exact exam names up front before testing them in the caselet and closing quiz.

2. OLD: "Ninety-seven nought six after two." NEW: "Ninety-seven point zero six after two." WHY: Replaces British "nought" with natural Indian English "point zero six" (apply the same "nought" -> "zero" swap across all decimal figures in the lesson).

3. OLD: "So one point one two, times one point nought four, divided by one point nought eight. This bridge has a name. The international Fisher effect. One may take interest rates for it, or inflation. Now six hundred thousand by one point nought seven eight five." NEW: "So one point one two, times one point zero four, divided by one point zero eight — that gives one point zero seven eight five, or seven point eight five per cent. This bridge is called the International Fisher Effect, and you can use either interest rates or inflation for it. Now divide six hundred thousand by one point zero seven eight five." WHY: States the intermediate result (1.0785) before using it so the listener does not have to stop and rewind.

4. OLD: "Eleven lakh fifteen thousand dollars. Less a million. One lakh fifteen thousand are left." NEW: "One million one hundred and fifteen thousand dollars. Less one million. One hundred and fifteen thousand dollars are left." WHY: Avoids mixing Indian "lakh" with "million" in the same US-dollar calculation.

5. OLD: "So the first payment is nine and a half million rupees. The next two on the card. Discounted at twelve per cent, together twenty-six point six three." NEW: "So the first payment is nine and a half million rupees. Doing the same five per cent drop for years two and three, and discounting all three at twelve per cent, gives twenty-six point six three million rupees together." WHY: Removes the screen-dependent "on the card" so the audio makes sense on its own.

6. OLD: "And if it earns nothing meanwhile, it only gets thinner." NEW: "And if it earns no interest while blocked, it loses value." WHY: Replaces translated-sounding "gets thinner" with clear Indian English.

7. OLD: "And behind the fence lie two lakh each year. After four years eight lakh. Divided by one point one, four times. Together?" NEW: "And behind the fence lie two lakh each year, which is eight lakh after four years. Discounted at ten per cent for four years, that comes to five lakh forty-six thousand. Together with nine lakh fifty-one thousand, what is the total?" WHY: Makes the 6-second pause actually solvable on audio (9,51,000 + 5,46,000 = 14,97,000) instead of requiring 8,00,000 / 1.1^4 in 6 seconds.

8. OLD: "A project can be good over there, and bad for the mother at home. What counts is the money that arrives at the mother." NEW: "A project can look good for the foreign subsidiary, and still be bad for the parent company at home. What counts is the money that actually reaches the parent." WHY: Uses standard corporate-finance Indian English (parent company / foreign subsidiary) instead of "mother".

9. OLD: "First, fetch the premium." NEW: "First, find the risk premium." WHY: Replaces translated-sounding "fetch" with natural Indian English.

10. OLD: "And each stream has its own rate. The money from the business, at the rate that a firm without debts would need." NEW: "In what is called Adjusted Present Value, or A-P-V, each cash stream gets its own discount rate: operating cash flows at the rate an all-equity firm with no debt would need." WHY: Names the exam concept (Adjusted Present Value / APV) and smooths the transition.

11. OLD: "A cheap loan which the State over there gives only for this factory belongs into its sum." NEW: "A subsidised loan that the foreign government gives only for this factory belongs in the project's valuation." WHY: Fixes ungrammatical "belongs into its sum".

12. OLD: "Question one. In dollars, the net present value is one lakh fifty thousand." NEW: "Question one. In dollars, the net present value is one hundred and fifty thousand." WHY: Keeps US dollar amounts consistent instead of mixing lakhs with dollars (same for "Four hundred thousand dollars" in Question 5).

---

## Part 3: The Pauses

1. **"And behind the fence lie two lakh each year. After four years eight lakh. Divided by one point one, four times. Together? (pause 6 seconds) Fourteen lakh ninety-seven thousand."** — **Far too short.** Computing 8,00,000 / 1.1^4 and adding 9,51,000 is impossible in 6 seconds even with a calculator. Either state the discounted value (5,46,000) before the pause or extend the pause to 18 seconds with a calculator prompt.
2. **"Question two. Which approach is that? (pause 5 seconds) The foreign currency approach."** — **Untaught term before the pause.** The narration only called it "the red road" earlier, never "the foreign currency approach".
3. **"One. Convert at forward rates, discount at home. Which approach? (pause 4 seconds) Home currency."** — **Untaught term before the pause.** The narration only called it "the blue road" earlier, never "the home currency approach".
