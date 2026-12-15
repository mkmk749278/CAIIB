# A01 visuals · fix list for round r2 (Claude, 2026-12-15)

Start from `A01_current_code.txt` (the r1 code Antigravity wrote, PR #223). Last cut, silent:
https://drive.google.com/file/d/1SfN0OxhDmy5oYixYhwVNEz4DSuHeqS5-/view (26:42).

Your own audit of r1 (`A01_Visual_System_Spec.md`, 15 Dec 2026) is right: Claude checked it against the code and the
cut. Its 5-zone contract is now in the rulebook ("Layout: the 5-zone contract"), with three changes, and this round is
that rebuild. **Do the whole job yourself; the voice is not recorded yet, so r2 stays silent.**

## 1 · Rebuild A01 on the 5-zone contract
- Zones (1080 frame): header 0–80 · notes 80–180 · scene 180–794 · dock 794–930 · caption 930–1080. **Changed from your
  spec:** the note lane is 100 px, not 81, because handwriting must be ≥ 80 px (Readable on a phone); header 80, stage
  614.
- Every zone behind `layer === '<name>'` (`header`, `notes`, `scene`, `dock`, `caption`). Claude's gate now renders the
  five layers separately and **fails any ink outside its band**, so a stamp over a card can no longer pass.
- Inside the scene zone: flex / grid placement only. Stamps, TRAP tags, TOP RULE, CHAPTER KEY, the Margins note: dock
  only, 2 pills at most.
- Pause holds: the amber pause bar replaces the note lane (zone 2); nothing drops over zone 3.
- No `Math.sin` / `Math.cos` / ping-pong (r1 has none in A01.tsx; keep it so). Flow-arrow dashes move by `frame`, never
  a CSS animation (your HTML prototype used `animation: dashMove infinite`: not allowed in Remotion).

## 2 · Your timestamp list (all seven moments; your spec says six)
| r1 time | Fix |
| --- | --- |
| 00:03–00:19 | notes only in zone 2; title block in zone 3; `ASKED IN EXAM · 7 recent cycles` in the dock |
| 02:49–02:56 | no avatar sliding through `← IN = BANK BUYS` / `OUT = BANK SELLS →`: bank-desk SVG + highlight ring `STAND HERE ✓` |
| 04:50–05:23 | `ASKED IN EXAM · Jun 2023` off the left card, into the dock |
| 05:24–06:55 | `Margins: bank's own (FEDAI fixes none) · given in sum` into the dock; zone 3 = two columns (interbank spread · TT vs bill timing) |
| 11:00–11:19 | trap card and calculator strip stacked in the left column (flex column, gap 16); `✓ ASKED IN EXAM · Jun 2026` in the dock |
| 13:48–14:26 | all five deal rows stay in zone 3; row 4's trap note and `✓ TOP RULE` in the dock, one after the other |
| 26:23–26:42 | closing card compact, upper centre; lower right clear for the end-screen tiles (last 20 s) |

## 3 · Captions: fix the CAP table, not single strings (Claude's gate output on r1)
```
N004:  …from a foreign buyer, for $40,000s.        "forty thousand dollar" runs before "forty thousand dollars"
N076b: …Thirty-four lakh, 10,000, eight hundred…   "ten thousand" fires inside the rupee amount: put the full
                                                   amount rule first, or drop the bare "ten thousand" rule
N076k: …How many rupees for twenty-$5,000?          "five thousand dollars" runs before "twenty-five thousand dollars"
```
Sort every CAP rule longest first. Rupee amounts as digits only (`₹34,10,876`). The gate now applies your CAP table to
all 118 lines and fails any caption with digits glued to letters, a word glued to a sum, or words and digits mixed.

## 4 · Claude's own quality points
- **N042b exam card**: the cue now reads `ask + TT margin, then bill margin → ₹ total · ~8 such sums, Jun 2026`
  (updated in the script). The old "ask + margin" docked beside the trap "margin put on ask ✗" read as a contradiction
  in your prototype's scene 4.
- Every card's text and number stays exactly as the cue sheet (rule 6). Your prototype's extra lines (e.g. "Direct
  quote (₹/$): Bank pays fewer rupees") are fine as ideas but appear only if the cue sheet has them.
- 26:42 of video with one scene layout per chapter will feel static: keep a real change on every sentence and a camera
  move or new setting every 20–60 s (rulebook).

## 5 · Save
Whole file as before: `CAIIB/_inbox/gemini/A01/A01_visuals` + `A01_visuals_report` (per fix above: done / how), then
the wake-up job. Claude pulls, gates (tsc, captions, zones), runs the layer check, renders r2 on the runners and either
sends r3's list or passes the cut to the owner.
