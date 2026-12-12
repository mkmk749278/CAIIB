# Lesson spec (every lesson follows this)

A lesson is a folder `course/<paper>/<module>/<lesson id>/` with these files. Video, voice and the PDF page are
built from them later; the text files are the master.

| File | What it holds | Gate |
|---|---|---|
| `script.md` | the narration with picture directions **and its cue sheet** (a picture beat for every sentence, PLAYBOOK §5e); as many words as clarity needs (no length target, owner 2026-12-08) | read aloud test: every line easy to follow by ear (no word cap, owner 2026-12-12); no reading of rules verbatim except short quotes |
| `numericals.md` | every sum in the lesson: data, steps, **calculator key presses**, answer | `tools/check/*.py` computes each answer two independent ways and they match to 4 decimals |
| `practice.md` | 5–8 of our own questions (MCQ and keyed-in numericals) with answers and one-line reasons | every answer traced to `claims.csv` or `numericals.md` |
| `claims.csv` | every rule or number taught: claim, primary source (title, section, URL), version date, status | no claim without a primary source; version on or before the cut-off the lesson states |
| `map_nodes.md` | the nodes this lesson adds to the module mind map, in order of appearance | node names match the module map |
| `voice.md` | the voice text in parts of about 9,000 characters (never over 10,000), cut between lines, a chapter break preferred (owner, 2026-11-20), built by `tools/video/voice_blocks.py --target 9000 --max 10000` from the locked script, with a phone page of Copy buttons | built only after the script is locked |

## The shape of every lesson (length follows clarity)
0. **Warm-up** (about 1–1.5 minutes; PLAYBOOK §5b): the rule-version card (no AI-voice disclosure, owner 2026-11-21), a greeting
   that no other video uses, connect with the class ("long day?", notifications on silent, calculator nearby), why
   today's topic matters with a true number from the Importance Map, and a promise ("no heavy theory, stay with me").
   Online class: no physical-room cues ("come in", "hands up").
1. **Branch moment** (about 45 seconds): a real kind of situation at a counter or desk, ending in a question with two
   or more possible answers on screen ("some of you think X, others Y"). No "in this video".
