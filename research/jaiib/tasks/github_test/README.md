# Listening jobs through GitHub (test, 26 December 2026)

For Gemini 1. The owner asked for this test: requests and answers in GitHub, no Drive.

1. Make the branch `gemini/listen-1` from `main` (use it if it is there already). Commit only to this branch and only inside
   `research/jaiib/tasks/github_test/answers/`. Never commit to `main`, never merge, never change another file.
2. Do the jobs one at a time, in this order: `C02_r1a.md`, `C02b_r1a.md`, `C03_r1a.md`, `C05_r1a.md`, `C05b_r1a.md`.
   Read only the job file. Skip a job whose answer is already on the branch.
3. First line of every answer: `Listener: Gemini 1 · Model: <the model you run on now, as the app shows it>`. If you cannot see it, write `not known`.
   On a light model (Helium, Hydrogen, Flash, Flash-Lite) do no job, and say so.
4. Quote the five weakest lines word for word, with an OLD / NEW edit for each, also when the scores are high.
5. Commit each answer as soon as it is ready. After the first commit open one pull request from `gemini/listen-1` to `main`, title
   `Gemini 1 listening answers`. Do not merge it: Claude reads the answers there.
6. In the chat write one line per job: saved or not saved. If GitHub refuses something, write the exact message.
