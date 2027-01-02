#!/usr/bin/env python3
"""draw.py <ID>: gives a bundle two more board kinds (2 Jan 2027: ABM A18, a class on dot diagrams, had come without one dot, and the voice kept pointing at
tables "on the board" that were not there):
{"kind": "scatter", "heading", "steps": [{"t","text","tone"}], "scatter": {"t", "x": "Marketing", "y": "Deposits",
   "sets": [{"t", "to": end or none, "tone", "pts": [[x, y] from 0 to 1], "step": seconds between two dots, "line": [x1, y1, x2, y2]}]}}
{"kind": "table", "heading", "head": ["Month", "1", …, "Total"], "rows": [{"t", "tone", "cells": ["X", "2", …, ["12.5", "30"]]}]}   a cell [second, text] comes later"""
import sys
CODE = r'''
  function renderScatter(t, sc) {   // tools/stage/draw.py: dots on two axes, the lines beside them
    let svg = renderHeading(t, sc);
    const b = sc.scatter || {}, X = (v) => 130 + v * 590, Y = (v) => 545 - v * 395, F = JSON.stringify(FONT);
    if (t >= (b.t || sc.t0)) {
      svg += `<g data-skip-word-count="1" opacity="${fade(t, b.t || sc.t0, 0.3).toFixed(3)}"><polyline points="110,140 110,565 740,565" fill="none" stroke="${P.muted}" stroke-width="4"/>`;
      if (b.x) svg += `<text x="425" y="612" text-anchor="middle" font-family=${F} font-size="32" font-weight="700" fill="${P.muted}">${esc(b.x)}</text>`;
      if (b.y) svg += `<text x="72" y="352" text-anchor="middle" transform="rotate(-90 72 352)" font-family=${F} font-size="32" font-weight="700" fill="${P.muted}">${esc(b.y)}</text>`;
      for (const s of b.sets || []) {
        if (t < s.t || (s.to && t >= s.to)) continue;
        const c = toneStyle(s.tone || 'teal').border || P.gold;
        if (s.line) svg += `<line x1="${X(s.line[0])}" y1="${Y(s.line[1])}" x2="${X(s.line[2])}" y2="${Y(s.line[3])}" stroke="${P.muted}" stroke-width="3" stroke-dasharray="10 9" opacity="${fade(t, s.t + (s.step || 0.15) * s.pts.length, 0.4).toFixed(3)}"/>`;
        s.pts.forEach((p, i) => { const a = s.t + i * (s.step || 0.15); if (t >= a) svg += `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="14" fill="${p[2] ? P.coral : c}" opacity="${fade(t, a, 0.2).toFixed(3)}"/>`; });
      }
      svg += '</g>';
    }
    const rows = sc.steps || [], n = Math.max(rows.length, 3), gap = 14, h = Math.min(112, Math.floor((508 - gap * (n - 1)) / n)), live = rows.filter((r) => t >= r.t).length - 1;
    rows.forEach((r, i) => {
      if (t < r.t) return;
      const now = i === live, L = String(r.text).split('\n').flatMap((x) => wrapText(x, 25)), y = 126 + i * (h + gap), o = fade(t, r.t, 0.2);
      svg += renderCard(780, y, 450, h, { text: '', tone: now ? r.tone || 'gold' : 'neutral' }, o);
      const one = renderTextLines(L, 1005, y + h / 2 + 11 - (L.length - 1) * 18, 36, { size: 32, weight: 700, fill: now ? P.ink : P.muted, opacity: o });
      svg += now ? one : `<g data-skip-word-count="1">${one}</g>`;
    });
    return svg;
  }

  function renderTable(t, sc) {   // tools/stage/draw.py: a table that fills row by row
    let svg = renderHeading(t, sc);
    const R = [...(sc.head ? [{ t: sc.t0, cells: sc.head, top: 1 }] : []), ...sc.rows], n = Math.max(R.length, 5), h = Math.min(78, Math.floor(500 / n)), F = JSON.stringify(FONT);
    const k = Math.max(...R.map((r) => r.cells.length)), x0 = 70, w0 = sc.first || 270, w = (1140 - w0) / (k - 1), live = sc.rows.filter((r) => t >= r.t).length - 1;
    R.forEach((r, i) => {
      if (t < r.t) return;
      const o = fade(t, r.t, 0.25), y = 122 + i * h, now = !r.top && i - (sc.head ? 1 : 0) === live, st = toneStyle(now ? r.tone || 'gold' : 'neutral');
      svg += `<g data-skip-word-count="1" opacity="${o.toFixed(3)}">`;
      if (now) svg += `<rect x="${x0}" y="${y + 3}" width="1140" height="${h - 6}" rx="10" fill="${st.border || P.gold}" fill-opacity="0.22" stroke="${st.border || P.gold}" stroke-width="2"/>`;
      else svg += `<line x1="${x0}" y1="${y + h}" x2="${x0 + 1140}" y2="${y + h}" stroke="${P.muted}" stroke-opacity="0.35" stroke-width="2"/>`;
      r.cells.forEach((c, j) => {
        const at = Array.isArray(c) ? c[0] : r.t, s = Array.isArray(c) ? c[1] : c;
        if (t < at || s === '') return;
        svg += `<text x="${j ? x0 + w0 + (j - 0.5) * w : x0 + 20}" y="${y + h / 2 + 12}" text-anchor="${j ? 'middle' : 'start'}" font-family=${F} font-size="34" font-weight="${j === 0 || j === k - 1 ? 800 : 600}" fill="${r.top ? P.muted : j === k - 1 && sc.head ? P.gold : P.ink}" opacity="${fade(t, at, 0.25).toFixed(3)}">${esc(s)}</text>`;
      });
      svg += '</g>';
    });
    return svg;
  }
'''


def into(s):
    if 'function renderScatter' in s: a = s.index('\n  function renderScatter'); s = s[:a] + s[s.index('  function renderScene', a):]
    else: s = s.replace("      case 'safeEnd':", "      case 'scatter':  body += renderScatter(t, sc); break;\n      case 'table':    body += renderTable(t, sc); break;\n      case 'safeEnd':", 1)
    s = s.replace('  function renderScene', CODE + '\n  function renderScene', 1)
    return s


def put(p):
    s = into(open(p, encoding='utf8').read()); open(p, 'w', encoding='utf8').write(s)


if __name__ == '__main__':
    for i in sys.argv[1:]: put(f'video/stage/{i}/shared.js')
