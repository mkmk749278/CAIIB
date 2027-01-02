#!/usr/bin/env python3
"""Drive -> GitHub bridge for Gemini's stage lessons (2026-12-19).

Gemini's GitHub connector works only in a live chat, never in its scheduled runs, but Drive works in both.
So Gemini drops files in Drive `CAIIB/_gemini/stage_outbox/` and this script (run every 5 min by
.github/workflows/stage-bridge.yml) turns them into GitHub actions:

  <ID>_r<N>.zip        a whole stage bundle (the folder video/stage/<ID>/, zipped either with or without the
                       video/stage/<ID>/ prefix). Becomes branch gemini/stage-<ID>-r<N> (from main, only that
                       folder replaced), a draft PR, and a stage-render run (720p30 review cut + checks).
  <ID>_r<N>_READY.md   Gemini's own blind-viewer verdict for round N. Posted on that round's PR as
                       "READY FOR OWNER", so the owner can comment `/master <ID>`.

Every handled file moves to stage_outbox/done/ (or rejected/), and a note goes to
`_gemini/stage_reports/<ID>/` (the render workflow writes its report there too), so Gemini can follow
everything from Drive alone.

Safety: a zip may only hold files for video/stage/<ID>/ (no paths outside it, no `..`, no links, allowed file
types only, size caps). Checks, tools and workflows can never change through the bridge.

  python3 tools/stage/bridge.py            # run (needs GDRIVE_RCLONE_TOKEN, GH_TOKEN, GITHUB_REPOSITORY)
  python3 tools/stage/bridge.py --check Z  # only validate a local zip, print what would be committed
"""
import json, os, re, shutil, stat, subprocess, sys, tempfile, time, urllib.request, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DRIVE = str(ROOT / 'tools/drive/drive.sh')
OUTBOX = '_gemini/stage_outbox'
REPORTS = '_gemini/stage_reports'
ZIP_RE = re.compile(r'((?:[A-Z]+_)?[A-Za-z0-9]+)_r(\d+)\.zip')
READY_RE = re.compile(r'((?:[A-Z]+_)?[A-Za-z0-9]+)_r(\d+)_READY\.md(?:\.docx)?')  # Gemini's Drive tool saves Google Docs (listed as .docx)
ALLOWED_EXT = {'.html', '.css', '.js', '.mjs', '.json', '.md', '.txt', '.svg', '.png', '.jpg', '.jpeg', '.webp'}
MAX_FILE = 5 * 1024 * 1024
MAX_TOTAL = 40 * 1024 * 1024
MAX_FILES = 400


def sh(*cmd, check=True, cwd=ROOT, env=None):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, env=env)
    if check and r.returncode:
        raise RuntimeError(f"{' '.join(cmd[:3])}… failed: {r.stderr.strip()[-500:]}")
    return r.stdout


def drive(*args, check=True, env_extra=None):
    env = dict(os.environ, **(env_extra or {}))
    return sh(DRIVE, *args, check=check, env=env)


def gh(method, path, body=None):
    req = urllib.request.Request(
        f"https://api.github.com/repos/{os.environ['GITHUB_REPOSITORY']}/{path}",
        data=json.dumps(body).encode() if body is not None else None, method=method,
        headers={'Authorization': f"Bearer {os.environ['GH_TOKEN']}",
                 'Accept': 'application/vnd.github+json'})
    with urllib.request.urlopen(req, timeout=60) as r:
        txt = r.read().decode()
        return json.loads(txt) if txt else {}


