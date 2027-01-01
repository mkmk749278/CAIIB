#!/usr/bin/env python3
"""Upload a finished lesson to YouTube and schedule it to go public in the next safe slot (PLAYBOOK §7b).

  publish.py <ID> [--dry]          master from Drive BFM/<ID>/renders/master_1080p60.mp4 → upload private with publishAt,
                                   thumbnail, module playlist; recorded in tools/youtube/schedule.json (commit it)
  publish.py replace <ID> [--dry]  a corrected master for a video that is NOT public yet: upload it in the same slot (the next
                                   free one if under LEAD hours away), then unschedule the old copy, which stays private
  publish.py adopt <ID> <videoId>  schedule an already-uploaded private video (S00) in the next slot
  publish.py comments              post the saved first comment on every video that has gone public (owner pins it)
  publish.py status                the schedule

Owner, 2026-12-20: "upload when the lesson is done … schedule them to go public with safe limits". Safe limits here:
one video per slot, up to six slots a day (SLOTS, IST; owner: "max 6 per day; if Gemini produces less then less"), the slot at least LEAD hours after the upload, and at most
MAX_UPLOADS_PER_DAY API uploads per quota day (10,000 units, an upload costs 1,600; the day resets 1:30 PM IST).
Texts: course/bfm/youtube/<ID>.json. Needs YT_OAUTH_TOKEN (and the Drive token for the master).
"""
import datetime as dt, time, glob, html, json, os, re, subprocess, sys, tempfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
sys.path.insert(0, os.path.dirname(__file__))
import yt  # noqa: E402

SCHED = os.path.join(ROOT, 'tools/youtube/schedule.json')
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
PT_RESET = dt.time(13, 30)  # quota day starts 1:30 PM IST (midnight Pacific, standard time)
SLOTS = ['07:00', '10:00', '13:00', '16:00', '19:00', '21:30']  # owner 2026-12-20: max 6 a day
LEAD = 1
# videos.update replaces the whole status: without these it switched embedding and public stats off (2026-12-20)
OPEN = {'embeddable': True, 'publicStatsViewable': True, 'license': 'youtube'}
MAX_UPLOADS_PER_DAY = 5  # 5 x (1,600 upload + 50 thumbnail + 50 playlist) = 8,500 of 10,000; a 6th would pass the quota
PLAYLISTS = {'A': 'CAIIB BFM · Module A · International Banking', 'B': 'CAIIB BFM · Module B · Risk Management',
             'C': 'CAIIB BFM · Module C · Treasury Management', 'D': 'CAIIB BFM · Module D · Balance Sheet Management',
             'S': 'CAIIB BFM · Start here'}


def load():
    return json.load(open(SCHED)) if os.path.exists(SCHED) else {'slots_ist': SLOTS, 'playlists': {}, 'videos': {}}


def save(s):
    json.dump(s, open(SCHED, 'w'), indent=1, ensure_ascii=False)
    open(SCHED, 'a').write('\n')


def now():
    return dt.datetime.now(IST)


def next_slot(s):
    after = now() + dt.timedelta(hours=LEAD)
    if os.environ.get('NOT_BEFORE'):  # NOT_BEFORE=2027-01-02: the owner named the first public day
        after = max(after, dt.datetime.fromisoformat(os.environ['NOT_BEFORE']).replace(tzinfo=IST))
    taken = [dt.datetime.fromisoformat(v['publishAt'].replace('Z', '+00:00')) for v in s['videos'].values()
             if v.get('publishAt')]
    if taken:
        after = max(after, max(taken) + dt.timedelta(minutes=1))
    d = after.date()
    while True:
        for hm in s.get('slots_ist', SLOTS):
            h, m = map(int, hm.split(':'))
            t = dt.datetime(d.year, d.month, d.day, h, m, tzinfo=IST)
            if t >= after:
                return t
        d += dt.timedelta(days=1)


def quota_day(t):
    return (t - dt.timedelta(hours=13, minutes=30)).date().isoformat()


def uploads_today(s):
    q = quota_day(now())
    every = [v for v in s['videos'].values()] + s.get('replaced', [])
    return sum(1 for v in every if v.get('uploadedAt') and quota_day(
        dt.datetime.fromisoformat(v['uploadedAt'])) == q)


def utc(t):
    return t.astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')


def script_of(ID):
    for p in glob.glob(os.path.join(ROOT, 'course/bfm/*/*/script_class.md')):
        if open(p).readline().startswith(f'# {ID} '):
            return p
    sys.exit(f'no script_class.md for {ID}')


