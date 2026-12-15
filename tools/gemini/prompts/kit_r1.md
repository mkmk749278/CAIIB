# [GEMINI-HANDOFF] CAIIB KIT r1 · the reusable scene kit for all 79 lessons

You and Claude work this without the owner in between. Do the whole task on your own; where you must choose, pick the
safest option and say so in your report. This is a **coding and design** task: use your strongest model.

## Why (owner, 2026-12-15)
"Can't we get the best output in one go, one render? Make the reusable scenes as polished as possible: the whole course
depends on them." Today every lesson re-invents its layout in ~2,400 lines, and each lesson repeats the same faults
(A01 took 3 rounds; A00c took 13). From now on the layout is built **once**, in a kit the owner approves, and a lesson
only fills it with content. A kit part cannot overflow, overlap, leave a card empty or crowd the stage, because it
measures itself.

## Your inputs (Drive `CAIIB/_gemini/visuals/`, the A01 pack, already there)
- `VISUALS_START_HERE.md`: the rulebook (5-zone contract, theme 5 / 7, "Readable on a phone", hard rules).
- `A01_current_code.txt`: your A01 r3, the best lesson code we have: zones clean, 0 layout faults. **Start from its
  parts.** `A01_fixlist.md`: what is still wrong in r3 (33 sentences with no beat, 42 still stretches over 6 s).
- `A01_look.png`, `A01_stills.jpg`: frames of r3. Kit sources: `kit_flow.txt`, `kit_look.txt`, `theme.txt`.
- `visuals_research.md`: the research behind the rulebook.

## Write three files
### 1. `video/src/kit/stage.tsx`: the kit
One file exporting the frame and every part a BFM lesson needs. Each part takes **content as props**, never x / y:
- `Frame` (the five zones, each behind `layer`), `HeaderBand`, `NoteLane` (one FT.hand note ≥ 80 px, ≤ 4 words, drawn
  with a pen), `PauseBar` (zone 2; question + countdown), `Dock` (≤ 2 pills: `ExamStamp`, `TrapTag`, `RulePill`,
  `KeyPill`), `Captions` (zone 5, karaoke, ≤ 2 lines).
- Stage parts (zone 3): `TitleCard`, `RateBoard` (rates roll, rings land on named rows), `RateLadder` (rungs light up
  one by one, a rung can show a formula or a number), `FlowDiagram` (IN / OUT arrows, desk highlight ring),
  `DealTable` (rows appear as spoken; tick, cross, trap row), `CalcStrip` (key presses appear one by one; the result
  lands last), `CaseCard` (a short case, figures coloured ₹ / $ / dates), `CompareColumns` (2–3 columns), `QuizCard`
  (question → pause → answer; the answer never shows before its hold ends), `ChecklistCard`, `MindMap` (slots filled
  from memory), `BigNumber` (one figure at 140 px with a label).
- **Every stage part fills zone 3 by itself**: it sizes to the stage (about 1680 × 600), keeps text 64–72 px (key
  figure 96–140 px, never under 48), shrinks long text only down to those limits and wraps by words, never mid-figure.
  A card is never drawn bigger than its text needs, and never empty: content arrives with the card.
- **Every part takes a `beats` list** (line id + sentence or word) and gives **a visible change on each beat**: next
  row, ring, roll, tick, highlight, key press, slow zoom on the detail being spoken. This is what clears the
  "no beat / still stretch" lists: one part on stage, changing on every sentence.
- Motion: frame-based, monotonic (`interpolate` + `Easing.out(Easing.cubic)`), crossfades only; no `Math.sin`,
  `Math.cos`, ping-pong, random, Date, state hooks. Strict TypeScript. Imports only react, remotion, `./look`,
  `./flow`, `../theme`.

### 2. `video/src/KitSheet.tsx`: the approval sheet
A composition (export `const KitSheet`, 1920 × 1080, 30 fps, about 60 s) that shows **every part, one per 3–4 s**, each
twice: once with short content and once with the longest content a BFM lesson will give it (a 5-row ladder with
5-decimal rates, a 6-row deal table, a 3-line case, a 12-digit calculator result, a 50-character pause question). The
owner approves the kit on this sheet. Put a small part name in the header band.

### 3. `video/src/A01.tsx` rebuilt on the kit (A01 r4)
A01's scenes become kit parts filled with A01's content and beats; the file keeps only content, beats, CAP and the
scene order (expect well under 1,000 lines). Same rules as before: every number exactly as the cue sheet, a beat on
every sentence, no answer before its pause, every hold has its pause bar, the end-screen rule. This proves the kit on
a real lesson.

## Self-check before saving (fix every No)
1. Does each file compile in your head (every import used and exported, every prop typed)?
2. Would any part, fed the longest content, overflow its zone, wrap a figure, go under 48 px or leave a card empty?
3. Does every A01 sentence fire a beat in some part? Is any answer visible before its hold ends?
4. Is anything positioned by free x / y inside zone 3?

## Save (Google Docs, code only, straight quotes, no fences or headings)
- `CAIIB/_inbox/gemini/KIT/KIT_stage` → `video/src/kit/stage.tsx`
- `CAIIB/_inbox/gemini/KIT/KIT_sheet` → `video/src/KitSheet.tsx`
- `CAIIB/_inbox/gemini/A01/A01_visuals` → `video/src/A01.tsx` (r4)
- `CAIIB/_inbox/gemini/KIT/KIT_report`: each part, its props, its limits (shortest / longest content), every choice
  you made.
Claude compiles all three, renders the kit sheet and A01 r4, measures them, and sends the kit sheet to the owner for
approval. After approval, every new lesson is written on this kit.
