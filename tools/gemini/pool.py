#!/usr/bin/env python3
"""One work list for all our Geminis (owner, 2026-12-22: "all gemini accounts work together… one takes charge; if another
job comes it goes to another gemini; if gemini 1 reaches its limit it goes to another").

Every project already leaves its requests in Drive as <folder>/to_gemini*.md and gets from_gemini* back, so this reads
Drive only: no project has to change how it asks. It gives each open request to ONE Gemini (never to all: Drive has no
lock, two would do the same job), wakes that one by email, and moves the job on when it does not start or stops midway.

  python3 tools/gemini/pool.py --dry           what it would do now; changes nothing
  python3 tools/gemini/pool.py                 one round
  python3 tools/gemini/pool.py --watch 60 335  a round about every 1.5 min; ends after 60 min with nothing open (exit 9 = time is
                                               up and jobs are still open: the workflow starts the next watcher)
  python3 tools/gemini/pool.py --start         start the dispatcher on GitHub if none is running
  python3 tools/gemini/pool.py --hello 1 2 3   ask these Geminis for the sign-in job; a Gemini gets work only after it answers

Runs in .github/workflows/gemini-pool.yml, one at a time. Memory: Drive CAIIB/_gemini/pool/state.json. Each Gemini's own
list, which it reads after every job and in its hourly backup: CAIIB/_gemini/pool/jobs_G<n>.md. Settings: pool.json."""
import concurrent.futures as cf, datetime as dt, io, json, os, re, smtplib, ssl, subprocess, sys, tempfile, time, urllib.request, zipfile
from email.message import EmailMessage
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import chat_lane

ROOT = Path(__file__).resolve().parents[2]
CFG = json.loads((ROOT / 'tools/gemini/pool.json').read_text())
M = CFG['minutes']
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
POOL = 'CAIIB/_gemini/pool'
QUEUE = 'Studio-Queue'
clock = lambda t: dt.datetime.fromtimestamp(t, IST).strftime('%d %b %I:%M %p')


# ---------- Drive
def rc(*a, check=True):
    r = subprocess.run([str(ROOT / 'tools/drive/drive.sh'), 'rclone', *a], capture_output=True, text=True, cwd=ROOT,
                       env=dict(os.environ, GDRIVE_CAIIB_FOLDER_ID='root'))
    if r.returncode and check: raise RuntimeError(f'rclone {a[0]} {a[-1]}: {r.stderr.strip()[-300:]}')
    return r.stdout


def ls(path, *flags):
    try: out = json.loads(rc('lsjson', '--files-only', '--no-mimetype', *flags, f'gd:{path}') or '[]')
    except RuntimeError as e:
        if 'directory not found' in str(e): return []
        raise  # a Drive fault must end the round: an empty list would look like "every job is gone"
    for f in out: f['t'] = dt.datetime.fromisoformat(f['ModTime'].replace('Z', '+00:00')).timestamp()
    return out


def put(path, text):
    with tempfile.TemporaryDirectory() as d:
        p = Path(d) / 'x'; p.write_text(text, encoding='utf-8'); rc('copyto', str(p), f'gd:{path}')


# ---------- the open requests
def requests_in(files, box=(), done=()):
    """files of one handoff folder tree -> [(folder, request name, asked, id, answer time or 0, answer id, working time or 0)].
    to_gemini_<X>.md is answered by a newer from_gemini_<X>* or a plain newer from_gemini; an _add<N> file renews its request."""
    by, out = {}, []
    for f in files:
        d, _, n = f['Path'].rpartition('/'); by.setdefault(d, []).append((n, f['t'], f['ID']))
    for d, fs in by.items():
        asks = {}
        for n, t, i in fs:
            m = re.fullmatch(r'to_gemini(_(?!add\d+\.md).+?)?(_add\d+)?\.md', n)
            if not m: continue
            old = asks.get(m[1] or '')
            asks[m[1] or ''] = (max(t, old[0]) if old else t, (old[1] if old and m[2] else i), (old[2] if old and m[2] else n))
        name = d.split('/')[0]; stage = name[6:] if name.startswith('STAGE_') else ''
        for x, (t, i, n) in asks.items():
            ans = [(at, ai) for an, at, ai in fs if at > t and (re.match(rf'from_gemini{re.escape(x)}([._]|$)', an, re.I) or re.fullmatch(r'from_gemini(\.\w+)*', an, re.I))]
            if stage: ans += [(b[1], '') for b in box if b[1] > t and re.match(rf'{re.escape(stage)}_r\d+(_READY\.md.*|\.zip)$', b[0])
                              and ('_READY' not in b[0] or b[0].split('_READY')[0] + '.zip' in {q[0] for q in box})]  # READY without its zip is no answer (ABM_C25, 2 Jan 2027)
            if stage in done and stage and (x != '_boards' or not isinstance(done, dict) or done[stage] > t): ans.append((t + 1, ''))  # a request newer than DONE is open again (boards from the start)
            work = max([wt for wn, wt, _ in fs if wn.startswith('working') and wt > t], default=0)
            a = max(ans, default=(0, ''))
            out.append((d, n, t, i, a[0], a[1], work))
    return out


