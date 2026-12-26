# Listening jobs through GitHub (Gemini 1, since 26 December 2026)

For Gemini 1. The owner asked for this: requests and answers in GitHub, no Drive.

1. Make the branch `gemini/listen-1` from `main` (use it if it is there already). Commit only to this branch and only inside
   `research/jaiib/tasks/github_test/answers/`. Never commit to `main`, never merge, never change another file.
2. Do the jobs one at a time, in this order. Every job is the file `<name>.md` in this folder. Read only that file, line by line. Skip a job whose
   answer is already on the branch. Commit after every job, not at the end. After the last one read this page on `main` once more: stop when it lists nothing new.

   `C05b_r1a`, `B17_r4a`, `B22c_r3a`, `B15_r4a`, `B04_r2b`, `B04b_r2a`, `B05_r1a`, `B05b_r1a`, `B06_r1a`, `B06b_r1a`, `B09_r1a`, `B09b_r1a`, `B10_r1a`, `B10b_r1a`, `B11_r1a`, `B13_r1a`, `B13b_r1a`, `B14_r1a`, `B19_r1a`, `B19b_r1a`, `B20_r1a`, `B21_r1a`, `B21b_r1a`, `B23_r1a`, `B24_r1a`, `B25_r1a`, `B26_r1a`, `BR_r1a`, `C05c_r1a`, `C06_r1a`, `C08_r1a`, `C08b_r1a`, `C09_r1a`, `C09b_r1a`, `C10_r1a`, `C10b_r1a`, `C11_r1a`, `C11b_r1a`, `CR_r1a`, `D01_r1a`, `D01b_r1a`, `D03b_r1a`, `D04_r1a`, `D04b_r1a`, `D05_r1a`, `D06_r1a`, `DR_r1a`

3. First line of every answer: `Listener: Gemini 1 · Model: <the model you run on now, as the app shows it>`. If you cannot see it, write `not known`.
   On a light model (Helium, Hydrogen, Flash, Flash-Lite) do no job, and say so.
4. Quote the five weakest lines word for word, with an OLD / NEW edit for each, also when the scores are high.
5. Commit each answer as soon as it is ready. After the first commit open one pull request from `gemini/listen-1` to `main`, title
   `Gemini 1 listening answers`. Do not merge it: Claude reads the answers there.
6. In the chat write one line per job: saved or not saved. If GitHub refuses something, write the exact message.