2. **The picture** (to about 3:00): the one stable picture for this idea (e.g. the bank's counter). The rule arrives
   as the answer to the opening question.
3. **Build** (to about 9:00): two or three steps, each with its own picture; the mind map grows a node at each step.
4. **Worked numerical(s)**: data on screen, each step written, calculator keys shown, answer boxed.
5. **Trap card(s)**: the classic wrong answer side by side with the right one, and why people fall for it.
6. **Practice**: "Pause now": three questions, then answers with the one-line reason.
7. **Map recap**: the finished map for this lesson, read in 30–45 seconds.
8. **Close**: a small homework ("draw this map tonight") and a goodbye that no other video uses.
- Every lesson states the **rule version** it teaches ("FEDAI Rules as at 31 December 2026", "RBI Master Direction as
  updated to …") in the opening card and on its PDF page.
- Illustrative rates, names and places are labelled "illustrative" on screen; we never present them as real data.

## Standard style (owner, 2026-11-21; model: `course/bfm/A/A1/script_class_sample.md`)
The teaching moves of `research/pedagogy/teaching_method.md`, kept tight:
- **No length target** (owner, 2026-12-08: "don't keep length in mind while writing lessons"; replaces 12–15 and 18–20 min); write for clarity, never cut a reason, bridge or example to save time; split only where topics do not belong together; chapters 3–6 minutes
  plus holds. Over 20 minutes: split into a/b. The time goes to plain explanations and the confusion points, not padding.
- **One question to the learner per idea** (asked, a hold of at least 3 s, then the answer), not one per sentence.
- The common wrong belief is said aloud, in this lesson's own words, and broken in the next line.
- **One pause check per chapter** (2–3 quick questions, easy first, one twist) and a one-line takeaway, both worded fresh (below).
- Each chapter (after the first) opens with one recall question from an earlier chapter, folded into the story.
- At most **one light line per chapter**; "write this down" at most once per lesson; voice tags sparing.
- Plain words: one new term at a time, said with its meaning (see "Plain words for a non-banker").
- **No fixed lengths anywhere (owner, 2026-12-12: "don't spoil video and narration with fixed lengths; we need to get clarity as much as possible")**: no lesson length, no chapter length, no word cap per line. Split a sentence only where it is clearer heard aloud; never cut a reason, example or bridge to shorten anything. `plain_check.py`'s long-line list is a hint to re-read the line by ear, not a gate.
- Close: a mixed check, the map filled from memory, a small homework, a question that leads into the next lesson.
- Drills (N) and case walk-throughs (C) keep the moves but spend the time on sums and steps.
The owner judges this style on the first built video; any change is then a revision pass over all scripts.

## Natural, not a template (owner, 2026-12-07: "sameness is the main problem … should not feel boring, generic AI tic … treat what matters differently")
The moves above stay; **their words never repeat from lesson to lesson.** A learner who binge-watches ten lessons
must not be able to predict the next sentence. Measured on 7 Dec 2026 (`tools/voice/sameness.py`): "Pause check for
chapter N" in 73 % of lessons, "If you remember one thing from chapter N" 54 %, "Many of you think" 49 %, "see you
in the next class" 46 %, "Now the map, from memory" 44 %, "Chapter N. First, from chapter N−1" 39 %.
- **Say the move, don't name it.** No signposts like "Pause check for chapter two", "One thing to remember from
  chapter two", "Chapter three. First, from chapter two". Do the move in words that belong to this lesson's story:
  "Before Meera books that deal, two quick ones for you." / "If this lesson leaves you with one line, make it this."
  / "Hold on. What did the exporter have to file in the last chapter?" The chapter card on screen carries the number.
- **The wrong belief in fresh words each time**, and only when learners really hold it: "Half the exam hall ticks
  the first option here." / "It sounds right. It was right, until October." / "Your branch instinct says yes. The
  rule says no." Never the same lead-in in two lessons of a module.
- **Vary the opening shape** across lessons (never the same in consecutive lessons): (a) straight into a branch
  moment, greeting after; (b) one trap question at 0:00; (c) three quick recall shots from earlier lessons; (d) the
  warm greeting and homework answer. The homework answer and the hook still come in the first minute.
- **Vary the close**: the map from memory can be a quick-fire, a "fill the gap", a story retold, or the learner
  explaining it to a new colleague. The goodbye is new every time (greetings.md), and never "see you in the next
  class".
- **Depth follows confusion, not the syllabus line count.** What a bank officer already knows from the branch or
  JAIIB (what an LC is, what a nostro is, simple interest) gets one line or a refresher card, not a lesson segment.
  What actually confuses learners and costs marks (look-alike terms, old vs new figures, which side pays, the
  semi-annual trap, who approves what, a sum's one tricky step) gets spoon-fed: slower, a picture, a worked case,
  the trap shown, then asked back. Every script names its 2–3 "confusion points" in the header and spends most of
  its time there.
- **No AI tics**: no "Let's dive in", "Great question", "Here's the thing", "It's important to note", "In
  conclusion", "Stay with me" more than once a module; no triple adjectives; no paired "not X, but Y" in every
  chapter. Write the way a good senior colleague talks across the desk.
- Gate: `python3 tools/voice/sameness.py` lists every 4-word phrase spoken in a quarter or more of the module's
  lessons; a new or revised script adds none of its own (`--lesson <id>` shows a lesson's list).

## Plain words for a non-banker (owner, 2026-12-07: "I'm not a banker… I don't know that much banking terminology; fix that… which is important for the examination and which is confusing, concentrate more on them… pass in one attempt… simple regular Indian English and cover everything")
Write so that a person who has never worked in a bank can follow. Officers lose nothing by it: a one-clause meaning
costs two seconds.
- **Every short form, the first time it is spoken in a lesson, comes with its full form** in the same line or the next
  ("A-L-C-O, the Asset Liability Committee"). Only everyday ones need none (`tools/voice/plain_terms.json` "known":
  RBI, US, GST…). Gate: `python3 tools/voice/plain_check.py <script>` lists 0.
- **Every technical term gets one plain line the first time**: what it is, in everyday words, often a picture from
  daily life ("a stop-loss is a loss amount fixed in advance; when it is reached the position must be cut, like a fuse
  blowing"; "an open position is currency bought but not yet sold"). Then the exam's exact words once ("In exam words:
  general is systematic, specific is unsystematic"), because the options use them.
- **Simple regular Indian English**: short sentences, one idea each; everyday words (use "pays", "keeps", "sells", not
  "remits", "retains", "disposes"); numbers said the Indian way (lakh, crore).
- **Spend the time where marks and confusion meet.** Each header lists 3–5 confusion points, chosen from the exam
  weight (`importance_map.md` Tier A / B, recalled questions) and what confuses learners (look-alike terms, old vs new
  rules, which side pays, a sum's tricky step). Each gets: the plain picture, the steps one by one, one worked example
  in numbers, the usual wrong answer and why it is wrong, then a second quick example or question. Familiar or thinly
  asked points get one line, and their figures stay on a card.
- **Cover everything**: nothing testable that a card or line taught before may be lost in a rewrite (the review diffs
  the old and new versions).

## Heard, not read (owner, 2026-12-08, after the first real listener: "clumsy… one topic has no relation to the next… terms not explained… examples not clear")
A learner hears the lesson once, on a phone, tired; the cue sheet does not reach the ear. Two voice-only reviews of
C07 c4 (Claude and Gemini, fresh chats, spoken text only) scored clarity 5 and flow 4, while the earlier AI reviews,
which read the script **with** its cue sheet, scored 8. So:
- **One story thread per lesson**, said in the warm-up as a question the lesson answers (C07: "who stops Meera, and at
  what number?"). Chapters follow the order a learner would ask: what can go wrong → what fences it → what gets
  through → what absorbs it. Name a thing before its controls; never the controls first.
- **A bridge at every chapter join and every topic turn**, in one or two lines that say why the next part follows:
  "Those limits fence the desk's own risk. Now the second danger I promised: the other party not paying."
  "Meera's fence is a loss limit. Next door, the forex dealers worry about currency left open overnight." A bare
  "Now X." or "Last, Y." is not a bridge.
- **No word before its meaning.** Every term the lesson uses gets its plain meaning, ideally with a small everyday
  example, the first time it is spoken, including ordinary-looking desk words (position, long, short, capital,
  counterparty, carrying value, below the line) and names (Basel, a method the books mention). A term used in a
  question or a recap must already have been taught in this lesson or be a recall said with its meaning.
- **One number per sentence where it can be.** Sums are said in steps. Tables go on screen and in the PDF ("the rates
  are on your screen and in your notes"), never "write this down" read out as a list.
- **Counts match.** "Three reasons" is followed by "One… Two… Three…"; never "three speeds" with four items.
- **One rule date per lesson, said once, plainly**: "Your exam follows the rules in force on 31 December 2026." What
  is issued but coming goes in one short line after the current rule, never mixed into it. An old rule is called old
  only after the current one has been taught.
- **Checks that make the learner reason**, at most one short set per chapter; no check that repeats a line said
  seconds earlier, and no mixed-check item that tests something the lesson did not teach. At most one "this comes in
  the exam" line per lesson.
- **Exam-cards segment (owner, 2026-12-08)** for a lesson whose syllabus bundles items that do not belong to its story: the
  story carries the main ideas and ends; then a short, labelled "Exam cards" segment ("Card one: …"), one card per fact
  or small group, each standalone, then the close. The rule date can open the cards. Never force an extra into the story
  with a weak bridge: six C07 / C07b versions held at listener clarity 7 / flow 6 because the tail read as "and also…".
- **Listener review before lock** (new layer, 2026-12-08; how-to and prompt: `course/spec/listener_review_prompt.md`):
  the spoken text alone (`tools/voice/narration_text.py <ID> --prompt`) goes to a fresh agent that sees nothing else,
  and to a fresh Gemini chat (owner); both answer as a first-attempt student. Target 8 or more on clarity and flow;
  every jump, unexplained term and clumsy line they quote is fixed or answered. Then, where possible, a real fresh
  listener. Their scores, not the cue-sheet reviews, judge flow.

## Voice and words (full rules: PLAYBOOK §5b)
- One AI teacher voice, an online class: warm-up, check-ins at each chapter break, the teacher says the learners'
  thoughts aloud ("some of you… others…"). Plain, warm Indian English for a bank officer studying after work on a
  phone. Talk to one person.
- Each script header lists its `greeting` and `goodbye`; check the module's other scripts so none repeats.
- **Names (owner, 2026-12-08: "keep a natural mix")**: characters carry India's ordinary mix of names: Hindu, Muslim,
  Christian, Sikh, North and South (South Indian names a little more often, for the audience). Never tie a religion,
  region or gender to a role, a mistake, a fault or a villain: whoever breaks a rule in a story is unnamed or a company.
  Keep a person's role fixed across lessons (South Bank: Meera G-sec dealer, Farhan Mid-Office, Imran forex dealer).
- Money in the deal's currency: trade, LC, export and import lessons in US dollars; rupee lessons in rupees.
- One idea per sentence; a short line, then a longer one; length only as clarity needs (no word cap).
- Explain once, then recap with a picture; never re-explain the same thing from scratch.
- No "Sir" persona, no claims that a human teacher is speaking; the narrator is a synthetic voice (owner, 2026-11-14).
- **Expressive cues (owner, 2026-12-09; PLAYBOOK §5b):** a light stretch, written with a caret (`Okay^,` `But^,`
  `So^,` `Three^ months`), or "Hmm." / "Hold on." / "Wait," only at a turn: a reset after a heavy section, right
  before a trap, a story hook, a question held before its answer, the weight of effort. At most two in any 150 spoken
  words; most chapters need one or none. **The clean zone:** never in a line with a number, a rate, a date, a formula,
  a section or a rule name. Never "Haha". The caret turns into the stretch in the voice text only
  (`say_it_right.py`); the script, board, captions and timeline show the plain word. Vary them (sameness rule above).

## Numbers
- Rates quoted in direct terms, rupees per unit of foreign currency (FEDAI Rule 5.7), 4 decimals unless the
  question says otherwise; rupee amounts to 2 decimals (banks may round per policy, Rule 5.8).
- Every method must work on the IIBF-allowed calculator (+ − × ÷ % √ Tax+ Tax−, 12 digits).
