# Visuals research: readable, gripping lesson videos on a phone (2026-12-13)

Why this file: a real viewer of A00c r7 (32 min, forex basics) said "feels generic, not so satisfactory; they need to
look deep to understand the letters on screen." The owner asked for deep research and "the best visuals possible,
make the audience hold to the screen and feel satisfied." This file is the evidence and the rules that follow from it.
It is a lead for `tools/gemini/skills/caiib-lesson-visuals/SKILL.md` and the kit; it changes nothing by itself.

Source marks: **[opened]** = the page or PDF was read for this file; **[snippet]** = only a search summary was read
(treat as weak); **[craft]** = practice of good channels / our own reasoning, not research.

---

## 0. One-page summary: rules to adopt (numbers)

**The phone, in numbers.** A 6.5-inch phone held sideways shows a 16:9 video about 69 mm tall (≈ 123 mm wide),
held at a median 34 cm (BBC user test). So 1080 px ≈ 69 mm, **1 mm ≈ 15.6 px, 1° of view ≈ 93 px**. Fluent reading
needs letters with an x-height of at least **0.2°** (Legge & Bigelow consensus), more for readers over about 45 (the
critical size grows with age), and more again for a glance while a picture moves. Our fonts: Inter Tight x-height
0.546 em, JetBrains Mono 0.55, **Caveat (hand) only 0.36**. Measured from the font files.

1. **Text sizes (Inter Tight / mono, 1920×1080):** nothing under **48 px**; labels in pictures **56 px**; card body
   and key strips **64–72 px**; the one key phrase / card title **96–140 px**; captions **56 px** (today 42 px).
   Caveat needs **1.5×** these: no handwriting under **80 px**, and only for 1–4 words.
2. **Words on screen:** captions carry the sentence. Outside the caption, at most **one key phrase (≤ 6 words) plus
   ≤ 3 short labels on the picture, ≤ 12 words in all**. A card 6 words, never a full sentence of the narration.
3. **No third text stream.** Drop the "one note per sentence" top-band habit: a note only for a number, a date, a
   term being introduced, or a trap (≤ 4 words). Mayer: added on-screen text gives no gain (d = 0.10 for none).
4. **Words sit on the thing they name** (spatial contiguity, d = 0.82): label inside / next to the picture, not in a
   top band 600 px away from it.
5. **Something meaningful changes on every sentence** (a part draws, a needle moves, a number rolls) and **the
   picture changes its setting every 20–60 s** (A00c r7: 22 scenes in 32 min = one every 87 s). [craft]
6. **One big object per idea, transformed, not replaced**: the coat, the see-saw, the counter, the road stay and
   change (zoom in, tip, fill, light up) instead of new cards arriving beside them.
7. **A camera**: zoom into the detail being spoken (1.6–2.5× push-in over 0.6–1 s), pull back for the whole. This
   is a slow move, not a cut, so it fits "crossfades only".
8. **Draw live with a visible pen tip / hand** on every new drawing (Fiorella & Mayer: drawing helps when the hand
   is seen; drawing with no hand was no better than a finished picture).
9. **A recurring human**: the officer and the customer as simple flat characters with faces that react (Brom
   meta-analysis: faces and pleasant colour, retention d = 0.39, transfer d = 0.33, motivation d = 0.26).
10. **Concept colours, fixed for the whole course**: ₹ always one hue, US$ another, time/dates a third; red / green /
    gold stay the signal colours. Scenery may be warm and saturated (Brom), text stays ink on paper (≥ 4.5:1).
11. **Every chapter opens with a question on screen and closes with a payoff** (the answer snaps into the picture);
    every pause is a real retrieval moment (Szpunar: tests between segments cut mind-wandering). Keep the
    countdown.
12. **Exam relevance stamp** on every testable point ("asked Jun 2023") and a **progress bar of the chapter map**
    always visible (small, top-right, ≥ 48 px). YouTube chapters in the description (≥ 3, first at 00:00, each ≥ 10 s).
