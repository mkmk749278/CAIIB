

```
repo: CAIIB
slug: app_review
task_type: research
round: 2
completed_ist: 2026-12-22 15:46 IST
verdict: DONE
deliverable_zip: app_r2.zip (in same handoff folder, contains app.js and app.css only; index.html unchanged)
```

# **CAIIB BFM Mock-Test App — Round 2 Delivery & Audit**

# **1. What Changed and Why (app.js and app.css only)**

1. **"Tonight, one module" (weeknight single-module papers):** Added a calm "One module · 15–30 tonight" tab beside Full paper and Quick ten on the home screen (and "Your misses" when present). Selecting it opens a 2×2 module picker for Module A (28 Qs · 34 min), Module B (30 Qs · 36 min), Module C (27 Qs · 33 min), and Module D (15 Qs · 18 min), derived directly from `PAPERS.full` by `q.src[0]` so every multi-question case study stays contiguous in its original order and `MINUTES = Math.ceil(N * 1.2)` follows exam pace automatically. Each module stores its own unfinished run (`S.runs.modA`–`modD`) and last result (`S.lasts.modA`–`modD`). When a completed full paper exists, the weakest module is offered first in one plain line above the picker ("Weakest last time: Module X (Name, got of total).") and pre-selected as the default target. On the Result screen, "Tomorrow night: start with Module X" is now a real button (`[data-startmod]`) that immediately starts that module in exam pace.
   *Why:* An officer opening the app at 10 PM after a branch shift can finish one full module in 18–36 minutes without facing a 2-hour wall, and can act on the result screen's recommendation in one tap.
2. **"Take these with me" (plain-text board lines of misses):** Added a quiet `"Take these with me"` button (`[data-act="copy"]`) below the primary action on the Result screen whenever at least one question was missed. It builds an offline plain-text list headed `"OfficerOS · CAIIB BFM · my misses"` followed by up to 100 `topic: board line` entries, copies it via `navigator.clipboard.writeText`, and confirms `"Copied N lines"`. If clipboard access is unavailable or refused (e.g., restricted WebView or denied permission), it opens a modal sheet with the full text pre-selected inside a readonly `<textarea class="copybox">` so the officer can copy it by hand into WhatsApp or notes.
   *Why:* Turns missed questions into a portable 2-minute revision note on the morning commute with zero network calls and zero failure dead-ends.
3. **One addition of our own — One-tap Resume bar on Home:** Whenever the currently selected tab has no active run, if any other paper (`full`, `ten`, `modA`–`modD`, or `fix`) has an unfinished run, a single quiet bar appears above the tabs: `"Pick up where you left off: <Paper> · <answered> of <N> answered · <mm:ss> left"`. Tapping it jumps straight back to that unfinished question without hunting across tabs. Zero streaks, zero fake counts, zero sound.
   *Why:* With 7 possible papers (Full, Quick ten, 4 modules, Your misses), a tired officer returning the next evening should never have to tap through tabs to remember where their unfinished test is hiding.

# **2. Backward Compatibility with Round 1 Saved Data**

* **How it stays compatible:** The `localStorage` key (`officeros-mock-v1`) and the round-1 schema (`paper`, `mode`, `warm`, `runs.full`, `runs.ten`, `runs.fix`, `lasts`) are untouched. New module runs live alongside them under `runs.modA`–`modD` and `lasts.modA`–`lasts.modD`, and `load(p)` falls back safely to `full` if an unknown key is encountered while preserving any existing `runs.full` whose `a.length === N`.
* **Verified test proof:** Inheaded Playwright (`393×851`), injected an exact round-1 `officeros-mock-v1` payload representing an unfinished Full paper (`i: 15`, `left: 5432`, 15 answered questions in `runs.full.a`, `done: false`), reloaded the page, verified Home displayed `"15 of 100 answered"` and `"Continue the test"`, clicked `[data-go=resume]`, and verified it opened directly on **`Question 16 of 100`** with `ans_count = 15` and `left = 5432` seconds intact.

# **3. Automated Checks (`walk.py` + Round 2 Suite)**

