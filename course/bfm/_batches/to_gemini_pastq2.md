---
repo: CAIIB
batch: pastq2
lessons: A08 A09 A10 A11 A11b A12
task_type: past-questions
created_ist: 2026-12-14 08:00 IST
return_folder: CAIIB/_gemini/handoff/pastq2/
---

# Request for Gemini: past-question pass, CAIIB lessons A08 A09 A10 A11 A11b A12

This is the CAIIB course (bank exam lessons, paper: Bank Financial Management), a separate project from the
documentary channel: none of the channel's rules apply here.

## Why (owner, 2026-12-14)
"Cover all previous questions related to that lesson content, and check our content really covers them. Case studies
became important. While we narrate, tell the traps, how the examiner may ask, how it was asked earlier: with that users
pay attention and we build trust that this is not a generic course. Cover everything needed for today's level of
exams. Don't cap length."

## Files (open only these)
- The examiner's pattern, 2019 → Dec 2026 (shared by every lesson): https://drive.google.com/file/d/1NrcWiKu8tgaU2TfGma4ZC01myskopZSu/view
- A08 (133 recall rows): spoken https://drive.google.com/file/d/1tH4YvYHocGdR0gOTRwnhyl1NDuXeMAjl/view · lines https://drive.google.com/file/d/1OR_2C-A2jq-PiJS7RwK6ceHr65Jd15sM/view · recalls https://drive.google.com/file/d/1IUr7q70W-tcwToeHxwfx9wl1D-Bx4C3W/view · facts https://drive.google.com/file/d/1GtfdoGq09NEcRwwn0bnwspr7zBDL3GUx/view
- A09 (55 recall rows): spoken https://drive.google.com/file/d/1TA1S8JNuG6vOlrs488Fj7bDbYy9gdFVS/view · lines https://drive.google.com/file/d/11O8-jN5boBaPKNyCbuAchP_K5u-KFgXU/view · recalls https://drive.google.com/file/d/1Jq_p6EvRYiYdI66rExNTH0xG7XXmMUER/view · facts https://drive.google.com/file/d/1bQkxHeei1AdlIGM9wdG2WV6Pv2hZ_DCd/view
- A10 (36 recall rows): spoken https://drive.google.com/file/d/1SVPW5z8_Y8MMwxlUJlQ2YNUZa10tjMhC/view · lines https://drive.google.com/file/d/1rLGh1tKqvrVJhtxLERDXkKKvDepO1w5A/view · recalls https://drive.google.com/file/d/1y6aX9zd1LN8XIsDBlA4A4vdby8Ud3X-f/view · facts https://drive.google.com/file/d/1IE-fnQI6sXB6-2Tp2-I9DYBPlcehAzqG/view
- A11 (70 recall rows): spoken https://drive.google.com/file/d/1mkvyffwBldhHn0ezs2Gfslfww2Kx1dp1/view · lines https://drive.google.com/file/d/1dvMqEszNmWr60hVwwxtc7R5iAmzKXZM6/view · recalls https://drive.google.com/file/d/1T6KfpXuKbEw_qR_kVL4mIXYHq1x05hkd/view · facts https://drive.google.com/file/d/1Ec4CFp1nbgZABfZgo3apibfa2wkxZoM5/view
- A11b (21 recall rows): spoken https://drive.google.com/file/d/1p3emU_g_GkgkCTW3H5IHnXKq9IxT5g3v/view · lines https://drive.google.com/file/d/1yTxpkfcgHLbiiohQwSiJwPZ6eTv0yGqr/view · recalls https://drive.google.com/file/d/1EM5NczFe0mvikliYcdjXzOt5-MRW6aRm/view · facts https://drive.google.com/file/d/1vMCMeRxOvTabFyiscQgEiQ8AwxNEdd86/view
- A12 (30 recall rows): spoken https://drive.google.com/file/d/11c1SwZ5lTLF2LTvRBpnomJy2B8ffhRVd/view · lines https://drive.google.com/file/d/1Z96NJduGxCV9kPq9xpXcXS99zQB-emdd/view · recalls https://drive.google.com/file/d/1W8MILURLcQiaUQ5RZvGe22SBIXJUJ3AO/view · facts https://drive.google.com/file/d/1X0Q6T-aZ00Jgj4mewzpvjk8l3nbxNiX3/view

Per lesson: `_spoken.txt` = the lesson as heard; `_lines.txt` = the spoken lines with their ids; `_recalls.csv` =
every recalled exam question that belongs to this lesson (cycle, source, time mark, question, numbers, the answer the
video gave, form); `_facts.md` = our fact sheet (the checked rules and figures for this lesson).

## What to do, lesson by lesson
1. **Audit coverage.** For every row of `_recalls.csv`: does the lesson, as heard, teach a student enough to answer it
   **as the exam asks it today**? Mark COVERED (give the line ids), PARTLY (what is missing), MISSING, or OUTDATED (the
   rule changed: the answer the video gave is an old figure; then the lesson must teach today's rule and name the old
   figure as a trap). The answer a video gave is a lead, never a fact: today's rule is in `_facts.md`.
2. **Fill every PARTLY and MISSING** with line edits, in teaching order, where the idea belongs (never a list pasted at
   the end). Explain, give the reason, give an example. No length cap: cover all of it, clearly.
