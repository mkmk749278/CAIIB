/* Pictures for the maths classes of the bank jobs course: round slices, bars cut into parts, columns, boxes and real fractions.
 * A scene {kind: 'picture', heading, items: [...]} ; every item has t (when it comes) and may have until. Pure function of t.
 * A value that changes in time is a list [[time, value], ...]. In a text {3/8} is drawn as a fraction. */
(function (root) {
  const S = root.BANKJOBS_M01Shared, P = S.P, FONT = "'DM Sans', -apple-system, sans-serif";
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const ease = (u) => 1 - Math.pow(1 - Math.max(0, Math.min(1, u)), 3);
  const fade = (t, a, d = 0.25) => (t < a ? 0 : ease((t - a) / d));
  const now = (v, t) => { if (!Array.isArray(v)) return v; let r; for (const [a, x] of v) if (t >= a) r = x; return r; };
  const since = (v, t) => { let r = 0; for (const [a] of v) if (t >= a) r = a; return r; };
  const TONE = { gold: [P.goldBg, P.goldBorder, P.gold], teal: [P.tealBg, P.tealBorder, P.teal], coral: [P.coralBg, P.coralBorder, P.coral], plain: [P.neutralBg, P.neutralBorder, P.ink] };
  const tone = (x) => TONE[x] || TONE.plain;
  let ctx = null; try { ctx = document.createElement('canvas').getContext('2d'); } catch (e) { ctx = null; }
  const wide = (s, size, w) => { if (!ctx) return s.length * size * 0.56; ctx.font = `${w} ${size}px ${FONT}`; return ctx.measureText(s).width; };

  function pieces(s, size, w) {
    return String(s).split(/(\{[^}]+\})/).filter(Boolean).map((x) => {
      if (x[0] !== '{') return { x, w: wide(x.replace(/^ | $/g, '\u00a0'), size, w) };
      const [a, b] = x.slice(1, -1).split('/'), z = Math.max(32, size * 0.72); return { a, b, z, w: Math.max(wide(a, z, w), wide(b, z, w)) + size * 0.3 };
    });
  }
  function words(s, x, y, o) {  // one line; y = its middle
    let size = o.size || 40; const w = o.weight || 800, fill = o.fill || P.ink, most = o.most || 1160;
    let L = pieces(s, size, w), sum = L.reduce((a, b) => a + b.w, 0);
    if (sum > most) { size = Math.max(32, Math.floor(size * most / sum)); L = pieces(s, size, w); sum = L.reduce((a, b) => a + b.w, 0); }
    let cx = o.anchor === 'start' ? x : o.anchor === 'end' ? x - sum : x - sum / 2, out = '';
    const T = (txt, px, py, z, an) => `<text x="${px.toFixed(1)}" y="${py.toFixed(1)}" text-anchor="${an}" xml:space="preserve" font-family="${FONT.replace(/"/g, '')}" font-size="${z.toFixed(1)}" font-weight="${w}" fill="${fill}">${esc(txt)}</text>`;
    if (L.length === 1 && !L[0].a) return T(s, o.anchor === 'start' ? x : o.anchor === 'end' ? x : x, y + size * 0.35, size, o.anchor || 'middle');
    for (const p of L) {
      if (p.a) { const m = cx + p.w / 2; out += T(p.a, m, y - size * 0.24, p.z, 'middle') + `<line x1="${(cx + size * 0.08).toFixed(1)}" x2="${(cx + p.w - size * 0.08).toFixed(1)}" y1="${y}" y2="${y}" stroke="${fill}" stroke-width="${Math.max(3, size * 0.07).toFixed(1)}"/>` + T(p.b, m, y + size * 0.24 + p.z * 0.72, p.z, 'middle'); }
      else out += T(p.x.replace(/^ | $/g, '\u00a0'), cx, y + size * 0.35, size, 'start');
      cx += p.w;
    }
    return out;
  }
  function lines(s, x, y, o) {
    const L = String(s).split('\n'), h = (o.size || 40) * 1.3; return L.map((l, i) => words(l, x, y + (i - (L.length - 1) / 2) * h, o)).join('');
  }

  const DRAW = {
    text(e, t) { const s = now(e.text, t); return s == null ? '' : lines(s, e.x, e.y, { size: e.size, fill: e.tone ? tone(now(e.tone, t))[2] : P.ink, anchor: e.anchor, most: e.most, weight: e.weight }); },
    box(e, t) {
      const s = now(e.text, t), c = tone(now(e.tone, t)), dash = e.dash && t < e.dash ? ' stroke-dasharray="12 10"' : '';
      return `<g><rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" rx="18" fill="${c[0]}" stroke="${c[2]}" stroke-width="3"${dash}/>${s == null ? '' : lines(s, e.x + e.w / 2, e.y + e.h / 2, { size: e.size || 44, fill: c[2], most: e.w - 36 })}</g>`;
    },
    pie(e, t) {  // parts: into how many slices it is cut; lit: how many of them glow
      const n = now(e.parts, t) || 1, k = now(e.lit, t) || 0, c = tone(now(e.tone, t) || 'gold'); let o = `<circle cx="${e.x}" cy="${e.y}" r="${e.r}" fill="#3A2A14"/>`;
      const at = (a, r) => `${(e.x + r * Math.sin(a)).toFixed(2)} ${(e.y - r * Math.cos(a)).toFixed(2)}`, W = 2 * Math.PI;
      const from = Array.isArray(e.lit) ? since(e.lit, t) : e.t, before = Array.isArray(e.lit) ? now(e.lit, from - 0.01) || 0 : 0;
      for (let i = 0; i < k; i++) { const p = i < before ? 1 : fade(t, from, 0.35); o += n === 1 ? `<circle cx="${e.x}" cy="${e.y}" r="${e.r}" fill="${c[2]}" opacity="${p}"/>` : `<path d="M${e.x} ${e.y}L${at(i / n * W, e.r)}A${e.r} ${e.r} 0 0 1 ${at((i + 1) / n * W, e.r)}Z" fill="${c[2]}" opacity="${p.toFixed(3)}"/>`; }
      if (n > 1) { const cut = Array.isArray(e.parts) ? since(e.parts, t) : e.t, was = Array.isArray(e.parts) ? now(e.parts, cut - 0.01) || 1 : n, g = ease((t - cut) / 0.45);
        for (let i = 0; i < n; i++) { const old = was > 1 && i % (n / was) === 0, r = e.r * (old ? 1 : g); o += `<line x1="${e.x}" y1="${e.y}" x2="${at(i / n * W, r).replace(' ', '" y2="')}" stroke="${P.bg}" stroke-width="8"/>`; } }
      return o + `<circle cx="${e.x}" cy="${e.y}" r="${e.r}" fill="none" stroke="${P.goldBorder}" stroke-width="6"/>`;
    },
    bar(e, t) {  // a bar cut into equal parts of width e.part; words: what stands in each part; ghost: last part only as an outline
      const n = now(e.parts, t) || 1, k = now(e.lit, t) || 0, c = tone(now(e.tone, t) || 'gold'), s = now(e.words, t), w = e.part || e.w / n; let o = '';
      for (let i = 0; i < n; i++) {
        const on = i < k, x = e.x + i * w, miss = e.ghost && t >= e.ghost && i === n - 1, cc = miss ? tone('coral') : on ? c : TONE.plain;
        o += `<rect x="${(x + 3).toFixed(1)}" y="${e.y}" width="${(w - 6).toFixed(1)}" height="${e.h}" rx="10" fill="${miss ? 'none' : on ? cc[2] : P.panelSoft}" stroke="${cc[1]}" stroke-width="3"${miss ? ' stroke-dasharray="12 9"' : ''}/>`;
        if (s != null) o += words(String(s), x + w / 2, e.y + e.h / 2, { size: e.size || 36, fill: on && !miss ? P.bg : P.ink, most: w - 14 });
      }
      return o;
    },
    column(e, t) {  // stands on y; h = its height
      const c = tone(now(e.tone, t)), g = ease((t - e.t) / 0.5), h = e.h * (e.dash && t < e.dash ? 1 : g), open = e.dash && t < e.dash;
      return `<rect x="${e.x}" y="${(e.y - h).toFixed(1)}" width="${e.w}" height="${h.toFixed(1)}" rx="12" fill="${open ? 'none' : c[0]}" stroke="${c[2]}" stroke-width="3"${open ? ' stroke-dasharray="12 10"' : ''}/>${words(now(e.text, t) || '', e.x + e.w / 2, e.y - e.h + 48, { size: 46, fill: c[2], most: e.w - 16 })}`;
    },
    arrow(e, t) {
      const g = ease((t - e.t) / 0.4), x = e.x1 + (e.x2 - e.x1) * g, y = e.y1 + (e.y2 - e.y1) * g, a = Math.atan2(e.y2 - e.y1, e.x2 - e.x1), c = tone(e.tone)[2];
      const q = (d) => `${(x - 20 * Math.cos(a + d)).toFixed(1)},${(y - 20 * Math.sin(a + d)).toFixed(1)}`;
      return `<line x1="${e.x1}" y1="${e.y1}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${c}" stroke-width="6" stroke-linecap="round"/><polygon points="${x.toFixed(1)},${y.toFixed(1)} ${q(0.5)} ${q(-0.5)}" fill="${c}" stroke="${c}" stroke-width="3"/>`;
    },
    line(e, t) { const g = ease((t - e.t) / 0.35); return `<line x1="${e.x1}" y1="${e.y1}" x2="${e.x1 + (e.x2 - e.x1) * g}" y2="${e.y1 + (e.y2 - e.y1) * g}" stroke="${tone(e.tone)[2]}" stroke-width="7" stroke-linecap="round"/>`; },
  };

  const base = S.renderScene;
  S.renderScene = function (t, sc) {
    if (sc.kind !== 'picture') return base(t, sc);
    let o = `<rect x="0" y="0" width="1280" height="720" fill="${P.bg}"/>` + words(sc.heading, 640, 62, { size: 42, fill: P.gold });
    for (const e of sc.items) { if (t < e.t || (e.until && t >= e.until)) continue; o += `<g opacity="${fade(t, e.t).toFixed(3)}">${DRAW[e.type](e, t)}</g>`; }
    for (const h of sc.holds || []) if (t >= h.start && t < h.end) o += root.RoomCountdown.svg(t, { start: h.start, end: h.end, cx: 1190, cy: 640, r: 44 });
    return o;
  };
})(window);