13. **Portrait check**: some phone viewers never rotate the phone (no figure found). The key phrase of each scene (96 px+) must still
    be legible with the frame at half size; nothing else has to be.
14. **Check it on a phone, not a monitor**: a 1/2-scale still (960×540) viewed at arm's length is the real test;
    add to the gate: smallest font, handwriting count, words-on-screen count per frame.

---

## 1. Legibility on phones

### Findings
- **BBC research, "How big should subtitles be?" (Ed White, Nigel Megitt, CSUN)** [opened, slide markdown]: BBC
  subtitle lines have long been "about 8% of the player height". 40 subtitle users aged 13–83, 8 devices.
  **Standard phone: median viewing distance 340 mm, preferred text height 3.3 mm, angle 0.56°, preferred multiplier 1
  (the full 8 %, the largest size offered)**. "There was a clear preference for larger font sizes on the smallest
  screen." Large phone 410 mm, multiplier 0.67. People held phones in their natural (often portrait) way, so 3.3 mm
  is the *line* size they chose when the video itself was small; it was the biggest option on the test.
  https://bbc.github.io/csun/how_big_should_subtitles_be/index.html (markdown:
  https://bbc.github.io/csun/how_big_should_subtitles_be/how_big_should_subtitles_be.md)
- **BBC subtitle guidelines** say text should fit in a line of about 8 % of the active video height for 16:9 online
  video, ≈ 86 px at 1080p [snippet; the BBC page did not open from here; the CSUN slides confirm "about 8%"].
- **Legge & Bigelow (2011), "Does print size matter for reading?", J. Vision 11(5):8** [opened, PDF]: fluent reading
  over x-heights of about **0.2° to 2°**; "a consensus value for the critical print size for normally sighted readers
  is 0.2° x-height"; below it reading speed "begins to decline sharply". Body sizes in books sit near the bottom of the
  fluent range because paper costs money; a video frame has no such reason.
  https://legge.dl8.umn.edu/sites/legge.psych.umn.edu/files/2020-08/Legge%20Bigelow%202011%20Does%20size%20matter%20for%20reading%3F%20A%20review%20of%20findings%20from%20vision%20science%20and%20typography.pdf
- **Critical print size grows with age**: MNREAD norms, constant to 23 years (0.08 logMAR), 0.21 logMAR at 68, 0.34 at
  81 [snippet]. Our viewers are officers of about 25–58: plan for ≈ 1.25× the young-adult value.
  https://openaccess.city.ac.uk/id/eprint/15061/1/MNread.pdf
- **EBU R 95 (safe areas)** [opened, PDF]: "The action safe area is 3.5% and the graphics safe area is 5%, at the top,
  bottom and sides". At 1920×1080 graphics-safe = x 96–1824, y 54–1026; our x 120–1800 is inside it. Phones show the
  whole frame, so safe areas matter less than size. https://tech.ebu.ch/docs/r/r095.pdf
- **Netflix timed-text rules** [opened]: 2 lines maximum, "usually kept to one line", event 5/6 s to 7 s, "ensure
  subtitles are positioned accordingly to avoid overlap with onscreen text".
  https://partnerhelp.netflixstudios.com/hc/en-us/articles/215758617 (Latin-script guides use 42 characters per line
  [snippet]).
