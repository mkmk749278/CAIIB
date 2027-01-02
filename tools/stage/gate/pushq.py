import sys,json,pathlib,subprocess; sys.path.insert(0,'tools/gemini'); import handoff as h
d=pathlib.Path('.cache/pushq'); d.mkdir(exist_ok=True)
for j in range(6,14):
    n=f'HRM_QUOTES_{j}'; job={"action":"notify_claude","repo":h.REPO,"slug":h.wake_name(n),"task_type":"research","verdict":"DONE","doc_url":"<Drive link of from_gemini>","summary":"<one plain line>","issue":244}
    (d/n).mkdir(exist_ok=True); (d/n/'to_gemini.md').write_text(open(f'research/hrm/tasks/task_{n}_r1.md').read().replace('{now}',h.ist())+h.WAKE.format(slug=h.wake_name(n),job=json.dumps(job)))
