/**
 * OfficerOS Room Kit — Brass Countdown Ring
 * Pure SVG generator for silent think-pauses: shows exact seconds left with animated brass arc.
 */
(function (root) {
  const { PALETTE, TYPE, clamp } = root.RoomTokens;

  /**
   * Render a brass countdown ring SVG fragment at time t.
   * Returns '' when outside [start, end).
   * @param {number} t
   * @param {Object} opts - { start, end, cx, cy, r=52, label='' }
   */
  function svg(t, opts) {
    const { start, end, cx, cy, r = 52, label = '' } = opts;
    if (t < start || t >= end) return '';
    const dur = Math.max(0.01, end - start);
    const left = Math.max(0, end - t);
    const frac = clamp(left / dur, 0, 1);
    const secs = Math.max(1, Math.ceil(left));
    const circ = 2 * Math.PI * r;
    const dashOffset = circ * (1 - frac);
    const pulse = 1 + 0.03 * Math.sin(t * Math.PI * 2);

    return `
      <g transform="translate(${cx},${cy}) scale(${pulse.toFixed(4)})">
        <circle r="${r + 8}" fill="${PALETTE.panel}" stroke="${PALETTE.brassDark}" stroke-width="3" opacity="0.95"/>
        <circle r="${r}" fill="none" stroke="${PALETTE.panelSoft}" stroke-width="9"/>
        <circle r="${r}" fill="none" stroke="${PALETTE.brass}" stroke-width="9"
          stroke-linecap="round"
          stroke-dasharray="${circ.toFixed(2)}"
          stroke-dashoffset="${dashOffset.toFixed(2)}"
          transform="rotate(-90)"/>
        <circle r="${r - 10}" fill="none" stroke="${PALETTE.brassLight}" stroke-width="1.5" opacity="0.45"/>
        <text x="0" y="13" text-anchor="middle"
          font-family="${TYPE.font}" font-size="38" font-weight="800"
          fill="${PALETTE.goldBright}" style="font-variant-numeric:tabular-nums">${secs}s</text>
        ${label ? `<text x="0" y="${r + 42}" text-anchor="middle"
          font-family="${TYPE.font}" font-size="${TYPE.label}" font-weight="700"
          fill="${PALETTE.ink}">${label}</text>` : ''}
      </g>
    `;
  }

  root.RoomCountdown = { svg };
})(window);