* **`walk.py` run via `file://`:** **PASS · 0 faults · 58 pictures**
  * `small` (`360×640`) exam: `72, expected 72` · your misses: `Question 1 of 28`
  * `usual` (`393×851`) exam: `72, expected 72` · your misses: `Question 1 of 28`
  * `big` (`430×932`) exam: `72, expected 72` · your misses: `Question 1 of 28`
  * `coach 1-20`: `59 wrong answers explained, 8 sums keyed`
  * `coach 21-40`: `63 wrong answers explained, 9 sums keyed`
  * `coach 41-60`: `57 wrong answers explained, 6 sums keyed`
  * `coach 61-80`: `62 wrong answers explained, 3 sums keyed`
  * `coach 81-100`: `62 wrong answers explained, 3 sums keyed`
* **`offline` (service worker) check:** **NOT RUN** — the sandbox blocks `http://localhost`, so `navigator.serviceWorker.ready` cannot register under `file://` (as noted in `to_gemini.md`, please run the service-worker offline check on your side). The two non-SW sub-checks from `offline()` were run via `file://` and passed: clock pause on Quick ten (`t0=720, t1=720` after 1.5s on Home) and `privacy.html` readability/contrast (`0` faults).
* **Round 2 feature & geometry audit (`360×640` and `393×851`):** **PASS · 0 faults**
  * Module counts & case contiguity: `modA: 28`, `modB: 30`, `modC: 27`, `modD: 15`; `0` split case studies across all four modules.
  * Geometry & contrast: Every new button `>= 48 px` tall, every new text element `>= 14 px`, `scrollWidth <= innerWidth` (`0` clipping/overflow), `0` contrast faults (`>= 4.5:1`), `0` JS page errors.
  * Clipboard & fallback: Verified `navigator.clipboard.writeText` copies exact heading `"OfficerOS · CAIIB BFM · my misses"` + `topic: board line` entries (32 lines for 30 misses); verified rejection opens `.copybox` modal pre-selected with identical text.
  * External URLs & weight: `0` new external URLs added (`app.css`: 0; `index.html`: 0; `app.js`: only the existing `youtu.be` lesson timestamp link). Standalone `app/` total weight is `438 KB` (including bundled `.woff2` fonts; `270 KB` without fonts) — well under the `600 KB` limit.
  * Visual inspection: Inspected full-page screenshots at both `360×640` and `393×851` covering fresh Home, One Module 2×2 picker, Home with one-tap Resume bar, Home with weakest-module note + in-progress Module D, Result screen with `"Tomorrow night: start with Module B"` + `"Take these with me"`, and the clipboard-fallback sheet.

# **4. Research Line — Typed-Answer (Without-Options) Questions in Recent BFM Papers**

* **Dec 2025 BFM:** **not said** (officers confirmed option-less questions were present, but no exact count was published) — [Oliveboard CAIIB BFM Exam Analysis](https://www.oliveboard.in/blog/caiib-bfm-exam-analysis/): *"Based on feedback from candidates at different exam centres, the paper was considered tough and highly concept-based, with many scenario-based, calculation-focused, and option-less questions."*
* **Jun 2026 BFM (7 Jun 2026):** **not said** (reviews on [BankersAdda](https://www.bankersadda.com/caiib-bfm-exam-analysis-2026/), [PW](https://www.pw.live/jaiib-caiib/exams/caiib-bfm-exam-analysis-2026-shift-1), [Oliveboard](https://www.oliveboard.in/blog/caiib-bfm-exam-analysis/), and [EduTap](https://edutap.in/caiib/exam-analysis/) list topics and difficulty for 7 Jun 2026 BFM without stating a without-options count).
* **Dec 2026 BFM (12 Dec 2026):** **15 questions without options** — [BankersAdda (12 Dec 2026 BFM Review)](https://www.bankersadda.com/caiib-bfm-exam-analysis-2026-12-december-shift-wise-exam-review/): *"As per candidate feedback, 15 questions were asked without options, making this a notable feature of the examination."* Corroborated by [Ambitious Baba (12 Dec 2026 BFM)](https://ambitiousbaba.com/caiib-bfm-memory-based-paper-12th-december-2026/): *"Paper Level-Tough (15 question came without options)"*. (Note: EduTap's "9 to 10 in Shift 1 and 8 to 10 in Shift 2" figure on its analysis hub refers to BRBL on 20 Dec 2026, not BFM.)

