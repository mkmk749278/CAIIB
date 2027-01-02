import sys,json,pathlib,shutil; sys.path.insert(0,'tools/gemini'); import handoff as h
d=pathlib.Path('.cache/pushg'); d.mkdir(exist_ok=True)
for n in sys.argv[1:]:
    job={"action":"notify_claude","repo":h.REPO,"slug":h.wake_name(n),"task_type":"research","verdict":"DONE","doc_url":"<Drive link of from_gemini>","summary":"<one plain line>","issue":244}
    o=d/n; o.mkdir(exist_ok=True); (o/'to_gemini.md').write_text(open(f'research/hrm/tasks/task_{n}_r1.md').read().replace('{now}',h.ist())+h.WAKE.format(slug=h.wake_name(n),job=json.dumps(job)))
    for f in pathlib.Path(f'.cache/proof_hrm/{n}').glob('*'): shutil.copy(f,o)
    shutil.copy('research/hrm/syllabus_official.md',o)