- **Accessibility guides**: text in video at **4.5:1 contrast** (WCAG AA normal text), 3:1 only for large text;
  burned-in captions cannot be resized by the viewer, so size and contrast must be right in the file [snippet; several
  university / government pages, e.g. https://www.nottinghamshire.gov.uk/global-content/how-to-create-accessible-content/how-to-make-video-and-audio-accessible/colour-contrast-in-videos].
- **Viewing context**: Indians spent 87 % of YouTube time on mobile in H1 2025, 11 % on TV, 2 % desktop [snippet;
  BestMediaInfo, https://bestmediainfo.com/insights/socials-new-prime-time-is-tv-youtube-ctv-time-up-219-in-india-10445366].
  Design for the phone; a TV only makes everything bigger.
- **Handwriting fonts**: no study found that tests script fonts against sans on screen [weak]. Familiarity speeds
  reading [snippet]. Measured fact: Caveat's x-height is 0.36 em against Inter Tight's 0.546, so at the same px a
  Caveat word is 34 % smaller to the eye, and its joined, slanted letters are less familiar.

### From the numbers to px (Inter Tight unless said)
Assumptions: video 69 mm tall on a 6.5" 20:9 phone sideways (≈ 15.6 px per mm), eye at 340 mm (BBC median),
so 1° = 5.93 mm = 93 px. If the viewer zooms to fill (owner's "14 cm wide") the video is 79 mm tall: everything is
15 % bigger, a bonus, not the plan.

| what | x-height ° | x-height px | Inter Tight px | Caveat px |
|---|---|---|---|---|
| reading breaks down (young adult CPS) | 0.20 | 18.6 | 34 | 52 |
| same for a 50–60-year-old (≈ ×1.25) | 0.25 | 23 | 42 | 65 |
| **our floor** (glance while a picture moves, older eyes) | 0.28 | 26 | **48** | **72** |
| our captions today (42 px) | 0.25 | 23 | 42 | – |
| labels on pictures | 0.33 | 31 | **56** | 84 |
| card body, key strips (≈ BBC's 8 % line) | 0.38–0.42 | 35–39 | **64–72** | 96+ |
| key phrase / title | 0.56–0.82 | 52–76 | **96–140** | – |

- **Captions**: 42 px today is right at the older-reader breakdown and half of the BBC line. Raise to **56 px**,
  one line where possible, two at most, ≤ 42 characters a line, solid backing (keep the 0.94 white box).
- **Portrait viewers**: the video is then ~39 mm tall (1080 px ≈ 39 mm), every size × 0.56. Only text ≥ 96 px stays
  above the floor. So the one key phrase per scene at 96 px+ is the portrait insurance.
- **Words on screen at once**: at 64–72 px a line holds about 40 characters across the safe width; the redundancy
  research (section 3) says to keep on-screen words to a few keywords. Hence ≤ 12 words outside the caption.

---

## 2. What makes the best explainer channels gripping (concrete techniques)

Learned as techniques only; nothing copied.
- **3Blue1Brown (Grant Sanderson), FAQ** [opened]: "Always ask what picture or visual you could use"; "Every movement
  on the screen should be deliberate, with an identifiable purpose"; "each visual and movement should communicate the
  same point that the narration is"; "Concrete before abstract"; "Never start with definitions." Technique seen in
  the videos [craft]: one object on screen is *transformed* (morphs, rescales, recolours) so the eye never has to find
  a new thing; equations colour-coded so each symbol keeps its colour all video.
  https://www.3blue1brown.com/faq/
- **Kurzgesagt, "Our video process"** [opened]: visual metaphors are decided per scene in a sketching phase before any
  illustration; "Our trademark are quirky and relatable characters"; flat 2D with depth; original music and sound
  design for mood. https://kurzgesagt.org/youtube/ [craft: saturated palettes on dark grounds, a scale "zoom" from
  one level to the next, recurring bird characters as stand-ins for the viewer.]
- **Khan Academy, "How Khan Academy videos are made"** [opened]: "if illustrations are important in the video, we try to
  keep text to a minimum"; a moving cursor or circle shows where to look (signalling); the writing on screen matches
  the narration word for word as it is said; videos 6–9 minutes. Known look [snippet]: dark ground, bright pen
  colours, handwriting is the text, pen tip visible.
  https://blog.khanacademy.org/how-khan-academy-videos-are-made-to-help-you-learn/
- **Veritasium (Derek Muller's PhD)** [snippet]: videos that state and then break the common wrong idea taught more
  than clear expositions (post-test 9.1 vs 6.8) even though viewers rated the expositions "clear". Our scripts already
  do this; the picture must *show* the wrong idea (a cloud) and visibly break it (cross, collapse), which A00c does.
  https://thejournal.com/articles/2015/05/05/watching-videos-does-not-necessarily-lead-to-learning.aspx
  Warning from Kulgemeyer & Wittwer 2022 [opened]: a polished video built on a misconception left viewers just as
  confident but with more misconceptions (partial η² = 0.477): a wrong picture is worse than none, so every visual
  metaphor is checked for a false implication. https://pmc.ncbi.nlm.nih.gov/articles/PMC8932681/
- **Vox explainers** [opened, weak: a tutorial]: small motion details "give the video its rhythm": textured shapes,
  stepped (12 fps) reveals, highlight swipes on documents. Seen in their videos [craft]: zoom into a real-looking
  document and a marker swipe lands on the one phrase. https://www.premiumbeat.com/blog/replicating-vox-motion-graphic/
- **Primer** [snippet]: one simulated world (blob creatures) carries the whole idea; the viewer watches the rule play
  out rather than reading it. https://flowingdata.com/2019/07/31/natural-selection-simulation/
- **CrashCourse / TED-Ed** [craft, no source opened]: a "thought bubble" animated segment, a running visual gag or
  character, chapter cards. **Indian exam channels** [craft, weak]: big bold Hindi/English keywords, exam-year chips,
  "most asked" stamps, mnemonics on screen, teacher on camera; their strength is relevance cues, their weakness is
  slide-like text walls (exactly what our viewer complained about).

What they share, as rules: one subject on screen at a time, large; it moves only to mean something; it is the same
object across many sentences; a viewer always knows where to look (pointer / highlight / camera); the text on screen
is a few words or the drawn thing itself.

---

## 3. Learning science: how much text, given narration + captions

**Mayer (in "Applying the Science of Learning", UNH copy)** [opened, PDF], median effect sizes from Mayer 2021:
| principle | result | effect |
|---|---|---|
| Coherence: cut extraneous material | 18 of 19 tests | d = 0.86 |
| Signalling: cues that highlight organisation (verbal 0.69; visual arrows / spotlight 0.71) | 26 of 28 | d = 0.70 |
| **Redundancy: on-screen text added to narrated graphics** | 8 of 12 | **d = 0.10 favouring no text** |
| Spatial contiguity: words next to the part they describe | 9 of 9 | d = 0.82 |
| Temporal contiguity: picture with the narration, not after | 8 of 8 | d = 1.31 |
| Segmenting | 7 of 7 | d = 0.67 |
| Pre-training (names first) | 10 of 10 | d = 0.78 |
| Modality: spoken rather than printed words | 18 of 19 | d = 1.00 |
| Personalisation (conversational) | 13 of 15 | d = 1.00 |
| Voice (appealing human-like voice) | 6 of 7 | d = 0.74 |
| Embodiment (agent gestures, instructor draws) | 16 of 17 | d = 0.58 |
| Image (static picture of the speaker) | 4 of 7 | d = 0.19 |
| Generative activity (prompted recall, summaries) | 37 of 44 | d = 0.71 |
https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf

Boundary conditions that matter for us (same source): redundancy "can be diminished or even reversed when ... the
on-screen text is short or in a reworded form, the words are in the learner's second language, or the material lacks
graphics"; printed words help "when the verbal material contains technical terms"; signalling works best "when visual
and verbal signals are used sparingly"; coherence matters most for low working memory and system-paced lessons (ours:
a tired officer in the evening, a 32-min system-paced video).

**What this means for us** (narration + burned-in captions + pictures + cards + top-band notes):
- Our viewers hear English as a second language and meet technical terms (value date, LERMS, tom): **keep the
  captions** (the L2 and technical-term boundary), but they are the one full-text stream.
- **Cards and notes must not be a second copy of the sentence.** Keep only: the technical term being introduced, a
  number / date / formula, the trap, the answer. Short and reworded = the boundary where text stops hurting.
- Viewers look at subtitles for roughly 20–40 % of their display time even when they do not need them (d'Ydewalle
  line of work) [snippet]: every extra text block steals the same eye time from the picture.
  https://pmc.ncbi.nlm.nih.gov/articles/PMC6007935/table/pone.0199331.t003
- **Brame (2016), CBE Life Sci Educ** [opened]: signalling with "two or three on-screen keywords", colour or contrast
  changes, arrows; "weeding" (cut music and busy backgrounds that carry nothing); conversational tone; embedded
  questions. https://pmc.ncbi.nlm.nih.gov/articles/PMC5132380
- **Dual coding / dynamic drawing**: watching the instructor draw beats seeing finished diagrams when the hand is
  visible; dynamic drawing without the hand was no better than static (Fiorella & Mayer 2016; Learning Scientists
  summary) [opened]. https://learningscientists.org/blog/2017/1/24-1 and
  https://escholarship.org/uc/item/55v7s9t1 [snippet].
- **Emotional design**: Brom, Stárková & D'Mello (2018), 33 samples, N = 2,924 [opened]: faces on graphics and
  pleasant colours raised retention d = 0.387, comprehension 0.317, transfer 0.327, intrinsic motivation 0.255 and
  lowered perceived difficulty (−0.208). "Generic" can be fixed with faces and colour without hurting learning.
  https://artemis.ms.mff.cuni.cz/main/papers/emodesign_manuscript_1rev_180928_FINAL_norev.pdf
  Caution: seductive details (interesting but irrelevant) hurt (coherence d = 0.86): faces and colour on the *thing
  being taught*, never decoration for its own sake.

---

## 4. Retention and attention

- **Guo, Kim & Rubin (2014), 6.9 million edX sessions** [opened abstract]: shorter videos much more engaging;
  Khan-style tablet drawing more engaging; informal more engaging. Brame's reading of it [opened]: median engagement
  near 100 % under 6 min, about 50 % at 9–12 min, about 20 % at 12–40 min; faster speaking (185–254 wpm) kept more.
  https://pg.ucsd.edu/publications/edX-MOOC-video-production-and-engagement_LAS-2014.txt
  For a 32-min lesson: treat each chapter (≈ 4–7 min) as a "video": its own opening question, its own payoff, a
  visible "chapter 3 of 5" marker, and YouTube chapters so a viewer can come back to one.
- **Interpolated tests** (Szpunar, Khan & Schacter 2013, PNAS) [snippet]: memory tests between segments of a 21-min
  lecture cut mind-wandering and raised learning; later studies are mixed on mind-wandering but not on learning.
  https://pmc.ncbi.nlm.nih.gov/articles/PMC3631699 — our pauses are this; make them look like a moment (the scene
  dims, the question large, a countdown), and the answer a visible payoff.
- **Curiosity** (Gruber, Gelman & Ranganath 2014, Neuron) [snippet]: answers to questions people were curious about
  were remembered better, and even unrelated things seen while curious. https://pmc.ncbi.nlm.nih.gov/articles/PMC4252494
  So: show the question *before* the explanation (the receipt "Who changed it?" is exactly this) and keep it visible
  as an open loop until the payoff.
- **YouTube's own advice** [opened]: "Start off with something that will immediately grab attention", "Make it clear
  what your video is about early on", "Tease the rest of the video"; a flashy intro "is not the star".
  https://blog.youtube/creator-and-artist-stories/youtube-creator-playbook-tips-first-15 . The retention report's
  "intro" is the share still watching at 30 s; dips in "key moments" show where people leave [snippet]
  https://support.google.com/youtube/answer/1715160 . Chapters: ≥ 3 timestamps, first 00:00, each ≥ 10 s [snippet]
  https://support.google.com/youtube/answer/9884579
- **Pattern interrupts / pace of change**: no study gives a number for how often the picture should change
  [searched; weak]. Motion grabs attention strongly, so constant decorative motion competes with the point (de Koning
  line of work) [snippet] https://link.springer.com/article/10.1007/s10648-009-9098-7 . Craft rule we adopt: a
  meaningful change on every sentence, a new setting or a camera move every 20–60 s, a big "reset" (chapter card,
  pause card, character beat) every 3–6 min.
- **Relevance cues**: an exam stamp is the strongest "why watch this" for our audience [craft; the script already
  names exam sittings]. Make it a recurring visual object, not a sentence.

---

## 5. Forex-specific visual ideas (from first principles; facts stay in the fact sheet)

- **Exchange rate / currency strength**: a price tag on a single US$ note, the ₹ figure rolling like an odometer
  (85.20 → 85.65); the ₹ coin shrinks a little as the number grows ("more rupees per dollar = each rupee worth less").
  Better than two tags side by side.
- **Importer vs exporter**: the same rolling number, two faces: importer's face falls, exporter's rises, on the same
  tick.
- **Value dates T / T+1 / T+2**: one big week calendar (Mon–Fri), a coin travels along it: cash lands on T, tom hops
  one box, spot hops two; holidays are a blocked box the coin jumps over; Saturday/Sunday boxes greyed and narrow.
  One calendar, the coin moves; no rows of four small tiles.
- **Forward**: from the spot box an arrow stretches a month; the coin waits there.
- **Balance of payments**: a two-pocket wallet for the country (current / capital); rupees out = coins leave, a
  passbook "CA" in red when spend > earn.
- **Supply and demand see-saw**: the existing see-saw, but the weights are piles of dollar demand (importers,
  students, oil) and dollar supply (exporters, remittances, FPI); a pile grows, the beam tips, the needle on a dial
  reads "₹ weaker"; the pivot labelled "price".
- **Interest rate parity**: two jars of the same ₹85, one grows 7 %, one 4 %; the forward-rate tag on the far side
  "eats" the extra growth (≈ 87.45): a round trip drawn as a loop arrow back to the start, ending level.
- **PPP**: two shopping baskets, India's price tag grows faster, the exchange-rate tag follows it.
- **Regime road 1947 → 1994**: one road the camera travels along (pan left to right), one post at a time large in the
  middle: par value / Bretton Woods (a peg nailed to a post), 1971 sterling, 1975 basket, Jul 1991 two-step drop
  (a staircase down twice), Mar 1992 LERMS (the road splits 40 / 60 into two lanes), Mar 1993 the lanes merge, Aug 1994
  current-account gate opens. Past posts stay small and dim behind.
- **OTC market, follows the sun**: a globe / world strip where centres light up east to west as a sun passes; no
  building (the crossed-out building is good); deals as lines between dealers' phones.
- **Interbank vs merchant**: two floors: upper floor dealers trade among themselves, a pipe brings the rate down to
  the branch counter where a "+ margin" valve adds a little.
- **Bank's forex counter**: a counter with a rate board whose digits flip (split-flap) when the market moves; the
  customer and the officer as recurring characters.
- **Three pockets of forex (FEMA s. 2(n))**: the coat, large, each pocket filling with a falling object on its word.

---

## 6. Concrete techniques for our 2D code (Remotion / SVG), with the A00c scene each improves

1. **Camera component** (`<Cam x y zoom from to>`: one `transform: translate() scale()` on the scene group,
   `interpolate` with an ease-in-out over 18–30 frames). Push into the pocket / calendar box / road post being spoken,
   pull back at the recap. *A00c: three-pocket coat (N022–N028), value-date calendar (ch. 3), regime road (ch. 5).*
2. **Transform one object instead of adding cards**: keep the same SVG node and interpolate its attributes (size,
   fill, position); the "two tags ₹80 → ₹85" becomes one tag whose number rolls. *A00c: price tag (N033–N033a), receipt (N101–N102).*
3. **Odometer / split-flap numbers**: each digit a column that slides with `translateY` by frame; 8–12 frames per
   change. *A00c: counter rate board, receipt 85.20 → 85.65, the see-saw dial.*
4. **Pen tip / hand on every new stroke**: the kit pen follows the `strokeDashoffset` end point (`getPointAtLength`
   precomputed, or a simple path sampler). *All drawn scenes; the coat drawing live (N022).*
5. **Object-anchored labels**: labels as children of the picture group, placed with a leader line, 56 px; no top-band
   twin. *Motive tags under players (ch. 2), see-saw pans (ch. 4).*
6. **Spotlight / dim-the-rest**: a full-frame SVG mask with a soft circle over the active part; the rest at 35 %
   opacity. Signalling d = 0.71. *Player tags and motives (N049–N055), three factor groups (ch. 4).*
7. **Marker swipe**: a gold rectangle that grows left-to-right behind one phrase (6–10 frames) instead of a box drawn
   round mid-sentence text. *Law card "s. 2(m)…" (ch. 1), goal card (N004).*
8. **Big-number moment**: the one figure of a scene alone at 140–200 px, centre, for 1–2 s, then it shrinks into its
   place in the picture (`scale` + `translate` to its slot). *Spot = Wed, ₹87.45, 18 %, 40 / 60.*
9. **One coin travelling a calendar**: a coin sprite moves box to box (spring easing) on "one", "two"; struck boxes
   are hopped over with an arc. *Value dates (ch. 3), holiday drills.*
10. **Recurring characters with faces**: flat officer + customer built from circles and rounded rects; 4 expressions
    (neutral, puzzled, pleased, worried) by swapping mouth / eyebrow paths; a blink every 3–5 s (deterministic by
    frame). Brom d ≈ 0.3–0.4. *Opening customer (N008–N015), importer / exporter, mixed practice, the close.*
11. **Reaction beats**: a character's face changes on the payoff word (importer frowns on "weaker"). *Ch. 1 importer /
    exporter, ch. 4 see-saw.*
12. **Concept colour code**: `CC.inr`, `CC.usd`, `CC.time` in the file (not red / green / gold), used on every ₹ and
    $ object all course long. *Every scene with both currencies.*
13. **Chapter question card → payoff card**: the chapter opens with its question large (96 px), the question shrinks
    to a corner "open loop" tag; at the chapter end it returns and the answer stamps in with a short scale-bounce
    (1.0 → 1.08 → 1.0 over 10 frames). *Each of the 5 chapters; the receipt "Who changed it? RBI?".*
14. **Pause moment**: on `H:` the scene dims to 40 %, the question 80–96 px centre, the countdown ring; the answer
    appears *in the picture* (not as a new card) when the voice says it. *All ~40 pauses.*
15. **Progress strip**: five small chapter dots top-right, the current one filled; in the strip the chapter name
    56 px, not 34 / 26 px. *Whole lesson.*
16. **Exam stamp**: a rubber-stamp shape "asked · Jun 2023" (64 px) that thumps in (scale 1.3 → 1, 6 frames) on the
    testable fact. *Warm-up chips (N005), factors, value dates, spot as base quote.*
17. **Road as a camera journey**: the road wider than the frame; the camera pans to each post; only the current post
    is large, past posts small behind. Replaces the row of small regime boxes. *Ch. 5 regimes N124–N142.*
18. **Split-floor diagram**: interbank floor above, branch counter below, a pipe with a "+ margin" valve that turns.
    *Interbank vs merchant (N062–N063).*
19. **Sun-sweep world strip**: a sun sprite crossing a long strip; each centre's light turns on as it passes;
    India's light labelled "9 to 5". *OTC market, follows the sun (ch. 2).*
20. **Two jars for parity**: two jars fill at different rates (7 % vs 4 %), the forward tag slides to cancel the
    difference, then a loop arrow returns to the start. *Interest rate parity N112a–f.*
21. **Staircase drop**: July 1991 as two steps down on a small chart line, "≈ 18 %" written once at 72 px. *N133.*
22. **Lane split / merge**: 1992 LERMS road splits into lanes 40 / 60; 1993 lanes merge with a satisfying snap.
    *N136–N137.*
23. **Mind map as zoomed close-ups**: show the whole map only as a shape (branch titles 64 px, no leaves), then zoom
    the camera into one branch to show its 2–3 leaves at 56 px. *Map moments and the close (N149–N160).*
24. **Sound on the payoff** [craft]: a soft "tick" / "stamp" sound on answers and stamps (the music bed already
    exists; licensed SFX from the shared library). *Pause answers, exam stamps.*
25. **Phone-scale gate**: render each still at 960×540 and add to the checks: smallest font ≥ 48 px, Caveat ≥ 80 px,
    ≤ 12 words outside captions per frame, no handwriting over 4 words. *All lessons.*

---

## 7. What we do wrong now (against SKILL.md and the r9 fix list)

1. **The floor is too low.** SKILL "no text under 40 px", labels 44, card body 52–64: 40 px Inter Tight is below the
   breakdown size for a 50-year-old on a phone (≈ 42 px). Adopt 48 / 56 / 64–72 / 96–140.
2. **Captions are 42 px** (`kit/flow.tsx` Captions): the most-read text on screen is at the edge of breakdown; BBC
   would put it near 70 px. Raise to 56 px in a lesson-local caption component (kit unchanged for old videos).
3. **Handwriting rule ignores Caveat's small x-height.** "FT.hand … 56 px or more" = about 37 px of Inter to the eye.
   Caveat ≥ 80 px, ≤ 4 words. The notes layer renders Caveat at `size × 1.15`, so `size` must be ≥ 70.
4. **Rule 8 contradicts the floor**: the opening card asks for "one 30 px line" (rule version). Make it 48 px.
5. **Chapter strip 34 px with a 26 px "CHAPTER n"** (kit `ChapterStrip`), A00c r7 has ~120 text sizes from 26 to 38 px
   (r9 fix list): all under the floor.
6. **Too much text, three verbal streams.** SKILL allows ~15 words + 8 per card + "one short note per sentence that
   the picture does not already say" + captions. With captions on, that is often 25–35 words on screen. Mayer
   redundancy (d = 0.10 for no text) and Khan ("keep text to a minimum"): notes only for terms / numbers / traps.
7. **Words far from what they name.** Notes live in a top band (y ≈ 92) while the picture is mid-frame: spatial
   contiguity d = 0.82 says put the label on the picture.
8. **New cards instead of a transformed object.** Rows of 3–4 small boxes (value dates, regimes, timeline, factor
   groups; r9 fix list) and "two tags ₹80 → ₹85" are the slide-deck look the viewer called generic.
9. **No camera.** Scenes are fixed full-frame pages; nothing ever zooms to the detail, so details stay small. A slow
   push-in is not a cut and keeps the crossfade-only rule.
10. **Few settings, long stretches.** 22 scenes in 32 min (one per 87 s on average); within a scene, the change is
    mostly a new card appearing. Aim for a setting change or camera move every 20–60 s.
11. **No faces.** The customer and figures are outlines without expression; nobody reacts. Faces and pleasant colour
    are the cheapest proven fix for "generic" (Brom).
12. **Muted palette.** Scenery "neutral inks and browns" on cream: calm, but low contrast between concepts. Keep the
    paper and ink text; add saturated concept colours for ₹ / $ / time objects.
13. **Payoffs are quiet.** Answers arrive as another card; there is no moment (scale bounce, stamp, sound, face).
14. **The mind map is a text tree** (≤ 3 leaves × 4 words × 5 branches ≈ 60 words at full view): show it as shape +
    zoom per branch.
15. **No phone-scale check in the gate.** r7 passed every check and Gemini's watch, yet failed a real viewer: the gate
    measures overlap and sync, not legibility. Add smallest-font, handwriting-length and words-per-frame checks and a
    half-size still sheet.

Keep (already right): crossfade-only scene changes, pictures that build on the spoken word, the PauseCard countdown
(retrieval), wrong-belief clouds broken on screen (Muller), signal colours with one meaning, exam chips, no references
on screen, story numbers tagged illustrative.
