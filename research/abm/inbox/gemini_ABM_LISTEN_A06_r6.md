# Blind Listening Review — ABM Lesson A06 ("Same Average, Wildly Different Risk: Range, Quartile Deviation, and Mean Deviation")

## Part 1: The Student

### 1. What I actually remember after one listen (and what is fuzzy)

**What stuck in my head:**
- Two branches can share the exact same average loan (25 lakh) while hiding very different risk (Lucknow Main 20–30 lakh vs Kanpur Road 2–95 lakh). That spread around the average is called dispersion.
- **Absolute vs Relative:** Absolute measures keep the original unit (rupees, days); relative measures (coefficients) drop the unit so you can compare across different units or scales. Smaller coefficient = more consistent.
- **Range:** Largest minus smallest. Coefficient of range = `(L − S) / (L + S)`. Fast for treasury screens, but wrecked by one outlier and impossible on open-ended tables. For a closed grouped table, use upper limit of highest class minus lower limit of lowest class.
- **Quartile Deviation (Semi-Interquartile Range):** Interquartile range (IQR) = `Q3 − Q1`. Quartile deviation = `(Q3 − Q1) / 2`. Coefficient of QD = `(Q3 − Q1) / (Q3 + Q1)`. Ignores extreme 25% on each end, so outliers cannot move it, and it is the only standard dispersion measure that works on open-ended tables.
- **Mean Deviation (Average Deviation):** Mean of absolute (unsigned) deviations from mean or median. Coefficient = `MD / exact average used`. Always smallest when measured from the median. Uses every item, but dropping minus signs makes it unusable for algebraic combination across branches and it fails on open-ended tables.
- **Outlier fence rule:** `1.5 × IQR` below `Q1` and above `Q3`; anything outside is an outlier. Also, if Range is not in the exam options for "most affected by extreme values", pick Variance.

**What felt fuzzy:**
- **Mid-range and mid-quartile:** Both terms popped up during the double-checks (`"mid-range is forty"`, `"mid-quartile thirty-four"`) without ever explaining how 40 or 34 was calculated (`(L + S) / 2` and `(Q3 + Q1) / 2`).
- **Grouped Mean Deviation arithmetic:** Hearing four class intervals, four frequencies, four midpoints, four multiplications, and a division in one continuous audio stretch without a pause was hard to hold in my head on a phone.
- **Variance and outlier fences dropped mid-quiz:** Hearing about variance (which was just deferred to next class) and the `1.5 × IQR` fence rule suddenly inside Quick Check Question 1 felt out of place.

### 2. Connected class or separate points stuck together? (Jumps)

The main body of the class (Absolute vs Relative -> Range -> Quartile Deviation -> Mean Deviation -> Jhansi Case Study) flows very well as one connected story. The one jarring jump happens inside the final quick-check round:

1. **Late-added mini-lecture inside Quick Check Question 1:** `"The papers have asked it another way too, with no range in the options. Then choose variance. It squares every distance, so one far value becomes very large. And that far value has a name, outlier: one figure very different from all the others. There is a simple rule to spot one."` — Right after Question 1 of `"six quick checks"`, the lesson stops to teach variance and the `1.5 × IQR` outlier fence rule and asks an unnumbered extra question, then snaps straight into `"Question two:"`.

### 3. Where I would get lost or confused

