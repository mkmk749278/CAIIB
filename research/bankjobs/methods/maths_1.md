# The method race: maths_1

Made by `build.py` from `tools/check/bankjobs_race.py` (400 own questions a kind) and the words in the JSON file. Effort = small sums + numbers held + half a point for each digit copied; a count, not seconds. "Never wrong" means no wrong answer in those 400.

## M02 · Two plus, one minus; no friendly number
**Winner: hundreds apart, rest apart** (13.2 against 17.3 for "column by column")
- See it: Three long numbers, nothing round
- 7,968 + 3,738 − 586: Hundreds: 79 + 37 − 5 = 111; Last two digits: 68 + 38 − 86 = 20; Join: 11,100 + 20 → **11,120**
- Why: Hundreds and the rest never mix, so each can be done alone. Nothing has to be copied under each other.
- Care: If the last two digits come out below zero, take them away from the hundreds.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| column by column | 17.3 | 100% | 0 |
| round and repair | 18.9 | 100% | 0 |
| hundreds apart, rest apart | 13.2 | 100% | 0 |

## M02 · Two plus, one minus; the last number is just under a round one
**Winner: hundreds apart, with the round number** (13.1 against 18.4 for "column by column")
- See it: A number like 1,996 or 2,998
- 8,462 + 3,275 − 1,996: 1,996 is 2,000 less 4; Hundreds: 84 + 32 − 20 = 96; Last two digits: 62 + 75 + 4 = 141; Join: 9,600 + 141 → **9,741**
- Why: You took 4 too many away, so 4 comes back.
- Care: Taking 2,000 instead of 1,996 means add 4, not take 4.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| column by column | 18.4 | 100% | 0 |
| round and repair | 18.0 | 100% | 0 |
| hundreds apart, rest apart | 14.6 | 100% | 0 |
| hundreds apart, with the round number | 13.1 | 100% | 0 |

## M02 · Two numbers that make a full hundred
**Winner: partners first** (9.3 against 16.2 for "as it stands")
- See it: Two endings that add to 100, like 74 and 26
- 3,174 − 986 + 3,026: 74 and 26 make 100: 3,174 + 3,026 = 6,200; 6,200 − 986 → **5,214**
- Why: Plus and minus numbers may change places if each keeps its own sign.
- Care: Both partners must have the same sign.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| as it stands | 16.2 | 100% | 0 |
| partners first | 9.3 | 100% | 0 |
| hundreds apart, rest apart | 13.2 | 100% | 0 |

## M02 · A round number minus an awkward one
**Winner: climb up** (5.1 against 10.7 for "column by column"; close: all from 9, the last from 10)
- See it: 2,000 or 5,000 minus something
- 5,000 − 1,347: 1,347 up to 1,350: 3; up to 1,400: 50; up to 2,000: 600; up to 5,000: 3,000 → **3,653**
- Why: The distance between two numbers is the same whether you go down or up. No borrowing through zeros.
- Care: Nearly as quick: every digit from 9, the last from 10. Choose one and keep it.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| column by column | 10.7 | 100% | 0 |
| all from 9, the last from 10 | 5.4 | 100% | 0 |
| climb up | 5.1 | 100% | 0 |

## M03 · Any two numbers of two digits
**Winner: round one, repair** (8.1 against 10.3 for "school way")
- See it: No pattern at all
- 58 × 69: 69 is nearly 70: 58 × 70 = 4,060; One 58 too many: 4,060 − 58 → **4,002**
- Why: 70 times is 69 times and one more.
- Care: First look for the quicker patterns below. This is the way when none fits.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| school way | 10.3 | 100% | 0 |
| crosswise | 9.0 | 100% | 0 |
| round one, repair | 8.1 | 100% | 0 |
| middle squared | 7.3 | 6% | 0 |

