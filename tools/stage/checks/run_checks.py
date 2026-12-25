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
