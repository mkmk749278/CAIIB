# Listening jobs through GitHub: Gemini 2

For Gemini 2. The owner asked for this: requests and answers in GitHub, no Drive.

1. Make the branch `gemini/listen-2` from `main` (use it if it is there already). Commit only to this branch and only inside
   `research/jaiib/tasks/github_test/answers/`. Never commit to `main`, never merge, never change another file.
2. Do the jobs one after another, in this order, and never stop between two jobs: no question, no summary, no "shall I go on". Every job is the file `<name>.md` in
   `research/jaiib/tasks/github_test/`. Read only that file, line by line: not the answers of another Gemini, not the scripts. Commit after every job. Skip a job whose answer is on
   your branch already. After every ten jobs, and after the last one, read this page on `main` again: new jobs are added all the time, the most urgent in front. Go on until every job
   on the page has an answer. If the app stops you, the owner writes `go on`: read this page again and take the first job without an answer.

   `AFM_A20b_r3a`, `AFM_A26_r3b`, `AFM_A26b_r3b`, `AFM_B09_r3b`, `AFM_B14_r3a`, `AFM_C06_r3a`, `AFM_C07_r3a`, `AFM_C20_r3a`, `AFM_B10_r2b`,
   `AFM_C21_r2a`, `AFM_C22_r2a`, `AFM_C26_r2a`, `AFM_D04_r2b`, `AFM_D14_r2a`, `IEIFS_C08_r5b`, `IEIFS_C19_r4b`, `IEIFS_C22_r4b`, `IEIFS_D29_r4b`,
   `IEIFS_D28_r3b`, `IEIFS_D32_r3b`, `AFM_B04_r4b`, `AFM_B16_r4b`, `AFM_B17_r4b`, `AFM_C03_r4b`, `AFM_B11_r3b`, `AFM_B18_r3b`, `AFM_C02_r3b`,
   `AFM_C04_r3b`, `AFM_C11_r3b`, `AFM_C18_r3b`, `AFM_C23_r3b`, `AFM_C24_r3b`, `AFM_D02_r3b`, `AFM_D03_r3b`, `AFM_D07_r3b`, `AFM_D10_r3b`,
   `AFM_D18_r2b`

3. First line of every answer: `Listener: Gemini 2 · Model: <the model you run on now, as the app shows it>`. If you cannot see it, write `not known`.
   On a light model (Helium, Hydrogen, Flash, Flash-Lite) do no job, and say so.
4. Quote the five weakest lines word for word, with an OLD / NEW edit for each, also when the scores are high.
5. No pull request is needed: Claude collects the answers from your branch.
6. In the chat write at most one short line per job. If GitHub refuses something, write the exact message and go on with the next job.
