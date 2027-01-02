#!/usr/bin/env python3
"""
Single entry point for all CAIIB stage-video checks (project-owned, independent of lesson bundles).

Usage:
  python3 tools/stage/checks/run_checks.py \
    --bundle video/stage/S00 \
    --cut cut.mp4 \
    --audio master.wav \
    --script course/bfm/00_start/S00_intro_narration_v3.md \
    --out report.json \
    [--fps 30] [--skip-cut]

Exits 0 ONLY if every check passes; exits 1 otherwise.
"""
import argparse, asyncio, json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check_captions import run_caption_checks
from check_stage_dom_and_sync import run_dom_and_sync_checks
from check_cut import run_cut_checks


def room_extras(bundle):
    import glob, re, subprocess
    stamp = lambda t: f'{int(t // 60)}:{t % 60:04.1f}'
    out = []
    fit = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'fit.js')
    root = os.path.abspath(os.path.join(bundle, '..', '..', '..'))
    if os.path.exists(fit):
        r = subprocess.run(['node', fit, os.path.basename(os.path.normpath(bundle))], cwd=root, capture_output=True, text=True, timeout=900,
                           env={**os.environ, 'NODE_PATH': os.environ.get('NODE_PATH') or os.path.join(root, 'video/stage/_shared/node_modules')})
        if r.returncode or 'beats' not in r.stdout:
            print('fit.js did not run here: ' + (r.stderr or r.stdout)[-200:], file=sys.stderr)
        for m in re.finditer(r'^([\d.]+) (WIDE|OVER|PAGE|FONT) (.*)$', r.stdout, re.M):
            by = re.search(r' by (\d+)$', m[3])
            if m[2] == 'WIDE' and by and int(by[1]) < 8:  # still inside the box, only near its edge
                continue
            t = float(m[1])
            what = {'WIDE': 'text wider than its box', 'OVER': 'two texts on top of each other', 'PAGE': 'text leaves the page', 'FONT': 'wrong font'}[m[2]]
            out.append({'check': 'fit', 'time': t, 'ts': stamp(t), 'detail': f'{what}: {m[3]}'})
    unseen = os.path.join(os.path.dirname(fit), 'unseen.js')
    if os.path.exists(unseen):  # two or more texts of one board that never come on screen (C08b, 29 Dec 2026)
        r = subprocess.run(['node', unseen, os.path.basename(os.path.normpath(bundle))], cwd=root, capture_output=True, text=True, timeout=600,
                           env={**os.environ, 'NODE_PATH': os.environ.get('NODE_PATH') or os.path.join(root, 'video/stage/_shared/node_modules')})
        if r.returncode or 'never on screen' not in r.stdout:
            print('unseen.js did not run here: ' + (r.stderr or r.stdout)[-200:], file=sys.stderr)
        lost = {}
        for m in re.finditer(r'^([\d.]+) UNSEEN (.*?)  \(\S+ (N\w+)\)$', r.stdout, re.M):
            lost.setdefault((float(m[1]), m[3]), []).append(m[2])
        bare = re.findall(r'^([\d.]+) UNSEEN (.*?)  \(\S+ \)$', r.stdout, re.M)  # the ABM chapters carry no line ids: two classes passed with 59 texts each in empty boxes (1 Jan 2027)
        if len(bare) > 3:
            out += [{'check': 'never_shown', 'time': float(t), 'ts': stamp(float(t)), 'detail': f'this text never comes on screen: "{x}". The chapter uses a field name that shared.js does not draw (cards, branches: label, body, tone; steps: text; list: items; question: revealAt, answer; calc: t).'} for t, x in bare]
        for (t, lid), texts in lost.items():
            if len(texts) > 1:
                out.append({'check': 'never_shown', 'time': t, 'ts': stamp(t), 'detail':
                            f'{lid}: these texts of the board never come on screen, show each one on its spoken word: ' + ' | '.join(texts)})
    for f in sorted(glob.glob(os.path.join(bundle, 'chapters', '*.js'))):
        src = open(f, encoding='utf-8').read()
        starts = [float(x) for x in re.findall(r'"t0": *([\d.]+)', src)]
        for block in re.finditer(r'"presses": *\[(.*?)\]', src, re.S):
            keys = re.findall(r'"t": *([\d.]+),\s*"k": *"([^"]+)"', block[1])
            eq = [float(t) for t, k in keys if k == '=']
            after = [t for t in starts if keys and t > float(keys[0][0])]
            if eq and after and min(after) - eq[-1] < 0.7:
                out.append({'check': 'result_gone_at_once', 'time': eq[-1], 'ts': stamp(eq[-1]), 'detail':
                            f'the last "=" comes {min(after) - eq[-1]:.2f} s before the next board: press the keys earlier, the result must stand for at least 1 s'})
    return out