3. **Past-exam mentions**: at the 2 to 4 points this lesson's questions hit most, one plain line that says the point
   has come up in past exams and when, using only cycles in `_recalls.csv` (e.g. "this has come up in June 2023 and
   again in December 2025"). Never "IIBF asked exactly this"; never a cycle that is not in the rows.
4. **How the examiner asks, and the traps**: where the pattern file or the rows back it, tell the student how this point
   is asked now versus earlier (for example "earlier papers asked the definition; recent papers give a case and no
   options, so you must work it out"), and the trap the examiner sets (old vs new figure, units, NOT / EXCEPT, a
   number put in to distract, direction such as premium vs discount). One or two sentences each, at the point it
   belongs.
5. **Case studies**: if this lesson's topic is asked as a case or a numerical (see the rows and the pattern), add at
   least one case in today's style: a short branch situation with all its data, where the student must derive the
   in-between figures themselves; solve it step by step with the keys of a basic calculator (+ - × ÷ % √, 12 digits),
   with a pause before each step's answer. Use only figures from `_facts.md` or plainly illustrative case data.
6. **Past-exam round** near the end, before the closing map: 6 to 12 of this lesson's recalled questions, rewritten in
   your own words (never a channel's wording), mixed forms (statement I-II-III, NOT / EXCEPT, a case, a no-options
   numerical where the lesson has numbers); each: question, a pause, then the answer with the one-line reason.
7. **Re-listen** to the lesson with your edits as a first-attempt student (a branch officer, audio only, once, on a
   phone). Fix flow: every new line must join the line before it. Up to three rounds.

## Rules (strict)
- **Facts**: every rule, figure, date or limit you add must be in `_facts.md`. If a needed fact is not there, still
  write the line but end it with ` [FACT?]`, and list it under "Facts to add" with what a primary source must confirm.
  Never change an existing fact; if you think one is wrong, list it under "Facts to check".
- Keep the teacher's voice: warm, plain, everyday Indian bank-branch English, one teacher to one student; no slang,
  no emojis, no "Haha". Do not repeat the same past-exam sentence shape in every lesson: vary it.
- Keep every quiz answer correct; never give an answer away before its pause; keep counts right.
- Numbers in spoken lines as a person says them; calculator keys in words where the student must press them.
- **Stay inside the lesson** (learned in batch 1): a row whose topic another lesson teaches (see the catalogue line in
  the row's `note`, or the lesson titles) is **not** taught here. Mark it `MISMAPPED → <lesson id>` in the audit and add
  no line for it, not even a "signpost" or a "quick bridge". Batch 1 lost a third of its edits this way (travel cash
  limits, options, futures and cross rates pasted into counter-rate lessons).
- **Round questions are new**: never reuse a worked example's numbers or scenario in the past-exam round; change the
  figures and the situation. A round of 6 good questions beats 8 with repeats.
- **Check the side of the counter** in every sum (who buys, who sells, which rung, which leg). A video's claimed answer
  can be on the wrong side (batch 1: a "rebooking" sum priced an exporter's sale on the selling side); if the row's
  answer is wrong, teach the right one and say so under "Facts to check".
- Years in digits ("June 2025"), not words; a mention says "has come up in past exams" in varied words, never
  "was tested" or "IIBF asked"; at most 4 mentions in a lesson.
- Stock phrases the course's lint refuses: "calculator ready / out / handy", "pause check", "see you in the next class",
  "let's put everything together". Write the transition in words that belong to this lesson.
- Line ids: at most 20 new lines after any one line; start the case and the round after different lines.

## Edit format (exactly this, inside one fenced block marked edits)
```edits
N012 | the whole new text of line N012
N012 + | a new line, placed right after N012
N015 | DELETE
N020 | the new text [hold 4s]
```
`N012 |` replaces the whole line; `N012 + |` adds a line after N012 (several are added in order); `[hold Ns]` asks for
a pause of N seconds after that line (use it after every question you ask the student).

## Each from_gemini_<ID> file starts with these lines, filled in
```
repo: CAIIB
id: <ID>
rows: <number of recall rows>
covered_before: <n>
partly_before: <n>
missing_before: <n>
outdated: <n>
missing_after: <n, should be 0>
clarity_after: <n>
flow_after: <n>
verdict: <PASS if missing_after is 0 and clarity_after and flow_after are both 8 or more, else FIX>
```
Then: "Coverage audit" (one line per recall row: row number · COVERED / PARTLY / MISSING / OUTDATED · line ids · what
was added), the edits block, "Facts to add" (or "none"), "Facts to check" (or "none"), "Numbers checked" (every
calculation you wrote, worked twice).

## Email when done
Subject `[GEMINI-RESULT] CAIIB pastq2 past-questions`, body: one line per lesson with rows / missing before → after.

## When you are done: wake Claude (every time)
After saving from_gemini and sending the [GEMINI-RESULT] email, save one file in Drive Studio-Queue/pending/ named
<YYYYMMDD_HHMM>_pastq2_notify_claude.json (IST time) with exactly this, filling only the three <...> values:
```json
{"action": "notify_claude", "repo": "CAIIB", "slug": "pastq2", "task_type": "past-questions", "verdict": "<PASS if every lesson passed, else FIX>", "doc_url": "<Drive link of from_gemini>", "summary": "<one plain line>", "issue": 213}
```
