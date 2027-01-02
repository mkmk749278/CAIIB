# The method race: reasoning_1

Made by `build.py` from `tools/check/bankjobs_race3.py` (400 own questions a kind) and the words in the JSON file. Effort = small sums + numbers held + half a point for each digit copied; a count, not seconds. "Never wrong" means no wrong answer in those 400.

## R01 · Floors with one sure clue: which clue next?
**Winner: the sure one, then whoever is printed next and touches** (46.6 against 164.7 for "clue after clue, as printed")
- See it: One clue gives a place outright
- Five floors. S is 2 above R; R and Q are 1 apart; Q is 2 above P; P is on 2; T lives here too: Sure clue first: P on 2; Who touches P? Q, 2 above: on 4; Who touches Q? R: on 3 or 5; S is 2 above R: only R on 3 works, S on 5; T gets what is left: 1 → **T P R Q S, from floor 1 up**
- Why: Every new name hangs on one who already stands, so there is little to redraw.
- Care: Do not hunt for the best clue: taking the next one that touches was as good. A clue that touches nobody waits.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| clue after clue, as printed | 164.7 | 100% | 0 |
| the sure one, then whoever is printed next and touches | 46.6 | 100% | 0 |
| the sure one, then clues with one place before clues with two | 49.2 | 100% | 0 |
| count the places of every clue each time | 52.1 | 100% | 0 |

## R05 · A stack without a sure place: how to begin?
**Winner: join two clues into a block, then place the block** (74.7 against 282.1 for "clue after clue, as printed")
- See it: No clue gives a place
- Five boxes. C is just above A; A is 2 above B; D is above E; D is not next to C: Two clues share A, so join them: C, A, gap, B; The block needs four places: B on 1 or on 2; B on 1: D must go on 5, next to C. Out; B on 2: E on 1, D on 3 → **E B D A C, from the bottom up**
- Why: A long block fits in few places. A single pair fits in many.
- Care: Draw the block beside the stack first. Choose clues that say above or below before clues that only say "apart".

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| clue after clue, as printed | 282.1 | 100% | 0 |
| begin with the first clue | 108.5 | 100% | 0 |
| begin with the person named most | 94.9 | 100% | 0 |
| begin with the widest gap | 100.8 | 100% | 0 |
| join two clues into a block, then place the block | 74.7 | 100% | 0 |

## R11 · A round table: whom to seat first?
**Winner: the first name, then whoever is printed next and touches** (54.1 against 170.1 for "clue after clue, as printed"; close: the one with the most sure clues, then clues with one place first)
- See it: A circle, all looking in
- Six people. D is next to the right of C; C is opposite A; B is second to the right of A; E is next to B; F: Seat A anywhere; C opposite, B second to the right of A; D at the right of C; E next to B: only the seat between A and B is free; F gets the last one → **A E B C D F, going to the right**
- Why: A circle has no first chair, so nobody can be put in a wrong place.
- Care: It hardly matters whom you seat first. What matters: each next clue must touch someone seated.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| clue after clue, as printed | 170.1 | 100% | 0 |
| the first name, then whoever is printed next and touches | 54.1 | 100% | 0 |
| the first name, then clues with one place first | 58.8 | 100% | 0 |
| the one named most, then clues with one place first | 58.3 | 100% | 0 |
| the one with the most sure clues, then clues with one place first | 57.3 | 100% | 0 |

## R17 · Two statements: does it follow?
**Winner: three questions, no picture** (4.2 against 13.1 for "every picture that fits")
- See it: Two statements, one conclusion
- All pens are books. No book is a cup. So: no pen is a cup?: Is one statement about ALL of the middle word (books)? "No book" is: yes; Minus words: one in the statements, one in the conclusion: fits; "No pen is a cup" speaks of all pens and all cups: so do the statements → **It follows**
- Why: Who speaks of all of a word? "All A": of A. "No": of both. "Some … not": of the second. "Some": of none.
- Care: One No among the three questions and it does not follow. Two minus statements: nothing follows. "Only a few A are B" is two statements: some are, some are not.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| every picture that fits | 13.1 | 100% | 0 |
| a picture, and a second one to break it | 7.6 | 100% | 0 |
| three questions, no picture | 4.2 | 100% | 0 |
| only the plainest picture | 6.0 | 100% | 161 |

