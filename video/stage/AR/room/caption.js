/**
 * OfficerOS Room Kit — Phrase-at-a-time Caption Pill (#cap-pill)
 * High contrast, tabular numerals, clears during silent pauses, steps aside when requested.
 * Pure function of time t.
 */
(function (root) {
  const { PALETTE, TYPE } = root.RoomTokens;

  function ensurePill(container) {
    let el = document.getElementById('cap-pill');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cap-pill';
      el.style.position = 'absolute';
      el.style.left = '50%';
      el.style.transform = 'translateX(-50%)';
      el.style.maxWidth = '1120px';
      el.style.padding = '10px 26px';
      el.style.borderRadius = '16px';
      el.style.background = 'rgba(15, 13, 11, 0.90)';
      el.style.border = `2px solid ${PALETTE.brassDark}`;
      el.style.color = PALETTE.ink;
      el.style.fontFamily = TYPE.font;
      el.style.fontSize = `${TYPE.caption}px`;
      el.style.fontWeight = '700';
      el.style.lineHeight = '1.22';
      el.style.fontVariantNumeric = 'tabular-nums';
      el.style.textAlign = 'center';
      el.style.whiteSpace = 'pre-line';
      el.style.boxShadow = '0 6px 20px rgba(0,0,0,0.45)';
      el.style.pointerEvents = 'none';
      el.style.zIndex = '50';
      (container || document.body).appendChild(el);
    }
    return el;
  }

  /**
   * Build phrase cues directly from a words.json array when explicit captions are not supplied.
   */
  function cuesFromWords(words, maxChars = 54) {
    const cues = [];
    let buf = [];
    let start = null;
    let end = null;
    let lid = '';
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      const txt = String(w.word || w.w || '').trim();
      const ws = Number(w.start != null ? w.start : w.s || 0);
      const we = Number(w.end != null ? w.end : w.e || ws + 0.1);
      const gap = end !== null ? ws - end : 0;
      const cand = buf.concat(txt).join(' ');
      if (buf.length > 0 && (cand.length > maxChars || gap > 0.7 || (w.line_id && w.line_id !== lid))) {
        cues.push({ id: lid, s: start, e: end, t: buf.join(' ') });
        buf = [];
        start = null;
      }
      if (start === null) {
        start = ws;
        lid = w.line_id || '';
      }
      buf.push(txt);
      end = we;
      if (/[.!?]$/.test(txt)) {
        cues.push({ id: lid, s: start, e: end, t: buf.join(' ') });
        buf = [];
        start = null;
        end = null;
      }
    }
    if (buf.length) cues.push({ id: lid, s: start, e: end, t: buf.join(' ') });
    return cues;
  }

  /**
   * Render #cap-pill at time t.
   * @param {number} t - current time in seconds
   * @param {Array} cues - [{s, e, t, id?}, ...]
   * @param {Object} opts - { position: 'bottom'|'top', container?: HTMLElement, yOffset?: number }
   */
  function render(t, cues, opts = {}) {
    const el = ensurePill(opts.container);
    let active = null;
    for (let i = 0; i < cues.length; i++) {
      const c = cues[i];
      if (t >= c.s - 0.04 && t <= c.e + 0.14) {
        active = c;
        break;
      }
    }
    if (!active || !active.t) {
      el.style.display = 'none';
      el.textContent = '';
      return el;
    }
    el.style.display = 'block';
    el.textContent = active.t;
    const pos = opts.position || 'bottom';
    const yOff = opts.yOffset != null ? opts.yOffset : 18;
    if (pos === 'top') {
      el.style.top = `${yOff}px`;
      el.style.bottom = 'auto';
    } else {
      el.style.bottom = `${yOff}px`;
      el.style.top = 'auto';
    }
    return el;
  }

  root.RoomCaption = { ensurePill, cuesFromWords, render };
})(window);
