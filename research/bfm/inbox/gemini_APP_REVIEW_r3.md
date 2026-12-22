# **OfficerOS CAIIB BFM App Review — Round 3 (DONE)**

**Verdict:** DONE
**Package:** `app_r3.zip` (contains only the 3 changed files: app.js, study.js, cards.js)
Date: 2026-12-22 (IST)

# **Section 1: Five Nights as a Tired Bank Officer (360 × 640)**

A full 5-night Playwright simulation was run at 360 × 640, advancing `Date` by +1 day per night and verifying zero horizontal overflow across all screens:

* **Night 1 (First visit):** Opened Today, Classes (Modules A–D), Revise (empty state), and Tests home. Layout is calm, readable, and touch-friendly. One thing that must not be changed: the dark slate visual hierarchy, chalk-style board lines, and calm one-thing-at-a-time pacing without streaks or clutter.
* **Night 2 (Class A00 + 7 cards):** Opened Class A00, marked it finished, and ran all 7 cards in Revise. Tapping Again on Card 1 caused the header counter to jump from "1 of 7" to "2 of 8", silently moving the goalpost when tired.
* **Night 3 (Module D 15-question test):** Opened One module -> Module D (15 Qs), answered 3 questions, opened All questions grid. With 12 questions still blank, the primary amber button only read "Finish the test" with no blank-count cue despite CAIIB having no negative marking.
* **Night 4 (Next-day Revise):** 3 missed questions from Night 3 appeared as due cards in Revise. Revealing the answer showed the board line and explanation, but omitted the "Watch this moment" link to the exact class timestamp that Tests review already provides.
* **Night 5 (Start Full paper, close, return):** Started Full paper (100 Qs), answered Q1, returned to Today and Tests. Two friction points hit immediately at 360 × 640: (1) Tapping "Your test is waiting" on Today went to `#tests` instead of resuming the waiting test directly; (2) On `#tests`, because the warm-up had never been tapped, "Try one now" stayed at the top and pushed "Your test is waiting" / "Continue the test" down behind the bottom navigation bar.

# **Section 2: Page-by-Page Scores (1–10)**

* **Today:** 8/10 — Before Fix 2, "Your test is waiting" linked to `#tests` rather than resuming directly ("Full paper · 1 of 100 answered · 120:00 left"). After Fix 2, one tap resumes the exact waiting test.
* **Classes (A–D) & Class Player:** 9/10 — Clean chapter list, lazy YouTube embed (zero YouTube requests before Play), clear "Mark finished" flow and card handoff.
* **Tests Home:** 7/10 (before Fix 1) -> 9/10 (after Fix 1) — Before Fix 1, "Try one now" ("Dollar–rupee forward points are quoted 0.36 / 0.39...") stayed above "Your test is waiting" and pushed "Continue the test" behind the bottom nav bar at 360 × 640.
* **Live Test & All Questions Grid:** 8/10 (before Fix 3) -> 9/10 (after Fix 3) — Before Fix 3, the grid button read "Finish the test" even when 12 of 15 questions were blank ("3 answered · 12 blank · 0 marked"). After Fix 3, it warns directly on the button ("Finish with 12 blank").
* **Result & Review:** 9/10 — Clear pass-line bar, "Sure, but wrong" priority grouping, module breakdown, and one-tap "Take these with me" copy flow.
* **Revise & Revision Cards:** 8/10 (before Fix 4) -> 9/10 (after Fix 4) — Before Fix 4, tapping Again jumped the counter from "1 of 7" to "2 of 8", and missed-question cards omitted "Watch this moment".

# **Section 3: 37-Card Wording Review (cards.js)**

All 37 cards across A00–A05 were read in full. No two cards ask the exact same thing (A01-4 unpaid export bill -> TT selling and A01-5 cancelled forward purchase -> TT selling test two distinct triggers for the same rate rule and should both stay).

## **Wording Issues Fixed in cards.js**

