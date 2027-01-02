"""The second door to the same job list (owner, 1 Jan 2027: "if I send continue on Gemini with the GitHub connector, can it continue with what is pending?").

Every Gemini can work in an open chat through GitHub (1 and 2 first, 3 to 5 since the evening of 1 Jan 2027), where no save waits for a tap. Nothing is asked twice: the pool gives each job to ONE Gemini
(pool.py); what it holds stands in its Drive list, which its hourly task reads with the chat closed, and, when the job may be public, also here:
  branch gemini/chat-<n>:  JOBS.md (the page to read)   jobs/<id>.md (the full request)   answers/<id>.md (its answer)
The pool carries an answer from the branch to the request in Drive within two minutes and puts the next job on the page. This repo is public: only
kinds in pool.json "chat" go here (never questions, recalled questions, sound or videos), and no text with an e-mail address in it."""
import base64, datetime as dt, hashlib, json, os, re, subprocess, sys, time, urllib.error, urllib.request
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'stage'))
import boards_job, ids  # a class video: Gemini writes the boards, our tools build the rest (2 Jan 2027)

REPO = os.environ.get('GITHUB_REPOSITORY') or 'mkmk749278/CAIIB'
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
branch = lambda g: f'gemini/chat-{g}'
at = lambda t: dt.datetime.fromtimestamp(t, IST).strftime('%d %b %I:%M %p')
key = lambda j: f"{j['slug']}.{dt.datetime.fromtimestamp(j['asked'], IST):%d%m-%H%M}"  # a new round of a request has a new name


