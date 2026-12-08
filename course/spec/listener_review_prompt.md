# Listener review: the student prompt (owner, 2026-12-08)

**Why this exists.** On 7 Dec 2026 a real fresh listener called the C07 test build "clumsy… one topic has no relation to
the next… terms not explained… examples not clear". Two reviews of the spoken text alone (a fresh Claude chat and a
fresh Gemini chat, this prompt) agreed: clarity 5, flow 4. The earlier AI reviews, which read the script **with** its
cue sheet, had scored it 8, because the screen notes quietly explain what the voice does not. So flow and clarity are
judged on the spoken text only, by a reviewer playing a first-attempt student, never an expert.

**How it runs (every lesson, before lock):**
1. Build the voice text, then the review file: `python3 tools/voice/narration_text.py <ID> --prompt` →
   `.cache/narration/<ID>_narration.txt` (prompt + spoken text; nothing from the cue sheet).
2. **Agent listener pass (Claude does this):** a fresh agent gets ONLY that file. It must not open the script, the
   fact sheet or any other repo file. Its answer is saved as `listener_<ID>_<version>.md` in the lesson folder.
3. **Second model (owner, from the phone):** the same file pasted into a fresh Gemini chat (and, when possible, a fresh
   Claude chat on claude.ai); the owner uploads the answers, saved beside the first as `listener_gemini_<version>.md`.
4. **Gate:** clarity 8+ and flow 8+ in both, and every quoted jump, unexplained term, confusing line and clumsy line
   fixed or answered in the review file. Scores are leads, not truth: fix what they quote, then re-run.
5. **Real listener** where possible (the owner's friend, 2026-12-08): same three questions, any language.

**The prompt** (`[LESSON]` is filled in by the tool):

```text
I am preparing for the CAIIB exam (paper: Bank Financial Management), and I sit it in May/June 2027. This is my first attempt. I am not from treasury; I work in a branch and have never sat in a dealing room. I want to pass in one attempt.

I am thinking of buying a video course. Below is the full narration of one of its lessons ([LESSON]). Please read it AS ME: a fresh candidate hearing this for the first time, in the evening after office, on a phone. You only hear the voice; you cannot rewind easily. Do not act as a teacher or an expert reviewer. React as the student.

Tell me honestly:

1. After listening once, what do I actually remember? Write it in your own words, as a student would, without looking back. Then say what is fuzzy.

2. Does it feel like one connected class, or like separate points stuck together? Point to every place where the lesson jumps to a new topic and I would think "wait, why are we talking about this now?" Quote the line where the jump happens.

3. Where would I get lost or confused? Quote the line and say what confused me (a word not explained, too fast, too many numbers, no reason given, a number that does not match, a count that does not match, etc.).

4. Where does it feel clumsy, robotic, choppy or repetitive when heard aloud? Quote the lines.

5. The lesson asks me questions and pauses for me to answer. Do these help me, or do they break the flow? Which ones are worth keeping, and which should go?

6. For each place you found in 2 to 4, suggest how the teacher could say it better: one or two sentences, in simple Indian English, which connect it to what came before.

7. Scores out of 10: clarity, flow between topics, how well it prepares me for exam questions, how likely I am to keep watching. Would I pay for a course of lessons like this? Why or why not?

Be blunt. Praise only what truly works. Do not rewrite the whole lesson.
```