def main():
    ap = argparse.ArgumentParser(description='Run all CAIIB stage checks')
    ap.add_argument('--bundle', required=True, help='Path to lesson bundle (e.g. video/stage/S00)')
    ap.add_argument('--cut', default=None, help='Path to rendered MP4 cut (optional if --skip-cut)')
    ap.add_argument('--audio', default=None, help='Path to enhanced WAV master (required with --cut)')
    ap.add_argument('--script', default=None, help='Path to spoken script markdown')
    ap.add_argument('--fps', type=float, default=30.0, help='Expected frame rate (30 or 60)')
    ap.add_argument('--out', required=True, help='Output JSON report path')
    ap.add_argument('--skip-cut', action='store_true', help='Run code/DOM/caption/sync checks only (pre-render)')
    args = ap.parse_args()

    # Auto-resolve script from stage.json if not passed
    stage_json = os.path.join(args.bundle, 'stage.json')
    stage_meta = json.load(open(stage_json, encoding='utf-8')) if os.path.exists(stage_json) else {}
    script_path = args.script or stage_meta.get('script')
    # the spoken words, for the checks on clipped and bare words: the script, or the bundle's own words.json. Without the script (always so with the
    # Geminis) those checks used to pass with 0 faults: ABM_A13 came as PASS with 223 clipped cards (2 Jan 2027)
    spoken = script_path if script_path and os.path.exists(script_path) else None
    if not spoken:
        import glob, tempfile
        for w in glob.glob(os.path.join(args.bundle, 'data', '*words.json')):
            L = {}
            for x in json.load(open(w, encoding='utf-8'))['words']: L.setdefault(x.get('line_id') or 'N0', []).append(x['word'])
            fd, spoken = tempfile.mkstemp(suffix='.md'); os.close(fd)
            open(spoken, 'w', encoding='utf-8').write('\n'.join(f'{k} · ' + ' '.join(v) for k, v in L.items()))
    if stage_meta.get('look') == 'room' and not spoken:
        report['failures'] += [{'check': 'bare_words', 'time': 0, 'ts': '-', 'detail': 'No data/<id>_words.json in the bundle, so the words on the board cannot be checked. Put it there and run again.'}]

    report = {
        'bundle': args.bundle,
        'lesson_id': stage_meta.get('id', ''),
        'passed': True,
        'summary': {},
        'failures': [],
    }

    # 1. Caption vs script check
    cap_res = run_caption_checks(args.bundle, script_path)
    report['summary']['captions'] = {
        'passed': cap_res['passed'],
        'cues_checked': cap_res['cues_checked'],
        'failures': len(cap_res['failures']),
    }
    report['failures'].extend(cap_res['failures'])

    # 1b. The course font is really loaded (AR r3, 26 Dec 2026: named in the CSS, never loaded, so the runner drew another font)
    import glob, re
    src = '\n'.join(open(f, encoding='utf-8', errors='ignore').read() for e in ('html', 'css', 'js')
                    for f in glob.glob(os.path.join(args.bundle, '**', '*.' + e), recursive=True) if 'node_modules' not in f)
    faces = {x.replace(' ', '').lower() for x in re.findall(r'@font-face\s*\{[^}]*?font-family:\s*["\']?([\w ]+)', src)}
    if 'dmsans' not in faces:
        report['failures'].append({'check': 'font_not_loaded', 'time': 0, 'ts': '0:00', 'detail':
            'DM Sans is named but no @font-face loads it. Add to the page style: @font-face { font-family: "DM Sans"; '
            'src: url("fonts/DMSans.ttf") format("truetype"); font-weight: 100 1000; } (the renderer puts the file there)'})

    # 2. DOM, empty boxes, empty board, calculator, and screen-measured pixel sync
    dom_res = asyncio.run(run_dom_and_sync_checks(args.bundle))
    report['summary']['dom_and_sync'] = {
        'passed': dom_res['passed'],
        'metrics': dom_res['metrics'],
        'failures': len(dom_res['failures']),
    }
    report['failures'].extend(dom_res['failures'])

    # 2b. What Claude mended by hand in Module C (29 Dec 2026): text wider than its box or on other text (fit.js), a calculator gone before its result is read
    if stage_meta.get('look') == 'room':
        extra = room_extras(args.bundle)
        report['summary']['fit_and_results'] = {'passed': not extra, 'failures': len(extra)}
        report['failures'].extend(extra)

    # 2c. Cards cut out of a spoken sentence (30 Dec 2026: six classes passed everything else with 60 to 135 of them each)
    if stage_meta.get('look') == 'room' and spoken:
        import clipped
        bad = clipped.scan(args.bundle, spoken); ok = len(bad) <= clipped.LIMIT
        report['summary']['whole_thoughts'] = {'passed': ok, 'failures': 0 if ok else len(bad)}
        if not ok:
            report['failures'] += [{'check': 'whole_thoughts', 'time': 0, 'ts': '-', 'detail': f'Card cut out of a spoken sentence: {x}. Write a short whole thought instead (rule, figure or example of that moment); a "Key Point · …" heading is never one.'} for x in bad]

    if stage_meta.get('look') == 'room':
        import clipped
        bad = clipped.spoken_sums(args.bundle); ok = len(bad) <= clipped.SPOKEN
        report['summary']['spoken_sums'] = {'passed': ok, 'failures': 0 if ok else len(bad)}
        if not ok: report['failures'] += [{'check': 'spoken_sums', 'time': 0, 'ts': '-', 'detail': f'Figures written as spoken words {x}. Write the whole step in figures, as on paper: "23 × 4 = 92", "95 ÷ 3 = 31.67".'} for x in bad]

    # 2d. Cards that say nothing (1 Jan 2027)
    if stage_meta.get('look') == 'room':
        import clipped
        bad = clipped.stumps(args.bundle, spoken) if spoken else []; ok = len(bad) <= clipped.STUMPS
        report['summary']['bare_words'] = {'passed': ok, 'failures': 0 if ok else len(bad)}
        if not ok: report['failures'] += [{'check': 'bare_words', 'time': 0, 'ts': '-', 'detail': f'Bare word {x}. {clipped.WHY}'} for x in bad]
        bad = clipped.empty(args.bundle); ok = len(bad) <= 2
        report['summary']['empty_cards'] = {'passed': ok, 'failures': 0 if ok else len(bad)}
        if not ok:
            report['failures'] += [{'check': 'empty_cards', 'time': 0, 'ts': '-', 'detail': f'Empty card {x}: it teaches nothing. Put there the figure, step or rule that the voice says at that moment (voice "seventy-five plus two hundred eighty is three hundred and fifty-five" -> "75 + 280 = 355"), or light up the card being spoken about, or reveal the next step later.'} for x in bad]

    # 2e. Before the render: stretches of 14 s and more in which nothing new comes on the board, read from the chapter files (1 Jan 2027)
    if args.skip_cut and stage_meta.get('look') == 'room':
        import clipped
        bad = clipped.stills(args.bundle)
        report['summary']['new_on_board'] = {'passed': not bad, 'failures': len(bad)}
        report['failures'] += bad

    # 3. Cut-level checks (freeze, 3-window enhanced audio correlation, noise floor, duration, fps)
    if not args.skip_cut and args.cut and args.audio:
        holds = []
        import glob
        for wp in sorted(glob.glob(os.path.join(args.bundle, 'data', '*_words.json'))):
            try:
                holds = json.load(open(wp, encoding='utf-8')).get('holds', []) or []
            except Exception:
                holds = []
            if holds:
                break
        cut_res = run_cut_checks(args.cut, args.audio, expected_fps=args.fps, holds=holds, clean=stage_meta.get('look') == 'room')
        report['summary']['cut'] = {
            'passed': cut_res['passed'],
            'metrics': cut_res['metrics'],
            'failures': len(cut_res['failures']),
        }
        report['failures'].extend(cut_res['failures'])

    # Sort all failures chronologically by timestamp
    report['failures'].sort(key=lambda f: (f.get('time', 0.0), f.get('check', '')))
    report['passed'] = len(report['failures']) == 0

    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    with open(args.out, 'w', encoding='utf-8') as f:
        json.dump(report, f, indent=2)

    # Print concise table to stdout
    print(f"=== CAIIB STAGE CHECKS ({args.bundle}) -> {'PASS' if report['passed'] else 'FAIL'} ===")
    for k, v in report['summary'].items():
        print(f"  {k:15s}: {'PASS' if v['passed'] else 'FAIL'} ({v['failures']} failures)")
    if report['failures']:
        print(f"\nFailures ({len(report['failures'])}):")
        for fl in report['failures']:
            print(f"  [{fl['ts']:>6s}] ({fl['check']}) {fl['detail']}")

    sys.exit(0 if report['passed'] else 1)


if __name__ == '__main__':
    main()
