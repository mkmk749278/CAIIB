---

## repo: CAIIB id: A19b rows: 3 covered_before: 1 partly_before: 1 missing_before: 1 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

Row 1 · MISSING · N058 + · Added FPI permitted investment horizon (both short-term and long-term investments, tagged [FACT?]), June 2023 past-exam mention, and trap distinction against the one-year optionality lock-in Row 2 · PARTLY · N066–N068, N067 +, N068 + · N066–N068 already gave the basic meaning, indirect foreign investment treatment, no-domestic-borrowings rule, and bank restructuring carve-out; added Rule 23 ownership (>50%) and control thresholds, Investment Vehicle sponsor/manager rule, entry-route/cap/pricing/Board-approval compliance, Schedule IV exclusion, and June 2026 past-exam mention Row 3 · COVERED · N066, N066 + · N066 already defined downstream investment accurately; added June 2023 past-exam mention and an explicit direction-trap warning correcting the recall video's inverted phrasing (flagged under Facts to check)

## Edits

```
N031 + | Recent papers ask this with no options: you type the percentage yourself. So build the fully diluted base first. The classic slip is dividing by today's equity shares alone and forgetting the convertibles or warrants.
N058 + | One June twenty twenty-three question asked what horizon F-P-Is may invest for. The expected answer was both short term and long term: portfolio money is not limited to quick trades.
N066 + | Downstream investment came up in June twenty twenty-three and again in June twenty twenty-six. Keep the direction straight, because options love to flip it: the money goes out from an Indian entity that has foreign investment, into another Indian entity.
N067 + | "Owned" means more than fifty per cent of the equity, or for an L-L-P more than fifty per cent of the capital with a majority profit share. "Controlled" means the right to appoint a majority of directors, or to control management or policy.
N067 + | The same rule applies when an Investment Vehicle's sponsor or manager is foreign owned or controlled. The idea behind it: what cannot be done directly shall not be done indirectly. So downstream investment meets the sector's route, cap and pricing, and Schedule Four non-repatriation money from N-R-Is and O-C-Is stays outside it.
N068 + | Older papers asked a one-line definition here. Newer ones give three statements with one wrong detail planted, so read each statement against the rule, word by word.
N084 + | Papers also plant an old figure next to the new one. For convertible notes, the old tenor was five years; since April twenty twenty-two it is ten. Anchor to the current figure.
N112 + | Before the round, one branch case in today's style, four steps. Deccan Mobility Limited is a listed auto-parts company in a one-hundred-per-cent automatic sector. It has forty lakh equity shares and ten lakh compulsorily convertible debentures, converting one for one.
N112 + | Step one. Orchid Global Fund, a Mauritius F-P-I, holds four point five lakh shares and buys one lakh more on the exchange. On a fully diluted basis, what is its holding, and is it still F-P-I? [hold 10s]
N112 + | Forty plus ten is fifty lakh. Five point five divided by fifty times one hundred is eleven per cent. Ten per cent or more, so it has crossed into F-D-I territory.
N112 + | Step two. Orchid never took Deccan Mobility's concurrence before the trade. Can it now reclassify the whole eleven per cent as F-D-I within the five-trading-day window? [hold 8s]
N112 + | No. Under R-B-I's November twenty twenty-four framework, the investee's concurrence, and Government approval where needed, must come before the ten per cent line is crossed. Without them, Orchid must sell the excess within five trading days of settlement.
N112 + | Step three. Deccan Mobility issues four lakh share warrants to a U-K investor at two hundred rupees each. How much must reach the company upfront, and by when must the rest arrive? [hold 10s]
N112 + | Four lakh times two hundred is eight crore rupees. Twenty-five per cent of that, two crore, upfront; the other six crore within eighteen months.
N112 + | Step four. Years later Deccan Mobility is fifty-five per cent foreign owned, and asks South Bank for a ten crore term loan to put into a new Indian subsidiary. Can the branch lend for that? [hold 8s]
N112 + | No. A foreign-owned company's investment in the subsidiary is indirect foreign investment, and that must come from overseas funds or internal accruals, never a domestic loan.
N112 + | Now the past-exam round: five questions in today's forms.
N112 + | Question one. Three statements on downstream investment. One: it is investment by an Indian entity that has foreign investment into another Indian entity. Two: if the investing entity is more than fifty per cent foreign owned, or foreign controlled, the stake is indirect foreign investment. Three: a foreign-owned Indian company may fund it with a domestic bank loan. Which are correct? [hold 10s]
N112 + | One and two only. Statement three is the planted error.
N112 + | Question two, the negative form. Which is NOT an equity instrument under the N-D-I Rules: partly paid equity shares, compulsorily convertible debentures, share warrants, or optionally convertible preference shares? [hold 8s]
N112 + | Optionally convertible preference shares. Anything optionally or partly convertible is a debt instrument.
N112 + | Question three. An N-R-I in Dubai wants to join a State-authorised chit fund in Kerala on a non-repatriation basis. A Bangladesh citizen wants to put forty lakh rupees into a startup's convertible note. Which one is allowed? [hold 8s]
N112 + | Only the N-R-I's chit fund. Chit funds are closed to F-D-I, but N-R-Is and O-C-Is may subscribe on a non-repatriation basis. Bangladesh and Pakistan investors are barred from convertible notes, whatever the amount.
N112 + | Question four. A Singapore F-P-I wants to know: does a holding of nine point nine per cent of a listed company's diluted capital make it an F-D-I investor? [hold 6s]
N112 + | No. Below ten per cent it stays portfolio investment. Ten per cent or more is the line.
N112 + | Question five, three statements. One: since June twenty twenty-six, any individual non-resident may buy listed shares on a repatriation basis, below ten per cent each and twenty-four per cent in all. Two: the regular startup turnover cap is one hundred crore rupees. Three: insurance companies allow one hundred per cent foreign investment under the automatic route. Which are correct? [hold 10s]
N112 + | One and three. One hundred crore is the old cap; since February twenty twenty-six it is two hundred crore.
```