1. **Breathless opening homework recap:** `"At Gomti Bank's Lucknow branch, Dheeraj finishes last class's homework note in two lines: with a mean of forty-two thousand rupees and a median of thirty-nine thousand, three times thirty-nine thousand is one lakh seventeen thousand, minus two times forty-two thousand which is eighty-four thousand, giving an estimated mode of thirty-three thousand rupees."` — Six big numbers rattled off in a single 56-word opening sentence without even stating the formula (`three median minus two mean`) first. On a phone at night, I would rewind to catch what just happened.
2. **Unexplained "mid-range":** `"Half the range is twenty-eight and the mid-range is forty, and twenty-eight divided by forty gives zero point seven zero again."` — The word `mid-range` is never defined, so hearing `forty` out of nowhere made me stop and wonder how it was calculated.
3. **Unexplained "mid-quartile":** `"Double-check using the mid-quartile: quartile deviation ten divided by mid-quartile thirty-four also equals zero point two nine four one."` — Same issue: `mid-quartile` is never explained, so `thirty-four` feels pulled out of thin air.
4. **Re-introducing "outlier" as a new word late in the class:** `"And that far value has a name, outlier: one figure very different from all the others."` — The teacher already used the word `"outlier"` three times earlier (`"so a single outlier wrecks it completely"`, `"extreme outliers at either end cannot budge it"`, `"once that single court-stuck outlier is set aside"`), so introducing it as a new term at the very end is jarring.

### 4. Clumsy, robotic, choppy, or repetitive lines

1. **Run-on opening calculation:** `"At Gomti Bank's Lucknow branch, Dheeraj finishes last class's homework note in two lines: with a mean of forty-two thousand rupees and a median of thirty-nine thousand, three times thirty-nine thousand is one lakh seventeen thousand, minus two times forty-two thousand which is eighty-four thousand, giving an estimated mode of thirty-three thousand rupees."` — Way too packed for the very first sentence of a class.
2. **Abrupt re-entry into Question two:** `"Thirty-five sits outside thirty, so yes, it is an outlier. Question two: in statistics, what is the exact name of the formula third quartile minus first quartile, without dividing by two?"` — After a long tangent on variance and outlier fences, jumping straight to `Question two` feels choppy.

### 5. Questions and pauses — helpful or flow-breaking?

- **Keep:** All the practice sums (Kanpur Road range, Lucknow Main QD, Jhansi 5-question case study, and the 6 quick checks) are genuinely exam-focused and keep me engaged.
- **Pause friction:** Three calculation pauses are too short to finish on a basic calculator at night without pausing the video:
  - Daily cheque-clearing counts (`12, 16, 20, 32`) for MD and coefficient: 15 seconds is too short for four steps (needs 25 seconds).
  - Jhansi Question 3 (coefficient of QD for both retail and MSME desks): 15 seconds is too short for two four-decimal divisions and a comparison (needs 25 seconds).
  - The outlier fence check (`Q1 = 10, Q3 = 18, value = 35`): 9 seconds is too short right after hearing the `1.5 × IQR` rule for the first time (needs 15 seconds).

### 6. How the teacher could say those bumpy places better

- **Opening line:** State the rule (`three median minus two mean`) and split the sentence in two before running the arithmetic.
- **Mid-range and mid-quartile:** Add five plain words (`which is half of their sum`) the first time each term is spoken.
- **Outlier re-introduction:** Acknowledge that we already used the word `outlier` earlier instead of introducing it as brand new.
- **Return to Question two:** Add a quick four-word bridge (`Back to our quick checks, question two:`) after the outlier detour.

### 7. Scores out of 10 & Buying Verdict

- **Clarity:** 7 / 10 — Capped at 7 because the packed 56-word opening, the unexplained `mid-range`/`mid-quartile` double-checks, and the rushed 9-second outlier fence check would make me pause or rewind on a phone.
- **Flow between topics:** 7 / 10 — The main body flows smoothly, but the late-added variance and outlier detour sitting inside Quick Check Question 1 breaks the flow right before the finish.
- **How well it prepares me for exam questions:** 8 / 10 — Covers every CAIIB trap (IQR vs QD, MD minimum from median, open-ended tables, outlier fence, absolute vs relative) with strong calculator practice.
- **How likely I am to keep watching:** 8 / 10 — The Lucknow and Jhansi branch stories make dry statistics feel practical and easy to remember.
- **Would I pay for a course of lessons like this?** **Yes.** Once those few audio bumps and short calculation pauses are smoothed out, this is much clearer and more exam-focused than reading a textbook after office hours.

---

## Part 2: The Fixes