def quick(root, days):
    """The same list as ls(root, '-R', '--include', '/*/*', '--max-age') in two calls. 29 Dec 2026: with 3,264 job folders the
    walk took minutes a round, and 27 new jobs lay unseen."""
    since = dt.datetime.fromtimestamp(time.time() - days * 86400, dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S')
    with cf.ThreadPoolExecutor(2) as ex:
        dirs = ex.submit(rc, 'lsjson', '--dirs-only', '--no-mimetype', f'gd:{root}')
        found = ex.submit(rc, 'backend', 'query', 'gd:', f"modifiedTime > '{since}' and trashed = false and (name contains 'to_gemini' or name contains 'from_gemini' or name contains 'working')")
    name = {d['ID']: d['Path'] for d in json.loads(dirs.result() or '[]')}
    return [dict(Path=f"{name[p]}/{f['name']}", Name=f['name'], ID=f['id'], t=dt.datetime.fromisoformat(f['modifiedTime'].replace('Z', '+00:00')).timestamp())
            for f in json.loads(found.result() or '[]') or [] for p in f.get('parents') or [] if p in name]


def scan(days=2):
    age = ('--max-age', f'{days}d', '--fast-list'); jobs = {}; now = time.time()
    with cf.ThreadPoolExecutor(8) as ex:  # side by side: one after another took a minute
        box = ex.submit(ls, 'CAIIB/_gemini/stage_outbox', '-R', *age)
        done = ex.submit(ls, 'CAIIB/_gemini/stage_reports', '-R', '--include', '*/DONE.md')
        trees = [(p, ex.submit(quick, p['root'], days) if p['repo'] == 'CAIIB' else ex.submit(ls, p['root'], '-R', '--include', p['glob'], *age)) for p in CFG['projects']]
    box = [(f['Path'].rpartition('/')[2], f['t']) for f in box.result()]
    done = {f['Path'].split('/')[0]: f['t'] for f in done.result()}
    for p, tree in trees:
        for d, n, t, i, a, ai, w in requests_in(tree.result(), box, done):
            if t < now - days * 86400: continue
            slug = d.split('/')[0]
            home = next((g for k, g in p.get('home_prefix', {}).items() if slug.startswith(k)), p['home'])
            jobs[f"{p['repo']}|{p['root']}/{d}|{n}"] = dict(repo=p['repo'], folder=f"{p['root']}/{d}", name=n, slug=slug, asked=t, id=i, answered=a,
                                                         answer_id=ai, working=w, home=home, rules=p['rules'], stage=slug.startswith('STAGE_'))
    return jobs


def pickup(st, jobs, box_files):
    """A Gemini whose safety check refuses our folder (shared with several people) saves in a folder of its own Drive that is shared
    with the owner only (pool.json "box"; owner, 26 Dec 2026). Returns [(gemini, file id, name, target folder)] of new answers to
    CAIIB requests; box_files = {gemini: files of its folder, or None while the folder is not shared yet}."""
    out = []; seen = st.setdefault('picked', [])
    for g, files in box_files.items():
        st['geminis'][g]['box'] = files is not None
        for f in files or []:
            for k, j in jobs.items():
                if f['ID'] not in seen and j['repo'] == 'CAIIB' and not j['stage'] and f['t'] > j['asked'] and re.match(rf"from_gemini_{re.escape(j['slug'])}([._]|$)", f['Name']):
                    out.append((g, f['ID'], f['Name'], j['folder'])); seen.append(f['ID'])
    return out


def fetch(box, i, name, folder):
    """One answer from a Gemini's own folder to its request, as text. (26 Dec 2026: a Google Doc copied as it is became a real Word file,
    and every reader of the answers saw only bytes.)"""
    if name.endswith('.docx'):
        for where in ('gd:', 'gd,shared_with_me=true:'):
            text = rc('cat', '--drive-export-formats', 'txt', f'{where}{box}/{name[:-5]}.txt', check=False)
            if text.strip(): return put(f'{folder}/{name[:-5]}', text)
    rc('backend', 'copyid', 'gd:', i, f'gd:{folder}/{name}')


def boxes():
    out = {}
    for g, c in CFG['geminis'].items():
        if not c.get('box'): continue
        fs = None
        for where in ('gd:', 'gd,shared_with_me=true:'):  # in the owner's own Drive (Gemini 1), or shared with the owner by another account (Gemini 2)
            try: fs = json.loads(rc('lsjson', '--files-only', '--no-mimetype', '--max-age', '2d', where + c['box']) or '[]'); break
            except RuntimeError: pass
        if fs is None: out[g] = None; continue  # not there yet
        for f in fs: f['t'] = dt.datetime.fromisoformat(f['ModTime'].replace('Z', '+00:00')).timestamp()
        out[g] = fs
    return out


# ---------- who does what (no Drive, no mail: tested by tools/gemini/test_pool.py)
def cls(slug):
    """BRBL_LISTEN_C29 and JAIIB_PPB_LISTEN_A05_r4a -> the class that is heard; other jobs -> ''."""
    q = re.match(r'(?:QUIZ|SOLVE)_(.+)', slug)  # the questions of a class for the app: another Gemini solves what one wrote
    if q: return 'QUIZ_' + q[1]
    if slug.startswith('NOTESCHECK_'): return slug  # the notes of a class, read by another Gemini than the one that wrote them
    m = re.match(r'.+_LISTEN_[A-Z]+\d*[a-z]?(?=_|$)', slug); return m[0] if m else ''


try: PASSED = json.loads((Path(__file__).resolve().parents[2] / 'research/listeners_passed.json').read_text())
except (OSError, ValueError): PASSED = {}
FRESH = 2 * 3600  # how long a listen waits for a Gemini that never heard the class


def heard_by(k, jobs, st):
    """Geminis that already heard this class (an earlier round) or have its other listen in hand: 'two fresh listeners' means two
    Geminis (25 Dec 2026: 31 ABFM / BRBL classes and three JAIIB ones had been heard twice by the same one)."""
    c = cls(jobs[k]['slug'])
    if c.startswith('NOTESCHECK_'): return set(st.get('heard', {}).get(c, [])) | {st['last'][x] for x, j in jobs.items() if j['slug'] == 'NOTES_' + c[11:] and x in st['last']}
    return set() if not c else set(st.get('heard', {}).get(c, [])) | {h['g'] for x, h in st['held'].items() if x != k and x in jobs and cls(jobs[x]['slug']) == c}


def decide(jobs, st, now):
    """Changes st; returns [(kind, job key, gemini)]: 'give' = wake this Gemini, 'done' = answered, 'stuck' = tell Claude,
    'tell' = the owner's phone shows that this Gemini is silent (often it waits for a tap on "Allow"), 'calm' = take that note away."""
    acts, G, held = [], st['geminis'], st['held']
    for j in jobs.values():  # a sign-in answered before its list existed counts too (2026-12-23: Gemini 4 and 5)
        h = re.fullmatch(r'POOL_HELLO_G(\d)', j['slug'])
        if h and h[1] in G and j['answered'] > j['asked']: G[h[1]]['signed_in'] = True
    for k in list(held):
        j, h = jobs.get(k), held[k]
        if not j: held.pop(k); continue
        if j['answered'] > j['asked']:
            held.pop(k); G[h['g']]['rest'] = 0; G[h['g']]['free_at'] = now  # an answer shows it is awake: no more rest
            G[h['g']]['jobs'] = G[h['g']].get('jobs', 0) + 1; st['last'][k] = h['g']
            if cls(j['slug']): st.setdefault('heard', {}).setdefault(cls(j['slug']), []).append(h['g'])
            G[h['g']]['done_given'] = max(G[h['g']].get('done_given', 0), h['given'])
            acts.append(('done', k, h['g']))
            if G[h['g']].pop('told', None): acts.append(('calm', k, h['g']))
            continue
        if j['asked'] > h['asked']:  # a new round of the same request: same Gemini, clock starts again
            h.pop('told', None); h.update(asked=j['asked'], given=now, tried=[]); acts.append(('give', k, h['g']))
    started = lambda k: jobs[k]['working'] >= held[k]['given'] - 60
    on = lambda g: [k for k in held if held[k]['g'] == g]
    chat = lambda g, j: bool(CFG['geminis'].get(g, {}).get('chat')) and chat_lane.may(CFG, j)  # a job it can also do in an open chat (1 Jan 2027)
    talks = lambda g: now - st.get('chat_last', {}).get(g, 0) < 45 * 60  # its chat is open and working: an answer came from there lately
    before = lambda o, k: (not jobs[o]['stage'], held[o]['given'], o) < (not jobs[k]['stage'], held[k]['given'], k)  # two jobs given in one round: one is first (24 Dec 2026: each waited for the other, for ever)
    for k in sorted(held, key=lambda k: held[k]['given']):
        h, j = held[k], jobs[k]; g = h['g']; late = None
        limit = (M['start_stage'] if j['stage'] else M['start']) * 60  # longer than the hourly look: a wake-up mail does not always arrive (25 Dec 2026)
        if talks(g) and chat(g, j): continue  # one after another, a long job takes 15 minutes: nothing is taken from a chat that works (1 Jan 2027: its page ran empty)
        if j['slug'].startswith('POOL_HELLO_G'): continue  # it waits until the owner has set that Gemini up
        if started(k):
            if now - j['working'] > (M['work_stage'] if j['stage'] else M['work']) * 60: late = 'stopped midway'
        else:
            others = [o for o in on(g) if before(o, k)]
            since = max(h['given'], G[g].get('free_at', 0))
            if not others and now - since > limit: late = 'did not start'
            # it answered a job given later and left this one (2026-12-23: A15 and A21 waited over an hour): pass it on, no rest
            if G[g].get('done_given', 0) > h['given'] and now - h['given'] > limit:
                st['tried'].setdefault(k, []).append(g); held.pop(k); continue
        if late:
            G[g]['rest'] = now + M['rest'] * 60; G[g]['why'] = f"{late}: {j['slug']}"
            st['tried'].setdefault(k, []).append(g); held.pop(k)
    # The owner sees it on the phone long before the job moves on: 9 of 10 jobs are done in 21 minutes (703 jobs, 23-24 Dec 2026). Never at night.
    if 7 <= dt.datetime.fromtimestamp(now, IST).hour < 23:
        for k, h in held.items():
            j = jobs[k]; g = h['g']
            if h.get('told') or j['slug'].startswith('POOL_HELLO_G') or any(before(o, k) for o in on(g)): continue
            if now - max(h['given'], G[g].get('free_at', 0)) > (M['tell_stage'] if j['stage'] else M['tell_work'] if started(k) else M['tell_start']) * 60:
                h['told'] = now; G[g]['told'] = True; acts.append(('tell', k, g))
    ready = lambda g: G[g].get('signed_in') and G[g].get('rest', 0) <= now
    # 26 Dec 2026: Gemini 2 (Drive refused every save) and Gemini 4 (nothing woke it) saved nothing for 10 hours and still held six jobs each, 70 minutes
    # at a time. One that has not answered for `cold` hours holds one job only, as a test, and no stage video; its next answer makes it warm again.
    cold = lambda g: bool(G[g].get('free_at')) and now - G[g]['free_at'] > CFG.get('cold_hours', 4) * 3600
    left_out = lambda g, j: bool(CFG['geminis'].get(g, {}).get('skip')) and bool(re.match(CFG['geminis'][g]['skip'], j['slug']))  # jobs this Gemini gets through GitHub instead (owner, 28 Dec 2026)
    cap = lambda g: 1 if cold(g) else CFG.get('hold', 2)
    # 2 Jan 2027: Gemini 3, silent for seven hours, held one Drive job, so its chat page was empty when the owner wrote "continue": a silent one keeps three chat jobs beside its one test job
    room = lambda g, j: 3 if cold(g) and chat(g, j) else cap(g)
    full = lambda g, j: sum(chat(g, jobs[x]) == chat(g, j) for x in on(g)) >= room(g, j)  # such jobs have six places of their own
    for g in G:
        if cold(g) and any(not cold(x) and G[x].get('signed_in') for x in G):
            mine = sorted((k for k in on(g) if not started(k) and not jobs[k]['slug'].startswith('POOL_HELLO_G')), key=lambda k: (jobs[k]['stage'], held[k]['given'], k))
            for k in [k for k in mine if not chat(g, jobs[k])][1:] + [k for k in mine if chat(g, jobs[k])][3:] + [k for k in mine if jobs[k]['stage'] and not chat(g, jobs[k])]: held.pop(k, None)
    # a job that waits behind another one goes to a Gemini that has become free
    for k in list(held):
        g = held[k]['g']
        if not started(k) and any(before(o, k) for o in on(g)) and any(ready(x) and not on(x) for x in G if x != g and x not in heard_by(k, jobs, st)):
            held.pop(k)
    # a working chat never runs dry: it gets what others hold and have not begun, also a job it had lost before
    for g in G:
        if not talks(g) or not G[g].get('signed_in'): continue
        mine = sum(chat(g, jobs[x]) for x in on(g)); cand = [k for k, j in jobs.items() if chat(g, j) and not j['answered'] > j['asked'] and g not in heard_by(k, jobs, st)
            and (k not in held or held[k]['g'] != g and not started(k) and not talks(held[k]['g']))]
        for k in sorted(cand, key=lambda k: (k in held, jobs[k]['asked']))[:max(0, 4 - mine)]:
            held[k] = dict(g=g, asked=jobs[k]['asked'], given=now); G[g]['last_given'] = now; acts.append(('give', k, g))
    # oldest first, but a project that has no job with any Gemini goes ahead of one that has (2026-12-22: five ABM
    # orders at once kept a film job waiting); checked again after every job given
    todo = [k for k, j in jobs.items() if k not in held and not j['answered'] > j['asked']]
    while todo:
        busy = {x.split('|')[0] for x in held}
        # a class in the making (script, listener, stage video) goes ahead of plans and research (24 Dec 2026: 20 plan jobs)
        # CAIIB and JAIIB classes take turns: the one with fewer jobs in hand goes first (25 Dec 2026: 60 CAIIB listens stood before every JAIIB one)
        track = lambda x: x.split('|')[0] + (':JAIIB' if '/JAIIB_' in x else ''); hand = [track(x) for x in held]
        k = min(todo, key=lambda k: (not re.match(CFG.get('first') or '(?!)', jobs[k]['slug']), k.split('|')[0] in busy, not jobs[k]['stage'], '_COVER_Z' not in jobs[k]['slug'], not re.search(r'_(SCRIPT|LISTEN)_|^STAGE_', jobs[k]['slug']), hand.count(track(k)), jobs[k]['asked'])); todo.remove(k)
        # past-question checks named _COVER_Z go before listens (27 Dec 2026: 14 classes with both listens passed waited behind 199 listens)
        # a stage video goes before listens (25 Dec 2026: AR would have waited behind 200 of them)
        j = jobs[k]; hello = re.fullmatch(r'POOL_HELLO_G(\d)', j['slug'])
        if hello:
            if hello[1] in G: held[k] = dict(g=hello[1], asked=j['asked'], given=now); acts.append(('give', k, hello[1]))
            continue
        tried = st['tried'].get(k, [])
        if len(tried) >= 4:
            if not tried[-1] == 'told': tried.append('told'); acts.append(('stuck', k, ''))
            continue
        same = st['last'].get(k); first = same if j['stage'] and same in G else ''  # only a lesson goes back to its builder
        turn = lambda g: (chat_lane.may(CFG, j) and not chat(g, j), G[g].get('last_given', 0), g != j['home'], g)  # true rotation: whose last job was longest ago (owner, 2026-12-23)
        old = heard_by(k, jobs, st); new_ears = [g for g in G if G[g].get('signed_in') and g not in old]
        if cls(j['slug']) in PASSED:  # 26 Dec 2026: 51 listens waited for Gemini 2 and 4, who were asleep, while three others had nothing to do
            # the class was mended since; one that did not pass it may hear the new words, one that passed it never counts as the second
            if not new_ears or now - j['asked'] > FRESH: old = set(PASSED[cls(j['slug'])])
        elif not new_ears or now - j['asked'] > 8 * 3600: old = set()  # everybody has heard it, or nobody else woke up for 8 hours
        can = [g for g in G if not (G[g].get('box') and (j['stage'] or j['repo'] != 'CAIIB')) and ready(g) and not left_out(g, j) and not full(g, j) and not (j['stage'] and not chat(g, j) and cold(g) and any(not cold(x) and G[x].get('signed_in') for x in G)) and g not in old and not (j['stage'] and any(jobs[x]['stage'] for x in on(g)))]  # as many as a list holds, and one stage video each (25 Dec 2026: AR and B01 both lay with Gemini 4)
        free = [g for g in can if not on(g)]
        fresh = [g for g in free if g not in tried]
        if not fresh and not [g for g in G if ready(g) and g not in tried and g not in old]: fresh = free  # back to one that left it only when nobody else is awake
        if first in fresh: g = first
        elif j['stage'] and same and ready(first) and now - j['asked'] < M['keep_with_same'] * 60: continue  # a lesson stays with its builder
        elif fresh: g = min(fresh, key=turn)
        elif [g for g in can if g not in tried]: g = min([g for g in can if g not in tried], key=lambda g: (g != first, *turn(g)))
        else: continue
        # first time given but someone already saved a working note (a job from before the pool, or by hand): it counts as started
        held[k] = dict(g=g, asked=j['asked'], given=min(now, j['working']) if j['working'] and not tried else now); G[g]['last_given'] = now; acts.append(('give', k, g))
    for k in [k for k in st['tried'] if k not in jobs or jobs[k]['answered'] > jobs[k]['asked']]: st['tried'].pop(k)
    return acts


# ---------- words for Gemini
view = lambda i: f'https://drive.google.com/file/d/{i}/view'


def line(n, k, j, h):
    return (f"{n}. **{j['repo']} · {j['slug']}** · given {clock(h['given'])} IST\n   - Request: {view(j['id'])} (`{j['folder']}/{j['name']}`)\n"
            f"   - Rules of this project: {j['rules']}\n")


def list_text(g, jobs, st, now):
    mine = sorted((k for k in st['held'] if st['held'][k]['g'] == g), key=lambda k: (not (k in jobs and jobs[k]['stage']), st['held'][k]['given']))  # a stage video stands first
    head = f"""# Jobs of Gemini {g} · {clock(now)} IST

Only these jobs are yours. Do them from the top, one at a time.
**When the owner writes "continue", "check", "go on" or "start", or this task wakes you, that is the go-ahead: do every job here now, without asking first.**
1. Before a job: open its folder. If a `from_gemini` answer newer than the request is there, skip it.
   **A job with LISTEN in its name: save no working note, only the finished answer, and make its first line `Listener: Gemini {g} · Model: <the model you run on now, as the app shows it, for example Neon>`.
   Do not guess: if you cannot see it, write `Model: not known`. The owner accepts Neon or stronger only: on a lighter model (Helium, Hydrogen, Flash, Flash-Lite) do no LISTEN job and say so in the chat.**
   **Read the whole narration of that job now, line by line, also when you know the class from an earlier round. A LISTEN answer must quote, word for word, the five
   weakest lines with an OLD / NEW edit for each, also when the scores are high. "No fixes needed" is not a listen: such an answer is not counted and the job comes back.**
   Any other job: first save `working_G{g}.md` there (one line: the IST time and your model), and on a long job again every 45 minutes.
2. Do exactly what the request says and save the answer where it says. Each job belongs to one project: use only that
   project's rules and files, and never name or use another project in it.
3. After saving, open this file again (fresh). If a job is no longer listed here, it was given to another Gemini: leave it.
4. A job listed here is open, also if you could not save it earlier. If Drive or a safety check refuses a save, do not try to get round it: stop saving,
   write the full answer in the chat and say in one line what was refused. The owner decides what to allow.
5. Work in Drive only: no email, no draft, no question to the owner. Stop when nothing is left here. In the chat write one
   line per job: its name, saved or not saved.
6. Save as few files as you can, for each save may wait for the owner's tap on "Allow": no other file than the ones named above. The wake-up file in `Studio-Queue/pending/`
   that some requests ask for is now written by the dispatcher itself within two minutes of your answer: do not save it.

"""
    if st['geminis'].get(g, {}).get('box'):
        head += f"""**Where Gemini {g} saves:** only in the folder `{CFG['geminis'][g]['box']}` at the top of its own My Drive, never in the folder of the request. The file name is `from_gemini_<job name>_<round>`,
for example `from_gemini_BRBL_LISTEN_D01_r3`. That folder is private: nobody but the owner sees it. The owner's own dispatcher takes the answer from there to the request. If a save is refused there too, point 4 above holds.

"""
    return head + ('\n'.join(line(n, k, jobs[k], st['held'][k]) for n, k in enumerate(mine, 1)) or 'Nothing now. Wait for the next email.\n')


def mail(g, j, list_url):
    c = CFG['geminis'][g]; user, pw, to = (os.environ.get(x, '') for x in ('GMAIL_ADDRESS', 'GMAIL_APP_PASSWORD', c['to']))
    if not (user and pw and to): print(f'  no mail secret for Gemini {g}: it finds the job in its hourly backup'); return
    m = EmailMessage(); m['From'], m['To'] = user, to
    m['Subject'] = f"[{c['tag']}] {j['repo']} {j['slug']} · {dt.datetime.now(IST):%d %b %H:%M}"  # always a new thread
    m.set_content(f"A job for Gemini {g}.\nProject: {j['repo']}\nRequest: {view(j['id'])}\nYour job list (read it first): {list_url}\n")
    with smtplib.SMTP_SSL('smtp.gmail.com', 465, context=ssl.create_default_context(), timeout=60) as s:
        s.login(user, pw.replace(' ', '')); s.send_message(m)


def missing(names, text, newest):
    """A long answer comes in parts (…_part2, …_part3). -> the part numbers its first file promises and nobody has saved yet."""
    stem = re.sub(r'(_part\d+)?(\.\w+)*$', '', newest)
    have = {int(m[1] or 1) for x in names if (m := re.fullmatch(rf'{re.escape(stem)}(?:_part(\d+))?(\.\w+)*', x))}
    said = {int(x) for x in re.findall(rf'{re.escape(stem)}_part(\d+)', text)} | {int(x) for x in re.findall(r'[Pp]art 1 of (\d+)', text[:3000])}
    return [i for i in range(1, max(said | have, default=1) + 1) if i not in have]


def parts_left(j):
    names = {f['Name']: f['t'] for f in ls(j['folder']) if f['Name'].startswith('from_gemini')}
    if not names: return []
    new = max(names, key=names.get); stem = re.sub(r'(_part\d+)?(\.\w+)*$', '', new)
    first = next((n for n in names if re.fullmatch(rf'{re.escape(stem)}(\.\w+)*', n)), new)
    with tempfile.TemporaryDirectory() as d:
        rc('copyto', f"gd:{j['folder']}/{first}", f'{d}/a'); raw = (Path(d) / 'a').read_bytes()
    if raw[:2] == b'PK':
        with zipfile.ZipFile(io.BytesIO(raw)) as z: raw = re.sub(rb'<[^>]+>', b'', z.read('word/document.xml').replace(b'</w:p>', b'\n'))
    return missing(names, raw.decode('utf-8', 'ignore'), new)


def wake_claude(j):
    """Gemini should leave the notify_claude job itself; when it did not, leave it here (stage lessons: the bridge tells Claude)."""
    text = rc('cat', f"gd:{j['folder']}/{j['name']}", check=False)
    m = re.search(r'```json\s*(\{"action": "notify_claude".*?\})\s*```', text, re.S)
    if not m: return print(f"  {j['slug']}: the request asks for no wake-up")
    job = json.loads(m[1]); slug = job['slug'] = re.sub(r'[^a-z0-9]+', '-', str(job.get('slug', '')).lower()).strip('-')  # the phone refuses an underscore
    for x in ('pending', 'running', 'done'):
        for f in ls(f'{QUEUE}/{x}', '--max-age', '3h'):
            # the same film can get two answers within two minutes, each needs its own wake-up: so compare the task too
            if slug and f'_{slug}_notify' in f['Name'] and f['t'] >= j['answered'] - 120 and f"\"{job.get('task_type', '')}\"" in rc('cat', f"gd:{QUEUE}/{x}/{f['Name']}", check=False): return
    left = parts_left(j)
    if left and time.time() - j['answered'] < 45 * 60: print(f"  {j['slug']}: part {left} still to come, waiting"); return 'later'
    add = f"{j['name'][:-3]}_add1.md"
    if left and not any(f['Name'] == add for f in ls(j['folder'])):  # its writer stopped: the request opens again, for the missing parts only
        put(f"{j['folder']}/{add}", f"# Finish this answer: part {', '.join(map(str, left))} is missing\n\nThe request is `{j['name']}` in this folder and still holds. The parts already saved here are "
            "good: read them first, keep their form, and do not write them again. Write only the missing part or parts, under the same file name with `_part<N>`. Then wake Claude as the request says.\n")
        print(f"  {j['slug']}: asked again for part {left}"); return
    job.update(verdict='DONE', doc_url=view(j['answer_id']), summary='Answer saved in Drive (wake-up sent by the pool).' + (f' Part {left} is still missing after a second request.' if left else ''))
    put(f"{QUEUE}/pending/{dt.datetime.now(IST):%Y%m%d_%H%M}_{slug}_notify_claude.json", json.dumps(job))
    print(f"  {j['slug']}: wake-up for Claude queued")


def tell_owner(g, k, j, now, calm=False):
    """A note on the owner's phone (the studio worker shows it): the worker writes the words itself, this only names the Gemini and the project."""
    put(f"{QUEUE}/pending/{dt.datetime.now(IST):%Y%m%d_%H%M%S}_g{g}_gemini_alert.json",
        json.dumps(dict(action='gemini_alert', gemini=g, repo=j['repo'], minutes=0 if calm else int((now - j['given']) / 60))))


def tell_claude(text):
    tok = os.environ.get('GH_TOKEN')
    if not tok: return print(text)
    subprocess.run(['curl', '-sS', '-X', 'POST', '-H', f'Authorization: Bearer {tok}', f"https://api.github.com/repos/{os.environ['GITHUB_REPOSITORY']}/issues/244/comments",
                    '-d', json.dumps({'body': text})], capture_output=True)


HELLO = """# Sign-in for Gemini {g} of the shared work pool · {now} IST

You are **Gemini {g}**. Several Geminis of the same owner now share the work of several projects. A dispatcher gives every
job to one of you. Your jobs are only the ones in Drive `CAIIB/_gemini/pool/jobs_G{g}.md`, whose top lines are your rules.
Check these and answer each with YES or NO and one line:
1. Open and list these Drive folders: `CAIIB/_gemini/`, `Creator/English/`, `Margin-of-Error/`, `Lumin-Studio/episodes/`,
   `The-Mechanical-Paradox/`, `Studio-Queue/pending/`.
2. Save and read back a small file in this request's folder (`write_test.md`).
3. Which triggers do you have now? Give each one's title, when it runs and its full text.
4. Can you fetch a public web page, run code in a sandbox, and watch a video from a public Drive link?
Save the answers as `from_gemini_POOL_HELLO_G{g}` in this folder. Do not send any email and do not ask the owner anything.
"""


def hello(who):
    for g in who:
        put(f'CAIIB/_gemini/handoff/POOL_HELLO_G{g}/to_gemini.md', HELLO.format(g=g, now=clock(time.time()))); print(f'sign-in request for Gemini {g} saved')


def workflow(name, inputs=None):
    """Start a workflow of this repo unless one is already going. True = one is going or was started. The render container has no
    gh, a session has no token of its own: so REST with the token, else gh."""
    repo = os.environ.get('GITHUB_REPOSITORY') or 'mkmk749278/CAIIB'; tok = os.environ.get('GH_TOKEN', '')
    def call(path, body=None):
        path = f'repos/{repo}/actions/workflows/{name}/{path}'
        if tok:
            r = urllib.request.Request(f'https://api.github.com/{path}', data=json.dumps(body).encode() if body else None,
                                       headers={'Authorization': f'Bearer {tok}', 'Accept': 'application/vnd.github+json', 'Content-Type': 'application/json'})
            with urllib.request.urlopen(r, timeout=60) as x: out = x.read().decode()
        else:
            r = subprocess.run(['gh', 'api', path, *(['-X', 'POST', '--input', '-'] if body else [])], input=json.dumps(body) if body else None, capture_output=True, text=True)
            if r.returncode: raise OSError(r.stderr.strip()[-200:])
            out = r.stdout
        return json.loads(out) if out.strip() else {}
    try:
        if any(call(f'runs?status={s}&per_page=1').get('total_count') for s in ('in_progress', 'queued', 'pending')): print(f'{name}: already running'); return True
        call('dispatches', dict(ref='main', **({'inputs': inputs} if inputs else {}))); print(f'{name}: started'); return True
    except (OSError, ValueError) as e: print(f'{name}: not started: {e}'); return False


def start():
    """A new request is in Drive: make sure a dispatcher is running; it gives the job out within about 3 minutes."""
    return workflow('gemini-pool.yml')


def load():
    st = json.loads(rc('cat', f'gd:{POOL}/state.json', check=False) or '{}')
    for k, v in (('held', {}), ('last', {}), ('tried', {}), ('geminis', {}), ('notify', {})): st.setdefault(k, v)
    for g in CFG['geminis']: st['geminis'].setdefault(g, {})
    seed = Path(__file__).with_name('heard.json')  # who heard what before the pool kept count (from the working_G<n> notes in Drive)
    if 'heard' not in st: st['heard'] = json.loads(seed.read_text()) if seed.exists() else {}
    return st


def words(i):
    """The spoken words of a class with their times (its stage audio in Drive)."""
    return json.loads(rc('cat', f'gd:CAIIB/{chat_lane.ids.drv(i)}/stage/words.json'))


def answer_text(j):
    """An answer in Drive as text, also when it was saved as a Google Doc."""
    f = next(f for f in ls(j['folder']) if f['ID'] == j['answer_id']); n = f['Name']
    return rc('cat', '--drive-export-formats', 'txt', f"gd:{j['folder']}/{n[:-5] + '.txt' if n.endswith('.docx') else n}")


def to_outbox(name, data):
    p = Path('/tmp') / name; p.write_bytes(data); rc('copyto', str(p), f'gd:CAIIB/_gemini/stage_outbox/{name}')


def round_(dry=False):
    now = time.time(); st, jobs = load(), scan(); before = json.dumps(st, sort_keys=True)
    try:
        new = pickup(st, jobs, boxes())
        for g, i, name, folder in ([] if dry else new): fetch(CFG['geminis'][g]['box'], i, name, folder); print(f'collected {name} of Gemini {g}')
        if new and not dry: jobs = scan()
        if CFG['live'] and not dry:
            got = chat_lane.collect(CFG, st, jobs, put, words, to_outbox)
            for name in got: print(f'collected {name} from GitHub')
            more = chat_lane.drive_boards(st, jobs, answer_text, put, words, to_outbox); got += more
            for name in more: print(f'built {name} from the boards in Drive')
            if got: jobs = scan()
    except (RuntimeError, OSError) as e: print(f'collecting failed, next round: {e}', file=sys.stderr); st = load()
    if not CFG['live']: jobs = {k: j for k, j in jobs.items() if j['slug'].startswith('POOL_HELLO_G')}
    acts = decide(jobs, st, now)
    for kind, k, g in acts:
        j = jobs[k]; print(f"{clock(now)} {kind:5} {j['repo']} {j['slug']} ({j['name']})" + (f' -> Gemini {g}' if g else ''))
        if kind == 'done':
            if j['slug'].startswith('POOL_HELLO_G'): st['geminis'][g]['signed_in'] = True; st['geminis'][g]['rest'] = 0
            elif not j['stage']: st['notify'][k] = now + 240
    open_ = [k for k, j in jobs.items() if not j['answered'] > j['asked']]
    if dry: return len(open_)
    if json.dumps(st, sort_keys=True) != before or acts:
        with cf.ThreadPoolExecutor(3) as ex:
            list(ex.map(lambda g: put(f'{POOL}/jobs_G{g}.md', list_text(g, jobs, st, now)), CFG['geminis']))
        if CFG['live']:
            try: chat_lane.show(CFG, st, jobs, now, lambda j: rc('backend', 'copyid', 'gd:', j['id'], '/tmp/chat_lane.md') or Path('/tmp/chat_lane.md').read_text(encoding='utf-8'), words)
            except (RuntimeError, OSError) as e: print(f'page on GitHub not written, next round: {e}', file=sys.stderr)
        put(f'{POOL}/state.json', json.dumps(st, indent=1))  # before the mails: a crash must not send them twice
        ids = {f['Name']: f['ID'] for f in ls(POOL)}
        for kind, k, g in acts:
            if kind == 'give': mail(g, jobs[k], view(ids.get(f'jobs_G{g}.md', '')))
            if kind in ('tell', 'calm'): tell_owner(g, k, dict(jobs[k], given=st['held'].get(k, {}).get('given', now)), now, kind == 'calm')
            if kind == 'stuck': tell_claude(f"[GEMINI-POOL] {jobs[k]['repo']} {jobs[k]['slug']}: four tries, no answer. Claude: look at it.")
    if any('/' not in f['Path'] and re.search(r'\.zip$|_READY\.md', f['Path']) and f['t'] < now - 300 for f in ls('CAIIB/_gemini/stage_outbox', '--max-age', '1d')):
        workflow('stage-bridge.yml', {'watch': 'true'})  # a lesson waits and nobody picks it up
    due = [k for k, t in st['notify'].items() if t <= now]
    if due:
        for k in due:
            st['notify'].pop(k)
            if k in jobs and wake_claude(jobs[k]) == 'later': st['notify'][k] = now + 45
        put(f'{POOL}/state.json', json.dumps(st, indent=1))
    return len(open_) + len(st['notify'])


# GitHub's own timer fires only every few hours in this repo, so the pool, which is always awake, starts the other timed jobs: {workflow: (first after, then every … minutes)}.
# The first wait is short because every new request restarts the watcher (2 Jan 2027: no questions asked from 3:00 to 4:30 PM IST). Nothing here needs Claude (owner, 2 Jan 2027).
ALONG = {'quiz-auto.yml': (10, 40), 'youtube-comments.yml': (3, 30), 'voice-auto.yml': (20, 120)}


def main(a):
    if '--start' in a: return start()
    if '--hello' in a: return hello(a[a.index('--hello') + 1:])
    if '--watch' not in a: return print(f"open: {round_('--dry' in a)}")
    idle, most = (int(x) for x in a[a.index('--watch') + 1:][:2]); t0 = busy = time.time(); left = 0; due = {n: t0 + w * 60 for n, (w, _) in ALONG.items()}
    while time.time() - t0 < most * 60:
        for n, (_, every) in ALONG.items():
            if time.time() < due[n]: continue
            due[n] = time.time() + every * 60
            try: workflow(n)
            except Exception as e: print(f'{n} not started: {e}', file=sys.stderr)
        try: left = round_()
        except Exception as e: print(f'round failed, trying again: {e}', file=sys.stderr); left = left or 1
        if left: busy = time.time()
        if time.time() - busy > idle * 60: return print('nothing open: done')
        sys.stdout.flush(); time.sleep(60)
    if left: sys.exit(9)


if __name__ == '__main__': main(sys.argv[1:])
