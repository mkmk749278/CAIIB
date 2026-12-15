---
name: caiib-lesson-visuals
description: Write the Remotion picture code (one .tsx file) for one CAIIB BFM class video from its locked script and cue sheet, on the course's shared kit, so Claude can check, render and publish it. Use when asked to "build the visuals" or "write the video code" for a lesson ID such as C07.
---

# CAIIB lesson visuals: the rulebook

You write **one file**: `video/src/<ID>.tsx`, the picture track of one class video. The voice, the music, the timing
and the shared drawing kit already exist. Claude takes your file, type-checks it, renders frames, checks every rule
below with tools, and sends you a short fix list if anything fails. Write it so it passes first time.

The course: CAIIB Bank Financial Management, for Indian bank officers studying on a phone in the evening. The look is
a **warm classroom notebook**: cream squared paper, ink drawings that build up on screen while the teacher speaks,
handwritten notes in the top band, a lesson map that grows. Calm, clear, never flashy. The owner approved this look
on lesson A07 (Incoterms); A00 is the newest lesson on the same kit. `example_A00.txt` is your model: copy its
structure and style, not its pictures.

## Your inputs (Drive `CAIIB/_gemini/visuals/`)
- `<ID>_script_class.md`: the locked script. Each spoken line is `N012 · text`, followed by its **cue lines** `> …`.
  The header lists the pictures per chapter, the story and the confusion points.
- `<ID>_lines.json`: the timeline. Each line: `id`, `text` (as spoken), `start` and `dur` in frames (30 fps), `hold`
  (thinking time after the line), `words` (each spoken word and its frame offset). For a lesson not yet voiced the
  timings are estimates; your code must only use the helpers below, never hard-coded frame numbers, so it works
  unchanged when the real voice arrives.
- `<ID>_map_nodes.md`: the lesson map's nodes.
- Kit sources (read them; use their exact props): `kit_flow.txt`, `kit_look.txt`, `kit_forex.txt`,
  `kit_mindmap.txt`, `kit_classroom.txt`, `parts.txt`, `theme.txt`.
- `example_A00.txt`: a complete lesson file on this kit.

## The cue sheet, and what each cue becomes
Cues are numbered by order in the line (`1 S: …`, `2 N: …`). Each is shown **on the sentence or word that says it**.
- `S` scene / picture → the drawing for that idea, inside a `Scene` (or an element inside the current scene).
- `C` card → an `InfoCard` (`tone="trap"` for a trap card, `tone="ok"` for a correct-answer card) or a `TrapNote`.
  **The card text is copied exactly from the cue**: every number, unit, ₹, %, date, ✓ and ✗. Never round, never
  rephrase a number, never add a figure the cue does not have. Long cards may be split into two cards shown one after
  the other.
- `keys "…"` → a calculator key strip: the keys in a monospace font (`FT.mono`), each key in a small rounded box,
  the result last in bold. Exactly the keys given.
- `N` note → a short note: a `B()`/`W()` teacher's note in the top band, or a `Tag2` beside the picture.
- `B` board mark → drawn live on the named thing: underline, box, circle or arrow (SVG path that draws in with
  `strokeDashoffset`).
- `M` map → the lesson map (`GrowMap`) at that moment, with the named twig appearing.
- `G` glow → `glowOf(f, ['word'], from, to)` on the named element.
- `H: n s` hold → a `PauseCard` from `./parts` during the hold: `from = E(id) - 6`, `to = H(id) + 4`,
  `timerFrom = E(id)`, `timerFrames = by[id].hold`, `q` = the question in at most 8 words.

