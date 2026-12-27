import subprocess,json,concurrent.futures as cf
from pathlib import Path
def d(*a): return subprocess.run(['tools/drive/drive.sh','rclone',*a],capture_output=True,text=True).stdout
def one(p):
    n=p.stem; L=json.loads(d('lsjson','--files-only',f'gd:_gemini/handoff/{n}') or '[]')
    r=max((f['ModTime'] for f in L if f['Name']=='to_gemini.md'),default=''); a=max((f['ModTime'] for f in L if f['Name'].startswith('from_gemini')),default='')
    if r and a<r: d('copyto',str(p),f'gd:_gemini/handoff/{n}/from_gemini_{n}.md'); return n+' closed'
    return n+' ok'
with cf.ThreadPoolExecutor(8) as ex: print('\n'.join(ex.map(one,sorted(Path('.cache/close').glob('*.md')))))
