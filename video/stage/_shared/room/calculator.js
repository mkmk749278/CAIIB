/**
 * OfficerOS Room Kit — Basic 12-Digit Exam Calculator
 * Shows ONE number at a time, left-to-right, just like a real CAIIB exam-hall calculator:
 *   85.6 -> × (still 85.6) -> 1.01625 -> ÷ (running 86.991) -> 1.01125 -> = (86.0232)
 * Marks display with data-calc-display and data-typed, keys with data-calc-key and data-pressed.
 * Pure function of time t.
 */
(function (root) {
  const { PALETTE, TYPE } = root.RoomTokens;

  function formatNum(n, maxDec = 4) {
    if (n === null || n === undefined || Number.isNaN(n)) return '0';
    if (n && Math.abs(n) < 0.01) maxDec = Math.max(maxDec, 6); // 0.000268, never 0.0003
    const fixed = Number(n).toFixed(maxDec);
    return fixed.replace(/\.?0+$/, '') || '0';
  }

  /**
   * Simulate a basic left-to-right calculator given pressed keys up to time t.
   * Returns { display, typed, activeKey, justEquals }
   */
  function computeState(t, presses, opts = {}) {
    const holdDur = opts.keyFlashSec != null ? opts.keyFlashSec : 0.28;
    const maxDec = opts.maxDecimals != null ? opts.maxDecimals : 4;
    const ops = {
      '+': (a, b) => a + b,
      '-': (a, b) => a - b,
      '−': (a, b) => a - b,
      '×': (a, b) => a * b,
      '*': (a, b) => a * b,
      '÷': (a, b) => (b === 0 ? 0 : a / b),
      '/': (a, b) => (b === 0 ? 0 : a / b),
    };

    let typed = '';
    let acc = null;
    let op = null;
    let cur = '';
    let display = '0';
    let activeKey = null;
    let justEquals = false;

    for (let i = 0; i < presses.length; i++) {
      const p = presses[i];
      if (t < p.t) break;
      const k = String(p.k);
      typed += k;
      if (t - p.t <= holdDur) activeKey = k;

      if (k === 'C' || k === 'AC') {
        acc = null; op = null; cur = ''; display = '0'; typed = ''; justEquals = false;
      } else if (k === '=') {
        if (cur !== '') {
          const val = parseFloat(cur);
          acc = op === null ? val : ops[op](acc, val);
        }
        display = formatNum(acc, maxDec);
        op = null;
        cur = display;
        justEquals = true;
      } else if (k === '%' || k === '√') {
        // as on a real basic calculator: 200 × 15 % shows 30, and the next key goes on from there (2 Jan 2027)
        const val = cur !== '' ? parseFloat(cur) : (acc || 0);
        if (k === '√') acc = Math.sqrt(val);
        else if (op === '×' || op === '*') acc = acc * val / 100;
        else if (op === '÷' || op === '/') acc = val === 0 ? 0 : acc / val * 100;
        else if (op === '+') acc = acc + acc * val / 100;
        else if (op === '−' || op === '-') acc = acc - acc * val / 100;
        else acc = val / 100;
        display = formatNum(acc, maxDec);
        op = null;
        cur = String(acc);
        justEquals = true;
      } else if (ops[k]) {
        justEquals = false;
        if (cur !== '') {
          const val = parseFloat(cur);
          if (op === null) {
            acc = val;
            display = cur; // e.g., 85.6 then × -> still shows 85.6
          } else {
            acc = ops[op](acc, val);
            display = formatNum(acc, maxDec); // e.g., 85.6 × 1.01625 ÷ -> running 86.991
          }
          cur = '';
        } else if (acc !== null) {
          display = formatNum(acc, maxDec);
        }
        op = k;
      } else {
        // digit or decimal point
        if (justEquals) {
          acc = null; op = null; cur = ''; justEquals = false;
        }
        cur += k;
        display = cur.endsWith('.') ? cur.slice(0, -1) : cur;
      }
    }

    return { display, typed, activeKey, justEquals };
  }

  const KEY_ROWS = [
    ['C', 'AC', '√', '%'],
    ['7', '8', '9', '÷'],
    ['4', '5', '6', '×'],
    ['1', '2', '3', '−'],
    ['0', '.', '=', '+'],
  ];

  /**
   * Render the calculator SVG at (x, y). Width ~276, Height ~340.
   * Key labels are 22 px (project standard). Display is 38 px.
   */
  function svg(t, opts) {
    const { x = 860, y = 175, presses = [], highlightEquals = false, maxDecimals = 4 } = opts;
    const st = computeState(t, presses, { maxDecimals });
    const W = 284;
    const H = 352;
    const lcdBg = st.justEquals ? '#193529' : '#161D18';
    const lcdBorder = st.justEquals ? PALETTE.teal : PALETTE.brassDark;
    const lcdInk = st.justEquals ? PALETTE.goldBright : '#B8F0D2';

    let keysSvg = '';
    const kx0 = 18, ky0 = 106, kw = 56, kh = 40, gap = 8;
    for (let r = 0; r < KEY_ROWS.length; r++) {
      for (let c = 0; c < KEY_ROWS[r].length; c++) {
        const k = KEY_ROWS[r][c];
        const kx = kx0 + c * (kw + gap);
        const ky = ky0 + r * (kh + gap);
        const isOp = '÷×−+=%√CAC'.includes(k);
        const isLit = st.activeKey === k;
        const isEqPulse = (k === '=' && highlightEquals && !st.justEquals);
        const fill = isLit
          ? (k === '=' ? PALETTE.teal : PALETTE.gold)
          : isEqPulse
            ? '#3D311E'
            : (k === '=' ? '#285A45' : isOp ? '#3B2F22' : '#2A241E');
        const stroke = isLit ? PALETTE.ink : (isEqPulse ? PALETTE.gold : PALETTE.brassDark);
        const txtCol = isLit ? PALETTE.inkDark : PALETTE.ink;
        const dy = isLit ? 2 : 0;

        keysSvg += `
          <g data-calc-key="${k}" data-pressed="${isLit ? 'true' : 'false'}" data-lit="${isLit ? 'true' : 'false'}" transform="translate(${kx},${ky + dy})">
            <rect width="${kw}" height="${kh}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${isLit || isEqPulse ? 2.5 : 1.5}"/>
            <text x="${kw / 2}" y="${kh / 2 + 8}" text-anchor="middle"
              font-family="${TYPE.font}" font-size="${TYPE.calcKey}" font-weight="800"
              fill="${txtCol}">${k}</text>
          </g>
        `;
      }
    }

    return `
      <g transform="translate(${x},${y})">
        <rect width="${W}" height="${H}" rx="18" fill="#1D1916" stroke="${PALETTE.brass}" stroke-width="3"/>
        <rect x="16" y="18" width="${W - 32}" height="74" rx="10" fill="${lcdBg}" stroke="${lcdBorder}" stroke-width="2.5"/>
        <text x="${W - 28}" y="68" text-anchor="end"
          data-calc-display="true" data-typed="${st.typed}"
          font-family="${TYPE.mono}" font-size="${Math.min(TYPE.calcDisplay, (W - 56) / (0.6 * String(st.display).length)).toFixed(1)}" font-weight="800"
          fill="${lcdInk}" style="font-variant-numeric:tabular-nums">${st.display}</text>
        ${keysSvg}
      </g>
    `;
  }

  root.RoomCalculator = { computeState, svg };
})(window);