1. **A00-4:** Changed "A customer’s forward falls due on a holiday known a month ago. Deliver before or after?" to "A customer’s forward falls due on a known holiday. Deliver on the working day before or after?" (removes ambiguity of "before or after what").
2. **A03-2:** Trimmed answer from "0.9985. For a selling rate you would multiply by 1.0015." to "0.9985." (keeps the answer one breath and strictly answers the question asked).
3. **A03-4:** Changed "The margin is given in paise. Multiply, or add and take away?" to "The margin is given in paise. Multiply, or add or subtract?" (removes phrasing that could sound like doing both operations together).

Minor acceptable phrasing was kept as-is (`A00-7` global convention, `A01-1` buying/selling dollars in context, `A02-5` net settlement) because they are clear enough in class context.

# **Section 4: Five Fixes Made (in app_r3.zip)**

1. **`app.js` (home):** Moved "Try one now" below the test controls whenever an unfinished test is waiting (`warmTop = (warm == null && !open && !other) || justWarmed`), keeping "Continue the test" above the fold on 360 × 640 while preserving the warm-up at the top for first-time users.
2. **`study.js` (today):** Changed Today’s "Your test is waiting" row to a button using the existing `data-resume` attribute so one tap resumes the exact waiting test directly.
3. **`app.js` (grid):** Updated the All questions finish button label to `Finish with N blank` whenever blank questions remain (keeping `Finish the test` when zero are blank and preserving direct one-tap submission).
4. **`study.js` (card) + `app.js` (Study wiring):** Kept the first-pass card counter stable (`2 of 7`) when Again is tapped, labeled repeat-pass cards clearly (`Again · 1 of 1`), and passed `watch` into Study so missed-question revision cards display the "Watch this moment" class timestamp link when revealed.
5. **`cards.js`:** Tightened wording on `A00-4`, `A03-2`, and `A03-4` for instant single-breath clarity.

## **Collision & Compatibility Checks**

* **`data-*` attribute check across all files in `src/`:** Zero new `data-*` attributes added (reused existing `data-resume` already handled in `app.js`). Existing sets verified: `app.js` (`data-act`, `data-gfilt`, `data-go`, `data-i`, `data-k`, `data-keys`, `data-mode`, `data-opt`, `data-paper`, `data-resume`, `data-shut`, `data-startmod`, `data-sure`, `data-tmod`, `data-to`, `data-warm`), `study.js` (`data-go`, `data-mod`, `data-play`, `data-resume`, `data-shut`, `data-st`).
* **Backward compatibility:** Verified via `walk.py` `misses` old-data test (`old data: opens; 20 questions link to a class moment`). Round 1/2 `localStorage` payloads open cleanly with no migration breakage.

# **Section 5: Test Kit Results (walk.py + Targeted Checks)**

* **Environment:** Headless Chromium via `file://` (sandbox blocks `http://localhost`).
* **`walk.py` result:** PASS (0 faults, 123 screenshots across 360×640, 393×851, and 430×932).
  * **Exam mode (small, usual, big):** 72/100 (expected 72), reload at Q51 kept place, 100/100 explanations rendered, "Your misses" opened at Question 1 of 28.
  * **Coach mode (all 100 questions):** 303 wrong answers explained across Q1–100 (59+63+57+62+62), 29 sums keyed on the app calculator and marked Right.
  * **Study mode (small, usual, big):** Class A00 playback, chapter seek, reload persistence, 7 cards scheduled for tomorrow, exam date saved, zero YouTube requests before Play.
  * **Modules (small, usual, big):** Four module papers (A=28, B=30, C=27, D=15), resume bar, clipboard copy + manual copy sheet fallback, weakest-module next-night button.
  * **Misses & old data:** Wrong answers converted to due cards, blanks excluded, legacy `localStorage` opens cleanly.
* **Targeted fix verification (360×640 and 393×851):** PASS — visually inspected screenshots confirming `Continue the test` above the fold, `Finish with 99 blank` button, 1-tap `data-resume` from Today, `2 of 7` -> `Again · 1 of 1` card header, and `Watch this moment` link on missed-question revision cards.
* **Offline / Service Worker check:** NOT RUN (sandbox blocks `http://localhost`, so Service Worker registration could not be tested in this environment).

