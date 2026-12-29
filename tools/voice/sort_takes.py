#!/usr/bin/env python3
"""sort_takes.py bfm [--dry]: put every new recording into its own class folder, whatever folder or name it was uploaded with (28 Dec 2026, owner: "most blocks are in the C01 voice folder").
Looks at each file in Drive <SUBJECT>/*/voice, and in the folders Priyanka and Kishore beside the subjects, that is not called part_N.*, hears which class and part it is (take_id.py) and copies it to <SUBJECT>/<class>/voice/part_N.mp3.
An upload whose take is safely filed moves out of the person's folder to <SUBJECT>/<class>/voice/_uploads (owner, 29 Dec 2026: "maintain clean Priyanka folder"); nothing is ever deleted. What stays in Priyanka or Kishore is new, or must be read again. A take with old or cut words is not filed, only reported. A new take in the class's own folder, or in a person's upload folder, replaces the earlier copy (kept in voice/_earlier for the upload folders); a second take from another
class's folder is only reported (28 Dec: B04b's b2 was B04's part 2 read again).
A take in Priyanka or Kishore may belong to ANY subject (owner, 29 Dec 2026: "dump all subjects audios to same Priyanka folder"): it goes to BFM/, ABM/, ABFM/, BRBL/, PPB/, RBWM/, IEIFS/ or AFM/ <class>/voice; those are noted as "ABM:A01 part 1".
What was already looked at is kept in Drive <SUBJECT>/_shared/takes_seen.json, so each file is heard once. Run tools/voice/studio/build.py first."""
import datetime, json, subprocess, sys, pathlib, tempfile, time
S = sys.argv[1]; dry = '--dry' in sys.argv; T = S.upper(); D = 'tools/drive/drive.sh'
def rc(*a, **k): return subprocess.run([D, 'rclone', *a], capture_output=True, text=True, **k)
r = rc('lsjson', '-R', '--files-only', '--drive-skip-gdocs', f'gd:{T}', '--include', '/*/voice/*'); r.check_returncode()
files = json.loads(r.stdout)
for who in ('Priyanka', 'Kishore'):  # a person's own upload folder beside the subjects (28 Dec 2026)
    q = rc('lsjson', '--files-only', '--drive-skip-gdocs', f'gd:{who}')
    files += [{**x, 'Path': f"{who}/{x['Name']}"} for x in json.loads(q.stdout or '[]')] if q.returncode == 0 else []
seen = json.loads(rc('cat', f'gd:{T}/_shared/takes_seen.json').stdout or '{}')
new = sorted((x for x in files if not x['Name'].startswith('part_') and x['ID'] not in seen and x['ModTime'] >= '2026-12-28' and x['Size'] > 0
              and time.time() - datetime.datetime.fromisoformat(x['ModTime'].replace('Z', '+00:00')).timestamp() > 90), key=lambda x: x['ModTime'])  # younger than 90 s = maybe still uploading
def at(c): return '/'.join(c.split(':')) if ':' in c else f'{T}/{c}'  # Drive folder of a class; JAIIB's papers stand on top because Drive holds four folders called JAIIB
def tidy():
    from concurrent.futures import ThreadPoolExecutor
    def one(x):
        who = x['Path'].split('/')[0]
        if who not in ('Priyanka', 'Kishore') or x['ID'] not in seen: return
        c, n = seen[x['ID']][0].replace('OLD ', '').replace('SECOND ', '').split(' part ')
        if not rc('lsf', f'gd:{at(c)}/voice/part_{n}.mp3').stdout.strip(): return  # an old text not read again yet stays in sight
        to = f"{at(c)}/voice/_uploads/part_{n}_{seen[x['ID']][1].replace(':', '')}_{x['Name']}"
        print(f"tidy: {x['Path']}  ->  {to}", flush=True)
        if not dry and rc('moveto', f"gd:{x['Path']}", f'gd:{to}').returncode: print(f"   not moved, next run again: {x['Path']}")
    by = {}  # one class at a time each: two moves at once make two folders of one name in Drive
    for x in files: by.setdefault(seen.get(x['ID'], ['?'])[0].split(' part ')[0].split()[-1], []).append(x)
    with ThreadPoolExecutor(6) as ex: list(ex.map(lambda L: [one(x) for x in L], by.values()))
if not new: tidy(); sys.exit('No new recordings.')
d = pathlib.Path(tempfile.mkdtemp())
def save(): (d / 's.json').write_text(json.dumps(seen, indent=0)); rc('copyto', str(d / 's.json'), f'gd:{T}/_shared/takes_seen.json').check_returncode()
ps = [subprocess.Popen([D, 'rclone', 'backend', 'copyid', 'gd:', x['ID'], str(d / x['ID'])], stdout=subprocess.DEVNULL) for x in new]
[p.wait() for p in ps]
import take_id
for x in new:
    f = d / x['ID']
    try: k, a, z, text = take_id.which('all' if x['Path'].split('/')[0] in ('Priyanka', 'Kishore') else S, str(f))
    except (subprocess.CalledProcessError, ValueError): print(f"{x['Path']}  ->  not readable yet (still uploading?); next run again", flush=True); continue
    c, n = k.split(' part '); ok = min(a, z) >= .5; when = x['ModTime'][:16]
    print(f"{x['Path']}  ->  {k}" + ('' if ok else f'   NOT FILED, old or cut words (start {a:.0%}, end {z:.0%}): {text}'), flush=True)
    if dry: continue
    here = x['Path'].split('/')[0]
    if ok and here != c and rc('lsf', f'gd:{at(c)}/voice/part_{n}.mp3').stdout.strip():
        if here in ('Priyanka', 'Kishore'):  # both people upload here: a later take is a re-recording and replaces the filed one, which is kept in voice/_earlier
            if rc('copyto', f'gd:{at(c)}/voice/part_{n}.mp3', f'gd:{at(c)}/voice/_earlier/part_{n}_until_{when.replace(":", "")}.mp3').returncode: print('   could not keep the earlier take; next run again'); continue
            print(f'   RE-RECORDED {k}: replaces the filed take (kept in voice/_earlier). Enhance and check it again')
        else: print(f'   SECOND TAKE of {k}, found in the folder {here}: the one already filed stays; look which is right'); ok = None
    if ok:
        o = d / f"{c.replace(':', '_')}_part_{n}.mp3"; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), *(['-c:a', 'copy'] if x['Name'].endswith('.mp3') or '.' not in x['Name'] else ['-b:a', '128k']), '-f', 'mp3', str(o)], check=True)
        if rc('copyto', str(o), f'gd:{at(c)}/voice/part_{n}.mp3').returncode: print('   Drive did not take it; next run again'); continue
    seen[x['ID']] = [{True: '', None: 'SECOND ', False: 'OLD '}[ok] + k, when]; save()
tidy()
