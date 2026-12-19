#!/usr/bin/env python3
"""Generate a 12-frame 4x3 look sheet PNG from a rendered MP4 cut."""
import json, subprocess, sys


def main():
    if len(sys.argv) < 3:
        print("Usage: make_looksheet.py <cut.mp4> <out.png>")
        sys.exit(2)
    cut, out = sys.argv[1], sys.argv[2]
    info = json.loads(subprocess.check_output([
        'ffprobe', '-v', 'quiet', '-print_format', 'json', '-show_format', cut
    ]))
    dur = float(info['format']['duration'])
    step = dur / 12.0
    # Sample 12 frames at midpoints of 12 equal slices, scale each tile to 640x360, tile 4x3
    vf = f"fps=1/{step:.4f},scale=640:360,tile=4x3:margin=8:padding=8:color=#0B0E12"
    subprocess.run([
        'ffmpeg', '-y', '-loglevel', 'error', '-i', cut,
        '-vf', vf, '-frames:v', '1', out
    ], check=True)
    print(f"Look sheet written: {out}")


if __name__ == '__main__':
    main()