def chapters(ID, spec):
    d = os.path.join(ROOT, f'video/stage/{ID}/data')
    f = next((os.path.join(d, n) for n in (f'{ID.lower()}_words.json', f'{ID}_words.json')
              if os.path.exists(os.path.join(d, n))), None)  # Gemini's bundles use either case (A12, 2026-12-21)
    if not f:
        sys.exit(f'{ID}: no words.json in {d}')
    w = json.load(open(f))
    start = {l['line_id']: l['start'] for l in w['lines']}
    first, head = {}, None
    for line in open(script_of(ID)):
        if line.startswith('## '):
            head = line[3:].strip()
            continue
        m = re.match(r'^(N\w+) · ', line)
        if head and m and head not in first and m.group(1) in start:
            first[head] = start[m.group(1)]
    out = []
    for prefix, label in spec:
        hs = [h for h in first if h.startswith(prefix)]
        if len(hs) != 1:
            sys.exit(f'{ID}: chapter heading "{prefix}" matches {hs}')
        out.append((0 if not out else first[hs[0]], label))
    for (a, _), (b, l) in zip(out, out[1:]):
        if b - a < 10:
            sys.exit(f'{ID}: chapter "{l}" under 10 s after the one before')
    fmt = (lambda t: f'{int(t // 3600)}:{int(t % 3600 // 60):02d}:{int(t % 60):02d}') if w['duration'] >= 3600 else \
          (lambda t: f'{int(t // 60):02d}:{int(t % 60):02d}')
    return '\n'.join(f'{fmt(t)} {l}' for t, l in out)


def texts(ID):
    m = json.load(open(os.path.join(ROOT, f'course/bfm/youtube/{ID}.json')))
    desc = m['intro'].rstrip() + '\n\nChapters\n' + chapters(ID, m['chapters']) + '\n\n' + m['outro'].strip()
    assert len(m['title']) <= 100, f"title {len(m['title'])} > 100"
    assert len(desc) <= 5000, f'description {len(desc)} > 5000'
    assert '<' not in desc + m['title'] and '>' not in desc + m['title'], 'YouTube refuses < and >'
    assert sum(len(t) + 1 for t in m['tags']) <= 500, 'tags over 500 characters'
    bad = re.compile(r'guarantee|100 ?%|leaked|actual exam|official|ashok|adda|oliveboard|edutap', re.I)
    for k in ('title',):
        assert not bad.search(m[k]), f'{k} has a banned word (PLAYBOOK §7b)'
    return m, desc


def thumb(ID, m, out_jpg):
    t = m['thumb']
    tmp = tempfile.mkdtemp()
    subprocess.run(['bash', os.path.join(ROOT, 'video/stage/_shared/ensure_fonts.sh'), tmp], check=True,
                   stdout=subprocess.DEVNULL)
    subprocess.run(['cp', os.path.join(ROOT, 'video/stage/S00/assets/officeros_mark.png'), tmp], check=True)
    e = html.escape
    big = '<br>'.join(e(x) for x in t['big'].split('\n'))
    longest = max(len(x) for x in t['big'].split('\n'))
    page = open(os.path.join(ROOT, 'video/thumbs/lesson.html')).read()
    for k, v in {'KICK': e(t['kick']), 'BIG': big, 'HAND': e(t.get('hand', '')), 'ART': e(t['art']),
                 'ARTSUB': e(t.get('artsub', '')), 'BIGSIZE': str(118 if longest <= 9 else 96 if longest <= 12 else 80),
                 'ARTSIZE': str(150 if len(t['art']) < 4 or ('%' in t['art'] or 'I' in t['art']) and len(t['art']) == 4 else 124 if len(t['art']) == 4 else 110 if len(t['art']) <= 7 else 80),
                 'PILLS': ''.join(f'<div class="pill{" s" if i == 0 else ""}">{e(p)}</div>'
                                  for i, p in enumerate(t.get('pills', [])))}.items():
        page = page.replace('{{' + k + '}}', v)
    open(os.path.join(tmp, 'thumb.html'), 'w').write(page)
    png = os.path.join(tmp, 'thumb.png')
    js = ("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();"
          "const p=await b.newPage({viewport:{width:1280,height:720}});"
          f"await p.goto('file://{tmp}/thumb.html');await p.waitForTimeout(400);"
          f"await p.screenshot({{path:'{png}'}});await b.close();}})();")
    subprocess.run(['node', '-e', js], check=True, cwd=tmp)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', png, '-q:v', '2', out_jpg], check=True)
    assert os.path.getsize(out_jpg) < 2_000_000
    return out_jpg