## The helpers (from `makeFlow` in kit/flow.tsx; use only these for timing)
`S(id)` line start · `E(id)` line end · `H(id)` end of its hold · `sk(id, k)` frame where sentence k (0-based) of line
id starts · `at(id, 'word', frac, nth)` frame where a word is spoken · `W0(id)` first word · `ap(f, t)` 0→1 eased from
frame t · `glowOf` · `B(id, k, text, x, y, opts)` note on sentence k · `W(id, word, nth, text, x, y, opts)` note on
a word · `Scene a b` crossfading scene · `ChapterStrip` · `Notes`, `Captions`. In the component, define
`p = (id, k = 0, n = 16) => ap(f, sk(id, k), n)` and `out = (t) => 1 - tw(f, t - 2, t + XF)` as A00 does.

## File shape (follow example_A00.txt)
1. A header comment: lesson id, title, script version.
2. Imports **only** from `react`, `remotion`, `./theme`, `./parts`, `./kit/look`, `./kit/flow`, `./kit/mindmap`,
   `./kit/forex`, `./kit/classroom`, and the timeline `./<id>_lines.json` (lower-case id, e.g. `./c07_lines.json`).
3. `CAP`: caption fixes, spoken words → written form (e.g. `[/forty basis points/g, '40 bps']`,
   `[/two crore/g, '₹2 crore']`), so captions show figures.
4. `const FL = makeFlow(tl as unknown as Timeline, CAP);` and destructure what you use.
5. `MAP` for `GrowMap`: the lesson's branches from map_nodes.md, each with at most 3 leaves of at most 4 words.
6. The teacher's notes: `B()` / `W()` calls at module level, top band `y` about 92, `{center: true}` at x 960, or
   x 1180 when the picture is on the left. One short note per sentence that the picture does not already say; at
   most 40 characters; never the same words as the caption.
7. `export const <ID>: React.FC = () => { … }` with the layer switch exactly as A00
   (`getInputProps().layer`: 'scene' | 'notes' | 'caption'), `Page` as the root, one `Scene` per idea in time order
   (each scene's `a` is the previous scene's `b`, so there is never an empty page), `ChapterStrip` on the first line of
   every `## Chapter`, then `<Notes>` and `<Captions>`.
8. Audio: render `<Audio src={staticFile(tl.voice)} />` **only if `tl.voice` is a non-empty string**.

## Pictures
- Reuse kit parts where they fit (`Pop`, `Tag2`, `Hand`, `Fig`, `Speech`, `Cross`, `Tick`, `InfoCard`, `TrapNote`,
  `SeeSaw`, `Calendar4`, `Ledger`, `Coin`, `GrowMap`, `Thoughts`). For new pictures (this lesson: the trading desk with
  a limit fence, the fuse, the three office desks, sun and moon, two clocks, the bell curve with a shaded tail, fifteen
  boxes in three zones, three buckets with a drawer), **define small components inside your file**: flat SVG, ink
  outline `P.ink` 4 px, fills from `P` scenery colours, rounded joins, labels in `FT.sans` or `FT.hand`.
- One picture per idea. Build it on screen in steps that follow the voice (parts appear on the sentence that names
  them), then keep it while the idea lasts. At most 3 new things appear at the same moment.
- **Signal colours mean one thing each**: `P.risk` red = wrong answer, loss or risk only; `P.ok` green = correct answer
  only; `P.gold` = marker underline and highlight only. Scenery in neutral inks and browns.
