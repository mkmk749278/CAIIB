# CAIIB BFM — Lesson A01 Visual Fix & 5-Zone Master Layout Spec

**Target Repo:** `CAIIB` (`A01` — *Which side of the counter? Merchant rates · FEDAI rules*)  
**Audited Cut:** `A01/renders/r1_720p_silent.mp4` (`26:42`, 1280×720, 30 fps, silent `-91.0 dB`)  
**Verdict:** `FIXES_REQUIRED` — 6 layout/overlap collisions + 3 caption text errors  
**Goal:** Fix `A01` cleanly and lock a shared 5-zone non-overlapping layout template so all 79 CAIIB BFM lessons render with zero collisions.

---

## 1. Root-Cause Diagnosis

Antigravity's `A01` cut gets the **teaching mechanics** right (high-contrast dark navy + gold/green/red color coding, `PAUSE · YOUR ANSWER` banners, calculator key-press reveals, `????` blind-recall test, and 5-box summary map).

However, **every single visual defect** stems from one architectural flaw: **overlays (`ASKED IN EXAM` badges, handwritten teacher notes, margin boxes, and trap/rule callouts) use hardcoded `position: absolute` coordinates without checking bounding boxes of live cards**, and no automated overlap check runs before rendering.

---

## 2. Mandatory 5-Zone Master Layout Contract (Apply to All 79 CAIIB Lessons)

Replace freehand `position: absolute` overlays with a strict **5-row CSS Grid** (`1920×1080` master / `1280×720` review):

| Zone | Height (`1080p`) | Height (`%`) | Allowed Content | Hard Ban |
| :--- | :--- | :--- | :--- | :--- |
| **Zone 1 · Header** | `92 px` | `8.5%` | `MODULE A · CLASS 2`, chapter progress dots, optional chapter pill | Never place handwritten notes or pause banners here |
| **Zone 2 · Teacher Note Lane** | `81 px` | `7.5%` | Handwritten cursive annotations (`Remember last class?`, `2 paise spread`) | Never overlap Zone 1 or Zone 3 |
| **Zone 3 · Main Stage** | `626 px` | `58.0%` | Diagrams, rate ladders, calculator rows, 5-deal matrix (**flex/grid flow only**) | **Zero `position: absolute` popups or badges inside Zone 3** |
| **Zone 4 · Callout & Badge Dock** | `135 px` | `12.5%` | `ASKED IN EXAM` stamps, `TRAP` notes, `TOP RULE` pills, `Margins` notes, `CHAPTER KEY` | Max 2 pills side-by-side (`flex-row gap-4`); never drifts into Zone 3 |
| **Zone 5 · Karaoke Caption Bar** | `146 px` | `13.5%` | Synchronized word-highlight caption box (`max 2 lines`, `<= 25 words`) | Never overlapped by cards or end-screen badges |

### Visual Upgrade Rules (Breaking Card Monotony)
- **Deterministic animations only:** Use Remotion `useCurrentFrame()` + monotonic `Easing.out(Easing.cubic)` — **hard ban on `Math.sin`, `Math.cos`, or `pingPong` sway**.
- **Replace crude icons with crisp inline SVGs:** Use directional animated flow arrows (`$ IN → BANK BUYS` / `$ OUT → BANK SELLS`), spread ruler bars, and highlight rings instead of sliding avatars across text.
- **Pause Banner Rule:** When `PAUSE · YOUR ANSWER` triggers, swap **Zone 2** cleanly into the amber pause bar rather than dropping it over the top of Zone 3.
- **YouTube End-Screen Safe Zone (Final 18s):** Keep the bottom-right and center-right clear during `26:23–26:42` or place the closing checklist cleanly in the upper-left/center-top.

---

## 3. Timestamp-by-Timestamp Fixes for `A01`

