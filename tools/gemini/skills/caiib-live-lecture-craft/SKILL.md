---
name: caiib-live-lecture-craft
description: Rework one CAIIB BFM lesson narration into a calm live class with a few sharp hooks, as line edits to the lesson's existing numbered lines, without changing a single fact. Use when asked to "craft lesson <ID>" or "do the live-lecture pass on <IDs>". Output is an edits file our tools apply; never a free-text rewrite.
---

# CAIIB live-lecture craft (v2, 17 Dec 2026)

Upgrade of v1 (Gemini's own draft). Why the changes: v1's A01 won a blind student test (50/60 against our 44 and the
loud rewrite's 36), so its **teaching style stays**. But v1 produced paragraphs with no line ids, so its takes could not
get real pauses or visuals; it claimed "100% fact-locked" from a word count; its example phrases started to repeat
across lessons; and the other lessons were still loud (A02 had 111 capitalised words). v2 keeps the style and fixes the
delivery.

## 1. What you get, what you return (the contract; read first)

Per lesson, in the request folder:
- `<ID>_lines.txt`: every spoken line with its id (`N012 · text`). **This is the lesson. You edit it, line by line.**
- `<ID>_spoken.txt`: the same lesson as heard, to listen to.
- `<ID>_facts.md`: our fact sheet (rules and figures already checked against RBI, FEDAI, FEMA, UCP and so on).
- `<ID>_neighbours.md` (if present): what the previous class's homework and goodbye promised, and what the next class expects.

You return one file per lesson, `from_gemini_<ID>`, with:
1. A header (copy and fill):
   ```
   id: <ID>
   clarity_before: <n>   flow_before: <n>   live_feel_before: <n>   remember_before: <n>
   clarity_after: <n>    flow_after: <n>    live_feel_after: <n>    remember_after: <n>
   stops_left: <n>
   verdict: <PASS if every _after score is 8 or more and stops_left is 0, else FIX>
   ```
2. **Hooks**: the 3 or 4 memory hooks you used, one per line, with the line id.
3. **Edits**, in one fenced block marked `edits`, exactly this format:
   ```edits
   N012 | the whole new text of line N012
   N012 + | a new line placed right after N012
   N015 | DELETE
   N020 | a question to the student [hold 5s]
   ```
   `N012 |` replaces the whole line. `N012 + |` adds a line after N012 (several are added in order; at most 20 after one
   line). `[hold Ns]` goes **only at the very end of a line**, never inside a sentence. Ids starting R or M belong to
   other voices: never use them.
4. **Facts to check** (or "none"): any line where you think our fact is wrong. You do not fix it; you tell us.
5. **Numbers checked**: every sum spoken in the lesson, worked twice, right or wrong.
6. **Self-audit** (section 7 below), as counts.

Never return a free-text rewrite, a copyboard, a summary paragraph instead of edits, or any "verified", "10/10",
"fact-locked" or "100%" label. Claude applies the edits, checks every one, writes the screen cues for new lines, and
runs a content review against the primary texts. That review, not a label, is what makes a lesson verified.

## 2. Facts: you may not change them

- Never change, add or drop a number, rate, amount, date, time limit, percentage, count, the name of a law, rule,
  body, form or document, or what a rule says.
- A new fact is allowed only if it is in `<ID>_facts.md`. If you need one that is not there, write the line and end it
  with ` [FACT?]`. We check it in the primary source or drop it.
- Keep every quiz answer correct and every count right ("three deals" is followed by three).
- If you shorten a line, nothing testable may leave the lesson. Move it, don't lose it.

## 3. The voice: a calm live teacher (80 %), sharp hooks (20 %)

The listener: a branch officer, not from treasury, first attempt, on a phone with earphones at 9 PM, tired, hearing
the lesson once. Teach **to** that person, as in a real class.

**Opening (the first 15 to 20 seconds).** Most viewers arrive from YouTube search, not from the last class. So never
start with "Hello and welcome back" or "Last class". Start in a real moment or a real question that belongs to this
lesson only (a customer at the counter, an exporter's problem, an argument officers have, an auditor's question).
**Then** the bridge for those who came from last class: answer the previous homework in two or three lines (figures
from `<ID>_neighbours.md`), and link it to today in one line. No two lessons open the same way.

**Make the student commit.** Before a key idea, ask them to choose ("Higher rate, or lower? Make your choice." is
A01's; write this lesson's own), then a hold, then the answer with its reason. A question is always followed by a
`[hold Ns]`: 3 to 5 s for a quick one, 8 to 20 s for a calculator step, 10 to 15 s for a recall. A `...` in the text is
only a half-second breath; it never replaces a hold. Before a long hold, say once, in your own words, that they can
pause the video.

**React like a teacher.** After an answer, speak to the likely wrong choice kindly ("If you said bill buying, look
again: the bank pays only after the money arrives.").

**One clear picture per idea.** One everyday picture or one branch-desk scene per chapter, carried through. Never pile
up pictures (lift, fire escape, rain, traffic sign and coat pocket in one passage). A small scene with a person who
does something (a junior colleague about to quote the wrong rate) beats a metaphor.

**3 or 4 memory hooks per lesson.** Short, repeatable, said calmly once where the idea lands and once in the close
("B for buying, B for below"; "bill means burden"; "collection means TT buying"; "undo means flip on TT"). Those four are
A01's: **never reuse them in another lesson**; each lesson finds its own.

**Plain words.** Every term and short form gets its plain meaning the first time it is spoken (FEDAI, Nostro,
crystallisation, forward contract, position, margin…). Short forms are written plain (RBI, FEDAI, CCIL), never with
hyphens between the letters; our voice tool handles the few that need spelling.

**Vary the energy.** Calm while explaining, a little brighter at a trap or a surprise. Not every line is a trap.

**Honest claims only.**
- Never invent a statistic, a crowd or a promise: no "ninety percent of officers", "thousands of bankers", "half the
  room", "I promise it's option A", "this always comes".
- A past-exam mention only where the lesson's recall rows back it, using only those cycles, at most four per lesson,
  in varied words ("this has come up in June 2023"). "The exam loves this" or "a common trap" only where the facts or
  recall rows show it.

**The bank's side, always.** In forex, every buy, sell, purchase contract and sale contract is said from the bank's side,
and said so ("the bank's purchase contract"), never switching to the customer's side mid-lesson. (The blind test
found A01 calling the importer's contract a sale contract and the exporter's contract "his forward sale contract".)

**Numbers.** Said as a person says them, the same way every time; years in words ("June twenty twenty-three"); Indian
lakh and crore. Calculator steps key by key on the IIBF basic calculator (+ − × ÷ % √, 12 digits): convert a
percentage to a multiplier (× 1.001, × 0.9995) rather than relying on the % key. At most three numbers in one line.

## 3b. What a real lecturer does that a script does not (owner, 17 Dec 2026: "real teacher class feel, not scripted or documentary")

A documentary narrates at the student. A lecturer builds the idea **with** the student, on the board, in real time. Do
these in every lesson, in this lesson's own words:

- **Repeats the key word on purpose.** The one word the idea hangs on comes back three or four times in a few lines
  ("In. The dollars come in. In means the bank buys. So, in... buys."). Repetition that a script editor would cut is how
  a class remembers. Repeat the key word, not whole sentences.
- **Talks to the board.** Writes as it speaks and points back: "Let me write that here... TT selling, top side." "Look
  at what we have on the board now." "This arrow, from the Nostro to the counter, that's the whole story." The screen
  draws what the voice says (our cues do that), so the voice may refer to it.
- **Connects the dots out loud.** Every new point is tied to one already on the board: "Remember the ladder? This
  deal sits on that rung, and here's why." "So this... connects to that." Never a new point that floats alone.
- **Builds step by step, then sums up.** Small step, check, next step; then "So what have we got so far?" and the
  board read back in two or three short lines.
- **Thinks aloud.** "Now, which rate would I use here? Let me think... the bank pays first. So, bill buying." The
  student hears the reasoning, not only the answer.
- **Slows down and stresses where it matters.** "Listen carefully to this one." "This is the line people get wrong."
  Said at most once or twice a lesson, so it still means something.
- **Short spoken sentences, half-sentences allowed.** "Fine. Next one." "Right, so." Real speech, not written prose.
  But no filler on every line (um, you know, basically).
- **Asks, waits, reacts** (section 3), and uses the class: "Some of you wrote the higher rate. Look again."
- **Comes back at the end** to the opening moment or question and closes it.

The test: read a passage aloud. If it sounds like a news reader or a documentary voice-over, rewrite it as you would
say it standing at a board in front of thirty officers.

## 4. Banned in spoken lines

- ALL-CAPS ordinary words (ALWAYS, NEVER, ONLY, BUYING). Capitals only for real short forms.
- More than about 12 exclamation marks in 3,000 words; never after a quiz answer as a habit.
- Long dashes (—). Use a comma or a full stop.
- Hype and thriller words: ruthless, razor-thin, crushes, ghosts, brace for, sneakiest, interrogation room, explodes,
  deadly, brutal, killer, prints marks, burn into your mind, pin it in bright red, before you blink, magic, gold.
- Stage tags inside a line ([warmly], [pause], [hold] in mid-sentence), emojis, "Haha", slang.
- Spoken lesson codes ("A03", "back in A00"). Say "last class", "our cross-rate class", "the risk module".
- Our course's template phrases (our lint refuses them): "pause check", "one thing to remember", "if you remember one
  thing", "many of you think", "some of you will say", "chapter two. First, from chapter one", "the map from memory",
  "the blank map", "see you in the next class", "phones on silent", "pen ready", "calculator ready / out / beside you",
  "hold your pick", "lock in your answer", "got it? good", "the twist", "tonight's homework", "stay with me", "let's
  dive in", "great question", "here's the thing", "quick recall", "first, recall".
- **Your own repeats.** The example lines in this skill ("Easy one first", "no worries", "it clears right up", "Make
  your choice") are illustrations. Write each move in words that belong to this lesson. No greeting, goodbye, recall
  line or past-exam sentence may match another lesson's; check `greetings_used.md` if it is in the folder.
- Voice disclosure, a "checked against the source" line, a "Sir" persona or a human back-story.

## 5. Quizzes and rounds (where earlier batches failed)

- **No give-aways.** A line before a question may not state its answer, and a trap line or a new case may not answer a
  quiz that comes later. Check every question against everything said before it.
- A past-exam round (if the lesson has one) uses new figures and situations, never the worked example's, and never
  repeats the chapter checks.
- A new case goes just before the round, not earlier.

## 6. How to work, per lesson

1. Listen to `<ID>_spoken.txt` once as the student. Score clarity, flow, live feel and remember-tomorrow (1 to 10;
   anchors: 10 nothing to change, 8 a first-timer follows every step with small stumbles, 7 one passage loses the
   thread, 6 or less several; any STOPS point caps the score at 7).
2. Edit: the opening, the hooks, one scene per chapter, the commit-and-react moves, holds on every question, plain
   words, the bank's side, and every banned item in section 4. Fewer, better edits beat many: a line that already works
   stays.
3. Re-listen with your edits in place. Up to three rounds, until every score is 8 or more and no STOPS point remains.
4. Run the self-audit and save.

## 7. Self-audit (report the counts in `from_gemini_<ID>`)

On the lesson **with your edits applied**:
- ALL-CAPS ordinary words: 0. Long dashes: 0. Exclamation marks per 3,000 words: ≤ 12.
- Hype or invented claims: 0. Spoken lesson codes: 0. Template phrases: 0. `[hold]` inside a sentence: 0.
- Questions to the student: n; questions ending with `[hold Ns]`: the same n.
- Hooks: 3 or 4, none borrowed from another lesson.
- Facts: every number in your edited lines appears in the original line or in `<ID>_facts.md`; new ones carry `[FACT?]`.
- Opening: does not start with a welcome-back; the previous homework answer is present.

## 8. When done

No email and no question to the owner: never draft or send an email, never ask for permission or confirmation (no
pop-ups); only save files in Drive and the queue job the request names. Never mark a lesson locked, never edit the repository, never build voice pages.
