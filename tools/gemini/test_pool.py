#!/usr/bin/env python3
"""Plays the pool's cases without Drive or mail:  python3 tools/gemini/test_pool.py"""
import sys; from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent)); import pool
MIN = 60; n = 0; hold = pool.CFG['hold']; pool.CFG['hold'] = 2  # the cases below play with lists of two
for c in pool.CFG['geminis'].values(): c.pop('skip', None)  # who gets jobs through GitHub changes; its own case is at the end
def job(asked, home='1', slug='X', **k): return dict(dict(repo='R', folder='F', name='to_gemini.md', slug=slug, asked=asked, id='i', answered=0, answer_id='', working=0, home=home, rules='', stage=slug.startswith('STAGE_')), **k)
def state(*on): return dict(held={}, last={}, tried={}, notify={}, geminis={g: dict(signed_in=g in on) for g in '123'})
def ok(name, got, want):
    global n; n += 1
    if got != want: sys.exit(f'FAIL {name}\n got  {got}\n want {want}')
T = 1_000_000.0; gives = lambda a: [(k, g) for x, k, g in a if x == 'give']
s = state('1', '2', '3'); J = {'a': job(T), 'b': job(T + 1), 'c': job(T + 2)}
ok('three jobs of one home go to three Geminis', gives(pool.decide(J, s, T + 9)), [('a', '1'), ('b', '2'), ('c', '3')])
J['d'] = job(T + 3); ok('a fourth waits behind the home one', gives(pool.decide(J, s, T + 60)), [('d', '1')])
ok('nothing is sent twice', gives(pool.decide(J, s, T + 120)), [])
J['b'].update(working=T + 100, answered=T + 200); ok('Gemini 2 is free: it takes the waiting job', gives(pool.decide(J, s, T + 240)), [('d', '2')])
s = state('1', '2', '3'); J = {'a': job(T)}; pool.decide(J, s, T)
ok('69 min without a start: wait', gives(pool.decide(J, s, T + 69 * MIN)), [])
ok('71 min without a start (limit reached): next Gemini', gives(pool.decide(J, s, T + 71 * MIN)), [('a', '2')])
J['e'] = job(T + 37 * MIN); ok('the silent one rests, a new job skips it', gives(pool.decide(J, s, T + 38 * MIN)), [('e', '3')])
J['a']['answered'] = J['e']['answered'] = T + 50 * MIN; pool.decide(J, s, T + 51 * MIN)
J['f'] = job(T + 160 * MIN); ok('after its rest it works again', gives(pool.decide(J, s, T + 161 * MIN)), [('f', '1')])
pool.PASSED = {}
s = state('1'); J = {'a': job(T), 'b': job(T + 1)}; pool.decide(J, s, T + 2); s['geminis']['1']['rest'] = T + 200 * MIN; J['b']['answered'] = T + 9; J['c'] = job(T + 10)
ok('an answer ends the rest', gives(pool.decide(J, s, T + 5 * MIN)), [('c', '1')])
s = state('1', '2'); J = {'a': job(T)}; pool.decide(J, s, T); J['a']['working'] = T + 5 * MIN
ok('working 50 min: leave it', gives(pool.decide(J, s, T + 55 * MIN)), [])
ok('silent 56 min after its last working note: move on', gives(pool.decide(J, s, T + 61 * MIN)), [('a', '2')])
s = state('1', '2', '3'); J = {}; who = []
for i in range(6):  # all of one project, each answered before the next comes
    J[f'r{i}'] = job(T + i * 600); who += [g for _, g in gives(pool.decide(J, s, T + i * 600 + 1))]; J[f'r{i}']['answered'] = T + i * 600 + 300; pool.decide(J, s, T + i * 600 + 301)
