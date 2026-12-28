Listener: Gemini 1 · Model: not known

### 1. My diary

**B07 (The risk in the bank's own bonds: market-risk capital):**
An hour later I still remember the whole market-risk flow: HFT-only for bonds and shares, forex and gold across the whole bank, daily computation by the Standardised Duration Approach, specific risk (Govt 0%, good bonds 0.28 / 1.13 / 1.80%, unrated 9%, BB-and-below & security receipts 13.5%), general market risk (15 bands, 3 zones, vertical 5%, horizontal 40/30/30 inside zones, 40 neighbours, 100 far ends), shares 20.25%, forex 9% on higher of limit or actual, transition scaling (1.2 / 2.0 / 1.1), and × 12.5 for RWA. My mind slipped during the second trading-desk zone ladder at N083a–N083g—holding six long/short zone numbers in my head on earphones right after finishing a full desk case was too much without paper. I had to hear the horizontal disallowance sequence (N043–N049) and the April 2027 scaling-factor footnote (N072–N072a) twice. At the end I felt genuinely sharp on market-risk capital, and relieved that the `12.5` vs `11.11` question was settled cleanly.

**B07b (People, systems and floods: operational-risk capital and the full CRAR):**
An hour later I still remember gross income (`net profit + provisions + operating expenses − one-offs`), BIA (15% of positive 3-year average, dropping zero/negative years from both sum and count, × 12.5), TSA (8 lines in a 3-2-3 split at 18/15/12%, negative year counts as 0 in sum but stays in the 3-year divisor), AMA (99.9%, 1 year, 20% insurance cap, ₹50,000 loss threshold moving to ₹1 lakh in Apr 2027), the April 2027 business indicator slabs (12/15/18%), and total RWA (`credit RWA + 12.5 × (market + op charges)`). My mind drifted briefly during the long list of TSA business-line mappings (N039a–N039c) and the AMA inputs (N045c–N045d). I had to hear the BIA vs TSA negative-year rule (N026–N028 vs N042) twice to make sure I didn't swap them. At the end I felt ready to compute a bank's full CRAR from scratch.

### 2. Scores

```csv
class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps
B07,8,8,8,9,9,9
B07b,9,8,8,9,9,9
```

### 3. The AI and script test

```csv
class,line,words,what gives it away,better
B07,N013,"For this charge, RBI prescribes the standardised approach, using the duration method for interest rates. Put together, it is called the standardised duration approach. That exact name came up in December twenty twenty-three and keeps reappearing in exam recalls.","Stitched past-paper reference ('keeps reappearing in exam recalls') breaks the lecture voice.","For this charge, RBI prescribes the standardised duration approach—the standardised approach using duration for interest rates. Remember that exact name; it came up in December twenty twenty-three."
B07,N049,"Matched is zero point two, and at one hundred percent the disallowance is zero point two crore. What stays unmatched, zero point two of long, is the net position charged in full: another zero point two crore. A horizontal disallowance case like this appeared in June twenty twenty-three.","Same stitched exam-date sentence right in the middle of a worked sum.","Matched is zero point two, and at a hundred per cent that disallowance is zero point two crore. The remaining zero point two of net long is charged in full—another zero point two crore. June twenty twenty-three gave a case just like this."
B07,N083,"Two traps were waiting there: charging forex on the sixty-crore actual instead of the higher hundred-crore limit, and multiplying by twelve point five before scaling.","Fifth consecutive class with the exact same 'two traps/slips' debrief after the branch case (B04, B04b, B05, B06, B07).","Watch out for two things here: don't charge forex on the sixty-crore actual when the limit is higher, and always scale before multiplying by twelve point five."
B07,N083a,"One more desk, and this time only the ladder, because the paper has set the zones as a case. Vertical matching is done and cost zero point two seven crore. Here is what is left, in crore. Zone one: three and a half long, one and a half short. Zone two: one long, two point two short. Zone three: half long, one short.","Feels bolted onto the end of a finished case study ('One more desk...'), and dictating six zone numbers without telling the listener to grab a pen is brutal on earphones.","Grab a pen for one quick zone-ladder drill—recent papers have set this as a standalone case. Vertical matching is already done at zero point two seven crore. Write down the leftovers in crore: Zone one, three point five long and one point five short; Zone two, one long and two point two short; Zone three, zero point five long and one short."
B07,N092,"Tier Three capital. Whichever question slipped, you know where to look: what is charged, the duration sums, or the scaling step.","Identical self-diagnosis closing line as B06 N101b and B07b N084b.","Tier Three capital. If any of those slipped, go back to just that section."
B07b,N006,"Picture everyday branch reality: a teller paying the wrong account, an internal staff fraud, a server crash during month-end, or a fire or flood in a branch. None of those has a market price or a borrower, yet each one costs the bank money.","Repeats the exact teller-error and server-crash examples from five lines earlier (N001) and brings back 'Picture...'.","Think of what actually happens in a branch: an internal fraud, a fire or flood, or the teller error and server crash we just mentioned. None has a borrower or a market price, yet each costs real money."
B07b,N008a,"Before you calculate anything, though, what does the Basel paper want a bank to look at? A recalled question gave three things: how big and complex the bank is, what its risk profile looks like, and how good its internal controls are.","Leaks question-bank language ('A recalled question gave three things') straight into the lecture.","Before choosing a method, Basel asks every bank to look at three things: its size and complexity, its risk profile, and the strength of its internal controls."
B07b,N045b,"Back to the three approaches: one name does not belong with them. Foundation internal ratings-based is a credit-risk method, from our Basel class. Papers slip it in beside BIA, the Standardised Approach and AMA.","Reads like an MCQ distractor sheet pasted into the middle of Chapter 3—and then gets asked again at N084.","Don't mix in Foundation IRB here—that belongs to credit risk from our Basel class, even though exam options often slip it next to BIA, TSA, and AMA."
B07b,N075,"Two traps sit in this case: seeing eleven percent total capital, thinking it is safely above nine, and stopping without checking the eleven and a half buffer; and trying to plug a buffer gap with Tier Two instead of common equity.","Sixth consecutive class using the exact same 'Two traps/slips in this case' debrief line.","Don't stop just because eleven per cent beats nine—always check the eleven point five buffer, and remember you can't plug a buffer gap with Tier Two."
B07b,N090,"With those four lines, you can pull gross income straight from a bank's profit and loss statement, handle a bad year under BIA, and compute all three capital adequacy ratios cleanly.","Word-for-word identical opener ('With those four lines, you can...') to B06 N107.","So now you can pull gross income from a P&L, handle a loss year under BIA, and compute all three capital adequacy ratios cleanly."
B07b,N091,"One quick sum to carry into next class. Take tonight's year-end bank: total capital of one thousand one hundred crore on total RWA of ten thousand crore. Suppose next year its total RWA grows by twenty-five percent while its capital does not change. Work out its new total capital ratio and check whether it still clears nine percent.","Exact same 'One quick [X] to carry into next class' closing formula as B04, B04b, B05, B06, and B07.","Try one quick sum before next class: take tonight's bank with one thousand one hundred crore capital on ten thousand crore RWA, grow RWA by twenty-five per cent with capital unchanged, and see if it still clears nine per cent."
```

### 4. The same again

- **"Two traps / two slips in this case" debrief — SIX classes in a row**: B04 N104, B04b N073, B05 N093, B06 N092, B07 N083, B07b N075. Every single case study ends with the exact same two-item warning sentence.
- **"One [thought/sum/calculation] to carry into next class" — SIX classes in a row**: B04 N121–N122, B04b N089, B05 N109, B06 N108, B07 N099, B07b N091.
- **Exact close phrasing cloned from B06 to B07b**: B06 N107 (`"With those four lines, you can..."`) → B07b N090 (`"With those four lines, you can..."`).
- **Stitched `"recalled question"` / exam-date lines**: B07 N013, N049, N066; B07b N008a (`"A recalled question gave three things"`), N016, N029, N043, N045d, N062.
- **Self-diagnosis line at the end of every past-exam round**: B03 N098n, B04 N113a, B04b N082d, B05 N102b, B06 N101b, B07 N092, B07b N084b.

### 5. Trust

- **Big trust win (B07 N069 & B07b N024a)**: Directly settled the `12.5` vs `11.11` doubt left open since B04 (`"Watch out for older study notes that divide by nine percent, using eleven point one one. That was RBI's old Basel One rule. Today's RBI text specifies twelve point five"`).
- **Promises kept**:
  - B01 N135 promised to cover the April 2027 market-risk directions in the market-risk capital class → covered clearly in B07 N066 and N072–N072a, with the 31 Dec 2026 exam cutoff explicitly restated.
  - B04 N092 promised each final Basel III April 2027 reform gets its own class → credit (B06 N081), market (B07 N072), and operational (B07b N046–N052) have all been covered cleanly and kept separate from Dec 2026 exam numbers.
- **No contradictions found** across B07 and B07b; figures match B01, B04, B05, and B06 cleanly.
- **New promises to track**:
  - B07 N033 & N060: modified duration and net open position (`"The treasury module builds [it] in full"` — Module C).
  - B07b N045a: `"A later operational-risk class picks up the loss-data governance side."`
  - B07b N074 & N092: Next class drills multi-ratio capital shortfall and five full exam-style questions on one complete bank.

### 6. From class to class

B06 → B07 → B07b is tight and logical: Credit RWA → Market RWA → Operational RWA + Full CRAR. Each class opens by solving the prior class's closing prompt (B06 N108 → B07 N002; B07 N099 → B07b N002), and B07b N091–N093 sets up B08 as a full-bank consolidation drill. Neither B07 nor B07b is skippable—both carry heavy numerical marks in BFM.

### 7. Fixes

```
B07 · N013
OLD: For this charge, RBI prescribes the standardised approach, using the duration method for interest rates. Put together, it is called the standardised duration approach. That exact name came up in December twenty twenty-three and keeps reappearing in exam recalls.
NEW: For this charge, RBI prescribes the standardised duration approach—the standardised approach using the duration method for interest rates. Remember that exact name; it came up in December twenty twenty-three.
```

```
B07 · N083
OLD: Two traps were waiting there: charging forex on the sixty-crore actual instead of the higher hundred-crore limit, and multiplying by twelve point five before scaling.
NEW: Don't let two easy slips catch you here: charging forex on the sixty-crore actual when the hundred-crore limit is higher, or multiplying by twelve point five before scaling.
```

```
B07 · N083a
OLD: One more desk, and this time only the ladder, because the paper has set the zones as a case. Vertical matching is done and cost zero point two seven crore. Here is what is left, in crore. Zone one: three and a half long, one and a half short. Zone two: one long, two point two short. Zone three: half long, one short.
NEW: Grab a pen for one quick zone-ladder case, because recent papers set the zones on their own. Vertical matching is done and cost zero point two seven crore. Write down the leftovers in crore: Zone one has three and a half long and one and a half short; Zone two has one long and two point two short; Zone three has half long and one short.
```

```
B07b · N006
OLD: Picture everyday branch reality: a teller paying the wrong account, an internal staff fraud, a server crash during month-end, or a fire or flood in a branch. None of those has a market price or a borrower, yet each one costs the bank money.
NEW: Think of everyday branch events: an internal staff fraud, a fire or flood in a branch, or the teller error and month-end server crash we just mentioned. None has a market price or a borrower, yet each one costs the bank money.
```

```
B07b · N008a
OLD: Before you calculate anything, though, what does the Basel paper want a bank to look at? A recalled question gave three things: how big and complex the bank is, what its risk profile looks like, and how good its internal controls are.
NEW: Before choosing an operational-risk method, Basel asks a bank to weigh three things: its size and complexity, its risk profile, and the strength of its internal controls.
```

```
B07b · N045b
OLD: Back to the three approaches: one name does not belong with them. Foundation internal ratings-based is a credit-risk method, from our Basel class. Papers slip it in beside BIA, the Standardised Approach and AMA.
NEW: Keep one distractor out of this list: Foundation internal ratings-based is a credit-risk method from our Basel class, even though exam options often slip it beside BIA, the Standardised Approach, and AMA.
```

```
B07b · N075
OLD: Two traps sit in this case: seeing eleven percent total capital, thinking it is safely above nine, and stopping without checking the eleven and a half buffer; and trying to plug a buffer gap with Tier Two instead of common equity.
NEW: Don't stop just because eleven percent clears nine—always check the eleven and a half buffer, and remember a buffer gap can only be filled with common equity, never Tier Two.
```

```
B07b · N090
OLD: With those four lines, you can pull gross income straight from a bank's profit and loss statement, handle a bad year under BIA, and compute all three capital adequacy ratios cleanly.
NEW: So now you can pull gross income from a bank's profit and loss statement, handle a loss year under BIA, and compute all three capital adequacy ratios cleanly.
```
