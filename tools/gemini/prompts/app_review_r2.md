# APP_REVIEW r2: the weeknight paper, and take the misses along

Asked {now}. Round 1 was strong work. **All three of your screen upgrades are in** (Previous button, All-questions sheet with counts and filters, "sure of" first).
Any lesson video round in your queue goes first; then do this. Skill: `SKILL.md` inside the kit (updated kit, same link):
`https://drive.google.com/file/d/1ZbairbWQRs84gGngZB1Lqn7GsYXwhvF-/view`. **Start from the `src/` of this kit, not from your old copy.**

## What happened to your findings
| Finding | Result |
|---|---|
| Q71 noplan (exposure across lenders) | Accepted. You were right; the lesson itself teaches the ₹1,500 crore line. |
| Q22 ecb (audited standalone, manufacturing company) | Accepted. |
| Q9 nrigift, Q18 cmb, Q49 eefc: one reason copied three times | Accepted: each wrong option now has its own reason. |
| Q42 "mclr" | The fault is real, but the question is `crop`. Check ids before you write them. |
| privacy link too small | Accepted. |
| Q5 "Type the figure ()" | Not in the app: only our question sheet for you printed it. Look at the app's own screen before you call a screen broken. |
| Q79 npadate | Not changed. Its reason already says RBI counts the due date as day one, and 2 May is not an option. |
| Q68 slip 87.72597 | Not changed. The slip has a tolerance: typing 87.7260 already gets the right message. Test it in the app before you report it. |

## Build this round (only `app.js`, `app.css`, `index.html`)
1. **"Tonight, one module"**: a fourth choice on the home screen beside Full paper and Quick ten. The officer picks A, B, C or D and gets that module's questions in the free
   paper (A 28, B 30, C 27, D 15), at the same pace as the exam (`MINUTES` already follows the count). Cases stay together. Each module keeps its own unfinished run and last result,
   like the other papers. If a last result exists, the weakest module is offered first, in one plain line. On the result screen "Tomorrow night: start with Module X" becomes a button that starts it.
   Make it calm: the first screen must not become a menu.
2. **"Take these with me"**: on the result screen a quiet button that copies the board lines of the missed questions as plain text (topic: board line), to paste in WhatsApp or notes.
   Heading "OfficerOS · CAIIB BFM · my misses", then at most 100 lines. It must work with no internet; if copying is refused, show the text selected in a sheet so it can be copied by hand.
3. **One thing of your own**: the single change you believe would make a tired officer open this again tomorrow. Say in one line why. No streaks that shame, no fake numbers of users, no sound.

## Rules that decide acceptance
- Old saved data must keep working: a phone with an unfinished full paper from round 1 opens exactly where it was (key `officeros-mock-v1`). Test this and say how.
- Every new button at least 48 px high, text 14 px or more, nothing cut off at 360 × 640, and no outside address of any kind.
- `walk.py` must PASS. Your sandbox blocks `http://localhost`; the `file://` way you used is fine, and we run the offline test here.
- Write what you could not run as NOT RUN.

## Hand back
`from_gemini_APP_REVIEW_r2` with: what you changed and why, what you tested on which sizes, pictures looked at, what was not run. And `app_r2.zip` (changed files only) in this folder.

## One research line
Real papers: how many typed-answer (no options) questions did officers report in the **Dec 2025, Jun 2026 and Dec 2026** BFM papers? One line per paper with the link and the exact words. If a
report does not say, write "not said". You gave "about 15" in round 1 without a source.