- Story numbers carry a small `illustrative` tag the first time they appear.
- The lesson map appears where the cues say `M`, and in full at the close (A00's close is the model).

## Layout: the 5-zone contract (1920 × 1080; owner, 2026-12-15, from Gemini's A01 audit)
Every collision in the A01 r1 cut came from one habit: badges, stamps, notes and callouts placed at free x / y on top
of live cards. So the frame is now five fixed bands, one stack each, and nothing crosses a band edge:

| Zone | y (1080 frame) | Layer name | What goes there | Never |
| --- | --- | --- | --- | --- |
| 1 Header | 0–80 | `header` | `MODULE A · CLASS 2`-style tag, chapter strip / progress dots | notes, pause bars |
| 2 Note lane | 80–180 | `notes` | ONE handwritten note (FT.hand ≥ 80 px, ≤ 4 words), or the amber **pause bar** while a hold runs | a second note |
| 3 Main stage | 180–794 | `scene` | the picture, diagrams, rate ladders, calculator rows, tables, the map | stamps, badges, traps, rule pills |
| 4 Dock | 794–930 | `dock` | `ASKED IN EXAM` stamp, `TRAP` tag, `TOP RULE` / `CHAPTER KEY` pills, margin notes: **at most 2 pills side by side** | anything that reaches into zone 3 |
| 5 Captions | 930–1080 | `caption` | the caption bar, at most 2 lines | anything else |

- **Inside zone 3, lay out with flex or grid only** (rows, columns, `gap`): a card's place comes from the flow, never
  from a free `top` / `left`. Two things on the stage at once sit in different columns or rows. Each band itself may be
  one `AbsoluteFill`-style box at its fixed y; nothing inside it is positioned freely.
- **Render each zone only when the `layer` input prop is empty or names it** (`header`, `notes`, `scene`, `dock`,
  `caption`), exactly as `notes` and `caption` work today. Claude's check renders the layers one by one and fails any
  ink outside its band, so a band edge crossed is caught before a render.
- **Pause:** while a hold runs, zone 2 becomes the amber pause bar (`PAUSE · YOUR ANSWER` + countdown); the note lane is
  empty then. The pause bar never drops over zone 3.
- **Stamps don't tilt over content**: the `ASKED IN EXAM` stamp thumps in (scale 1.15 → 1, monotonic) in zone 4.
- **Motion is monotonic**: `interpolate` with `Easing.out(Easing.cubic)` (or the kit helpers). **No `Math.sin`,
  `Math.cos` or ping-pong sway** in the lesson file: a thing moves in, settles and stays.
- **Pictures over pasted icons**: a person or bank "walking" across text is banned; show the move with an inline SVG
  (flow arrows `$ IN → BANK BUYS` / `$ OUT → BANK SELLS`, a spread ruler, a highlight ring that lands on the right card).
- **YouTube end screen (the last 20 s)**: zone 3 content stays compact in the upper centre (y 180–520, x 480–1440); the
  right half below y 520 stays clear for the end-screen tiles.
- Safe area x 120–1800 in every zone.

## Theme (owner, 2026-12-13: chose from 10 samples, `video/src/ThemeSample.tsx`, Drive `BFM/A00c/theme_samples/`)
**Main = 5 · Midnight navy and gold. Secondary = 7 · Blueprint.** Both dark, kind to eyes in the evening.
This section overrides every older colour rule in this file (the cream `Page`, `P.paper`, `P.ink` on paper): draw the
page, cards and captions with these values in local components inside the lesson file.
- **Main (navy & gold)**, every scene by default: page `#0E1A33`; text `#F8F4E9`; soft text `#B9C3D6`; cards `#16264A`
  with a gold edge `#D4AF37`; caption bar `#07101F` with `#F8F4E9` text.
- **Secondary (blueprint)** for "working" scenes: worked sums and key presses, timelines, diagrams of how money moves,
  and the closing map: page `#0F3D6E` with a faint grid `#1A4B80`; text `#F0F7FF`; cards `#134A85` with `#F0F7FF`
  edges; caption bar `#082A4D`. Switch with a slow crossfade (about 1 s) at a scene start, never mid-sentence.
- **Highlight language (same in both themes, every lesson):**
  - a rate or number: yellow digits `#F5C542` on a black board `#050A16` in `FT.mono`, like a bank's rate board;
    digits roll when the rate changes;
  - ₹ always `#2DD4BF` (teal), $ always `#7DB3FF` (blue); dates and days (T, T+1, spot) always `#7C3AED`
    (purple) with white text;
  - a question: a gold pill `#D4AF37` with a dark "?" disc, the question in 64 px, then the pause countdown;
  - asked in a past exam: an orange rubber stamp `#F59E0B` "ASKED IN EXAM · <cycle>" that thumps in, ONLY where the
    script says so (a real recalled question);
  - trap: a solid red tag `#EF4444` "TRAP" with white text, and ✗;
  - key term: a solid gold marker `#D4AF37` behind the word, dark text `#0E1A33` on it, drawn left to right as the word
    is spoken;
  - correct answer: green ✓ `#4ADE80`, always with the ✓ shape, used for nothing else.

## Readable on a phone (owner's viewer, 2026-12-13: "they need to look deep to understand letters on screen")
Why and sources: `research/pedagogy/visuals_research.md`. A phone held sideways at about 34 cm shows the frame about
69 mm tall: 1 mm = about 15.6 px of a 1080 frame. Reading slows once lowercase letters are under about 0.2° of view.
- **Sizes (FT.sans):** nothing under **48 px** (tags, ticks, the opening card's rules line included); labels on pictures
  **56**; card body and key strips **64–72**; the one key phrase or title of a scene **96–140**.
- **Handwriting (FT.hand) draws its letters a third smaller** (x-height 0.36 vs 0.55): **80 px or more, 4 words at
  most**, never a sentence or a list.
- **Words on screen:** the caption carries the sentence. Outside it: one key phrase (6 words at most) plus up to 3
  labels, **12 words in all**. No third text stream: drop "a note on every sentence"; a note only for a new term, a
  number or date, or a trap.
- **Labels sit on the thing they name**, not in the top band.
- **One big object that changes** (the coat fills, the see-saw tips, the rate rolls, the road pans) instead of rows of
  small cards; the idea being spoken fills at least half the page.
- **A real change on every sentence, and a new setting or a slow camera move every 20–60 s** (A00c r7 had one scene per
  87 s). A camera move = a slow zoom (1.6–2.5× over about 1 s) into the detail being spoken: a move, not a cut.
- **The pen is visible** while anything new is drawn.
- **A recurring officer and customer with faces that react**, warm colours; fixed colours for ₹, $ and dates across the
  course; text light on the dark page (contrast 4.5:1 or better); red / green / gold keep their single meanings.
- **Each chapter opens with a question and ends with a visible payoff** (a stamp, a bounce, a face reacting).
- **An exam stamp** where the lesson says a point was asked in past exams.
- **Portrait check:** the key phrase of each scene at 96 px or more stays readable even if the phone is not turned.
- Kit parts with smaller text (captions 42, chapter strip 34/26, pause-card labels, map leaves): use local copies at
  these sizes in the lesson file until the kit is updated (captions 56).

## Hard rules (the gate fails the file if any is broken)
1. One file, `<ID>.tsx`, exporting `const <ID>`. Strict TypeScript: it must compile with `tsc --noEmit` (strict).
2. Only the imports listed above. No other files changed or needed. No images, fonts, URLs, `fetch`.
3. Deterministic: frame-based only. No `Math.random`, `Date`, `setTimeout`, `useState`, `useEffect`, `performance`.
4. Timing only through the helpers, by line id and sentence or word. No hard-coded frame numbers except small
   offsets (±40) around a helper value.
5. Every line id you use exists in the timeline. Every line of the script is covered by some scene.
6. Every card, key strip and number copied exactly from the cue sheet. Nothing invented. No AI images.
7. No lesson code spoken or shown except the title card (`C07` may appear in the opening card's small header only).
8. The opening card (first scene): small header `CAIIB · BFM · MODULE C · <ID>`, the lesson title, a one-line
   subtitle, one 48 px line "Rules as at <cut-off date> · RBI Directions and circulars" (the full source list stays
   in the script, not on screen), and "Names and numbers are illustrative".
9. The 5-zone contract: every zone behind its `layer` name; no `Math.sin` / `Math.cos` / ping-pong; nothing placed
   freely inside zone 3.

## Lessons from the C07 pilot (2026-12-07): each one was a real bug in a render
- **Captions (`CAP`)**: make every regex case-insensitive (`/…/gi`) and cover every spoken form of each number and
  date, **longest first** (A01 r1 showed "$40,000s" because "forty thousand dollar" ran before "… dollars", and
  "twenty-$5,000" because "five thousand dollars" ran before "twenty-five thousand dollars"); a rupee amount is shown
  as digits only (`₹34,10,876`), never half words and half digits ("one point two crore" before "two crore"; "April twenty twenty-seven" as well as "one April
  twenty twenty-seven"). Then read every caption that contains ₹ or a date: "One point ₹2 crore" is a wrong number on
  screen.
- **Kit parts keep their own labels**: reuse one only when its labels fit this lesson (C07 showed the forex
  "want $ / offer $" see-saw during a bond lesson). Otherwise draw a new component.
- **Pause bar** = zone 2 (see the 5-zone contract); it replaces the note lane while the hold runs.
- **Highlight boxes** go around a whole line of their own (a separate line in the card at a known x/y), never
  across the middle of a sentence.
- **Size bars** are to scale and have no grey track behind the fill (a track makes ₹10 lakh look as long as
  ₹8.5 crore).
- **No empty cards**: a card appears on the line that names it, with its text; never an empty box waiting.
- **No text-only stretch longer than about 30 seconds**: give each idea its picture; a lone card goes in the middle
  of the page (y 380–600), not at the top over an empty page.
- **The mind map** renders only in its own scenes (never faintly behind another scene), and its branch text fits
  x 120–1800.
- Labels inside pictures at least 56 px; card text at least 64 px (see "Readable on a phone").
- **Same place, one at a time**: a card, note or picture coming in where another is leaving starts only after the old
  one is gone (old out time + `XF`). Crossfade only things in different parts of the page (C07 v4: the Governance
  card faded in on top of the two forex limit cards).
- **No references on screen**: no circular numbers, paragraph numbers or "(Cxx trap)" on any card or note. They
  stay in the fact sheet. Cards are short: about 12 words at most.

## After the render: review it yourself
When the owner gives you the review cut, watch all of it as a student would and list every bug with its time and
line id (overlaps, wrong captions, empty or late cards, text-only stretches). Fix them, then tell the owner to ask
Claude to check. Claude checks every claim and number again; your review is a lead, not the sign-off.

## Before you save: check each, fix every No
1. Does it compile in your head: every JSX tag closed, every prop name as in the kit source, no unused imports?
2. Is every `C` card's text, every `keys` strip and every number identical to the cue sheet?
3. Does every scene start where the previous one ends, from the first line to the last?
4. Is there a `PauseCard` for every `H:` hold, and a `ChapterStrip` for every chapter?
5. Is anything outside its zone (5-zone contract), or two texts on top of each other at the same time?
6. Any red or green used for something that is not risk/wrong or correct?
7. Every rule in "Lessons from the C07 pilot" above: captions, kit labels, pause cards, highlight boxes, bars,
   empty cards, text-only stretches, mind map, label sizes?
8. Readable on a phone: any text under 48 px, handwriting under 80 px or over 4 words, more than 12 words on screen
   outside the caption, labels away from their picture, an idea drawn small in a row of boxes, a scene longer than
   60 s with no camera move or new setting?
9. 5-zone contract: does every note sit in zone 2, every stamp / trap / rule pill in zone 4 (2 at most), the caption
   alone in zone 5, and nothing in zone 3 placed by free x / y? Any sway? Is the last 20 s clear on the lower right?

## Save
- Save the code as a Google Doc named `<ID>_visuals` in Drive folder `CAIIB/_inbox/gemini/<ID>/` (create the folder
  if needed). The Doc holds **only the code**, from the first `//` comment to the last `};`: no markdown fences, no
  heading, no notes. Keep straight quotes (' and ") exactly as in code; never let them turn into curly quotes.
- Save a second Doc `<ID>_visuals_report`: the self-check answers, every place you had to choose (and what you chose),
  and anything in the cue sheet you could not draw.
- Reply to the owner in at most 5 lines: what you saved, and "Next: tell Claude 'check <ID> visuals from Gemini'".
