#!/usr/bin/env python3
"""Give a class the board that builds up (2 Jan 2027, first done by hand in ABM_C11).

  python3 tools/stage/build_up.py ABM_C14

Changes only the class's shared.js, with the parts taken from video/stage/ABM_C11/shared.js:
  1. the small lines of a card stay and build up, the newest one lit (before: each new line wiped out the last);
  2. the figures of a sum stay above the question in the student's pause, also when they came as "stages";
  4. the % key of the calculator works (check with tools/stage/calc.js);
  3. the closing map shows each branch's question ("ask", "askAt") until its answer.
Run tools/stage/fields.js first, and the gate and the pictures after it. It says what it did and what it could not find.
"""
import difflib, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'video', 'stage')


def func(s, name):
    """The text of one function of shared.js (two spaces in front), or ''."""
    m = re.search(r'  function ' + name + r'\(.*?\n  \}\n', s, re.S)
    return m.group(0) if m else ''


def bodies(cid):
    """A card that says body, body2, body3 wrote each fact over the one before (ABM C29: "1 crore minimum" gave way to "raised in 2020"). Its lines now stay, one under the other."""
    import glob, json
    n = 0
    for f in sorted(glob.glob(f'{ROOT}/{cid}/chapters/*.js')):
        t = open(f).read()
        if '] = ' not in t: continue
        i = t.index('] = ') + 4
        try: scenes = json.loads(t[i:].rstrip().rstrip(';'))
        except ValueError: continue
        was = n
        for x in scenes:
            k = x.get('cards') or []
            if x.get('kind') != 'cards' or not 0 < len(k) < 4 or not any('body2At' in c for c in k) or any('big' in c or 'sub' in c for c in k): continue
            room = 32 if len(k) < 3 else 24
            for c in k:
                c['big'], c['label'] = c['label'], ''
                for a in ('', '2', '3', '4'):
                    if 'body' + a in c:
                        c['sub' + a] = c.pop('body' + a)
                        if len(c['sub' + a]) > room: print(f"LONG {cid} {x['t0']}: \"{c['sub' + a]}\" ({len(c['sub' + a])} letters, room for {room})")
                        if a: c[f'sub{a}At'] = c.pop(f'body{a}At')
                n += 1
        if n > was: open(f, 'w').write(t[:i] + json.dumps(scenes, ensure_ascii=False, indent=2) + ';\n')
    return n


def main(cid):
    good = open(f'{ROOT}/ABM_C11/shared.js').read()
    path = f'{ROOT}/{cid}/shared.js'
    s = open(path).read()
    said = []
    if 'renderRowsCard' not in s:
        old = func(s, 'renderCards')
        if old:
            s = s.replace(old, func(good, 'smallLines') + func(good, 'renderRowsCard') + '\n' + func(good, 'renderCards'))
            said.append('cards build up')
    if 'keptFigures' not in s:
        old = func(s, 'figOf')
        a = good.index('  function saidLines('); b = good.index('  function renderCalcSum(')
        new = s.replace(old, good[a:b], 1) if old else s
        x = re.search(r"      const g = sc\.given, keptGiven = \[\];.*?(?=      for \(const x of keptGiven\))", new, re.S)
        if old and x:
            s = new[:x.start()] + '      const keptGiven = keptFigures(sc.given, t);\n' + new[x.end():]
            said.append('figures stay')
        else:
            said.append('FIGURES: no place found, look by hand')
    old = func(s, 'renderMindMap')
    if old and 'b.ask' not in old:
        s = s.replace(old, func(good, 'renderMindMap'))
        said.append('map shows its questions (give each branch "ask" and "askAt")')
    s = s.replace("const stepH = steps.length <= 3 ? 114 : 92;\n    const stepGap = 18;",
                  "const stepH = steps.length <= 3 ? 114 : steps.length === 4 ? 92 : 76;\n    const stepGap = steps.length > 4 ? 10 : 18;")
    old, big = func(s, 'renderCalcSum'), func(good, 'renderCalcSum')  # boxes of a sum that fill the board (2 Jan 2027)
    if old and 'fitSize' not in old and 'keptFigures' in old and 'keptFigures' in s:
        was = open(f'{ROOT}/_shared/calcsum_before.js').read()
        if 'pickTimed(' in old:  # the newer form of the kit picks its timed texts in one line: keep those lines
            for a, b, var in ((r"      if \(sc\.given\.text2 && .*?pickStage\(gText, sc\.given\.stages, t\);\n", None, 'gText'),
                              (r"      if \(s\.text2 && .*?pickStage\(sText, s\.stages, t\);\n", None, 'sText'),
                              (r"      let fText = .*?pickStage\(fText, sc\.foot\.stages, t\);\n", None, 'fText')):
                line = re.search(r'      (?:let )?' + var + r' = pickTimed\(.*\n', old)[0]
                for which in ('was', 'big'):
                    t = was if which == 'was' else big
                    t, k = re.subn(a, lambda m: line, t, count=1, flags=re.S)
                    assert k == 1, (cid, var, which)
                    if which == 'was': was = t
                    else: big = t
        n = sum(x[0] in '+-' for x in difflib.unified_diff(was.split('\n'), old.split('\n'), n=0))
        if n <= 8:
            s = s.replace(old, big)
            said.append('sums fill the board')
        else:
            said.append(f'SUMS: this class draws them its own way ({n} lines differ), look by hand')
    for name in ('pickStage',):  # a helper the brought-in code calls (ABM C19 had none and stopped drawing)
        if name + '(' in s and f'function {name}(' not in s:
            s = s.replace('  function smallLines(', func(good, name) + '\n  function smallLines(', 1)
    steps = '// the steps of an answer stay and build up'
    if 'sc.aCues' in s and steps not in s and cid != 'ABM_C22' and os.path.exists(f'{ROOT}/ABM_C22/shared.js'):  # only the last line of an answer stood on the board: the figure itself was gone (ABM C22)
        from22 = open(f'{ROOT}/ABM_C22/shared.js').read()
        i = from22.index('      } else if ((sc.aCues || []).length) {')
        block = from22[i:from22.index('      } else {\n        svg += renderCard(170, movedOn', i)]
        place = '      } else {\n        svg += renderCard(170, movedOn'
        if s.count(place) == 1 and 'pickTimed(' in s:
            s = s.replace(place, block + place)
            said.append('steps of an answer stay')
    calc = f'{ROOT}/{cid}/room/calculator.js'
    if os.path.exists(calc) and "k === '%'" not in open(calc).read():
        open(calc, 'w').write(open(f'{ROOT}/ABM_C11/room/calculator.js').read())
        said.append('calculator with a working % key')
    if bodies(cid): said.append('facts on a card stay')
    if 'function renderRowsCard(' in s and 'c.label ? 128 : 104' not in s:
        s = s.replace('y="${y + 128}" text-anchor="middle"', 'y="${y + (c.label ? 128 : 104)}" text-anchor="middle"')
        s = s.replace('font-size="32" font-weight="${now ? 700 : 600}"', 'font-size="${Math.min(32, Math.floor((w - 40) / (0.485 * q[1].length)))}" font-weight="${now ? 700 : 600}"')
    open(path, 'w').write(s)
    print(cid, '; '.join(said) or 'nothing to do')


for c in sys.argv[1:]:
    main(c)
