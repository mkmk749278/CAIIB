# YouTube texts per lesson

One `<ID>.json` per lesson (the syllabus video's texts stay in `course/bfm/00_start/youtube.md`). Written by Claude when
the lesson's 1080p master passes; `tools/youtube/publish.py <ID>` uploads the master, schedules it in the next free slot
and records it in `tools/youtube/schedule.json`. Rules: PLAYBOOK §7b (honest titles, no "guaranteed / leaked / official",
no other creator's names, few tags, varied wording).

Fields: `title` (≤ 100 characters), `intro` (opening lines and bullets), `chapters` (list of [script heading prefix,
label]; times come from the stage timeline, the first must be the warm-up at 00:00), `outro`, `tags`, `playlist`
(module name), `pinned` (optional comment posted once public; the owner pins it), `thumb` (kick, big (use \n), hand,
art, artsub, pills).