## M03 · Both numbers near 100
**Winner: gaps from 100** (6.4 against 10.3 for "school way")
- See it: Both between about 88 and 112
- 97 × 96: Gaps: 3 and 4; 97 − 4 = 93, these are hundreds; 3 × 4 = 12, goes behind → **9,312**
- Why: A square of 100 by 100 with two strips cut off; the corner was cut twice, so it comes back.
- Care: The back part has two places: 98 × 99 is 9,702. One above, one below 100: take the product away.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| school way | 10.3 | 100% | 0 |
| gaps from 100 | 6.4 | 100% | 0 |
| make one of them 100 | 8.2 | 100% | 0 |

## M03 · The middle is a full ten
**Winner: middle squared** (5.4 against 11.2 for "school way")
- See it: 51 and 69: same step from 60
- 51 × 69: The middle is 60, the step is 9; 60² − 9² = 3,600 − 81 → **3,519**
- Why: (60 − 9) × (60 + 9) is 60² − 9².
- Care: Only if both steps are the same.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| school way | 11.2 | 100% | 0 |
| crosswise | 8.8 | 82% | 0 |
| round one, repair | 8.3 | 100% | 0 |
| middle squared | 5.4 | 100% | 0 |

## M03 · Same tens, and the last digits make ten
**Winner: tens times the next** (2.7 against 12.1 for "school way")
- See it: 43 and 47: same 4, and 3 + 7 = 10
- 43 × 47: 4 × 5 = 20; 3 × 7 = 21, goes behind → **2,021**
- Why: The two last digits together make one more ten, so 4 tens meet 5 tens.
- Care: The back part has two places: 41 × 49 is 2,009.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| school way | 12.1 | 100% | 0 |
| crosswise | 10.7 | 80% | 0 |
| tens times the next | 2.7 | 100% | 0 |

## M03 · Times 5, 25, 50 or 125
**Winner: divide and add zeros** (3.3 against 7.6 for "school way")
- See it: × 25 or × 125
- 37 × 25: 25 is a hundred over 4; 37 ÷ 4 = 9, rest 1; 9 hundreds, and a rest of 1 is 25 → **925**
- Why: Dividing by 4 is one line; multiplying by 25 is two.
- Care: Rest 1, 2, 3 is 25, 50, 75. For 125 divide by 8: each 1 of the rest is 125.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| school way | 7.6 | 100% | 0 |
| divide and add zeros | 3.3 | 100% | 0 |
| half and double | 7.7 | 100% | 0 |

## M03 · An even number times one ending in 5
**Winner: half and double** (5.5 against 9.9 for "school way"), fits 50% of this kind
- See it: 15, 35, 45 or 75 with an even number
- 18 × 35: Half of 18 is 9; Double of 35 is 70; 9 × 70 → **630**
- Why: One side half, the other double: the product stays.
- Care: With 75 do it twice: 24 × 75 = 6 × 300. With 55, 65 or 85 it does not help; round one and repair.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| school way | 9.9 | 100% | 0 |
| crosswise | 8.8 | 100% | 0 |
| round one, repair | 8.1 | 100% | 0 |
| half and double | 5.5 | 50% | 0 |

## M04 · Divide, then times; the first divide comes out
**Winner: from the left** (4.9 against 4.9 for "from the left"; close: all in one fraction)
- See it: Only ÷ and ×, easy first step
- 120 ÷ 8 × 12: From the left: 120 ÷ 8 = 15; 15 × 12 → **180**
- Why: ÷ and × are equally strong, so the left one goes first.
- Care: 8 × 12 first is the trap. It was wrong in all 400 questions.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| from the left | 4.9 | 100% | 0 |
| all in one fraction | 5.3 | 100% | 0 |
| times before divide | 1.2 | 100% | 400 |

## M04 · Divide, then times; the first divide does not come out
**Winner: all in one fraction** (7.0 against 13.4 for "from the left")
- See it: Only ÷ and ×, ugly first step
- 294 ÷ 4 × 2: 294 and 2 on top, 4 below; 2 and 4 cancel to 1 and 2; 294 ÷ 2 → **147**
- Why: Every number after × belongs on top, every number after ÷ below.
- Care: Not when a plus or minus stands in between.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| from the left | 13.4 | 100% | 0 |
| all in one fraction | 7.0 | 100% | 0 |
| times before divide | 1.2 | 100% | 400 |