def api(path, body=None, method=None):
    tok = os.environ.get('GH_TOKEN', '')
    if tok:
        r = urllib.request.Request(f'https://api.github.com/repos/{REPO}/{path}', data=json.dumps(body).encode() if body else None, method=method,
                                   headers={'Authorization': f'Bearer {tok}', 'Accept': 'application/vnd.github+json', 'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(r, timeout=60) as x: return json.loads(x.read() or b'{}')
        except urllib.error.HTTPError as e:
            if e.code == 404: return None
            raise
    r = subprocess.run(['gh', 'api', f'repos/{REPO}/{path}', *(['-X', method] if method else []), *(['--input', '-'] if body else [])],
                       input=json.dumps(body) if body else None, capture_output=True, text=True)
    if r.returncode:
        if '404' in r.stderr: return None
        raise OSError(r.stderr.strip()[-200:])
    return json.loads(r.stdout or '{}')


def put(g, path, text, note):
    old = api(f'contents/{path}?ref={branch(g)}')
    if old and base64.b64decode(old.get('content') or '') == text.encode(): return
    api(f'contents/{path}', dict(message=note, branch=branch(g), content=base64.b64encode(text.encode()).decode(), **({'sha': old['sha']} if old else {})), 'PUT')


def ready(g):
    if api(f'git/ref/heads/{branch(g)}'): return
    api('git/refs', dict(ref=f'refs/heads/{branch(g)}', sha=api('git/ref/heads/main')['object']['sha']), 'POST')


def may(cfg, j): return j['repo'] == 'CAIIB' and bool(re.match(cfg.get('chat') or '$.', j['slug']))


def request(text, words=None):
    """The request as it is, without its steps about Drive; None when it may not stand in a public place."""
    m = re.match(r'# \[GEMINI-HANDOFF\] CAIIB STAGE (\w+) r(\d+)', text)
    if m:  # only the first round: a later one mends the bundle itself, in Drive
        return boards_job.ask(m[1], words(m[1])) + '\n' if m[2] == '1' and words else None
    text = re.split(r'\n## (?:When you are done|Before you start, and before you stop)', text)[0].rstrip()
    if re.search(r'[\w.+-]+@[\w-]+\.\w{2,}', text) or len(text) < 200: return None
    return text + '\n\n## Where the answer goes\nOnly the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.\n' \
                  'One file, complete: a long answer is not cut into parts. A page named above as "in this request\'s folder in Drive" stands in this repo too.\n'


def page(g, mine, now, more):
    late = lambda j: f" · **waiting {int((now - j['asked']) // 3600)} hours**" if now - j['asked'] > 3 * 3600 else ''
    L = '\n'.join(f"{i}. `{key(j)}`{late(j)}\n   - Read `jobs/{key(j)}.md` · save `answers/{key(j)}.md`" for i, j in enumerate(mine, 1))
    return f"""# Gemini {g}: your open jobs

**When the owner writes "continue" (or "check", "go on", "start"), that is the full go-ahead. Do every job on this page now, from the top, one after another, and do not stop between two jobs:
no question, no plan, no "shall I go on".** With the chat closed nothing is lost: your hourly task does the same jobs from your list in Drive.

1. Work on the branch `{branch(g)}` only. Change nothing but new files inside `answers/`. Never commit to `main`, never merge, open no pull request.
2. For each job: open its file in `jobs/`, read it to the end, do exactly what it says (other files of this project that it names: read them on `main`), and commit the answer under the name given here. Skip a job whose answer is already there.
3. After every commit open this page again, fresh: a finished job leaves the page within two minutes and new ones come. A job that is no longer here was given to somebody else: leave it.
   **Page empty after a commit? The next jobs are on their way: open it again, up to three times, before you write "All done".** Your turn ends only then, or when the app stops you; the owner's "continue" starts you again.
4. First line of every LISTEN answer: `Listener: Gemini {g} · Model: <the model you run on now, as the app shows it>`; if you cannot see it, `not known`. On a light model (Helium, Hydrogen, Flash, Flash-Lite) do no
   LISTEN job and say so. A LISTEN quotes the five weakest lines word for word, with an OLD / NEW edit for each, also when the scores are high.
5. In the chat write one short line per job: its name, saved or not saved. If GitHub refuses a save, write the exact message and go on with the next job.
6. When this page is empty and you can open Drive in this chat, go on with your Drive list `CAIIB/_gemini/pool/jobs_G{g}.md` by the rules on its top. Else write "All done".

## Jobs, the longest waiting first

{L or 'Nothing here now.'}
{f'''
{more} more of your jobs stand only in your Drive list (point 6): they need files from Drive or may not be public.
''' if more else ''}"""


BOARDS = 'to_gemini_boards.md'  # a request for boards only, by either door (the first try was not usable: D03, 2 Jan 2027)


def next_round(i):
    return 1 + max([int(m[1]) for r in api(f'git/matching-refs/heads/gemini/stage-{i}-r') or [] if (m := re.search(r'-r(\d+)$', r['ref']))], default=0)


def drive_boards(st, jobs, read, save, words, outbox):
    """Boards that were saved in Drive: build their bundle, or ask again with the reason on top."""
    out = []; built = st.setdefault('built', [])
    for j in jobs.values():
        if j['name'] != BOARDS or not j['answer_id'] or j['answer_id'] in built: continue
        i = j['slug'][6:]; built.append(j['answer_id']); del built[:-200]
        try: z, _ = boards_job.build(i, read(j), words(i))
        except (ValueError, KeyError, TypeError, IndexError, AttributeError) as e:
            save(f"{j['folder']}/{BOARDS}", f'**The last answer could not be used: {str(e)[:600]}. Mend it and save the whole answer again.**\n\n' + boards_job.ask(i, words(i)) + DRIVE_DOOR); continue
        outbox(f'{i}_r{next_round(i)}.zip', z); out.append(i)
    return out


DRIVE_DOOR = """

## Where to save (from your Drive list)
One plain text or markdown file with the name `from_gemini_boards.md` in this request's folder. Nothing else: no zip, no code, no READY note. Our tools build the video from your list.
"""


def collect(cfg, st, jobs, save, words=None, outbox=None):
    """Answers on the branches -> their requests in Drive. Returns the names."""
    out = []; seen = st.setdefault('chat_picked', [])
    for g, c in cfg['geminis'].items():
        if not c.get('chat'): continue
        files = {f['name'][:-3]: f for f in api(f'contents/answers?ref={branch(g)}') or [] if f['name'].endswith('.md')}
        for k, j in jobs.items():
            f = files.get(key(j))
            if not f or not may(cfg, j) or j['answered'] > j['asked'] or f['sha'] in seen: continue
            text = base64.b64decode(api(f"git/blobs/{f['sha']}")['content']).decode('utf-8', 'replace')
            seen.append(f['sha']); del seen[:-500]
            if len(text.strip()) < 200: continue  # an empty or broken save is no answer
            if j.get('stage'):
                i = j['slug'][6:]; st.setdefault('chat_last', {})[g] = time.time()
                try: z, bad = boards_job.build(i, text, words(i))
                except (ValueError, KeyError, TypeError, IndexError, AttributeError) as e:  # not usable: back to the page with the reason on top
                    api(f"contents/answers/{key(j)}.md?ref={branch(g)}", dict(message=f'{key(j)}: not usable yet', sha=f['sha'], branch=branch(g)), 'DELETE')
                    put(g, f'jobs/{key(j)}.md', f'**Your last answer could not be used: {str(e)[:600]}. Mend it and save the whole answer again.**\n\n' + boards_job.ask(i, words(i)) + '\n', f'{key(j)}: what to mend')
                    continue
                name = f'{i}_r{next_round(i)}.zip'; outbox(name, z); save(f"{j['folder']}/working_G{g}.md", f'Gemini {g} wrote the boards in its open chat; the bundle {name} was built from them.')
                if k in st['held']: st['held'][k]['g'] = g
                out.append(f['name']); continue
            x = re.fullmatch(r'to_gemini(.*?)(?:_add\d+)?\.md', j['name'])[1]
            st.setdefault('chat_last', {})[g] = time.time()
            save(f"{j['folder']}/from_gemini{x}.md", text)
            if k in st['held']: st['held'][k]['g'] = g  # the one that did it gets the credit
            out.append(f['name'])
    return out


def show(cfg, st, jobs, now, read, words=None):
    """Write the pages of the Geminis with an open-chat door. read(job) = the text of its request."""
    told = st.setdefault('chat_page', {})
    for g, c in cfg['geminis'].items():
        if not c.get('chat'): continue
        held = [jobs[k] for k, h in st['held'].items() if h['g'] == g and k in jobs]
        mine = sorted((j for j in held if may(cfg, j)), key=lambda j: j['asked'])
        sign = hashlib.md5(json.dumps([[key(j) for j in mine], len(held) - len(mine), page(g, [], 0, 0)]).encode()).hexdigest()
        if told.get(g) == sign: continue
        ready(g); good = []
        for j in mine:
            text = boards_job.ask(j['slug'][6:], words(j['slug'][6:])) + '\n' if j['name'] == BOARDS else request(read(j), words)
            if text: put(g, f'jobs/{key(j)}.md', text, f'job {key(j)}'); good.append(j)
        put(g, 'JOBS.md', page(g, good, now, len(held) - len(good)), f'{len(good)} open jobs of Gemini {g}'); told[g] = sign
