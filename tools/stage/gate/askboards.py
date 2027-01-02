import sys,json,subprocess,os
sys.path[:0]=['tools/stage','tools/gemini']
import boards_job, chat_lane, ids
D='tools/drive/drive.sh'; out='.cache/askb'; os.makedirs(out,exist_ok=True)
for i in sys.argv[1:]:
    w=f'.cache/v/sto/{i}'; os.makedirs(w,exist_ok=True)
    if not os.path.exists(w+'/words.json'): subprocess.run([D,'pull',f'{ids.drv(i)}/stage/words.json',w],capture_output=True)
    t=boards_job.ask(i,json.load(open(w+'/words.json')))+chat_lane.DRIVE_DOOR
    os.makedirs(f'{out}/STAGE_{i}',exist_ok=True); open(f'{out}/STAGE_{i}/to_gemini_boards.md','w').write(t); print(i,len(t))
