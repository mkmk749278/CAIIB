#!/usr/bin/env python3
"""bell.py <ID>: gives a bundle the board kind "bell": the normal curve drawn on the left, the lines of a card or a sum beside it (2 Jan 2027: the class on the
normal curve, ABM A12, had come without one bell, while the voice says "always draw a rough bell first"). Then write scenes like
{"kind": "bell", "heading": …, "given": {"t", "text"}, "steps": [{"t", "text", "tone"}],
 "bell": {"t": when it is drawn, "marks": [{"t", "z", "text": "24", "sub": "z = +1.5"}], "shade": [{"t", "to": end or none, "a": 1.5, "b": 3.2, "text": "6.68%", "tone": "coral", "tx": z of the text, "ty": height 0..1}]}}"""
import sys
CODE = r'''
  function renderBell(t, sc) {   // tools/stage/bell.py: a normal curve with its marks and shaded parts, the lines beside it
    let svg = renderHeading(t, sc);
    const b = sc.bell || {}, X = (z) => 405 + z * 103, H = 350, Y0 = 560, Y = (z) => Y0 - H * Math.exp(-z * z / 2);
    const arc = (a, z) => { const p = []; for (let i = 0; i <= 60; i++) { const q = a + (z - a) * i / 60; p.push(`${X(q).toFixed(1)},${Y(q).toFixed(1)}`); } return p; };
    if (t >= (b.t || sc.t0)) {
      const op = fade(t, b.t || sc.t0, 0.3);
      svg += `<g data-skip-word-count="1" opacity="${op.toFixed(3)}">`;
      for (const s of b.shade || []) {
        if (t < s.t || (s.to && t >= s.to)) continue;
        const st = toneStyle(s.tone || 'gold');
        svg += `<polygon points="${X(s.a).toFixed(1)},${Y0} ${arc(s.a, s.b).join(' ')} ${X(s.b).toFixed(1)},${Y0}" fill="${st.border || P.gold}" fill-opacity="${(0.42 * fade(t, s.t, 0.3)).toFixed(3)}"/>`;
      }
      svg += `<polyline points="${arc(-3.3, 3.3).join(' ')}" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/><line x1="55" y1="${Y0}" x2="755" y2="${Y0}" stroke="${P.muted}" stroke-width="3"/>`;
      for (const m of b.marks || []) {
        if (t < m.t || (m.to && t >= m.to)) continue;
        const o = fade(t, m.t, 0.25).toFixed(3);
        svg += `<g opacity="${o}"><line x1="${X(m.z)}" y1="${Y0 + 8}" x2="${X(m.z)}" y2="${Y(m.z)}" stroke="${P.muted}" stroke-width="3" stroke-dasharray="8 7"/><text x="${X(m.z)}" y="${Y0 + 44}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="800" fill="${P.ink}">${esc(m.text)}</text>${m.sub ? `<text x="${X(m.z)}" y="${Y0 + 82}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="600" fill="${P.muted}">${esc(m.sub)}</text>` : ''}</g>`;
      }
      for (const s of b.shade || []) {
        if (!s.text || t < (s.textAt || s.t) || (s.to && t >= s.to)) continue;
        const z = s.tx != null ? s.tx : (s.a + s.b) / 2;
        svg += `<text x="${X(z).toFixed(1)}" y="${(Y0 - H * (s.ty != null ? s.ty : 0.16)).toFixed(1)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="800" fill="${P.ink}" opacity="${fade(t, s.textAt || s.t, 0.25).toFixed(3)}">${esc(s.text)}</text>`;
      }
      svg += '</g>';
    }
    const rows = [...(sc.given ? [{ ...sc.given, tone: 'neutral' }] : []), ...(sc.steps || [])], n = rows.length, gap = 14, h = Math.min(112, Math.floor((508 - gap * (n - 1)) / n));
    const live = rows.filter((r) => t >= r.t).length - 1;
    rows.forEach((r, i) => {
      if (t < r.t) return;
      const now = i === live, L = String(r.text).split('\n').flatMap((x) => wrapText(x, 25)), y = 126 + i * (h + gap);
      svg += renderCard(780, y, 450, h, { text: '', tone: now ? r.tone || 'gold' : 'neutral' }, fade(t, r.t, 0.2));
      const one = renderTextLines(L, 1005, y + h / 2 + 11 - (L.length - 1) * 18, 36, { size: 32, weight: 700, fill: now ? P.ink : P.muted, opacity: fade(t, r.t, 0.2) });
      svg += now ? one : `<g data-skip-word-count="1">${one}</g>`;
    });
    return svg;
  }

'''


def into(s):
    if 'function renderBell' in s: a = s.index('\n  function renderBell'); s = s[:a] + s[s.index('  function renderScene', a):]
    else: s = s.replace("      case 'safeEnd':", "      case 'bell':     body += renderBell(t, sc); break;\n      case 'safeEnd':", 1)
    s = s.replace('  function renderScene', CODE.rstrip('\n')[0:] + '\n\n  function renderScene', 1)
    return s


def put(p):
    s = into(open(p, encoding='utf8').read()); open(p, 'w', encoding='utf8').write(s)


if __name__ == '__main__':
    for i in sys.argv[1:]: put(f'video/stage/{i}/shared.js')