ok('jobs go round in turn, whatever the project', ''.join(who), '123123')
s = state('1', '2', '3', '4', '5'); s['geminis'].update({g: dict(signed_in=True) for g in '45'}); J = {f'j{i}': job(T + i) for i in range(5)}
ok('five signed in: five jobs, one each', ''.join(sorted(g for _, g in gives(pool.decide(J, s, T + 9)))), '12345')
s = state('1'); J = {'h': job(T, slug='POOL_HELLO_G2', answered=T + 9), 'a': job(T), 'b': job(T + 1)}
ok('an early sign-in counts', gives(pool.decide(J, s, T + 20)), [('a', '1'), ('b', '2')])
s = state('1'); J = {'a': job(T), 'b': job(T, home='2')}
ok('Geminis that have not signed in get nothing', gives(pool.decide(J, s, T)), [('a', '1'), ('b', '1')])
J['a']['working'] = T + MIN; ok('the waiting job has no clock yet', gives(pool.decide(J, s, T + 50 * MIN)), [])
J['a']['answered'] = T + 52 * MIN; pool.decide(J, s, T + 62 * MIN)
ok('its clock starts when the first is done', gives(pool.decide(J, s, T + 130 * MIN)), []); pool.decide(J, s, T + 133 * MIN); ok('then it runs out', 'b' in s['held'], False)
s = state('1', '2'); k = 'q'; J = {k: job(T, slug='STAGE_A1')}; pool.decide(J, s, T); J[k]['answered'] = T + 9; pool.decide(J, s, T + 10)
J = {k: job(T + 20, slug='STAGE_A1'), 'z': job(T + 11, working=T + 12)}; s['held'] = {'z': dict(g='1', asked=T + 11, given=T + 11)}
ok('a lesson round waits for its own builder', gives(pool.decide(J, s, T + 60)), [])
ok('but not for ever', gives(pool.decide(J, s, T + 31 * MIN)), [(k, '2')])
s = state('1'); J = {'a': job(T)}; pool.decide(J, s, T); J['a']['asked'] = T + 100
ok('a new round goes to the same Gemini', gives(pool.decide(J, s, T + 101)), [('a', '1')])
s = state('1', '2'); J = {'a': job(T, working=T + 5 * MIN)}; pool.decide(J, s, T + 20 * MIN)
ok('a job already being worked on is not moved after 30 min', gives(pool.decide(J, s, T + 58 * MIN)), [])
s = state('1'); J = {'X|1': job(T), 'X|2': job(T + 1), 'X|3': job(T + 2), 'Y|1': job(T + 9)}
ok('a project with no job yet goes ahead', gives(pool.decide(J, s, T + 9)), [('X|1', '1'), ('Y|1', '1')])
s = state(); J = {'h': job(T, slug='POOL_HELLO_G2')}; ok('sign-in goes to its own Gemini', gives(pool.decide(J, s, T)), [('h', '2')])
ok('and waits there, no second email', gives(pool.decide(J, s, T + 500 * MIN)), [])
tell = lambda a: [(x, g) for x, k, g in a if x in ('tell', 'calm')]
s = state('1', '2'); J = {'a': job(T)}; pool.decide(J, s, T); J['a']['working'] = T + 2 * MIN
ok('20 min of work: nobody is called', tell(pool.decide(J, s, T + 20 * MIN)), [])
ok('31 min: a note on the phone', tell(pool.decide(J, s, T + 31 * MIN)), [('tell', '1')]); ok('only one', tell(pool.decide(J, s, T + 40 * MIN)), [])
J['a']['answered'] = T + 41 * MIN; ok('its answer takes the note away', tell(pool.decide(J, s, T + 42 * MIN)), [('calm', '1')])
s = state('1'); J = {'a': job(T), 'b': job(T + 1)}; pool.decide(J, s, T + 2)
ok('no start in 16 min: one note, not one for the job behind it', tell(pool.decide(J, s, T + 16 * MIN)), [('tell', '1')])
night = T + 5 * 3600; s = state('1'); J = {'a': job(night)}; pool.decide(J, s, night); ok('no note at night', tell(pool.decide(J, s, night + 20 * MIN)), [])
s = state('1', '2'); J = {'a': job(T)}; s['tried'] = {'a': ['1', '2', '1', '2']}
ok('four tries: Claude is told', pool.decide(J, s, T), [('stuck', 'a', '')]); ok('once', pool.decide(J, s, T + 1), [])
f = lambda p, t: dict(Path=p, t=t, ID=p); r = lambda fs, **k: {(x[0], x[1]): (x[2], bool(x[4]), bool(x[6])) for x in pool.requests_in(fs, **k)}
ok('an add-on to a plain request is answered by its next part', r([f('P/to_gemini.md', 1), f('P/from_gemini_P_r1.docx', 2), f('P/to_gemini_add1.md', 3), f('P/from_gemini_P_r1_part2.docx', 4)]), {('P', 'to_gemini.md'): (3, True, False)})
ok('film files', r([f('t/handoff/to_gemini_audio.md', 5), f('t/handoff/from_gemini_feel.docx', 9), f('t/handoff/to_gemini_feel.md', 3), f('t/handoff/to_gemini_feel_add1.md', 6), f('m/handoff/to_gemini.md', 4), f('m/handoff/from_gemini.docx', 3), f('m/handoff/working_G2.md', 5)]),
   {('t/handoff', 'to_gemini_audio.md'): (5, False, False), ('t/handoff', 'to_gemini_feel.md'): (6, True, False), ('m/handoff', 'to_gemini.md'): (4, False, True)})