def validate(zip_path: Path, stage_id: str):
    """Return (list of (member, relative path inside the bundle), problems)."""
    problems, files, total = [], [], 0
    with zipfile.ZipFile(zip_path) as z:
        infos = [i for i in z.infolist() if not i.is_dir()]
        names = [i.filename for i in infos]
        prefix = f'video/stage/{stage_id}/'
        if any(n.startswith(prefix) for n in names):
            base = prefix
        elif 'stage.json' in names:
            base = ''
        else:
            # one top folder holding stage.json (e.g. "S00/stage.json")
            tops = {n.split('/')[0] for n in names if n.count('/') == 1 and n.endswith('/stage.json')}
            base = (tops.pop() + '/') if len(tops) == 1 else None
        if base is None:
            return [], ['no stage.json at the zip root, in video/stage/<ID>/ or in one top folder']
        if len(infos) > MAX_FILES:
            problems.append(f'{len(infos)} files (max {MAX_FILES})')
        for i in infos:
            n = i.filename
            if '__MACOSX' in n or n.endswith('.DS_Store'):
                continue
            if not n.startswith(base):
                problems.append(f'outside the bundle: {n}')
                continue
            rel = n[len(base):]
            if n.startswith('/') or '\\' in n or any(p in ('..', '') for p in rel.split('/')):
                problems.append(f'unsafe path: {n}')
                continue
            if stat.S_ISLNK(i.external_attr >> 16):
                problems.append(f'symlink not allowed: {n}')
                continue
            if rel.split('/')[0] == 'node_modules':
                continue  # never commit dependencies; the renderer installs its own
            if rel.split('/')[0] == 'fonts':
                continue  # ensure_fonts.sh puts them there before every check; never committed (C05 r1 was refused for one)
            if Path(rel).suffix.lower() not in ALLOWED_EXT:
                problems.append(f'file type not allowed: {n}')
                continue
            if i.file_size > MAX_FILE:
                problems.append(f'too large ({i.file_size // 1024} KB): {n}')
            total += i.file_size
            files.append((n, rel))
        if total > MAX_TOTAL:
            problems.append(f'bundle {total // 1024 // 1024} MB (max {MAX_TOTAL // 1024 // 1024} MB)')
        rels = {r for _, r in files}
        if 'stage.json' not in rels:
            problems.append('stage.json missing')
        else:
            try:
                meta = json.loads(z.read(base + 'stage.json'))
                for k in ('id', 'audio', 'duration'):
                    if k not in meta:
                        problems.append(f'stage.json lacks "{k}"')
            except Exception as e:
                problems.append(f'stage.json does not parse: {e}')
    return files, problems


def note(stage_id, name, text, wake=False):
    with tempfile.TemporaryDirectory() as d:
        p = Path(d) / name
        p.write_text(text)
        url = drive('push', f'{REPORTS}/{stage_id}', str(p)).split()[-1]
    if wake:  # a refused round must not wait an hour for Gemini's sweep
        try:
            sys.path.insert(0, str(ROOT / 'tools/stage'))
            from notify_gemini import send_wake
            send_wake(f'STAGE {name[:-3]}', f'STAGE {name[:-3]}: fix and send again', url)
        except Exception as e:
            print(f'wake-up email failed: {e}')


