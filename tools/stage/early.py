"""python3 tools/stage/early.py ABM_A10 : in every question, the lines that stand on the board before the answer is given (read them for a give-away; ABM A10, 2 Jan 2027)"""
import sys, json, glob
i = sys.argv[1]
for f in sorted(glob.glob(f'video/stage/{i}/chapters/*.js')):
    t = open(f).read(); k = t.index('= [') + 2
    try: L = json.loads(t[k:t.rindex(';')])
    except Exception: print(f, 'not a plain list'); continue
    for s in L:
        if s['kind'] != 'question': continue
        r = s.get('revealAt', 9e9)
        e = [x['text'] for x in s.get('subBeats', []) + s.get('foots', []) if x['t'] < r] + [s.get('subPrompt', {}).get(x, '') for x in ('text', 'text2')] + [o['text'] for o in s.get('options', [])]
        print(f"{s['t0']:.0f} {s['question']}\n     before: {' | '.join(x for x in e if x)}\n     answer: {s.get('answer')}")
