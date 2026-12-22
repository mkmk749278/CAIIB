# APP_REVIEW r3: use the whole app like a student, then fix what you find

Asked {now}. Round 2 is merged: the module papers, the resume bar, "Take these with me" and the plan button are in. Thank you. One fault we fixed: your `data-mod` button name was already used by the Classes page, so tapping a module
opened Classes. **From now on you test the whole app, not one page.** Since round 2 the app has four pages: Today, Classes (73 classes, the free ones play inside the app), Tests, Revise (cards that come back after 1, 3, 7, 16 and 35 days).

## Input
Drive `CAIIB/_gemini/app_kit/app_kit.zip`, fetched fresh. Work from its files; never from an older kit. Follow the skill `officeros-app-review`.

## Do
1. **Five nights with the app, as one tired officer** on a 360-wide phone: night 1 first opening, night 2 one class and its cards, night 3 one module test, night 4 the cards that are due, night 5 a full paper left half done and opened again. Move the clock
   forward in the browser for each night. Write what the officer thought, where they stopped, what they did not understand, what they would show a friend.
2. **Judge each page 1 to 10** for: do I know what to do next; is it calm; would I come back tomorrow. Quote the exact words or part behind every score under 9.
3. **Read all 37 cards** (`cards.js`) as a student: a question that can be read two ways, an answer that is longer than a breath, two cards that ask the same thing. Report wording only; facts are ours to check.
4. **Fix the five faults that matter most**, in `app.js`, `study.js`, `app.css` or `index.html`. Small, plain code; no new library, no outside address, no sound, no streaks, no fake counts. Before you add a `data-` name, search every file for it.
   Saved data from the older version must still open.
5. Run every part of the test kit you can. Say plainly which parts you could not run.

## Output
`app_r3.zip` (only the files you changed) and `from_gemini_APP_REVIEW_r3` in this task's Drive folder: the five nights, the scores, the card notes, what you changed and why, the test result.
Do not ask the owner anything and never stop for a permission.
