#!/usr/bin/env python3
"""Puts a class made by hls.sh into our Cloudflare storage, where only the gate (app/stream/worker.js) can read it.
  r2_push.py <folder> <course>/<class>      master.m3u8 goes last, so a half-uploaded class never plays
  r2_push.py pack <course> <file.json>      the questions of a subject (/pack/<course>)
  r2_push.py file read/<course>/<class>.json|notes/<course>/<class>.pdf|print/<course>/<class>.pdf <file>   captions (captions.py) and notes to read (notes.py)
  r2_push.py rm <course>/<class>            takes it out again
The key for api.cloudflare.com is added by the session's proxy; it is never in the code."""
import json, os, re, sys, urllib.request
API, BUCKET = 'https://api.cloudflare.com/client/v4/accounts', 'officeros-videos'
FILES = [f'v{q}/{f}' for q in (1080, 720, 480) for f in ('all.m4s', 'list.m3u8')] + ['master.m3u8']
TYPE = {'m3u8': 'application/vnd.apple.mpegurl', 'm4s': 'video/iso.segment'}


def call(url, how='GET', body=None, kind='application/json', size=None):
    h = {'content-type': kind, **({'content-length': str(size)} if size else {})}
    with urllib.request.urlopen(urllib.request.Request(url, body, h, method=how), timeout=600) as r:
        d = json.load(r)
    if not d['success']:
        sys.exit(f"{how} refused: {d['errors']}")
    return d['result']


a = sys.argv[1:]
if len(a) == 3 and a[0] == 'pack' and re.fullmatch('[a-z]{2,8}(-free)?', a[1]):
    b = open(a[2], 'rb').read(); json.loads(b); call(f"{API}/{call(API)[0]['id']}/r2/buckets/{BUCKET}/objects/packs/{a[1]}.json", 'PUT', b, 'application/json', len(b)); sys.exit(print('in: the questions of', a[1]))
if len(a) == 3 and a[0] == 'file' and re.fullmatch(r'(read/[a-z]{2,8}/[A-Za-z0-9]{2,6}\.json|(notes|print)/[a-z]{2,8}/[A-Za-z0-9]{1,6}\.pdf)', a[1]):
    b = open(a[2], 'rb').read(); call(f"{API}/{call(API)[0]['id']}/r2/buckets/{BUCKET}/objects/{a[1]}", 'PUT', b, 'application/json' if a[1][-1] == 'n' else 'application/pdf', len(b)); sys.exit(print('in:', a[1]))
if len(a) != 2 or not re.fullmatch(r'[a-z]{2,8}/[A-Za-z0-9]{2,6}', a[1]):
    sys.exit(__doc__)
at = f"{API}/{call(API)[0]['id']}/r2/buckets/{BUCKET}/objects/{a[1]}/"
if a[0] == 'rm':
    for f in reversed(FILES):
        call(at + f, 'DELETE')
    sys.exit(print('taken out:', a[1]))
paths = {f: os.path.join(a[0], f) for f in FILES}
for f, p in paths.items():
    if not os.path.getsize(p) or os.path.getsize(p) > 299e6:  # Cloudflare's limit for one call is 300 MB
        sys.exit(f'{f}: empty, or over 299 MB')
for f, p in paths.items():
    with open(p, 'rb') as b:
        call(at + f, 'PUT', b, TYPE[f.rsplit('.')[-1]], os.path.getsize(p))
print('in:', a[1], round(sum(map(os.path.getsize, paths.values())) / 1e6), 'MB')
