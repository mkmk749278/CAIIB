# Listening jobs through GitHub: Gemini 1

For Gemini 1. The owner asked for this: requests and answers in GitHub, no Drive.

1. Make the branch `gemini/listen-1` from `main` (use it if it is there already). Commit only to this branch and only inside
   `research/jaiib/tasks/github_test/answers/`. Never commit to `main`, never merge, never change another file.
2. Do the jobs one at a time, in this order. Every job is the file `<name>.md` in `research/jaiib/tasks/github_test/`. Read only that file, line by line: not the answers of another
   Gemini, not the scripts. Skip a job whose answer is already on your branch. Commit after every job, not at the end. After every ten jobs, and after the last one, read this page on
   `main` again: new jobs are added all the time, often at the front. Go on by yourself, without asking, until every job on the page has an answer.

   `IEIFS_COVER_X11`, `IEIFS_COVER_X14`, `IEIFS_COVER_X21`, `IEIFS_COVER_X23`, `IEIFS_COVER_Y02`, `IEIFS_A21_r3a`, `IEIFS_B04_r3a`, `IEIFS_B17_r3a`,
   `IEIFS_B18_r3a`, `IEIFS_C03_r3a`, `IEIFS_C07_r3a`, `IEIFS_C08_r3a`, `IEIFS_C09_r3a`, `IEIFS_C10_r3a`, `IEIFS_C14_r3a`, `IEIFS_C16_r3a`,
   `IEIFS_C18_r3a`, `IEIFS_B16_r2a`, `IEIFS_C02_r2a`, `IEIFS_C13_r2a`, `IEIFS_C15_r2a`, `IEIFS_C17_r2b`, `IEIFS_C19_r2a`, `IEIFS_C20_r2a`,
   `IEIFS_C22_r2a`, `IEIFS_D05_r2a`, `IEIFS_D06_r2a`, `IEIFS_D08_r2a`, `IEIFS_D09_r2a`, `IEIFS_D10_r2a`, `IEIFS_D11_r2a`, `IEIFS_D12_r2a`,
   `IEIFS_D13_r2a`, `IEIFS_D14_r2a`, `IEIFS_D15_r2a`, `IEIFS_D18_r2a`, `IEIFS_D21_r2a`, `IEIFS_D25_r2a`, `IEIFS_C21_r1a`, `AFM_A05_r3a`,
   `AFM_A06_r3a`, `AFM_A12_r3a`, `AFM_A15_r3a`, `AFM_A07_r2a`, `AFM_A10_r2a`, `AFM_A13_r2a`, `AFM_A14_r2a`, `AFM_A18b_r2a`, `AFM_A23_r2a`,
   `AFM_A24b_r2a`, `AFM_A25b_r2a`, `AFM_A16_r1a`, `AFM_A17_r1a`, `AFM_A18_r1a`, `AFM_A19_r1a`, `AFM_A20_r1a`, `AFM_A20b_r1a`, `AFM_A21_r1a`,
   `AFM_A21b_r1a`, `AFM_A22_r1a`, `AFM_A23b_r1a`, `AFM_A24_r1a`, `AFM_A25_r1a`, `AFM_A26_r1a`, `AFM_A26b_r1a`, `AFM_B01_r1a`, `AFM_B02_r1a`,
   `AFM_B03_r1a`, `AFM_B04_r1a`, `AFM_B05_r1a`, `AFM_B06_r1a`, `AFM_B07_r1a`, `AFM_B08_r1a`, `AFM_B09_r1a`, `AFM_B10_r1a`, `AFM_B11_r1a`,
   `AFM_B12_r1a`, `AFM_B13_r1a`, `AFM_B14_r1a`, `AFM_B15_r1a`, `AFM_B16_r1a`, `AFM_B17_r1a`, `AFM_B18_r1a`, `AFM_C01_r1a`, `AFM_C02_r1a`,
   `AFM_C03_r1a`, `AFM_C04_r1a`, `AFM_C05_r1a`, `AFM_C06_r1a`, `AFM_C07_r1a`, `AFM_C08_r1a`, `AFM_C09_r1a`, `AFM_C10_r1a`, `AFM_C11_r1a`,
   `AFM_C12_r1a`, `AFM_C13_r1a`, `AFM_C14_r1a`, `AFM_C15_r1a`, `AFM_C16_r1a`

3. First line of every answer: `Listener: Gemini 1 · Model: <the model you run on now, as the app shows it>`. If you cannot see it, write `not known`.
   On a light model (Helium, Hydrogen, Flash, Flash-Lite) do no job, and say so.
4. Quote the five weakest lines word for word, with an OLD / NEW edit for each, also when the scores are high.
5. After the first commit open one pull request from `gemini/listen-1` to `main`, title `Gemini 1 listening answers`. Do not merge it: Claude reads the answers there.
6. In the chat write one line per job: saved or not saved. If GitHub refuses something, write the exact message.
