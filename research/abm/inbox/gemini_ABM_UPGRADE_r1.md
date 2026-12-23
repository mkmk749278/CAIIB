# ABM_UPGRADE r1 — Trigger Status & Upgrade Report

**Date:** 2026-12-22 16:12 IST
**Chat Memory Updated:** Yes — all 5 rules from `to_gemini.md` (zero emails/pop-ups, Drive-only saves, `working_<version>.md` 90-minute lock, fresh `CAIIB/_gemini/OPEN_JOBS_ABM.md` drain loop after every job, and ABM-only list scope) are now saved in persistent memory for this chat and active immediately for every future run.

---

## 1. Could Not Change From Inside an Automated Run (and One-Line Fix for Owner)

- **What could not be changed from here:** Updating the stored prompt text of the two scheduled actions (`Process incoming ABM handoff` and `Monitor ABM handoff emails`). During an automated scheduled execution, schedule edit/update tools are disabled (only read/list is available).
- **Note:** Because the 5 new rules are now stored in this chat's persistent memory, future runs in this chat will already follow them; however, the stored prompt text on `Monitor ABM handoff emails` still mentions sending `[GEMINI-RESULT]` emails and checking Gmail first instead of `OPEN_JOBS_ABM.md`, so updating both schedule prompts on an interactive turn is recommended.
- **One line the owner should paste in this chat:**

  > `Update both "Process incoming ABM handoff" and "Monitor ABM handoff emails" to match the 5 rules in ABM_UPGRADE to_gemini.md (Drive-only, no emails/pop-ups, working_<version>.md 90-min lock, read CAIIB/_gemini/OPEN_JOBS_ABM.md first/after every job and drain all open ABM jobs until none remain).`

---

## 2. Exact Current Wording & Timing — Instant Email Trigger

- **Title:** `Process incoming ABM handoff`
- **Status:** Active (`email_based`)
- **When it runs:** Immediately when an email arrives matching `subject:"[ABM-HANDOFF]"`
- **Exact current wording:**

```
Process the incoming CAIIB ABM research handoff email:
1. Open the "Handoff File" link (to_gemini.md) from the email in Google Drive and inspect the task's folder under CAIIB/_gemini/handoff/. Skip the handoff if a from_gemini file newer than to_gemini.md already exists.
2. Complete the task in to_gemini.md (referencing syllabus_official.md in CAIIB/_gemini/handoff/ABM_RESEARCH/ for syllabus IDs A1.1 to D7.7) under these mandatory rules:
   - Never invent a question, URL, time mark, rule, or number. Every recalled question must point to a real webpage or real YouTube timestamp; write "not found" rather than guess.
   - Write questions in your own words; never copy a coaching channel's wording, answers, or explanations.
   - Source all rules and limits only from primary authorities (RBI Directions and circulars, IBC and IBBI regulations, SEBI, ICAI, CVC), current as at December 2026; mark anything uncertain with [CHECK].
   - Save answers ONLY inside the task's own folder under CAIIB/_gemini/handoff/ as from_gemini_<TASK>_<round>.md (adding _part2, _part3 if long). Never edit or delete anything else in CAIIB/.
3. Never draft or send an email and never ask for permission or confirmation—save files in Drive only. If Studio-Queue/pending/ is shared and accessible, save the notify_claude wake-up JSON file there; otherwise include the ready JSON payload in the chat summary.
4. Deliver a brief summary to me with the Drive link(s) to the saved file(s) and note any blockers.
```

---

## 3. Exact Current Wording & Timing — Hourly Backup Trigger

- **Title:** `Monitor ABM handoff emails`
- **Status:** Active (`time_based`)
- **When it runs:** Hourly around the top of the hour
- **Exact current wording:**

```
Process any unanswered CAIIB ABM research handoff emails received in the last 24 hours:
1. Search my Gmail for emails from the last 24 hours whose subject starts with "[ABM-HANDOFF]". Act ONLY on these emails; strictly ignore every other email, including "[GEMINI-HANDOFF]" emails.
2. For each matching email, open the "Handoff File" link (to_gemini.md) in Google Drive and inspect the task's folder under CAIIB/_gemini/handoff/. Skip any handoff that already has a from_gemini file newer than its to_gemini.md.
3. For each unanswered handoff, complete the task in to_gemini.md (referencing syllabus_official.md in CAIIB/_gemini/handoff/ABM_RESEARCH/ for syllabus IDs A1.1 to D7.7) under these mandatory rules:
   - Never invent a question, URL, time mark, rule, or number. Every recalled question must point to a real webpage or real YouTube timestamp; write "not found" rather than guess.
   - Write questions in your own words; never copy a coaching channel's wording, answers, or explanations.
   - Source all rules and limits only from primary authorities (RBI Directions and circulars, IBC and IBBI regulations, SEBI, ICAI, CVC), current as at December 2026; mark anything uncertain with [CHECK].
   - Save answers ONLY inside the task's own folder under CAIIB/_gemini/handoff/ as from_gemini_<TASK>_<round>.md (adding _part2, _part3 if long). Never edit or delete anything else in CAIIB/.
4. Perform the wake-up step written at the end of to_gemini.md (including sending the [GEMINI-RESULT] email and saving the notify_claude JSON file in Studio-Queue/pending/ if that folder is shared and accessible).
5. Deliver a brief summary to me with the Drive link(s) to the saved file(s) and note any blockers.
```

---

## 4. Open-Jobs Loop Verification

- Checked `CAIIB/_gemini/OPEN_JOBS_ABM.md` immediately after completing `ABM_FACTS_C2 r1`, picked up `ABM_UPGRADE r1` automatically, and re-checking `OPEN_JOBS_ABM.md` fresh now before ending this run.