ok('CAIIB answers with a round', r([f('ABM/to_gemini.md', 4), f('ABM/from_gemini_ABM_r6.md.docx', 7)]), {('ABM', 'to_gemini.md'): (4, True, False)})
ok('a stage zip counts', r([f('STAGE_A16b/to_gemini.md', 4)], box=[('A16b_r1.zip', 8)]), {('STAGE_A16b', 'to_gemini.md'): (4, True, False)})
ok('another lesson\'s zip does not', r([f('STAGE_A16/to_gemini.md', 4)], box=[('A16b_r1.zip', 8)]), {('STAGE_A16', 'to_gemini.md'): (4, False, False)})
A = 'from_gemini_ABM_PLAN_A_r1'
ok('part 1 of 3 is not the whole answer', pool.missing([A + '.md.docx'], f'({A}_part2.md) ... ({A}_part3.md)', A + '.md.docx'), [2, 3])
ok('all parts saved', pool.missing([A + '.md.docx', A + '_part2.md.docx', A + '_part3.md.docx'], f'{A}_part2 {A}_part3', A + '_part3.md.docx'), [])
ok('another task\'s part2 in the text does not count', pool.missing([A + '.md'], 'read gemini_ABM_FACTS_AB_r1_part2.md', A + '.md'), [])
ok('an older round does not count', pool.missing([A + '.md', 'from_gemini_ABM_PLAN_A_r2.md'], 'Part 1 of 2: x', 'from_gemini_ABM_PLAN_A_r2.md'), [2])
s = state('1', '2'); J = {'a': job(T)}; pool.decide(J, s, T); J['c'] = job(T + 1); pool.decide(J, s, T + 2); s['held']['c']['g'] = '1'; J['c']['answered'] = T + 40 * MIN
ok('a job left behind for a newer one goes to another Gemini', gives(pool.decide(J, s, T + 75 * MIN)), [('a', '2')])
ok('and the one that left it does not rest', s['geminis']['1'].get('rest', 0), 0)
s = state('1'); J = {'p': job(T), 'x': job(T + 5)}; J['p']['slug'] = 'ABFM_PLAN_C1'; J['x']['slug'] = 'ABFM_SCRIPT_A02'
ok('a class script goes ahead of an older plan', gives(pool.decide(J, s, T + 9))[0], ('x', '1'))
s = state('1', '2', '3'); L = 'BRBL_LISTEN_C29'; J = {'x': job(T, slug=L)}; pool.decide(J, s, T); J['x']['answered'] = T + 9; pool.decide(J, s, T + 10)
s['geminis']['2']['last_given'] = s['geminis']['3']['last_given'] = T + 50; J['x'].update(asked=T + 60, answered=T + 9)
ok('the second listen of a class goes to other ears', gives(pool.decide(J, s, T + 61)), [('x', '2')])
s = state('1', '2'); J = {'a': job(T, slug='JAIIB_PPB_LISTEN_A05_r4a'), 'b': job(T + 1, slug='JAIIB_PPB_LISTEN_A05_r4b'), 'c': job(T + 2, slug='JAIIB_PPB_LISTEN_A05b_r1a')}
g = dict(gives(pool.decide(J, s, T + 3))); ok('two listens of one round: two Geminis', {g['a'], g['b']}, {'1', '2'})
s = state('1', '2'); s['heard'] = {L: ['1']}; s['geminis']['2']['rest'] = T + 9e9; J = {'x': job(T, slug=L)}
ok('the other one sleeps: wait', gives(pool.decide(J, s, T + 3600)), []); ok('but not for ever: 8 hours', gives(pool.decide(J, s, T + 8.1 * 3600)), [('x', '1')])
s = state('1', '2'); s['heard'] = {L: ['1', '2']}; ok('all have heard it: anybody', len(gives(pool.decide({'x': job(T, slug=L)}, s, T))), 1)
pool.PASSED = {L: ['1']}; s = state('1', '2', '3'); s['heard'] = {L: ['1', '3']}; s['geminis']['2']['rest'] = T + 9e9; J = {'x': job(T, slug=L)}
ok('mended class: fresh ears first', gives(pool.decide(J, s, T + 3600)), []); ok('after two hours one that did not pass it', gives(pool.decide(J, s, T + 2.1 * 3600)), [('x', '3')])
s = state('1', '2'); s['heard'] = {L: ['1']}; s['geminis']['2']['rest'] = T + 9e9; ok('never the one that passed it', gives(pool.decide(J, s, T + 30 * 3600)), []); pool.PASSED = {}
ok('A05 is not A05b', pool.cls('JAIIB_PPB_LISTEN_A05_r4a') == pool.cls('JAIIB_PPB_LISTEN_A05b_r1a'), False)
pool.CFG['hold'] = 4; s = state('1', '2'); J = {f'j{i}': job(T + i) for i in range(9)}; w = [g for _, g in gives(pool.decide(J, s, T + 20))]
ok('lists of four: eight of nine jobs given, four each', (w.count('1'), w.count('2')), (4, 4)); ok('the real setting is a sane number', 2 <= hold <= 6, True)
s = state('1'); pool.CFG['hold'] = 1; J = {'a': job(T, slug='BRBL_LISTEN_D01'), 'b': job(T + 9, slug='STAGE_AR')}
ok('a stage video goes before an older listen', gives(pool.decide(J, s, T + 20)), [('b', '1')])
s = state('1', '2'); pool.CFG['hold'] = 4; J = {'a': job(T, slug='STAGE_AR'), 'b': job(T + 1, slug='STAGE_B01')}
s['held'] = {k: dict(g='1', asked=J[k]['asked'], given=T) for k in J}; s['held']['l'] = dict(g='1', asked=T, given=T - 9 * MIN); J['l'] = job(T, slug='BRBL_LISTEN_D01')
pool.decide(J, s, T + 31 * MIN); ok('two videos behind a listen with one Gemini: they do not both stay there', len({s['held'][k]['g'] for k in 'ab' if k in s['held']} - {'1'}), 1)
s = state('1', '2'); pool.CFG['hold'] = 4; s['geminis']['1']['free_at'] = T; s['geminis']['2']['free_at'] = T - 9 * 3600
J = {f'j{i}': job(T + i) for i in range(4)}; J['v'] = job(T + 9, slug='STAGE_B01'); s['held'] = {k: dict(g='2', asked=J[k]['asked'], given=T + 9) for k in J}
pool.decide(J, s, T + 20); ok('a Gemini silent for hours keeps one job as a test, and no video', [k for k in s['held'] if s['held'][k]['g'] == '2'], ['j0'])
ok('the video goes to the one that saves', s['held']['v']['g'], '1')
J['j0']['answered'] = T + 60; J.update({f'n{i}': job(T + 61 + i) for i in range(6)}); pool.decide(J, s, T + 70); ok('after its next answer it gets a full list again', sum(h['g'] == '2' for h in s['held'].values()) > 1, True)
s = state('1', '2'); J = {'a': job(T, slug='BRBL_LISTEN_D01', repo='CAIIB'), 'b': job(T, slug='BRBL_LISTEN_D01b', repo='CAIIB')}; F = lambda i, name, t: dict(ID=i, Name=name, t=t)
B = [F('1', 'from_gemini_BRBL_LISTEN_D01_r3.md.docx', T + 9), F('2', 'from_gemini_BRBL_LISTEN_D01_r2.md', T - 9), F('3', 'notes.md', T + 9)]
ok('an answer in its own folder is collected once, for the right class', [x[1] for x in pool.pickup(s, J, {'2': B})], ['1']); ok('not twice', pool.pickup(s, J, {'2': B}), [])
pool.CFG['hold'] = 4; J['v'] = job(T, slug='STAGE_B02'); s['held'] = {}; pool.decide(J, s, T + 9); ok('no video for the one with its own folder', s['held']['v']['g'], '1')
pool.pickup(s, J, {'2': None}); ok('folder not shared yet: nothing changes', s['geminis']['2']['box'], False)
pool.CFG['geminis']['1']['skip'] = 'JAIIB_'; pool.PASSED = {}; s = state('1', '2'); J = {'x': job(T, slug='JAIIB_AFM_LISTEN_B04_r4a'), 'y': job(T + 1, slug='OTHER')}
ok('a job that goes through GitHub is not given in Drive', sorted(gives(pool.decide(J, s, T + 3))), [('x', '2'), ('y', '1')])
import chat_lane
pool.CFG['chat'] = 'NOTES_|.*_LISTEN_'; pool.CFG['hold'] = 2; pool.CFG['geminis']['1'].pop('skip', 0); pool.CFG['geminis']['1']['chat'] = True; [pool.CFG['geminis'][g].pop('chat', 0) for g in '2345']
s = state('1', '2'); J = {f'q{i}': job(T + i, slug=f'QUIZ_A{i}') for i in range(8)}; J.update({f'n{i}': job(T + 20 + i, slug=f'NOTES_A{i}') for i in range(2)})
for j in J.values(): j['repo'] = 'CAIIB'
pool.decide(J, s, T + 40); ok('jobs of the open chat go to the Gemini that has one, beside its others', [s['held'][k]['g'] for k in ('n0', 'n1')], ['1', '1'])
ok('never questions in public', [chat_lane.may(pool.CFG, dict(repo='CAIIB', slug=x)) for x in ('QUIZ_ABM_A01', 'SOLVE_ABM_A01', 'HRM_RECALLS_2', 'VOICE_ABM_A07', 'STAGE_ABM_A01', 'NOTES_BFM_A05')], [False] * 5 + [True])
ok('no address in public', chat_lane.request('x' * 300 + ' a.b@example.com'), None); ok('steps about Drive are cut', 'Studio-Queue' in chat_lane.request('x' * 300 + '\n## When you are done\nStudio-Queue'), False)
s['chat_last'] = {'1': T + 79 * MIN}; pool.decide(J, s, T + 80 * MIN); ok('nothing is taken from a chat that works', [s['held'][k]['g'] for k in ('n0', 'n1')], ['1', '1'])
s['held']['n0']['g'] = s['held']['n1']['g'] = '2'; s['tried'] = {'n0': ['1']}; pool.decide(J, s, T + 81 * MIN); ok('a working chat gets what others have not begun', [s['held'][k]['g'] for k in ('n0', 'n1')], ['1', '1'])
ok('the writer of the notes does not check them', pool.heard_by('c', {'c': dict(slug='NOTESCHECK_BFM_A09'), 'w': dict(slug='NOTES_BFM_A09')}, {'held': {}, 'last': {'w': '3'}}), {'3'})
text = 'y' * 300; J = {'a': dict(job(T, slug='NOTES_A1'), repo='CAIIB', name='to_gemini_r2.md', folder='F')}; kept = {}; s = dict(held={'a': dict(g='2')})
chat_lane.api = lambda p, *a: [dict(name=chat_lane.key(J['a']) + '.md', sha='1')] if p.startswith('contents') else dict(content=chat_lane.base64.b64encode(text.encode()).decode())
ok('an answer on GitHub is carried to its request once', (chat_lane.collect(pool.CFG, s, J, kept.__setitem__), chat_lane.collect(pool.CFG, s, J, kept.__setitem__), kept, s['held']['a']['g']), ([chat_lane.key(J['a']) + '.md'], [], {'F/from_gemini_r2.md': text}, '1'))
print(f'pool: {n} cases PASS')
