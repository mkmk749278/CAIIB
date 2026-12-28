#!/usr/bin/env python3
"""Gemini hears our takes against the voice text (owner, 28 Dec 2026: "Use gemini to check audio that's the easy right").

  python3 tools/voice/voice_listen.py bfm B03 r1 <folder with part_N.wav / .mp3> [--dry]

Makes a small MP3 of every part (Gemini's Drive reader stops at 10 MB), puts them with the voice text into the Drive
request folder _gemini/handoff/VOICE_<SUBJECT>_<ID>/ and saves the request. The pool gives it to a free Gemini.
Judge the answer: a word it reports is only a lead, hear or transcribe the spot before any repair.
"""
import re, subprocess, sys, tempfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
sub, vid, ver, src = sys.argv[1].lower(), sys.argv[2], sys.argv[3], Path(sys.argv[4]); dry = '--dry' in sys.argv  # class numbers repeat between subjects
les = next(p for p in (ROOT / 'course').glob(f'**/{sub}/*/{vid}') if (p / 'voice_class.md').exists())
secs = re.split(r'(?m)^## (?=part_\d)', re.split(r'(?m)^## Line order', (les / 'voice_class.md').read_text(encoding='utf-8'))[0])[1:]
name, box = f'VOICE_{sub.upper()}_{vid}', Path(tempfile.mkdtemp()); parts = []
for i, s in enumerate(secs, 1):
    f = next(p for p in sorted(src.iterdir()) if p.stem == f'part_{i}' and p.suffix in ('.wav', '.mp3'))
    out = box / f'{vid}_part_{i}.mp3'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-ac', '1', '-b:a', '96k', out], check=True)
    assert out.stat().st_size < 9.5e6, out
    (box / f'{vid}_part_{i}_text.md').write_text(s.split('\n', 1)[1].strip() + '\n', encoding='utf-8'); parts.append(i)
req = f"""# Listen to a class recording: {sub.upper()} {vid} ({ver})

Asked: {{now}}. In this folder: {', '.join(f'`{vid}_part_{i}.mp3` with its text `{vid}_part_{i}_text.md`' for i in parts)}.

You are the sound checker. Open each MP3 and **listen to the audio itself**, from the first second to the last, while you
read its text. If you cannot hear an MP3, write only "CANNOT HEAR" and the reason. Never answer from the text alone.

Report, part by part, with the time in the MP3 (m:ss):
1. **Wrong words**: a word said differently from the text, a slurred or broken word, a letter swapped (SD heard as ST).
   Numbers, rates and short forms matter most.
2. **Missing or doubled**: a line or word skipped, or said twice.
3. **Bad sound**: click, hiss, robotic ring, echo, sudden jump in loudness or speed, a cut in the middle of a word.
4. **Wrong reading**: a short form read letter by letter where a word is meant, or the other way; an odd stress that changes the meaning.

One line for each fault: `part 2 | 3:35 | text: "pick lower SD" | heard: "pick lower ST" | sure / not sure`.
A number said in words is no fault. Do not comment on the teaching or the script.

**Proof that you listened.** For each part write word for word what is said in these ten seconds: 1:00, 3:30, and the last ten seconds;
and give the length of the MP3. Then one last line for each part: CLEAN or REPAIR.

Save the answer in this folder as `from_gemini_{ver}`.
"""
rq = box / 'req.md'; rq.write_text(req, encoding='utf-8')
if dry: print(req); sys.exit()
files = sorted(str(p) for p in box.iterdir() if p.name.startswith(vid))
subprocess.run([ROOT / 'tools/drive/drive.sh', 'push', f'_gemini/handoff/{name}', *files], check=True, stdout=subprocess.DEVNULL)
subprocess.run([sys.executable, ROOT / 'tools/gemini/handoff.py', 'task', name, ver, '--file', rq], check=True)
