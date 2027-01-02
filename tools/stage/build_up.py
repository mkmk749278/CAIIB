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


ROWS = r"""  function renderRowsCard(x, y, w, h, c, cfg, t, op, rowMax, pitch) {   // a long fact takes two lines, never smaller letters (ABM C25)
    const st = toneStyle(c.tone || 'neutral'), big = String(cfg.big || ''), mid = x + w / 2, two = pitch > 80, rh = pitch - 12;
    const all = smallLines(c).filter((q) => q[0] <= t).slice(-rowMax);
    const size = Math.min(big.length > 12 ? 42 : 54, Math.floor((w - 40) / (0.60 * Math.max(1, big.length))));
    let g = `<g data-card="true" opacity="${op.toFixed(3)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${st.bg}" stroke="${st.border}" stroke-width="2.5"/>`;
    if (c.label) g += `<text x="${mid}" y="${y + 48}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(c.label)}</text>`;
    g += `<text x="${mid}" y="${y + (c.label ? 112 : 84)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${size}" font-weight="800" fill="${c.tone === 'neutral' ? P.ink : st.fg}">${esc(big)}</text>`;
    all.forEach((q, i) => {
      const ry = y + (c.label ? 136 : 116) + i * pitch, now = i === all.length - 1, ro = fade(t, q[0], 0.22), L = rowLines(q[1], w);
      g += `<g ${now ? '' : 'data-skip-word-count="1"'} opacity="${ro.toFixed(3)}"><rect x="${x + 10}" y="${ry}" width="${w - 20}" height="${rh}" rx="12" fill="${now ? st.border : P.panelSoft}" fill-opacity="${now ? 0.45 : 0.6}" stroke="${now ? st.fg : P.neutralBorder}" stroke-width="${now ? 2.5 : 1.5}"/><text text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="${now ? 700 : 600}" fill="${now ? P.ink : P.muted}">${L.map((l, k) => `<tspan x="${mid}" y="${ry + rh / 2 + 11 + (k - (L.length - 1) / 2) * 40}">${esc(l)}</tspan>`).join('')}</text></g>`;
    });
    return g + '</g>';
  }
  function rowLines(text, w) {
    const s = String(text), room = Math.floor((w - 36) / 16.2);
    if (s.length <= room || !s.includes(' ')) return [s];
    let best = 0;
    const dot = [...s.matchAll(/ [·→—] /g)].map((m) => m.index).filter((i) => i <= room && s.length - i - 3 <= room).sort((a, b) => Math.abs(a - s.length / 2) - Math.abs(b - s.length / 2))[0];
    if (dot) return s[dot + 1] === '→' ? [s.slice(0, dot), s.slice(dot + 1)] : [s.slice(0, dot + 2), s.slice(dot + 3)];
    for (let i = 0; i < s.length; i++) if (s[i] === ' ' && Math.abs(i - s.length / 2) < Math.abs(best - s.length / 2)) best = i;
    return [s.slice(0, best), s.slice(best + 1)];
  }
"""


def two_lines(s):
    if 'function renderRowsCard(' not in s or 'function rowLines(' in s: return s
    a = s.index('  function renderRowsCard('); b = s.index('  function renderCards(', a); s = s[:a] + ROWS + '\n' + s[b:]
    old = 'if (rows) { h = 174 + rowMax * 76; y = topY + (availH - h) / 2; }'
    assert s.count(old) == 1
    s = s.replace(old, 'const pitch = rows && cards.some((k) => smallLines(k).some((q) => rowLines(q[1], w).length > 1)) ? 98 : 76, rowsHere = pitch > 80 ? Math.min(3, rowMax) : rowMax;\n      if (rows) { h = (cards.some((k) => k.label) ? 148 : 128) + rowsHere * pitch; y = topY + (availH - h) / 2; }')
    return s.replace('renderRowsCard(x, y, w, h, c, activeCfg, t, op, rowMax)', 'renderRowsCard(x, y, w, h, c, activeCfg, t, op, rowsHere, pitch)')


LIST_OLD = """        svg += renderCard(130, y0 + i * (h + gap), 1020, h, {
          text: (it.text3"""
LIST_NEW = """        const said = [[it.t, it.text], [it.text2At, it.text2], [it.text3At, it.text3]].filter((q) => q[1] && q[0] != null && q[0] <= t).slice(-2);
        if (said.length > 1) {   // the second line joins the first instead of wiping it out (ABM D02, 2 Jan 2027)
          const st = toneStyle(it.tone || 'gold'), y = y0 + i * (h + gap);
          svg += `<g data-card="true" opacity="${op.toFixed(3)}"><rect x="130" y="${y}" width="1020" height="${h}" rx="18" fill="${st.bg}" stroke="${isLatest ? st.fg : st.border}" stroke-width="${isLatest ? 3.5 : 2.5}"/>` + said.map((q, k) => `<text x="640" y="${y + h / 2 + 11 + (k - 0.5) * 42}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${k ? st.fg : P.ink}" opacity="${fade(t, q[0], 0.2).toFixed(3)}">${esc(q[1])}</text>`).join('') + '</g>';
          continue;
        }
"""


def lists(s):
    return s.replace(LIST_OLD, LIST_NEW + LIST_OLD) if s.count(LIST_OLD) == 1 and LIST_NEW not in s else s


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
            room = 52 if len(k) < 3 else 42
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
    s = lists(two_lines(s))
    open(path, 'w').write(s)
    print(cid, '; '.join(said) or 'nothing to do')


for c in sys.argv[1:]:
    main(c)
