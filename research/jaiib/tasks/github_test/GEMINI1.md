# Listening jobs through GitHub: Gemini 1

For Gemini 1. The owner asked for this: requests and answers in GitHub, no Drive.

1. Make the branch `gemini/listen-1` from `main` (use it if it is there already). Commit only to this branch and only inside
   `research/jaiib/tasks/github_test/answers/`. Never commit to `main`, never merge, never change another file.
2. Do the jobs one after another, in this order, and never stop between two jobs: no question, no summary, no "shall I go on". Every job is the file `<name>.md` in
   `research/jaiib/tasks/github_test/`. Read only that file, line by line: not the answers of another Gemini, not the scripts. Commit after every job. Skip a job whose answer is on
   your branch already. After every ten jobs, and after the last one, read this page on `main` again: new jobs are added all the time, the most urgent in front. Go on until every job
   on the page has an answer. If the app stops you, the owner writes `go on`: read this page again and take the first job without an answer.

   `IEIFS_C01_r7a`, `IEIFS_B18_r6a`, `IEIFS_C03_r5a`, `IEIFS_C18_r5a`, `IEIFS_D06_r4a`, `IEIFS_D09_r4a`, `AFM_A17_r4a`, `AFM_A25_r3a`, `AFM_C01_r3a`,
   `AFM_C12_r3a`, `AFM_C28_r3b`, `AFM_C19_r2b`, `AFM_C27_r2a`, `AFM_D08b_r2b`, `AFM_D20_r2a`, `AFM_D21_r2a`, `IEIFS_C08_r5a`, `IEIFS_C19_r4a`,
   `IEIFS_C22_r4a`, `IEIFS_D29_r4a`, `IEIFS_D28_r3a`, `IEIFS_D32_r3a`, `AFM_B04_r4a`, `AFM_B16_r4a`, `AFM_B17_r4a`, `AFM_C03_r4a`, `AFM_A21_r3b`,
   `AFM_B11_r3a`, `AFM_B18_r3a`, `AFM_C02_r3a`, `AFM_C04_r3a`, `AFM_C11_r3a`, `AFM_C18_r3a`, `AFM_C23_r3a`, `AFM_C24_r3a`, `AFM_D02_r3a`,
   `AFM_D03_r3a`, `AFM_D07_r3a`, `AFM_D10_r3a`, `AFM_D18_r2a`

3. First line of every answer: `Listener: Gemini 1 · Model: <the model you run on now, as the app shows it>`. If you cannot see it, write `not known`.
   On a light model (Helium, Hydrogen, Flash, Flash-Lite) do no job, and say so.
4. Quote the five weakest lines word for word, with an OLD / NEW edit for each, also when the scores are high.
5. No pull request is needed: Claude collects the answers from your branch.
6. In the chat write at most one short line per job. If GitHub refuses something, write the exact message and go on with the next job.