## Facts to add

- **FPI permitted investment horizon (both short-term and long-term)**: Recall Row 1 (`2023-06`) asks for the investment horizon permitted for FPIs and gives "Both short-term and long-term investments." This specific point is not currently documented in `A19b_facts.md`; verify and add the primary citation from SEBI (FPI) Regulations, 2019 / RBI Master Direction – Foreign Investment in India (and note any residual-maturity caveats on the debt side under FEMA 396/2019-RB if applicable).

## Facts to check

- **Recall Row 3 (`2023-06`, Shift 3, `[14:10]`) — inverted definition in recall video**: The recall row states `claimed_answer: Investment into an entity that has already received foreign/FII funding`. This reverses the direction of downstream investment. Under NDI Rules Rule 23 and `A19b_facts.md` (Row 32), downstream investment is investment **by** an Indian entity that has received foreign investment (or an Investment Vehicle) **into** another Indian entity.
- **Recall Row 1 (`2023-06`, Shift `?`, `10:42`) — scope check**: Confirm whether the original exam question referred specifically to FPI equity investments (no minimum lock-in / both short-term and long-term horizons permitted) so no debt-instrument minimum residual maturity nuance is conflated.

## Numbers checked

1. **Case Study Step 1 (Deccan Mobility / Orchid Global Fund fully diluted stake)**:
   - Check 1: Diluted base = 40 + 10 = 50 lakh shares. Orchid total shares = 4.5 + 1.0 = 5.5 lakh shares. Shareholding = (5.5 / 50) × 100 = 11%.
   - Check 2: 10% of 50 lakh = 5.0 lakh. Excess over 10% threshold = 5.5 - 5.0 = 0.5 lakh, which is (0.5 / 50) × 100 = 1%. Total = 10% + 1% = 11% (≥ 10% => crosses into FDI).
2. **Case Study Step 3 (Deccan Mobility share warrants — 25% upfront & balance)**:
   - Check 1: Total consideration = 4 lakh × ₹200 = 800 lakh = ₹8 crore. Upfront 25% = ₹8 crore × 25 / 100 = ₹2 crore. Balance = ₹8 crore - ₹2 crore = ₹6 crore (due within 18 months).
   - Check 2: Per-warrant upfront = 25% of ₹200 = ₹50 => 4 lakh × ₹50 = 200 lakh = ₹2 crore. Per-warrant balance = ₹150 => 4 lakh × ₹150 = 600 lakh = ₹6 crore. Sum = ₹2 + ₹6 = ₹8 crore.
3. **Past-Exam Round Question 4 (Kaveri Textiles fully diluted stake)**:
   - Check 1: Diluted base = 120 + 30 = 150 lakh shares. FPI holding = 18 lakh shares. Shareholding = (18 / 150) × 100 = 12% (≥ 10% => FDI).
   - Check 2: Reduce fraction 18 / 150 = 3 / 25 = 0.12 = 12%. Reverse check: 12% of 150 lakh = 18 lakh.
