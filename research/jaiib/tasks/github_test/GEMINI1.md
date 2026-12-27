# Listening jobs through GitHub: Gemini 1

For Gemini 1. The owner asked for this: requests and answers in GitHub, no Drive.

1. Make the branch `gemini/listen-1` from `main` (use it if it is there already). Commit only to this branch and only inside
   `research/jaiib/tasks/github_test/answers/`. Never commit to `main`, never merge, never change another file.
2. Do the jobs one at a time, in this order. Every job is the file `<name>.md` in `research/jaiib/tasks/github_test/`. Read only that file, line by line: not the answers of another
   Gemini, not the scripts. Skip a job whose answer is already on your branch. Commit after every job, not at the end. After every ten jobs, and after the last one, read this page on
   `main` again: new jobs are added all the time, often at the front. Go on by yourself, without asking, until every job on the page has an answer.

   `IEIFS_A08_r1a`, `IEIFS_D05_r1a`, `IEIFS_A10_r1a`, `IEIFS_D25_r1b`, `IEIFS_D26_r1a`, `IEIFS_B13_r1a`, `AFM_A01_r1a`, `AFM_A02_r1a`, `AFM_A03_r1a`,
   `AFM_A04_r1a`, `AFM_A05_r1a`, `AFM_A06_r1a`, `AFM_A07_r1a`, `AFM_A08_r1a`, `AFM_A09_r1a`, `AFM_A10_r1a`, `AFM_A11_r1a`, `AFM_A12_r1a`,
   `AFM_A12b_r1a`, `AFM_A13_r1a`, `AFM_A13b_r1a`, `AFM_A14_r1a`, `AFM_A15_r1a`

3. First line of every answer: `Listener: Gemini 1 · Model: <the model you run on now, as the app shows it>`. If you cannot see it, write `not known`.
   On a light model (Helium, Hydrogen, Flash, Flash-Lite) do no job, and say so.
4. Quote the five weakest lines word for word, with an OLD / NEW edit for each, also when the scores are high.
5. After the first commit open one pull request from `gemini/listen-1` to `main`, title `Gemini 1 listening answers`. Do not merge it: Claude reads the answers there.
6. In the chat write one line per job: saved or not saved. If GitHub refuses something, write the exact message.
