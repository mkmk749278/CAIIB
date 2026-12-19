# Review: Gemini's solo S00 cut (2026-12-19)

Cut: `S00_review_720p.mp4` (1280 × 720, 15 fps, 8:07.8). Bundle: HTML/JS stage, 5 chapters, Playwright + ffmpeg.
Checked: 81 frames (one per 6 s), board freeze scan, font sizes in the code, captions against the audio, the audio
against our takes, the render scripts.

## What works (keep)
- **Sync is right**: reveals start on the spoken word (e.g. "CAIIB coaching has become a big business" at 34.0 s,
  wipe at 34.0 s). Captions match the voice (143 cues, longest 62 characters).
- Calm low-glare slate page; colours keep their meaning (coral = wrong / cost, sage = our answer).
- Strike-throughs land on the correcting word ("Volume = Value", "Outdated RBI limits", "10-hour marathon").
- The roadmap's focus-and-dim (active module bright, the rest at low opacity) and the 28 + 20 + 15 + 10 = 73 build;
  the counts match the course plan (A 28, B 20, C 15, D 10).
- No overlapping text, clean chapter whisper and progress bar, a clean ending.

## What fails (must fix)
1. **Raw voice, not enhanced.** The audio matches `BFM/00/voice/part_1.mp3` (correlation 0.97), not the enhanced
   `voice_enhanced/part_1.wav` (0.13). Noise floor −56 dBFS against −80 for the enhanced take: the hiss is in the cut.
2. **The board stands still for 340 of 488 s**: 47 stretches of ≥ 4 s with no change outside the caption strip, 13 of
   them 8–15 s (68, 103, 238, 249, 278, 320, 333, 348, 361, 372, 386, 398, 411 s). The roadmap chapter is the worst.
3. **Text too small for a phone**: 41 of 129 sizes in the code are 11–18 px on the 1280 stage (16–27 px at 1080p);
   roadmap bullets 11–13 px, tags 11–15 px, picture labels 12–13 px. Captions 20 px (30 at 1080p) are small too.
4. **Mostly text on an empty page**: the story mode of its own skill hardly appears (a clock, small icons). The promise
   slides sit top-left with about 70 % of the frame empty; that is unused space, not designed breathing room.
5. **The roadmap shows up to ~40 words at once** in 11–13 px bullets: unreadable, and against "3–6 words per beat".
6. **The bundle cannot render as shipped**: `package.json` (still named `a01_storyboard`) has no Playwright and no
   lockfile, so the workflow's `npm ci` fails; the voice file is inside the bundle (media never goes in git); the review
   cut is 15 fps, which hides judder and stroke timing.
7. Small: the closing card says "Class 1"; the first class of Module A is A00, so "the first class of Module A" (as
   spoken) is safer. The slate theme differs from the locked navy-and-gold theme: the owner decides.

## Verdict
A good base for sync and calm, not yet a cut to publish: wrong audio, a static and small-type board. The upgraded skill
`tools/gemini/skills/caiib-class-visual-direction/SKILL.md` (v2) turns each failure into a gate Gemini must pass itself
before handing over a cut: enhanced audio only, a change at least every 6 s, phone sizes (DM Sans ≥ 32 px, Caveat ≥ 54 px
on the 720 stage), ≤ 12 words on screen, five fixed bands, a real story beat in every chapter, 30 fps, a renderable
bundle with no media, and the machine checks with their commands.

## r2 (2026-12-19, after skill v2)
Checked: audio, frame rate, length, board freeze scan, 81 frames + spot frames, captions against S00 v3.

**Every v1 failure is fixed.** Audio = the enhanced take (correlation 1.00; noise floor −80 dBFS). 30 fps, 487.6 s.
No still board of 6 s or more (two of 4–6 s, 9.5 s in all, against 47 stretches / 340 s in r1). Text is phone-sized,
pictures fill the stage in every chapter (desk at 9 PM, officers → coaching, teaser → lock → price, the video grid going
half coral, the funnel of recalled questions, ship / shield / screen / balance for the four modules, notebook + pause
+ calculator), and the ending reads "See you in the first class of Module A".

Left to fix (small; one round):
1. **Caption at 3:03 changes the meaning**: it says "₹10,000–₹15,000"; the voice says "no fee of ten or fifteen
   thousand rupees". Show "₹10,000 or ₹15,000".
2. **Empty boxes waiting for their words**: the "5-MARK CASE" frame (1:57), the "RBI" card (3:57) and the "73" box
   (4:57) sit empty; "Fair question" (2:27) is an empty board. A box appears with its words or not at all.
3. **The calculator display is a fixed "85.40"** while random keys light up; it should show the digits being typed, or
   no number.
4. Tags that are not spoken ("BIG BUSINESS", "HALF CHATTER", "EXTRA FATIGUE", "ZERO SKIPPED") are fine as short echoes,
   but keep them to words close to the voice.

Verdict: ready for the owner to watch after these four; the 1080p master then follows (scale 1.5).
