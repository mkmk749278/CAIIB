repo: CAIIB id: C06 clarity_before: 7 flow_before: 7 clarity_after: 9 flow_after: 9 exam_prep: 9 keep_watching: 9 stops_left: 0 verdict: PASS

## What the student lost

1. **N043** — *"Let's do a faded sum together."* — **STOPS**: `"faded sum"` is instructional-design jargon, not everyday Indian bank-branch English; a branch officer listening on a phone wonders what "faded" means.
2. **N072–N075** — *"Let's walk through a five-question exam case... The weights are half, three-tenths and one-fifth."* -> *"Question two: compute portfolio modified duration."* — **STOPS**: `"Question one"` is never announced before `"Question two"`, making the listener think they missed a question or the count is broken.
3. **N084** — *"Mixed check before we close. One: semi-annual, D six, Y-T-M ten per cent. What divides six? Two: a four-year zero's duration?"* — **STOPS**: Uses bare `"D"` without ever introducing `"D"` as shorthand for Macaulay duration, and jams Questions One and Two into a single line with no pause between them.
4. **N022** — *"Year one pays eight rupees. Eight divided by one point zero eight: about seven point four one."* — **POLISH**: Does not mention weighting year one by one (`7.41`), whereas years two and three explicitly state their weights (`13.72` and `257.20`), so adding that phrase makes the `278.33` weighted total immediately clear.
5. **N066** — *"Try it on two desks... Second: does R-B-I's..."* — **POLISH**: Adding `"First:"` at N066 parallels `"Second:"` in N066a.
6. **N086** — *"Now explain today to a new colleague in four terms, before the map fills them in."* — **POLISH**: Visual cue `"before the map fills them in"` for an audio-only listener.

```
N022 | Year one pays eight rupees. Eight divided by one point zero eight: about seven point four one. Weighted by year one, it stays seven point four one.
N043 | Let's work through a guided sum together. A semi-annual G-sec has Macaulay duration four point two years and seven per cent Y-T-M.
N066 | Try it on two desks. First: B-P-V twenty thousand and forty thousand. Rates rise ten basis points. Which loses more?
N073 | Bond Y: three crore, M-D five. Bond Z: two crore, M-D eight. Question one, the weights: five, three and two out of ten crore give half, three-tenths and one-fifth.
N084 | Mixed check before we close. One: a semi-annual bond with Macaulay duration six and Y-T-M ten per cent. What divides six? [hold 4s]
N084 + | Two: a four-year zero-coupon bond's Macaulay duration? [hold 3s]
N086 | One basis point. Now pause five seconds and explain today to a new colleague in four terms, before I name them. [hold 5s]
```

## Facts to check

none

## Numbers checked

- **N002–N003 (Homework dirty price)**: `7.2 * 90 / 360 = ₹1.80`; `101.20 + 1.80 = ₹103.00` — **right**.
- **N020–N027 (Bond A Macaulay duration)**: `8/1.08 = 7.41` (`*1 = 7.41`); `8/1.08^2 = 6.86` (`*2 = 13.72`); `108/1.08^3 = 85.73` (`*3 = 257.20`); sum PV `= 100.00`; sum weighted `= 278.33`; Macaulay duration `278.33 / 100 = 2.7833 ≈ 2.78 years` — **right**.
- **N038–N041 (Modified duration A & B)**: `MD_A = 2.7833 / 1.08 = 2.5771 ≈ 2.58`; price after +1% `100 - 2.58 = ₹97.42`; `MD_B = 3 / 1.08 = 2.7778 ≈ 2.78` — **right**.
- **N043–N047 (Semi-annual MD & 40 bps move)**: `1 + 0.07/2 = 1.035`; `4.2 / 1.035 = 4.0580 ≈ 4.06` (wrong `4.2 / 1.07 = 3.9252 ≈ 3.93`); `4.0580 * 0.40 = 1.623% ≈ 1.62%` — **right**.
- **N050–N051 (Quiz)**: `-5 * (-0.5%) = +2.5%` — **right**.
- **N059–N061 (BPV & 25 bps loss)**: `1,00,00,000 * 4.5 * 0.0001 = ₹4,500/bp`; `4,500 * 25 = ₹1,12,500` — **right**.
- **N066–N067 (Two desks, 10 bps)**: `40,000 * 10 = ₹4,00,000` vs `20,000 * 10 = ₹2,00,000` — **right**.
- **N072–N082 (Portfolio case)**: `0.5*2.4 + 0.3*5 + 0.2*8 = 1.2 + 1.5 + 1.6 = 4.30`; BPV `10 crore * 4.3 * 0.0001 = ₹43,000` (`12,000 + 15,000 + 16,000 = 43,000`); 30 bps loss `43,000 * 30 = ₹12,90,000`; swap Bond Z to MD 0.25 `1.2 + 1.5 + 0.2*0.25 = 2.75` — **right**.