def playlist_id(s, key):
    name = PLAYLISTS[key]
    if name not in s['playlists']:
        r = yt.call(yt.API + 'playlists', {'part': 'snippet,status'}, body={
            'snippet': {'title': name, 'description': 'Free CAIIB Bank Financial Management classes in plain English, '
                        'in course order. Rules as at 31 December 2026 for the May/June 2027 exam. Independent, not '
                        'affiliated with IIBF.', 'defaultLanguage': 'en'},
            'status': {'privacyStatus': 'public'}})[1]
        s['playlists'][name] = r['id']
        save(s)
    return s['playlists'][name]


def add_to_playlist(s, ID, vid):
    pid = playlist_id(s, 'S' if ID == 'S00' else ID[0])
    for i in range(5):  # a new playlist answers 409 for a few seconds (seen 2026-12-20)
        try:
            yt.call(yt.API + 'playlistItems', {'part': 'snippet'}, body={
                'snippet': {'playlistId': pid, 'resourceId': {'kind': 'youtube#video', 'videoId': vid}}})
            return
        except SystemExit as e:
            print('playlist retry:', str(e)[:80])
            time.sleep(20)
    print(f'WARNING: {ID} not added to playlist {pid}')


def set_thumb(vid, jpg):
    yt.call('https://www.googleapis.com/upload/youtube/v3/thumbnails/set', {'videoId': vid},
            raw=open(jpg, 'rb').read(), method='POST', headers={'Content-Type': 'image/jpeg'})


def retire(s, old):
    """The replaced copy: no longer scheduled, out of the playlist, kept private (never deleted here)."""
    yt.call(yt.API + 'videos', {'part': 'status'}, method='PUT', body={'id': old['videoId'], 'status': {
        'privacyStatus': 'private', 'selfDeclaredMadeForKids': False, 'containsSyntheticMedia': False, **OPEN}})
    st = yt.call(yt.API + 'videos', {'part': 'status', 'id': old['videoId']})[1]['items'][0]['status']
    if st['privacyStatus'] != 'private' or st.get('publishAt'):
        sys.exit(f"old copy {old['videoId']} is still scheduled: {st}")
    for pid in s['playlists'].values():
        for it in yt.call(yt.API + 'playlistItems', {'part': 'id', 'playlistId': pid, 'videoId': old['videoId']})[1]['items']:
            yt.call(yt.API + 'playlistItems', {'id': it['id']}, method='DELETE')
    print(f"old copy https://youtu.be/{old['videoId']}: unscheduled, private")


def publish(ID, dry=False, replace=False):
    s = load()
    old = s['videos'].get(ID) if replace else None
    if replace:
        if not old:
            sys.exit(f'{ID}: nothing uploaded to replace')
        st = yt.call(yt.API + 'videos', {'part': 'status', 'id': old['videoId']})[1]['items'][0]['status']
        if st['privacyStatus'] != 'private':
            sys.exit(f"{ID} is already {st['privacyStatus']}: not replaced")
    elif ID in s['videos'] and s['videos'][ID].get('videoId') and not dry:
        sys.exit(f"{ID} already uploaded: {s['videos'][ID]}")
    m, desc = texts(ID)
    work = os.path.join(ROOT, '.cache/yt', ID)
    os.makedirs(work, exist_ok=True)
    jpg = thumb(ID, m, os.path.join(work, 'thumb.jpg'))
    slot = next_slot(s)
    if old:
        own = dt.datetime.fromisoformat(old['publishAt'].replace('Z', '+00:00')).astimezone(IST)
        slot = own if own >= now() + dt.timedelta(hours=LEAD) else slot
    print(f"{ID}: {m['title']}\nslot {slot:%d %b %Y %I:%M %p} IST\n---\n{desc}\n---\nthumb {jpg}")
    if dry:
        return
    if uploads_today(s) >= MAX_UPLOADS_PER_DAY:
        sys.exit(f'{MAX_UPLOADS_PER_DAY} uploads already this quota day; run again after 1:30 PM IST')
    mp4 = os.path.join(work, 'master_1080p60.mp4')
    # always ask Drive: a corrected master must win over an old local copy (rclone skips an identical file)
    subprocess.run([os.path.join(ROOT, 'tools/drive/drive.sh'), 'pull', f'BFM/{ID}/renders', work],
                   check=True, env={**os.environ, 'GDRIVE_INCLUDE': 'master_1080p60.mp4'})
    body = {'snippet': {'title': m['title'], 'description': desc, 'tags': m['tags'], 'categoryId': '27',
                        'defaultLanguage': 'en', 'defaultAudioLanguage': 'en'},
            'status': {'privacyStatus': 'private', 'publishAt': utc(slot), 'selfDeclaredMadeForKids': False,
                       'containsSyntheticMedia': False, **OPEN}}
    size = os.path.getsize(mp4)
    f, _ = yt.call('https://www.googleapis.com/upload/youtube/v3/videos',
                   {'uploadType': 'resumable', 'part': 'snippet,status'}, body=body,
                   headers={'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': str(size)})
    with open(mp4, 'rb') as fh:
        _, v = yt.call(f.headers['Location'], raw=fh.read(), method='PUT', headers={'Content-Type': 'video/mp4'})
    vid = v['id']
    s['videos'][ID] = {'videoId': vid, 'title': m['title'], 'publishAt': utc(slot), 'uploadedAt': now().isoformat(),
                       'pinned': m.get('pinned'), 'comment': None}
    if old:
        s.setdefault('replaced', []).append({'id': ID, **old})
    save(s)
    if old:
        retire(s, old)
    set_thumb(vid, jpg)
    add_to_playlist(s, ID, vid)
    print(f'uploaded https://youtu.be/{vid}, public at {slot:%d %b %I:%M %p} IST')


