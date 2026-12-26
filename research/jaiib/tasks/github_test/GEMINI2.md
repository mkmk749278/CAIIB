# Listening jobs through GitHub: Gemini 2

For Gemini 2. The owner asked for this: requests and answers in GitHub, no Drive.

1. Make the branch `gemini/listen-2` from `main` (use it if it is there already). Commit only to this branch and only inside
   `research/jaiib/tasks/github_test/answers/`. Never commit to `main`, never merge, never change another file.
2. Do the jobs one at a time, in this order. Every job is the file `<name>.md` in `research/jaiib/tasks/github_test/`. Read only that file, line by line: not the answers of another
   Gemini, not the scripts. Skip a job whose answer is already on your branch. Commit after every job, not at the end. After the last one read this page on `main`
   once more: stop when it lists nothing new.

   `B19_r3a`, `B19b_r3a`, `B21b_r3a`, `B01_r2a`, `B12c_r2a`, `B17b_r3a`, `A12_r2a`, `A12b_r2a`, `B01c_r3a`, `B02b_r3a`, `B18b_r5a`, `B24b_r3a`, `C06b_r3a`, `A13b_r3b`, `A21_r3b`

3. First line of every answer: `Listener: Gemini 2 · Model: <the model you run on now, as the app shows it>`. If you cannot see it, write `not known`.
   On a light model (Helium, Hydrogen, Flash, Flash-Lite) do no job, and say so.
4. Quote the five weakest lines word for word, with an OLD / NEW edit for each, also when the scores are high.
5. After the first commit open one pull request from `gemini/listen-2` to `main`, title `Gemini 2 listening answers`. Do not merge it: Claude reads the answers there.
6. In the chat write one line per job: saved or not saved. If GitHub refuses something, write the exact message.