## R19 · Can it be?
**Winner: turn it round: is the opposite certain? then it cannot be** (5.3 against 16.1 for "look through the pictures for one that fits")
- See it: "is a possibility", "can be"
- Some pens are books. No book is a cup. Possible: all pens are cups?: The opposite: some pens are not cups; Is that certain? The pens that are books can never be cups: yes; So the possibility is dead → **It cannot be**
- Why: Something is possible as long as its opposite is not certain.
- Care: Opposites: all and some-not; some and no. The strict rule gives a wrong answer here in 3 of 4 questions.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| look through the pictures for one that fits | 16.1 | 100% | 0 |
| one picture, drawn to please the conclusion | 6.0 | 100% | 0 |
| turn it round: is the opposite certain? then it cannot be | 5.3 | 100% | 0 |
| the strict rule, as if it must follow | 3.9 | 100% | 312 |

## R20 · Either one or the other?
**Winner: a real pair? and neither alone certain?** (5.1 against 114.9 for "every picture, both conclusions")
- See it: Neither conclusion alone is certain
- All pens are books. Some cups are books. I: some pens are cups. II: no pen is a cup: Is it a real pair? "Some" and "no" on the same two words: yes; Is I certain? No. Is II certain? No → **Either I or II**
- Why: Of a real pair, one is always true and the other false.
- Care: Only two real pairs: some and no; all and some-not. "Some" and "some not" can both be true.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| every picture, both conclusions | 114.9 | 100% | 0 |
| a real pair? and neither alone certain? | 5.1 | 100% | 0 |
| some and some-not taken as a pair | 6.6 | 100% | 50 |

## R22 · A chain of signs: is it certain?
**Winner: hunt for one sign against you** (3.2 against 15.7 for "write the whole chain anew, then read")
- See it: A chain and one conclusion
- A > B ≥ C = D < E. Is A > D certain?: From A to D: does any sign point the other way? No; Is there a strict sign on the way? Yes, A > B → **Certain**
- Why: One sign against you stops everything, so look for that one first.
- Care: The sign D < E is not on your way; leave it. Without a strict sign only ≥ is certain, not >.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| write the whole chain anew, then read | 15.7 | 100% | 0 |
| walk from letter to letter | 4.6 | 100% | 0 |
| hunt for one sign against you | 3.2 | 100% | 0 |
| put in numbers once | 7.0 | 100% | 106 |

## R26 · A family chain with options
**Winner: join two links at a time** (5.4 against 11.0 for "draw the tree"; close: count steps up and down, man or woman; strike options; only then join)
- See it: "A is the … of B, B the … of C"
- A is the brother of B, B the son of C, C the brother of D. A is D's?: Brother of a son is a son: A is C's son; Son of a brother: nephew → **nephew**
- Why: Two links become one, and the sentence gets shorter.
- Care: First strike options: count the steps up and down and see if the first person is a man or a woman. That alone left one option in 80 of 100. With a whole passage, draw the tree.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| draw the tree | 11.0 | 100% | 0 |
| join two links at a time | 5.4 | 100% | 0 |
| count steps up and down, man or woman; strike options; only then join | 6.2 | 100% | 0 |
| steps and man or woman alone | 5.0 | 80% | 0 |

## R29 · How far from the start?
**Winner: all north-south, then all east-west** (15.4 against 22.4 for "draw the way, then measure the sides")
- See it: Legs with north, south, east, west
- 5 km south, 10 km west, 4 km south, 2 km west: North and south: 5 + 4 = 9; East and west: 10 + 2 = 12; 9 and 12 is 3 and 4, three times: 5 × 3 → **15 km**
- Why: The order of the legs does not change where you end.
- Care: Opposite ways are taken away from each other. Never add all the legs.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| draw the way, then measure the sides | 22.4 | 100% | 0 |
| keep the place after every leg | 18.7 | 100% | 0 |
| all north-south, then all east-west | 15.4 | 100% | 0 |
| add all the legs | 0.0 | 100% | 400 |

