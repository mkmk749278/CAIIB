#!/usr/bin/env python3
"""What Modal has cost this month, by list prices. One small file a job in Drive BFM/_shared/modal/<month>/, the amount in its name, so jobs side by side never overwrite each other.
  book.py left            dollars left under our own limit (LIMIT; the free plan gives 30 a month)
  book.py add <name> <usd>
ACCOUNT=modal2 in front: the same for Priyanka's own account (each account has its own free credit and its own book)"""
import os, re, subprocess, sys, tempfile, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; LIMIT = 26.0; D = f"BFM/_shared/{os.environ.get('ACCOUNT') or 'modal'}/{time.strftime('%Y-%m', time.gmtime())}"
def left():
    r = subprocess.run([R / 'tools/drive/drive.sh', 'rclone', 'lsf', f'gd:{D}'], capture_output=True, text=True)
    if r.returncode and 'not found' not in r.stderr: return 0.0   # the book cannot be read: spend nothing
    return LIMIT - sum(float(x) for x in re.findall(r'_usd([\d.]+)\.txt', r.stdout))
if __name__ == '__main__':
    if sys.argv[1] == 'left': print(f'{left():.2f}')
    else:
        f = Path(tempfile.mkdtemp()) / f'{re.sub(r"[^A-Za-z0-9]+", "-", sys.argv[2])}_{int(time.time())}_usd{float(sys.argv[3]):.3f}.txt'; f.write_text(f.name + '\n')
        subprocess.run([R / 'tools/drive/drive.sh', 'push', D, str(f)], check=True, stdout=subprocess.DEVNULL)
