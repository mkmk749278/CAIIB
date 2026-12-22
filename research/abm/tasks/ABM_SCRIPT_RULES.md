# How to write an ABM lesson script (standard for every lesson)

The model is **B04** (`script_rules/model_script_B04.md`): it scored clarity 9, flow 8.5, exam 9, keep watching 9 with a listener who had never seen it. Copy its form and its feel, never its sentences, people or story.
Learners: bank officers, tired, at night, on a phone, first attempt, exam in May / June 2027. English only, plain warm Indian English.

## Read, in this order (Drive `CAIIB/_gemini/abm_inputs/`, https://drive.google.com/drive/folders/1XcWO9O6hdGVwnU_MbPqqFd6xjFySqsoq)
1. `script_rules/model_script_B04.md`, then `script_rules/lesson_spec.md`, `SKILL_live_lecture.md`, `teaching_method.md`.
2. Your lesson's plan (`gemini_ABM_PLAN_<module>…`), then `<module>_status.md`: **the status file wins over the plan**. Then your lesson's rows in the depth check (`gemini_ABM_DEPTH_…`).
3. The fact files of the module, and every row of `bank.csv` with your syllabus ids.
4. `script_rules/greetings.md`: greetings, last lines, banks and people already used.

## How it must teach
- One story carries the lesson; every idea grows out of the next thing that happens in it. **Nothing is piled on at the end** ("two more tools now"): place the small points where the story needs them.
- Open with the story, then one short welcome. Answer last class's homework in **one or two lines inside the story**, not as a separate quiz.
- **Questions come at the end of an idea, never at the start of a chapter.** No "quick recall before we go on". One check per idea.
- Never ask for a word the learner has not heard yet. If two terms are the answer, name them first and ask which goes where.
- A line must work **without the picture**: no "left column", "the wall moves down", "look at the screen".
- Explain a hard word in plain words at the moment it comes ("peripheral simply means on the side").
- Never announce a count and then leave items out ("four levels" with one named).
- What is asked most gets the most room. The 3 to 5 points officers mix up are spoon-fed; what they know gets one line.
- The answer is never said, shown or hinted before the pause ends, also not in an earlier line or cue near it.
- Holds stand only in the cue (`H: 5 s`): 4–5 s for one item, 7–8 s for two or more items or a sum with key presses, 8 s for the last recall.
- "This has come up in past exams" only where `bank.csv` shows it, at most 4 times.
- Near the end one 5-mark case, then **5 to 6** past-exam style questions on points the case and the checks did **not** touch.
- One close: a small thing to do, then the question that opens the next class, then one last line. Say each only once. Never "tonight" or "good evening": people watch at all hours.
- No length target. Never cut a reason or an example; never pad; never make fun of or generalise about older staff, women, a region or a community.
- Years and numbers in words in spoken lines. No lesson codes, no other channel, no coaching name, no "AI voice", no claim of a human teacher's past.
- Sums: a basic calculator only (+ − × ÷ √ %), key presses shown, every sum done in two ways.
- Cues: one simple, large picture per idea, a few words on a card.

## The form
- A header as in the model, then a line with only `---`, then the chapters. Line ids `N001 · …`, one cue line `> …` under every spoken line.

## Two files
1. `from_gemini_<TASK>.md`: the full script. 2. `…_part2.md`: the proof:
- Facts: fact, line, source (law / RBI direction with paragraph, or author, work, year), URL you opened, exact quote of at most 25 words, `opened: yes / no`. Class captions, coaching sites and Wikipedia are never the source of a rule or a number. Not opened = `no`; never from memory.
- Coverage: every `bank.csv` row of your ids → the line that answers it, or `not answered` and why.
- Your listening: spoken lines only, as a first-time student. Every jump, hard word and clumsy line you found **and fixed**; work until clarity and flow are both 9.
- What you are unsure of.

Everything in our own words. Name in the first file that part 2 follows. Work to the end without asking the owner, then wake Claude.

## Added after B01 r1 (22 December 2026)
- Every idea first happens to somebody in the story, then gets its name. A chapter that is a row of names or definitions is a draft, not a class.
- A case has exactly one right answer to each question; say why the near miss is wrong.
- A question of the round may not repeat a check, a trap card or the case.
- Do not finish early: read the model again after your first draft and compare chapter by chapter.