## M05 · Mixed numbers, plus and minus
**Winner: whole parts apart** (12.8 against 24.9 for "all top-heavy")
- See it: Whole numbers with small fractions
- 5⅓ + 2½ − 3⅚: Whole parts: 5 + 2 − 3 = 4; Small parts: 2/6 + 3/6 − 5/6 = 0 → **4**
- Why: A mixed number is a sum: 5⅓ is 5 and ⅓. Sums can be sorted.
- Care: The minus belongs to both parts of 3⅚.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| all top-heavy | 24.9 | 100% | 0 |
| whole parts apart | 12.8 | 100% | 0 |
| as decimals | 11.4 | 48% | 0 |

## M05 · Mixed numbers multiplied
**Winner: cross out first** (11.0 against 15.0 for "multiply, then make small")
- See it: × or ÷ between mixed numbers
- 3 4/7 × 1 2/5: 25/7 × 7/5; 7 cancels 7; 25 and 5 give 5 → **5**
- Why: Crossing out first keeps the numbers small.
- Care: Here whole × whole and part × part is wrong. Top-heavy is a must.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| multiply, then make small | 15.0 | 100% | 0 |
| cross out first | 11.0 | 100% | 0 |
| four small products | 12.8 | 100% | 0 |
| whole × whole, part × part | 0.0 | 100% | 400 |

## M06 · Square of a number from 31 to 99
**Winner: to the full ten and back** (6.8 against 11.2 for "school way")
- See it: Any square above 30
- 47²: 3 up is 50, 3 down is 44; 50 × 44 = 2,200; Add 3² = 9 → **2,209**
- Why: 44 × 50 is 47² − 3², so 9 is missing.
- Care: Quicker still where it fits: ends in 5 (65²: 6 × 7 = 42, then 25: 4,225); close to 100 (96²: 92 and 16: 9,216); close to 50 (47²: 25 − 3 = 22 and 09).

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| school way | 11.2 | 100% | 0 |
| tens, double cross, ones | 7.9 | 100% | 0 |
| to the full ten and back | 6.8 | 100% | 0 |
| from 50 | 4.5 | 62% | 0 |
| from 100 | 4.8 | 26% | 0 |
| ends in 5 | 1.9 | 9% | 0 |

## M06 · Square root of a perfect square of four digits
**Winner: two tens, last digit, middle five** (3.5 against 29.1 for "prime factors")
- See it: √ of four digits
- √1,764: Between 40 and 50; Ends in 4: 42 or 48; 45² = 2,025 is more, so the smaller one → **42**
- Why: Only two last digits give a 4, and 45 stands between them.
- Care: Last digit alone was wrong in 156 of 400. In a "nearly" sum the number may be no perfect square.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| prime factors | 29.1 | 100% | 0 |
| long division | 10.7 | 100% | 0 |
| two tens, last digit, middle five | 3.5 | 100% | 0 |
| last digit only | 2.0 | 100% | 156 |

## M06 · Cube root of a perfect cube
**Winner: last digit and the front** (3.0 against 41.9 for "prime factors")
- See it: ∛ of five or six digits
- ∛54,872: Ends in 2, so the root ends in 8; Cover 872: 54 lies between 27 and 64, so 3 → **38**
- Why: Every last digit has its own cube ending. 2 and 8 swap, 3 and 7 swap, the rest stay.
- Care: Only for a perfect cube.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| prime factors | 41.9 | 100% | 0 |
| last digit and the front | 3.0 | 100% | 0 |

## M06 · Square minus square
**Winner: gap times sum** (10.8 against 17.6 for "two squares")
- See it: Two squares with a minus
- 81² − 69²: Gap: 12; Sum: 150; 12 × 150 → **1,800**
- Why: Cut the small square out of the big one; the strip left is gap by sum.
- Care: Never (81 − 69)². And only for minus, not for plus.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| two squares | 17.6 | 100% | 0 |
| gap times sum | 10.8 | 100% | 0 |
| gap squared | 3.4 | 100% | 400 |