## R29 · Many turns: which way now?
**Winner: strike a left with a right, turn once** (4.7 against 9.2 for "turn after turn")
- See it: Only the last direction is asked
- Facing east: left, right, left, about: One left and the right cancel; A left and "about" stay: together one right; East, one right → **south**
- Why: A left and a right undo each other, wherever they stand.
- Care: Four equal turns are none; three lefts are one right.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| turn after turn | 9.2 | 100% | 0 |
| strike a left with a right, turn once | 4.7 | 100% | 0 |

## R32 · Words in code: one word asked
**Winner: only the asked word: same lines, same code** (8.9 against 19.5 for "work out every word")
- See it: Lines of words and lines of codes
- rice milk tea = ka mo ti; milk salt fruit = ru mo pe; tea fruit sugar = pe ti zo. Code for milk: Milk is in lines 1 and 2, not in 3; Which code is in 1 and 2, not in 3? mo → **mo**
- Why: A word and its code are always in the same lines.
- Care: The place in the line means nothing. If several words are asked on the same lines, work all of them out once.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| work out every word | 19.5 | 100% | 0 |
| two lines with one common word, strike, go on | 20.3 | 100% | 0 |
| only the asked word: same lines, same code | 8.9 | 100% | 0 |
| the code in the same place | 1.0 | 100% | 289 |

## R35 · How many of this, followed at once by that?
**Winner: stop only at the rarer kind, look at its neighbour** (17.3 against 33.3 for "read the row sign by sign")
- See it: A long mixed row
- B 4 @ K 7 M 9 # 3 T & 2: digits followed at once by a sign: Signs are rarer: @, #, &; Look left of each: 4, 9, T; Two are digits → **2**
- Why: Every hit contains a sign, so only signs need a look.
- Care: "Followed by" means look left of the sign, "preceded by" means look right. Read the sentence twice, the row once.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| read the row sign by sign | 33.3 | 100% | 0 |
| stop at every one of the first kind | 21.6 | 100% | 0 |
| stop only at the rarer kind, look at its neighbour | 17.3 | 100% | 0 |
| the order turned round | 0.0 | 100% | 277 |

## R36 · From the left, from the right
**Winner: same words: take away; different words: add** (4.0 against 27.0 for "count with the finger"; close: turn everything into places from the left)
- See it: "the 3rd to the left of the 10th from the left"
- The 3rd to the left of the 10th from the left: Left and left, the same word: take away; 10 − 3 → **7th from the left**
- Why: From the left end, going left means going back.
- Care: Different words: add. The 3rd to the left of the 10th from the right is the 13th from the right.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| count with the finger | 27.0 | 100% | 0 |
| turn everything into places from the left | 4.0 | 100% | 0 |
| same words: take away; different words: add | 4.0 | 100% | 0 |
| always add | 1.7 | 100% | 290 |

## R37 · Digits change places: which is the largest now?
**Winner: look only at the digit that will stand first** (6.9 against 16.5 for "change all five numbers")
- See it: Five numbers and one change
- 653 791 215 628 492; first and second digit change places. The smallest then: The second digits will stand first: 5 9 1 2 9; The smallest is 1 → **215**
- Why: The first digit decides alone.
- Care: Only if two are equal, look at the next digit. Read whether the old or the new number is asked.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| change all five numbers | 16.5 | 100% | 0 |
| look only at the digit that will stand first | 6.9 | 100% | 0 |
| the largest as it stands | 5.0 | 100% | 221 |

## R38 · A place from both ends: how many in all?
**Winner: add, take one away** (3.4 against 6.7 for "before, behind, and the person")
- See it: One person, both ends
- 15th from the left, 12th from the right: 15 + 12 = 27; The person was counted twice: 27 − 1 → **26**
- Why: Both counts include the person.
- Care: Only for one and the same person.

| way | effort | can be used | wrong of 400 |
|---|---|---|---|
| before, behind, and the person | 6.7 | 100% | 0 |
| add, take one away | 3.4 | 100% | 0 |
| only add | 2.2 | 100% | 400 |
