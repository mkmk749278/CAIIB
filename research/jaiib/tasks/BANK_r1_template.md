# JAIIB_PPB_BANK_{K} r1: from raw recalls to one clean question list (units {U})

The raw rows were collected from many sites, so the same exam question stands there several times, in several wordings. We now need **one list of different questions**: our classes must answer every line of it.

## Input (Drive `CAIIB/JAIIB/PPB/_bank/`, read only)
- `raw_{K}.csv`: {N} rows, columns `row,cycle,date,shift,question,numbers,claimed_answer,syllabus_id`.
- `syllabus_official.md`: the ids ({S} sub-topics).

## Rules
1. **Every row number of the input stands in exactly one output line.** We count this by machine: a lost row fails the job, a row used twice fails it too.
2. Join rows only when they ask **the same thing** (same point, same answer). "Section 138" and "penalty under section 138" are two questions. When in doubt keep them apart. A bare topic name ("Reverse mortgage") joins a full question only if that question is about the same point; otherwise it stays as its own line.
3. `question`: write it new, in one or two plain English sentences of **your own**, short and complete: a student who sees only this line must know what is asked. Never keep a site's sentence and never copy an option list. Keep the figures of a sum or a case in `numbers`.
   A bare topic name: "Topic only: reverse mortgage".
4. `syllabus_id`: **check it again**; many are loose. Choose the sub-topic that really teaches the answer, in any module. Text that clearly belongs to another JAIIB paper (accounts, economics, retail marketing) and to no PPB sub-topic = "OTHER". Text nobody can understand = "UNREADABLE" with the words that are left.
5. `form`: define / figure / who / time / compare / incorrect-statement / match / order / sum / case / topic.
6. `answers_seen`: the claimed answers, each different one, short. They are leads. If two sites disagree, write both and "CONFLICT". If you know that a rule changed since the exam, add "CHANGED?".
7. `cycles`: each different cycle once, oldest first, with " | " between them. `rows`: all row numbers, with a space between them.

## Output
First: rows in, rows used, lines out, OTHER, UNREADABLE. Then ```csv with this header, every field with a comma in double quotes:
`question,numbers,form,syllabus_id,cycles,answers_seen,rows`
Sort by syllabus_id. Too long: `..._part2`, `..._part3`, header repeated; say in part 1 how many parts there are.
Work through the input in blocks of 60 rows and check the row numbers after each block.
