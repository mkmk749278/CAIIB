import json,subprocess as s
g=lambda u:json.loads(s.run(['gh','api','repos/mkmk749278/caiib/'+u],capture_output=True,text=True).stdout)
for st in ('in_progress','queued'):
  for r in g(f'actions/workflows/stage-render.yml/runs?status={st}&per_page=50')['workflow_runs']:
    J=g(f"actions/runs/{r['id']}/jobs?per_page=60")['jobs']; seg=[j for j in J if 'render_segment' in j['name']]
    art=g(f"actions/runs/{r['id']}/artifacts?per_page=1").get('total_count')
    print(r['id'],r['created_at'][11:16],r['display_title'],r['head_branch'],'seg done',sum(j['conclusion']=='success' for j in seg),'run',sum(j['status']=='in_progress' for j in J),'of',len(seg),[j['name'] for j in J if 'render_segment' not in j['name'] and j['status']!='completed'])
