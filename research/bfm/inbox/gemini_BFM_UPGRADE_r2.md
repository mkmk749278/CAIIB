repo: CAIIB
slug: bfm_upgrade
task_type: research
round: 2
completed_ist: 2026-12-22 16:40 IST
verdict: DONE

# **BFM_UPGRADE r2 — Trigger & Backup Schedule Status**

*(Note: `from_gemini_BFM_UPGRADE_r1` was briefly empty at 16:21 IST when an earlier scheduled run was interrupted before populating it; both r1 and this r2 document are now populated and verified non-empty.)*

# **1. What Could Not Be Changed Automatically From Here**

During an automated scheduled execution, system rules explicitly prohibit creating, modifying, pausing, resuming, or deleting schedules from inside the run. Therefore, neither the instant email trigger nor the hourly backup schedule could be edited programmatically from here.

All five rules from `to_gemini.md` are active in this chat immediately for every job processed in this session and future runs:

1. Never send or draft an email and never ask for permission or confirmation — only save files in Drive.
2. After finishing any job, open `CAIIB/_gemini/OPEN_JOBS_BFM.md`, process the oldest unanswered job, re-open the list, and repeat until nothing is open.
3. The hourly backup reads `CAIIB/_gemini/OPEN_JOBS_BFM.md` first (any job on the list counts even if its email never arrived).
4. Before starting a job, save `working_<version>.md` (one line: IST time) in that job's Drive folder; skip if a non-own `working_<version>.md` less than 90 minutes old already exists.
5. Read only `OPEN_JOBS_BFM.md` (never the other list).

# **2. Current Schedule Timing**

* **Instant email trigger:** Fires automatically whenever an email matching `subject:"[GEMINI-HANDOFF]"` arrives in Gmail (with short cooldown coalescing).
* **Hourly backup:** Runs hourly around the `:07` minute mark.

# **3. Exact Wording for the Owner to Paste into Both Schedules**

## **A. Instant Email Trigger (paste into the instant trigger prompt)**

`Process the triggering [GEMINI-HANDOFF] job autonomously in Drive only (never send or draft emails, never ask for permission or confirmation). Before starting any job, save working_<version>.md (IST time) in its folder, skipping if another run's file is <90 min old. After saving from_gemini and the Studio-Queue/pending notify_claude JSON, open CAIIB/_gemini/OPEN_JOBS_BFM.md fresh and work through the oldest unanswered BFM job, repeating until nothing on OPEN_JOBS_BFM.md is open, then wait for the next email.`

## **B. Hourly Backup (paste into the hourly backup condition & prompt)**

* **Condition:** `Is there any unanswered job listed in Drive CAIIB/_gemini/OPEN_JOBS_BFM.md (no from_gemini newer than to_gemini.md, or no newer zip/READY in stage_outbox) or any unhandled [GEMINI-HANDOFF] email from the last 24 hours?`
* **Prompt:** `Read Drive CAIIB/_gemini/OPEN_JOBS_BFM.md first (any listed job counts even if its email never arrived). Work through every unanswered BFM job oldest-first in Drive only (never send or draft emails, never ask for permission or confirmation). Before starting each job, save working_<version>.md (IST time) in its folder, skipping if another run's file is <90 min old. After saving each from_gemini and notify_claude JSON, re-read OPEN_JOBS_BFM.md and repeat until nothing on the BFM list is open.`

# **4. Continuing Immediately on OPEN_JOBS_BFM.md**

Proceeding now to the oldest open job on `OPEN_JOBS_BFM.md`:

1. `STAGE_A16 r1`: downloading and watching the 720p cut (`r1_720p.mp4`) and 12-frame look sheet as the blind viewer, then delivering `A16_r1_READY.md` (or `A16_r2.zip`).
2. `APP_REVIEW r3`: completing the 5-night 360-wide officer walkthrough, 37-card audit, 5 fixes, and test run, then delivering `app_r3.zip` and `from_gemini_APP_REVIEW_r3`.