def handle_zip(name, stage_id, rnd, work: Path):
    branch = f'gemini/stage-{stage_id}-r{rnd}'
    drive('pull', OUTBOX, str(work), env_extra={'GDRIVE_INCLUDE': name})
    zp = work / name
    files, problems = validate(zp, stage_id)
    if not problems and sh('git', 'ls-remote', '--heads', 'origin', branch).strip():
        problems.append(f'branch {branch} already exists: send the next round number')
    if problems:
        drive('move', f'{OUTBOX}/{name}', f'{OUTBOX}/rejected/{name}')
        note(stage_id, f'{stage_id}_r{rnd}_REJECTED.md',
             f'# {name} rejected by the bridge\n\nNothing was committed or rendered. Fix and send it again '
             f'(same round number is fine).\n\n' + '\n'.join(f'- {p}' for p in problems) + '\n', wake=True)
        print(f'REJECTED {name}: {problems}')
        return

    sh('git', 'checkout', '-q', '-B', branch, 'origin/main')
    bundle = ROOT / 'video/stage' / stage_id
    old_stage = (bundle / 'stage.json').read_text() if (bundle / 'stage.json').exists() else None
    if bundle.exists():
        shutil.rmtree(bundle)
    with zipfile.ZipFile(zp) as z:
        for member, rel in files:
            dst = bundle / rel
            dst.parent.mkdir(parents=True, exist_ok=True)
            dst.write_bytes(z.read(member))
    # keep the project's script link if Gemini's stage.json lost it
    meta = json.loads((bundle / 'stage.json').read_text())
    if 'script' not in meta and old_stage and 'script' in json.loads(old_stage):
        meta['script'] = json.loads(old_stage)['script']
        (bundle / 'stage.json').write_text(json.dumps(meta, indent=2, ensure_ascii=False) + '\n')
    try:  # field names the drawing code does not read -> the ones it does (1 Jan 2027: whole sums and maps came out as empty boxes)
        print(sh('node', 'tools/stage/fields.js', stage_id))
    except Exception as e:
        print(f'fields.js did not run: {e}')
    sh('git', 'add', '-A', f'video/stage/{stage_id}')
    if not sh('git', 'diff', '--cached', '--name-only').strip():
        drive('move', f'{OUTBOX}/{name}', f'{OUTBOX}/rejected/{name}')
        note(stage_id, f'{stage_id}_r{rnd}_REJECTED.md', f'# {name}: no change against main, nothing to render\n', wake=True)
        print(f'NO CHANGE {name}')
        return
    sh('git', '-c', 'user.name=Gemini (Drive bridge)', '-c', 'user.email=noreply@github.com',
       'commit', '-q', '-m', f'stage {stage_id} r{rnd}: Gemini bundle via the Drive bridge\n\nSource: Drive CAIIB/{OUTBOX}/{name}')
    sh('git', 'push', '-q', 'origin', f'HEAD:refs/heads/{branch}')

    pr_num, pr_url = '', ''
    try:
        pr = gh('POST', 'pulls', {
            'title': f'Stage {stage_id} r{rnd} (Gemini, via the Drive bridge)', 'head': branch, 'base': 'main',
            'draft': True,
            'body': f'Bundle `{name}` from Drive `CAIIB/{OUTBOX}/`, committed by the bridge.\n\n'
                    f'The stage-render run posts its report here and in Drive `CAIIB/{REPORTS}/{stage_id}/`.\n'
                    f'When Gemini\'s blind viewer passes it, the bridge posts **READY FOR OWNER**; '
                    f'the owner then comments `/master {stage_id}` for the 1080p60 master.\n'})
        pr_num, pr_url = str(pr['number']), pr['html_url']
    except Exception as e:  # Actions may not be allowed to open PRs: the report still goes to Drive
        print(f'PR not opened ({e}); report goes to Drive only')
    gh('POST', 'actions/workflows/stage-render.yml/dispatches',
       {'ref': branch, 'inputs': {'id': stage_id, 'fps': '30', 'scale': '1', 'pr': pr_num}})
    drive('move', f'{OUTBOX}/{name}', f'{OUTBOX}/done/{name}')
    note(stage_id, f'{stage_id}_r{rnd}_bridge.md',
         f'# {name} accepted\n\n- branch: `{branch}`\n- PR: {pr_url or "(none)"}\n- files: {len(files)}\n'
         f'- render started (720p30 review cut). The report arrives in this folder as '
         f'`{stage_id}_r{rnd}_report.md` and `LATEST.md` in about 15 minutes.\n')
    print(f'ACCEPTED {name} -> {branch} PR {pr_num or "-"}')


TRACK_PR = os.environ.get('STAGE_TRACK_PR', '244')  # the PR Claude's session is subscribed to: READY wakes it there


def wake_claude(stage_id, rnd, where):
    """Round PRs are new each round, so Claude's session never watches them; post on the fixed tracking PR too."""
    try:
        gh('POST', f'issues/{TRACK_PR}/comments', {'body':
            f'[GEMINI-READY] stage {stage_id} r{rnd}: Gemini says READY ({where}). Claude: run the final quality gate.'})
    except Exception as e:  # never lose the READY over the wake-up
        print(f'tracking-PR wake failed: {e}')