## M07 · Powers of one family: 4³ × 2⁵ ÷ 8²
**Winner: one base, small numbers only** (8.9 against 58.1 for "work out every power")
- See it: 2, 4, 8, 16 or 3, 9, 27 together
- 4³ × 2⁵ ÷ 8²: All as 2: 2⁶ × 2⁵ ÷ 2⁶; 6 + 5 − 6 = 5; 2⁵ → **32**
- Why: The small number counts how many 2s are multiplied. Times adds them, divide takes them away.
- Care: First make the bases equal. Adding 3 + 5 − 2 as it stands is the trap.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| work out every power | 58.1 | 100% | 0 |
| one base, small numbers only | 8.9 | 100% | 0 |
| add the small numbers, bases as they are | 0.0 | 100% | 296 |

## M08 · Nearly: a per cent and a product with ugly decimals
**Winner: to the nearest easy whole number** (17.1 against 74.8 for "exact sum")
- See it: "Nearly" and numbers like 24.97
- 24.97% of 802.1 + 14.98 × 6.02: 25% of 800 = 200; 15 × 6 = 90 → **290**
- Why: The small decimals change less than the gap between two options.
- Care: Look at the options first. Cutting to one digit (36 as 40) chose a wrong option in 239 of 400.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| exact sum | 74.8 | 100% | 0 |
| to the nearest easy whole number | 17.1 | 100% | 0 |
| one digit only | 7.9 | 100% | 239 |

## M09 · Number series, you do not know which sort
**Winner: look at the size first** (20.5 against 28.7 for "always gaps first")
- See it: Five numbers and a question mark
- 7, 10, 15, 22, 31, ?: Last ÷ one before: 31 is far from double 22; So gaps: 3, 5, 7, 9; Next gap 11 → **42**
- Why: Rows that multiply grow fast at the end. One look saves the wrong road.
- Care: About double or more, or a row that falls: try multiplying first.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| always gaps first | 28.7 | 100% | 0 |
| always multiplying first | 22.6 | 100% | 0 |
| look at the size first | 20.5 | 100% | 0 |

## M10 · Which pair shows the multiplier?
**Winner: the two biggest numbers** (2.0 against 2.0 for "the first two numbers")
- See it: The last number is about double or more
- 6, 7, 16, 51, 208, ?: 208 ÷ 51 is a little over 4: × 4 + 4; Check one pair back: 51 = 16 × 3 + 3; Next: 208 × 5 + 5 → **1,045**
- Why: Against a big number the little extra hardly counts, so the multiplier shows.
- Care: A little under a whole number means taken away: 4, 7, 13, 25, 49 is × 2 − 1, next 97.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| the first two numbers | 2.0 | 100% | 85 |
| the two biggest numbers | 2.0 | 100% | 0 |

## M12 · Two equations, compare x and y
**Winner: signs first** (9.2 against 29.3 for "the formula")
- See it: x² … and y² … and five options
- x² + 3x − 10 = 0 ; y² − 4y − 5 = 0: Last sign is minus in both; Each has one root below zero and one above; Stop: no relation → **cannot be said**
- Why: The last number is the product of the roots. Minus means one on each side of zero.
- Care: Signs +, + : both roots minus. Signs −, + : both roots plus. If the look does not settle it, factor.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| the formula | 29.3 | 100% | 0 |
| factor both | 14.4 | 100% | 0 |
| signs first | 9.2 | 100% | 0 |
| compare the bigger roots only | 11.4 | 100% | 247 |

## M12 · A number before x²
**Winner: first × last, then divide** (9.8 against 16.8 for "the formula")
- See it: 2x², 3x² …
- 2x² − 21x + 49 = 0: 2 × 49 = 98; Two numbers: product 98, sum 21: 14 and 7; Turn the sign, divide by 2: 7 and 3½ → **x = 7 or 3½**
- Why: The divide puts back the 2 you multiplied in.
- Care: Forgetting to divide by 2 is the usual slip.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| the formula | 16.8 | 100% | 0 |
| split the middle, take out twice | 14.8 | 100% | 0 |
| first × last, then divide | 9.8 | 100% | 0 |
| forget to divide | 6.8 | 100% | 400 |