1.
OLD: "At Gomti Bank's Lucknow branch, Dheeraj finishes last class's homework note in two lines: with a mean of forty-two thousand rupees and a median of thirty-nine thousand, three times thirty-nine thousand is one lakh seventeen thousand, minus two times forty-two thousand which is eighty-four thousand, giving an estimated mode of thirty-three thousand rupees."
NEW: "At Gomti Bank's Lucknow branch, Dheeraj finishes last class's homework note using three median minus two mean. With a mean of forty-two thousand rupees and a median of thirty-nine thousand, three times thirty-nine thousand is one lakh seventeen thousand, minus two times forty-two thousand which is eighty-four thousand, giving an estimated mode of thirty-three thousand rupees."
Why: Names the empirical rule first and breaks the packed opening into two breathable sentences.

2.
OLD: "Half the range is twenty-eight and the mid-range is forty, and twenty-eight divided by forty gives zero point seven zero again."
NEW: "Half the range is twenty-eight, and the mid-range, which is half of their sum, is forty. Twenty-eight divided by forty gives zero point seven zero again."
Why: Explains where the mid-range figure of forty comes from so a listener does not rewind.

3.
OLD: "Double-check using the mid-quartile: quartile deviation ten divided by mid-quartile thirty-four also equals zero point two nine four one."
NEW: "Double-check using the mid-quartile, which is half of their sum: quartile deviation ten divided by mid-quartile thirty-four also equals zero point two nine four one."
Why: Explains where thirty-four comes from the first time mid-quartile is spoken.

4.
OLD: "And that far value has a name, outlier: one figure very different from all the others. There is a simple rule to spot one."
NEW: "We called such a far value an outlier earlier, a figure very different from all the others, and there is a simple rule to spot one."
Why: Avoids introducing outlier as a brand-new word after using it three times earlier in the class.

5.
OLD: "Thirty-five sits outside thirty, so yes, it is an outlier. Question two: in statistics, what is the exact name of the formula third quartile minus first quartile, without dividing by two?"
NEW: "Thirty-five sits outside thirty, so yes, it is an outlier. Back to our quick checks, question two: in statistics, what is the exact name of the formula third quartile minus first quartile, without dividing by two?"
Why: Bridges cleanly back into the numbered quick-check list after the outlier detour.

**Short pauses needing more time:**
- Daily cheque-clearing counts (`twelve, sixteen, twenty, and thirty-two`) for mean deviation and coefficient: extend from 15 seconds to 25 seconds.
- Jhansi Question three (coefficient of quartile deviation for both desks): extend from 15 seconds to 25 seconds.
- Outlier fence check (`first quartile is ten days, third is eighteen, one file took thirty-five days`): extend from 9 seconds to 15 seconds.

---

## Part 3: The Pauses

- **`(pause 15 seconds)`** — *"Now your turn with four numbers: daily cheque-clearing counts at Lucknow's counter over four days are twelve, sixteen, twenty, and thirty-two. Find the mean deviation from the mean and its coefficient."*
  **Fault:** Pause too short to think. Four separate steps (mean, four absolute gaps, average gap, and coefficient division) need 25 seconds on a basic calculator.

- **`(pause 15 seconds)`** — *"Question three: on the Jhansi figures standing on the board, compute the coefficient of quartile deviation for both desks — retail has quartiles ten and eighteen, while small enterprises have quartiles twelve and twenty-six — and state which desk is actually more consistent for typical borrowers."*
  **Fault:** Pause too short to think. Computing two separate coefficients to four decimal places and comparing them needs 25 seconds.

- **`(pause 9 seconds)`** — *"The first quartile is ten days, and the third is eighteen. One file took thirty-five days. Is it an outlier?"*
  **Fault:** Pause too short to think. Applying a newly introduced `1.5 × IQR` fence formula (`18 − 10 = 8`, `8 × 1.5 = 12`, `18 + 12 = 30`, compare `35`) on a phone needs 15 seconds.
