import sys,io,contextlib,concurrent.futures as cf
sys.path.insert(0,'tools/gemini'); import handoff; from pathlib import Path
F=sorted(Path(sys.argv[1]).glob(sys.argv[2]))
def one(p):
    try: handoff.task(p.stem,'r1',244,str(p)); return 'ok'
    except SystemExit as e: return f'NO {p}: {e}'
b=io.StringIO()
with cf.ThreadPoolExecutor(6) as ex, contextlib.redirect_stdout(b): o=list(ex.map(one,F))
print(len(F),o)