| Timecode (`r1_720p_silent.mp4`) | Defect | Exact Fix |
| :--- | :--- | :--- |
| `00:03 – 00:19` | Handwritten notes (`Remember last class?`, `keep your answer`, `never miss again`) draw directly over `CAIIB · BFM · MODULE A · A01` | Render all handwritten notes strictly inside **Zone 2**; start title block inside **Zone 3** (`padding-top: 16px`). Dock `ASKED IN EXAM · 7 recent cycles` in **Zone 4**. |
| `00:51 – 00:52` | Caption typo: `$40,000s.` | Fix caption string to `$40,000.` |
| `02:49 – 02:56` | `BANK SIDE ✓` avatar slides left straight through `← IN = BANK BUYS` / `OUT = BANK SELLS →` | Remove horizontal avatar slide across center box. Use the Bank Counter SVG flow diagram and animate a highlight ring/glow onto the Bank Desk card (`STAND HERE ✓`). |
| `04:50 – 05:23` | Tilted `ASKED IN EXAM · Jun 2023` stamp covers `(buys)` and `Spread = 85.42 - 85.40 = 0.02` | Remove absolute stamp from left card. Dock `ASKED IN EXAM · Jun 2023` cleanly inside **Zone 4**. |
| `05:24 – 06:55` | `Margins: bank's own (FEDAI fixes none) · given in sum` overlaps the Interbank card and slices `Export bill: ₹ today, $ weeks` in half vertically (`06:29–06:55`) | Move the `Margins` note out of Zone 3 and into **Zone 4**. Use a 2-column flex split in **Zone 3** (Left: Interbank Spread; Right: Same Time TT vs Waits/Docs Bill). |
| `11:00 – 11:19` | Green `✓ ASKED IN EXAM · Jun 2026` drops over both the red `TRAP · EXAM CONVENTION` card (hiding `85.5481? → margin put on ask ✗`) and the calculator bar | Stack Trap card + Calculator strip in Left column of **Zone 3** with `display: flex; flex-direction: column; gap: 16px`. Dock `✓ ASKED IN EXAM · Jun 2026` in **Zone 4**. |
| `13:48 – 14:26` | Row 4 red callout (`collection → TT buying, after Nostro credit`) and then green `✓ TOP RULE` box sit directly on top of Row 5, completely burying `5. Import bill retired → Bill selling` | Keep all 5 deal rows inside Right column of **Zone 3** (`gap: 10px`). Render both Row 4's trap note (`13:46–14:01`) and `✓ TOP RULE` (`14:02–14:26`) strictly inside **Zone 4**. |
| `19:50 – 19:53` | Caption mixes words and digits awkwardly: `Thirty-four lakh, 10,000, eight hundred seventy-six rupees` | Normalize caption display to `₹34,10,876 (thirty-four lakh ten thousand eight hundred seventy-six rupees)` or clean `₹34,10,876`. |
| `21:42 – 21:45` | Caption formatting bug: `twenty-$5,000?` | Fix caption string to `$25,000?` |
| `26:23 – 26:42` | Closing cards sit in YouTube end-screen area | Keep closing `WELL DONE TODAY` card compact in upper-center of **Zone 3** so end-screen video tiles do not cover text. |

---

## 4. Automated Overlap Gate & Verification Checklist

Run these checks before uploading `r2_720p_review.mp4` for Gate-4 visual audit:

```bash
# 1. Zero ping-pong sway check
grep -rnE "Math\.sin|Math\.cos|pingpong|pingPong" src/

# 2. Zero unauthorized position:absolute inside Zone 3 scene components
grep -rnE "position:\s*['\"]absolute['\"]" src/scenes/

# 3. TypeScript & timing sync verification
npx tsc --noEmit
```

### Mandatory Visual Gate Before 4K Render
1. Mux the approved A01 voiceover (`-14.0 LUFS`, `<= -1.5 dBTP`) into `r2_720p_review.mp4`.
2. Verify all 6 previously colliding timestamps (`00:10`, `02:52`, `05:00`, `06:35`, `11:08`, `13:55`, `14:15`) via keyframe strip or Playwright bounding-box overlap assertion (`rectA` vs `rectB` intersection = `0 px²`).
3. Upload `r2_720p_review.mp4` to Drive `A01/renders/` for full-motion visual QA before triggering the 4K master render.