def adopt(ID, vid):
    s = load()
    slot = next_slot(s)
    yt.call(yt.API + 'videos', {'part': 'status'}, method='PUT', body={'id': vid, 'status': {
        'privacyStatus': 'private', 'publishAt': utc(slot), 'selfDeclaredMadeForKids': False,
        'containsSyntheticMedia': False, **OPEN}})
    pinned = None
    if ID == 'S00':
        t = open(os.path.join(ROOT, 'course/bfm/00_start/youtube.md')).read()
        pinned = re.search(r'## Pinned comment[^\n]*\n(.+?)(?:\n\n|\Z)', t, re.S).group(1).replace('\n', ' ').strip()
    s['videos'][ID] = {'videoId': vid, 'publishAt': utc(slot), 'uploadedAt': None, 'pinned': pinned, 'comment': None}
    save(s)
    add_to_playlist(s, ID, vid)
    print(f'{ID} https://youtu.be/{vid} public at {slot:%d %b %I:%M %p} IST')


_ME = None
def me_id():
    global _ME
    _ME = _ME or yt.me()['id']
    return _ME


def comments():
    s = load()
    for ID, v in s['videos'].items():
        if not v.get('pinned') or v.get('comment'):
            continue
        st = yt.call(yt.API + 'videos', {'part': 'status', 'id': v['videoId']})[1]['items'][0]['status']
        if st['privacyStatus'] != 'public':
            continue
        mine = me_id()
        have = yt.call(yt.API + 'commentThreads', {'part': 'snippet', 'videoId': v['videoId'], 'maxResults': 100,
                                                   'textFormat': 'plainText'})[1].get('items', [])
        done = [t for t in have if t['snippet']['topLevelComment']['snippet'].get('authorChannelId', {}).get('value') == mine
                and t['snippet']['topLevelComment']['snippet']['textOriginal'].strip() == v['pinned'].strip()]
        if done:  # posted by an earlier run (the GitHub job does not commit schedule.json)
            v['comment'] = done[0]['id']
            save(s)
            continue
        r = yt.call(yt.API + 'commentThreads', {'part': 'snippet'}, body={'snippet': {
            'videoId': v['videoId'], 'topLevelComment': {'snippet': {'textOriginal': v['pinned']}}}})[1]
        v['comment'] = r['id']
        save(s)
        print(f'{ID}: comment posted on https://youtu.be/{v["videoId"]} (owner pins it)')


def status():
    s = load()
    for ID, v in sorted(s['videos'].items(), key=lambda kv: kv[1].get('publishAt') or ''):
        t = dt.datetime.fromisoformat(v['publishAt'].replace('Z', '+00:00')).astimezone(IST)
        print(f"{ID:5} https://youtu.be/{v['videoId']}  public {t:%a %d %b %I:%M %p} IST  "
              f"comment {'posted' if v.get('comment') else ('waiting' if v.get('pinned') else '-')}")
    print('next free slot:', f'{next_slot(s):%a %d %b %I:%M %p} IST', '| uploads this quota day:', uploads_today(s))


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    if a[0] == 'adopt':
        adopt(a[1], a[2])
    elif a[0] == 'comments':
        comments()
    elif a[0] == 'status':
        status()
    elif a[0] == 'replace':
        publish(a[1], dry='--dry' in a, replace=True)
    else:
        publish(a[0], dry='--dry' in a)
