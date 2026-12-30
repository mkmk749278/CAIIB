#!/usr/bin/env python3
"""hls_peak.py <folder>: ffmpeg writes the ceiling we allowed, about ten times what our plain pictures need, and the player would then
pick a poorer picture on a slow phone. This writes each quality's real peak into master.m3u8."""
import re, sys
o = sys.argv[1]
m = open(o + '/master.m3u8').read()


def real(x):
    pieces = re.findall(r'#EXTINF:([\d.]+),\s*#EXT-X-BYTERANGE:(\d+)', open(f'{o}/{x[2]}').read())
    return f'BANDWIDTH={int(1.1 * max(int(b) * 8 / max(float(s), 1) for s, b in pieces))}{x[1]}{x[2]}'


new, n = re.subn(r'BANDWIDTH=\d+(,.*\n)(.*)', real, m)
if n != 3:
    sys.exit(f'{n} qualities found, 3 expected')
open(o + '/master.m3u8', 'w').write(new)