## Added after B02 r1 and B03 r1 (22 December 2026)
Both were good classes with one shared fault: the case and the round asked again what the chapters had already asked, so the learner only repeated an answer. Before you write the case:
- List every question already asked in the chapters. **No question of the case or the round may have the same answer for the same reason as one of these.** Same framework, another element, another person, another near miss: yes. The same trick with a new name: no.
- If the lesson has one big trap, keep it for the case, and teach only the rule in the chapter, with a different example.
- A check may not come right after the line that says its answer ("mark it false immediately", then "true or false?").
- Every case answer names the near miss and says why it is wrong.
- No roadmap of six steps at the start: one line on what the learner will be able to do.
- No "sacred", "gold standard", "biggest trap in the module", "exams love".

## Added after the listening tests of B11 to B15, and A01, B15, B16 r1 (23 December 2026)
- **Form, checked by a machine**: every spoken line is `N001 · text` with its cue under it on its own line, `> 1 N: "…"`, and the pause inside that cue (`· H: 5 s`). No `[C: …]`, no `[VISUAL: …]`, no `[H: 5 s]` inside or before the spoken line, no bold. A file in another form comes back.
- The listener hears, and may not be looking. Never "on your card", "the blank map", "Option D" (unless you said A, B, C and D aloud), "Chapter One".
- By ear at most four numbers before a sum. A sum with more numbers stands on the board, the line says so, and the pause is 15 s.
- What you ask for in a pause must fit in the pause: two things in 7 s, a sum in 10 s. The closing recall asks for at most four names, and the voice then says them.
- If you announce three, teach three and repeat three.
- "The near miss is" once in a case at most; the other four answers say it in other words ("Do not mix it up with …", "Many pick …").
- The question may not carry its own answer ("skips Step two … which step?").
- No names of researchers and years in a row. Only what past papers ask; the rest on the card.
- Never tell the listener how many seconds they have; never "calculator ready", "lock it in", "seal", "crisp".
- A sum with more than three calculator steps: 15 s, and the voice says once, in its own words, to stop the video if they need longer. A symbol (d, f, N) is named aloud before a question uses it. In a case, repeat the two or three numbers a question needs. No word for a table before the listener has met it.

## Pace: the reason scripts come back (added 23 December, night; wins over any order that lists more)

C03 and C04 came back. Every fact was right, and no student could follow them by ear: they read a rulebook aloud. The student is a counter clerk, tired, on a phone, hearing this for the first time. So:

1. **One new thing to a line.** One figure, or one name, or one section. **There is no word limit**: a line may be as long as clarity needs, but it carries one thing. No line carries a list of four or more items: the list goes on the card, and the voice says what they have in common and picks the one the exam asks.
2. **After three new facts, something happens at the desk** that uses them: somebody makes a mistake, a borrower asks, a sum. Then a check. Only then the next three.
3. **Say why before what.** "Why does RBI stop at twenty per cent? Because if this one borrower falls, the bank must still stand." Then the figure. A figure without its reason is not taught.
4. **Your order lists more than one class can carry? Choose.** What past papers asked is taught in the voice. What they never asked goes on a card, one card for each group, or stays in part 2. If two real subjects are left, write the first properly and say in part 2: "the rest needs a lesson b", with its list.
5. **No revision board that reads every figure again.** At the end the learner says three or four things from memory, with a pause.
6. **Laws are said once by name and year, then by a short name.** No notification numbers, paragraph numbers or rule numbers in the voice (part 2 has them), except a section number that past papers ask.
7. **No shouting**: no "NEVER!", "STOP right here", "deadliest trap", "pure gold", "master the", "lock in". No exclamation marks. A calm teacher says "Careful here."
8. **The people stay in the scene.** Omkar asks what a beginner asks, Vaishali answers in one or two sentences. A chapter where nobody speaks or does anything is a lecture note.
9. **Sarang Pumps is one small company** in every lesson: its accounts stand in `story_C.md` (sales ₹20 crore, paid-up capital ₹5 crore). It never asks for hundreds of crores.
10. **Before you save, run the checker**: `script_rules/script_check.py` (Python, no packages): `python3 script_check.py <your script>`. It must print PASS. Paste its output at the top of part 2. Then read the script aloud once as the tired counter clerk and mend every place where you had to hold four things in your head.