def handle_ready(name, stage_id, rnd, work: Path):
    branch = f'gemini/stage-{stage_id}-r{rnd}'
    drive('pull', OUTBOX, str(work), env_extra={'GDRIVE_INCLUDE': name})
    path = work / name
    if name.endswith('.docx'):  # a Google Doc, exported by rclone as Word: take the paragraph text
        with zipfile.ZipFile(path) as z:
            xml = z.read('word/document.xml').decode('utf-8', 'replace')
        paras = re.findall(r'<w:p[ >].*?</w:p>', xml, flags=re.S)
        text = '\n'.join(''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>', p_)) for p_ in paras)
        text = text.replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>')[:6000]
    else:
        text = path.read_text(errors='replace')[:6000]
    owner = os.environ['GITHUB_REPOSITORY'].split('/')[0]
    prs = gh('GET', f'pulls?head={owner}:{branch}&state=open')
    done = drive('rclone', 'lsf', f'gd:{REPORTS}/{stage_id}', '--include', 'DONE.md', check=False).strip()
    closed = [] if prs else gh('GET', f'pulls?head={owner}:{branch}&state=closed')
    if not prs and (done or closed):  # already gated / mastered (a second copy of the same READY): no second wake
        drive('move', f'{OUTBOX}/{name}', f'{OUTBOX}/done/{name}', check=False)
        print(f'READY for {stage_id} r{rnd} already handled (DONE or round PR closed): filed, no wake')
        return
    if not prs and f'{stage_id}_r{rnd}.zip' not in drive('rclone', 'lsf', '-R', f'gd:{OUTBOX}', check=False):
        # READY without the zip (ABM_C25 r1, 2 Jan 2027): nothing to gate, so Claude is not woken and the job stays open
        drive('move', f'{OUTBOX}/{name}', f'{OUTBOX}/done/{name}')
        note(stage_id, f'{stage_id}_r{rnd}_ZIP_MISSING.md',
             f'# {stage_id} r{rnd}: the zip never arrived\n\nYour READY came, but `{stage_id}_r{rnd}.zip` is not in `{OUTBOX}`. '
             f'Save the zip there and check that it is listed, then write READY again.\n')
        print(f'READY for {stage_id} r{rnd} without its zip')
        return
    if not prs:  # Actions may not open PRs here: keep the verdict in Drive; Claude is woken by notify_claude
        drive('move', f'{OUTBOX}/{name}', f'{OUTBOX}/done/{name}')
        note(stage_id, f'{stage_id}_r{rnd}_READY_noted.md',
             f'# {name} received\n\nNo open PR for `{branch}`, so nothing was posted on GitHub. '
             f'Queue notify_claude for the final quality gate.\n')
        wake_claude(stage_id, rnd, 'no round PR; verdict in Drive')
        print(f'READY noted (no PR for {branch})')
        return
    gh('POST', f"issues/{prs[0]['number']}/comments", {'body':
        f'## READY FOR OWNER: stage {stage_id} r{rnd}\n\nGemini\'s own verdict (from Drive `{OUTBOX}/{name}`):\n\n'
        f'{text}\n\n---\nClaude does the final quality gate next. After that, the owner comments '
        f'`/master {stage_id}` on this PR for the 1080p60 master.'})
    drive('move', f'{OUTBOX}/{name}', f'{OUTBOX}/done/{name}')
    wake_claude(stage_id, rnd, f"PR #{prs[0]['number']}")
    print(f'READY posted on PR {prs[0]["number"]}')


def main():
    if len(sys.argv) == 3 and sys.argv[1] == '--check':
        zp = Path(sys.argv[2])
        m = ZIP_RE.fullmatch(zp.name)
        if not m:
            sys.exit(f'name must be <ID>_r<N>.zip, got {zp.name}')
        files, problems = validate(zp, m.group(1))
        for _, rel in files:
            print('  ', rel)
        print('PROBLEMS:' if problems else 'OK', *problems, sep='\n  ')
        sys.exit(1 if problems else 0)

    if len(sys.argv) >= 2 and sys.argv[1] == '--watch':
        idle = float(sys.argv[2]) if len(sys.argv) > 2 else 150
        cap = float(sys.argv[3]) if len(sys.argv) > 3 else 330
        sys.exit(watch(idle, cap))
    handled, errors = run_once()
    sys.exit(1 if errors else 0)


def rescue_misplaced(hours=12):
    """Gemini sometimes saves a new zip or READY note straight into done/ (A12 r1 and r2, 2026-12-21: both stalled
    until moved by hand). A zip in done/ from the last `hours` whose round never got a branch or PR, or a READY note
    whose round PR has no READY comment, goes back to the outbox."""
    try:
        listing = drive('rclone', 'lsjson', '--files-only', '--max-depth', '1', '--no-mimetype',
                        f'gd:{OUTBOX}/done', check=False)
        items = json.loads(listing or '[]')
    except Exception as e:
        print(f'rescue: cannot list done/ ({e})', flush=True)
        return
    cutoff = time.time() - hours * 3600
    owner = os.environ['GITHUB_REPOSITORY'].split('/')[0]
    for it in items:
        name = it.get('Name', '')
        m, r = ZIP_RE.fullmatch(name), READY_RE.fullmatch(name)
        if not (m or r):
            continue
        try:
            mt = time.mktime(time.strptime(it['ModTime'][:19], '%Y-%m-%dT%H:%M:%S')) - time.timezone
        except Exception:
            continue
        if mt < cutoff:
            continue
        if r:
            # a READY note saved straight into done/ (A12 r2, 2026-12-21: 2.5 h unseen): rescue it unless its
            # round PR already carries the bridge's READY comment
            branch = f'gemini/stage-{r.group(1)}-r{r.group(2)}'
            try:
                prs = gh('GET', f'pulls?state=all&head={owner}:{branch}&per_page=1')
                if not prs:
                    continue
                cm = gh('GET', f"issues/{prs[0]['number']}/comments?per_page=100")
                if any('READY FOR OWNER' in (c.get('body') or '') for c in cm):
                    continue
            except Exception:
                continue  # unsure: leave it
            print(f'rescue: {name} was saved in done/ and never posted; moving it back to the outbox', flush=True)
            drive('move', f'{OUTBOX}/done/{name}', f'{OUTBOX}/{name}', check=False)
            continue
        branch = f'gemini/stage-{m.group(1)}-r{m.group(2)}'
        if sh('git', 'ls-remote', '--heads', 'origin', branch, check=False).strip():
            continue
        try:
            if gh('GET', f'pulls?state=all&head={owner}:{branch}&per_page=1'):
                continue
        except Exception:
            continue  # unsure: leave it
        print(f'rescue: {name} was saved in done/ with no branch or PR; moving it back to the outbox', flush=True)
        drive('move', f'{OUTBOX}/done/{name}', f'{OUTBOX}/{name}', check=False)


def run_once():
    """Handle every drop in the outbox once. Returns (items handled, errors)."""
    rescue_misplaced()
    listing = drive('rclone', 'lsf', '--files-only', '--max-depth', '1', f'gd:{OUTBOX}', check=False)
    names = sorted(n.strip() for n in listing.splitlines() if n.strip())
    if not names:
        print('outbox empty', flush=True)
        return 0, 0
    sh('git', 'fetch', '-q', 'origin', 'main')
    handled = errors = 0
    for name in names:
        m, r = ZIP_RE.fullmatch(name), READY_RE.fullmatch(name)
        with tempfile.TemporaryDirectory() as d:
            try:
                if m:
                    handle_zip(name, m.group(1), m.group(2), Path(d))
                    handled += 1
                elif r:
                    handle_ready(name, r.group(1), r.group(2), Path(d))
                    handled += 1
                else:
                    print(f'ignored (unknown name): {name}', flush=True)
            except Exception as e:
                errors += 1
                print(f'ERROR {name}: {e}', flush=True)
    return handled, errors


def watch(idle_min, cap_min, every=60):
    """Poll the outbox every minute. GitHub's cron never fired in this repo, so each
    stage-render (and each Gemini handoff) starts one watcher instead. Stops after
    idle_min with nothing to do. At cap_min (the job limit) it hands over to a fresh
    watcher, but only if it handled something in the last idle_min: so the chain lasts
    only while Gemini is working, and ends on its own."""
    start = last = time.time()
    me = os.path.abspath(__file__)
    def blob():
        r = subprocess.run(['git', 'rev-parse', 'origin/main:tools/stage/bridge.py'], capture_output=True, text=True)
        return r.stdout.strip()
    code = blob()
    while True:
        # a watcher lives for hours: pick up a new bridge.py from main instead of running stale code
        subprocess.run(['git', 'fetch', '-q', 'origin', 'main'], capture_output=True)
        now_code = blob()
        if now_code and code and now_code != code:
            subprocess.run(['git', 'checkout', 'origin/main', '--', 'tools/stage/bridge.py'], check=True)
            left = max(1.0, cap_min - (time.time() - start) / 60)
            print('bridge.py changed on main: reloading', flush=True)
            os.execv(sys.executable, [sys.executable, me, '--watch', str(idle_min), str(left)])
        handled, errors = run_once()
        if handled:
            last = time.time()
        now = time.time()
        if now - last > idle_min * 60:
            print(f'idle {idle_min:.0f} min: watcher stops', flush=True)
            return 0
        if now - start > cap_min * 60:
            print('job limit near: starting a fresh watcher', flush=True)
            sh('gh', 'api', '-X', 'POST',
               f'repos/{os.environ.get("GITHUB_REPOSITORY", "mkmk749278/CAIIB")}/actions/workflows/stage-bridge.yml/dispatches',
               '-f', 'ref=main', '-f', 'inputs[watch]=true')
            return 0
        time.sleep(every)


if __name__ == '__main__':
    main()
