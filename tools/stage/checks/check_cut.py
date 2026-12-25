#!/usr/bin/env python3
"""Cut-level checks: still board (band 3 freeze >= 6s), enhanced audio correlation (3 windows), noise floor < -70 dBFS, length +-0.1s, fps."""
import json, re, subprocess, sys
import numpy as np


def fmt_ts(sec: float) -> str:
    m = int(sec // 60)
    s = sec - m * 60
    return f"{m}:{s:04.1f}"


def probe(path: str):
    raw = subprocess.check_output([
        'ffprobe', '-v', 'quiet', '-print_format', 'json',
        '-show_format', '-show_streams', path
    ])
    return json.loads(raw)


def load_pcm(path: str, start: float = None, dur: float = None):
    cmd = ['ffmpeg', '-v', 'quiet']
    if start is not None:
        cmd += ['-ss', f'{start:.3f}']
    cmd += ['-i', path]
    if dur is not None:
        cmd += ['-t', f'{dur:.3f}']
    cmd += ['-ac', '1', '-ar', '16000', '-f', 'f32le', '-']
    raw = subprocess.check_output(cmd)
    return np.frombuffer(raw, dtype=np.float32)


def outside_holds(st: float, du: float, holds) -> float:
    """Seconds of [st, st+du) that fall outside the lesson's question holds."""
    left = du
    for h in holds or []:
        a, b = max(st, h['start']), min(st + du, h['start'] + h['dur'])
        if b > a:
            left -= b - a
    return left


def run_cut_checks(cut_path: str, audio_path: str, expected_fps: float = 30.0, holds=None, clean=False):
    failures = []
    pc = probe(cut_path)
    pm = probe(audio_path)

    dc = float(pc['format']['duration'])
    dm = float(pm['format']['duration'])
    vstream = next(s for s in pc['streams'] if s['codec_type'] == 'video')
    w = int(vstream['width'])
    h = int(vstream['height'])
    num, den = map(int, vstream['r_frame_rate'].split('/'))
    fps = num / den

    # 1. Duration & FPS
    if abs(dc - dm) > 0.1:
        failures.append({
            'check': 'duration',
            'time': 0.0,
            'ts': '0:00.0',
            'detail': f"Cut duration {dc:.2f}s differs from master {dm:.2f}s by {abs(dc-dm):.3f}s (> 0.1s)",
        })
    if abs(fps - expected_fps) > 0.05:
        failures.append({
            'check': 'fps',
            'time': 0.0,
            'ts': '0:00.0',
            'detail': f"Cut fps is {fps:.2f}, expected {expected_fps:.2f}",
        })

    # The clean look (AR and Module B on; stage.json "look": "room"): a picture appears with the voice and then stands still, so that
    # he can read and think. The owner's chosen cut (TA05 r1) stands still for up to 13.5 s. With the old 6 s limit B01 r2 slid
    # tinted stripes behind every card only to pass (25 Dec 2026).
    limit, least = (14.0, 0.01) if clean else (6.0, 0.03)

    # 2. Still board check (Band 3: y 120..530 on 720 stage, scaled proportionally)
    sy = h / 720.0
    crop_h = int(round(410 * sy))
    crop_y = int(round(120 * sy))
    p = subprocess.run([
        'ffmpeg', '-hide_banner', '-i', cut_path,
        '-vf', f'crop={w}:{crop_h}:0:{crop_y},freezedetect=n=0.001:d=6',
        '-f', 'null', '-'
    ], capture_output=True, text=True)
    freeze_starts = re.findall(r'freeze_start:\s*([0-9.]+)', p.stderr)
    freeze_durs = re.findall(r'freeze_duration:\s*([0-9.]+)', p.stderr)
    for idx, fs in enumerate(freeze_starts):
        ft = float(fs)
        fd = float(freeze_durs[idx]) if idx < len(freeze_durs) else 6.0
        if outside_holds(ft, fd, holds) < limit:
            continue  # a question pause: the board stays still on purpose, the countdown ring moves
        failures.append({
            'check': 'still_board',
            'time': round(ft, 2),
            'ts': fmt_ts(ft),
            'detail': f"Band 3 frozen for {fd:.2f}s starting at {fmt_ts(ft)} (>= {limit:g}s)",
        })

    # 2b. Board-beat check (2026-12-19): freezedetect misses boards kept "alive" only by idle
    # glow / blink / pulse. A real beat changes at least 3 % of Band 3 (pixels moving > 16 grey
    # levels against the frame where the stretch began). 6 s with no such change = a still board
    # to the viewer (Gemini's full-motion review of S00 r2 found these at 0:28, 1:43, 4:38, 4:59).
    bw, bh = 320, 103
    pb = subprocess.run([
        'ffmpeg', '-loglevel', 'error', '-i', cut_path,
        '-vf', f'crop={w}:{crop_h}:0:{crop_y},fps=4,scale={bw}:{bh},format=gray',
        '-f', 'rawvideo', '-'
    ], capture_output=True)
    frames = np.frombuffer(pb.stdout, np.uint8)
    if frames.size >= bw * bh:
        frames = frames[: (frames.size // (bw * bh)) * bw * bh].reshape(-1, bh, bw).astype(np.int16)
        stretches = []
        anchor = 0
        for i in range(1, len(frames)):
            if (np.abs(frames[i] - frames[anchor]) > 16).mean() > least:
                if (i - anchor) / 4.0 >= limit:
                    stretches.append((anchor / 4.0, (i - anchor) / 4.0))
                anchor = i
        if (len(frames) - anchor) / 4.0 >= limit:
            stretches.append((anchor / 4.0, (len(frames) - anchor) / 4.0))
        for st, du in stretches:
            if st >= dc - 20.0:
                continue  # YouTube end-screen zone (last 20 s): the end card is meant to hold still
            if outside_holds(st, du, holds) < limit:
                continue  # question pause (2026-12-20): options must stay identical and still; band 2's ring is the motion
            failures.append({
                'check': 'no_board_beat',
                'time': round(st, 2),
                'ts': fmt_ts(st),
                'detail': f"Band 3 shows no real beat (< {least * 100:g} % of the board changes) for {du:.1f}s from {fmt_ts(st)}: show the next thing the voice says (no movement for its own sake)",
            })

    # 3. Audio correlation over THREE 10s windows (early 15%, mid 50%, late 85%)
    corrs = []
    for frac in (0.15, 0.50, 0.85):
        ws = max(0.0, min(dm - 10.5, dm * frac))
        ac = load_pcm(cut_path, ws, 10.0)
        am = load_pcm(audio_path, ws, 10.0)
        n = min(len(ac), len(am))
        c = float(np.corrcoef(ac[:n], am[:n])[0, 1]) if n > 100 else 0.0
        corrs.append({'window_start': round(ws, 1), 'corr': round(c, 4)})
        if c <= 0.9:
            failures.append({
                'check': 'audio_match',
                'time': round(ws, 2),
                'ts': fmt_ts(ws),
                'detail': f"Audio correlation {c:.4f} <= 0.90 in 10s window at {fmt_ts(ws)} (raw or mismatched take?)",
            })

    # 4. Full-file silence noise floor (< -70 dBFS at 5th percentile of 100ms RMS frames)
    full = load_pcm(cut_path)
    win = 1600
    frames = full[:(len(full) // win) * win].reshape(-1, win)
    rms = np.sqrt(np.mean(frames ** 2, axis=1) + 1e-12)
    nf_db = float(20.0 * np.log10(np.percentile(rms, 5)))
    if nf_db >= -70.0:
        failures.append({
            'check': 'audio_noise_floor',
            'time': 0.0,
            'ts': '0:00.0',
            'detail': f"Silence noise floor is {nf_db:.1f} dBFS (>= -70 dBFS; hiss or unenhanced take)",
        })

    return {
        'passed': len(failures) == 0,
        'metrics': {
            'duration_cut': round(dc, 3),
            'duration_master': round(dm, 3),
            'fps': round(fps, 2),
            'resolution': f'{w}x{h}',
            'audio_correlations': corrs,
            'noise_floor_dbfs': round(nf_db, 1),
            'freezes_ge_6s': len(freeze_starts),
        },
        'failures': failures,
    }


if __name__ == '__main__':
    fps = float(sys.argv[3]) if len(sys.argv) > 3 else 30.0
    res = run_cut_checks(sys.argv[1], sys.argv[2], fps)
    print(json.dumps(res, indent=2))
    sys.exit(0 if res['passed'] else 1)
