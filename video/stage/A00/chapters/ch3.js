// CH 3 (840.95 – 1392.49s): Value Dates, Calendar Strips, Holiday Traps, Forward Rule & 4-Step Calculator Case
(function() {
  const A = window.A00;
  const { tw, clamp, camScale, strikeSVG, calcHTML, setNote, setDock } = A;

  function calStripSVG(days) {
    // days: [{d:'FRI', sub:'Deal', tone:'amber'|'sage'|'coral'|'slate'}]
    const n = days.length;
    const w = Math.floor(980 / n) - 10;
    const gap = 10;
    const startX = Math.floor((1040 - (n * w + (n - 1) * gap)) / 2);
    const colors = { amber: '#E8B05C', sage: '#62C79B', coral: '#E67A68', slate: '#2F3E4D' };
    const fills  = { amber: 'rgba(232,176,92,0.16)', sage: 'rgba(98,199,155,0.20)', coral: 'rgba(230,122,104,0.14)', slate: '#1C252E' };
    const cells = days.map((x, i) => {
      const gx = startX + i * (w + gap);
      const col = colors[x.tone || 'slate'];
      const fill = fills[x.tone || 'slate'];
      return `<g transform="translate(${gx}, 24)">
        <rect x="0" y="0" width="${w}" height="176" rx="14" fill="${fill}" stroke="${col}" stroke-width="3.5"/>
        <text x="${w/2}" y="76" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="800">${x.d}</text>
        <text x="${w/2}" y="138" text-anchor="middle" fill="${col === '#2F3E4D' ? '#8D99A6' : col}" font-family="DMSans" font-size="32" font-weight="700">${x.sub}</text>
      </g>`;
    }).join('');
    return `<svg width="1040" height="220" viewBox="0 0 1040 220">${cells}</svg>`;
  }

  A.renderers[3] = function(t, stage) {
    // Scene 3A (840.95 – 880.04s): Story SVG — Friday Exporter at Counter (H16 852.93-855.93, H17 876.87-879.87)
    if (t < 880.04) {
      const p0 = tw(t, 841.12, 0.45);
      const pExp = tw(t, 856.30, 0.45);
      const sc = camScale(t, 840.95, 880.04, 1.03);
      setNote(t >= 856.30 ? 'Friday Spot Deal' : 'When money moves?', p0, '#E8B05C');
      setDock(t >= 868.92 ? [{ text: 'Monday or Tuesday?', tone: 'amber', op: tw(t, 868.92, 0.4) }] : []);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;">
        ${calStripSVG([
          { d: 'FRI', sub: 'Deal', tone: 'amber' },
          { d: 'SAT', sub: 'Off', tone: 'slate' },
          { d: 'SUN', sub: 'Off', tone: 'slate' },
          { d: 'MON', sub: '?', tone: t >= 868.92 ? 'amber' : 'slate' },
          { d: 'TUE', sub: '?', tone: t >= 868.92 ? 'amber' : 'slate' },
        ])}
        <div class="keyline">${t >= 868.92 ? 'Exporter pays salaries Monday — when do ₹ arrive?' : 'Part 3 · When does the money move?'}</div>
      </div>`;
      return;
    }

    // Scene 3B (880.04 – 1003.38s): FEDAI 4 Value Dates + H18 (924.47-927.47) + Trap Strike + Notebook H19 (999.38-1003.38)
    if (t < 1003.38) {
      const sc = camScale(t, 880.04, 1003.38, 1.03);
      if (t >= 921.18 && t < 935.36) {
        const ans = t >= 927.78; // strictly after H18 (924.47–927.47)
        setNote('Monday Spot Deal', 1, '#E8B05C');
        setDock(ans ? [{ text: 'WEDNESDAY · T+2', tone: 'sage', op: tw(t, 927.78, 0.3) }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          ${calStripSVG([
            { d: 'MON', sub: 'Deal', tone: 'amber' },
            { d: 'TUE', sub: 'Day 1', tone: ans ? 'sage' : 'slate' },
            { d: 'WED', sub: ans ? 'SPOT' : '?', tone: ans ? 'sage' : 'amber' },
          ])}
          <div class="hero ${ans ? 'c-sage' : 'c-amber'}">${ans ? 'WEDNESDAY (T+2)' : 'Spot is which day?'}</div>
        </div>`;
        return;
      }
      if (t >= 935.36 && t < 958.50) {
        const pStrike = tw(t, 941.2, 0.45);
        setNote('Classic Exam Trap', 1, '#E67A68');
        setDock([{ text: 'TRAP · Spot = T+2, NOT today', tone: 'coral', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;">
          <div class="card-box hi-coral" style="width:820px;">
            <div class="hero c-coral"><span class="strike-wrap">Spot = Today${strikeSVG(pStrike)}</span></div>
          </div>
          <div class="card-box hi-sage" style="width:820px;">
            <div class="hero c-sage">Spot = T+2 Working Days</div>
          </div>
        </div>`;
        return;
      }

      const rows = [
        { k: 'Cash (Ready)', v: 'T+0 · Today', t0: 909.74 },
        { k: 'Tom',          v: 'T+1 · Next Day', t0: 913.48 },
        { k: 'Spot',         v: 'T+2 · Day 2', t0: 917.44 },
        { k: 'Forward',      v: 'Beyond Spot', t0: 959.28 },
      ];
      setNote(t >= 979.96 ? 'Jot in notebook' : 'FEDAI Value Dates', 1, '#E8B05C');
      setDock([{ text: 'FEDAI · Settlement Days', tone: 'amber', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:12px;">
        ${rows.map(r => `<div class="card-box ${t >= r.t0 ? 'hi-amber' : ''}" style="width:920px;display:flex;justify-content:space-between;opacity:${Math.max(0.35, tw(t, r.t0, 0.4)).toFixed(3)}">
          <span class="label c-ivory">${r.k}</span>
          <span class="label c-amber">${r.v}</span>
        </div>`).join('')}
      </div>`;
      return;
    }

    // Scene 3C (1003.38 – 1162.80s): Working Days + Exporter Solved (H20) + 2 Holiday Traps + Drills (H21, H22)
    if (t < 1162.80) {
      const sc = camScale(t, 1003.38, 1162.80, 1.03);
      if (t < 1044.70) {
        const solved = t >= 1036.38; // after H20 (1033.12–1036.12)
        const showT = t < 1027.76 ? (t >= 1014.0) : solved;
        setNote('Skip Saturday & Sunday', 1, '#E8B05C');
        setDock([{ text: 'India forex closed Saturday', tone: 'amber', op: tw(t, 1016.84, 0.4) }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;">
          ${calStripSVG([
            { d: 'FRI', sub: 'Deal', tone: 'amber' },
            { d: 'SAT', sub: 'Skip', tone: 'coral' },
            { d: 'SUN', sub: 'Skip', tone: 'coral' },
            { d: 'MON', sub: 'Day 1', tone: 'sage' },
            { d: 'TUE', sub: showT ? 'SPOT' : '?', tone: showT ? 'sage' : 'amber' },
          ])}
          <div class="hero ${showT ? 'c-sage' : 'c-amber'}">${showT ? 'TUESDAY (T+2)' : 'Monday or Tuesday?'}</div>
        </div>`;
      } else if (t < 1082.74) {
        const land = t >= 1079.0;
        setNote('Holiday Trap 1 · Both Centres', 1, '#E67A68');
        setDock([{ text: 'USD/INR: Both India & US open', tone: 'coral', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;">
          ${calStripSVG([
            { d: '4 MAY', sub: 'Tom', tone: 'amber' },
            { d: '5 MAY', sub: 'IN Hol', tone: 'coral' },
            { d: '6-7',   sub: 'Wknd', tone: 'coral' },
            { d: '8 MAY', sub: 'US Hol', tone: 'coral' },
            { d: '9 MAY', sub: land ? 'SETTLE' : '...', tone: land ? 'sage' : 'slate' },
          ])}
          <div class="keyline c-sage">Lands on Tuesday, 9 May</div>
        </div>`;
      } else if (t < 1116.06) {
        const land = t >= 1108.0;
        setNote('Holiday Trap 2 · Distractor', 1, '#E67A68');
        setDock([{ text: 'Ignore 3rd-country holiday', tone: 'coral', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;">
          ${calStripSVG([
            { d: '1 FEB', sub: 'Spot', tone: 'amber' },
            { d: '2 FEB', sub: 'Day 1', tone: 'sage' },
            { d: '3 FEB', sub: 'US Hol', tone: 'coral' },
            { d: '4-5',   sub: 'Wknd', tone: 'coral' },
            { d: '6 FEB', sub: land ? 'SETTLE' : 'EU Hol', tone: land ? 'sage' : 'amber' },
          ])}
          <div class="keyline c-ivory">Ignore EU Holiday → <span class="c-sage">Mon, 6 Feb</span></div>
        </div>`;
      } else if (t < 1129.28) {
        const ans = t >= 1126.50; // after H21 (1123.23–1126.23)
        setNote('Your Count · Spot', 1, '#E8B05C');
        setDock(ans ? [{ text: 'MONDAY · T+2', tone: 'sage', op: 1 }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          ${calStripSVG([
            { d: 'THU', sub: 'Deal', tone: 'amber' },
            { d: 'FRI', sub: 'Day 1', tone: 'sage' },
            { d: 'SAT', sub: 'Skip', tone: 'coral' },
            { d: 'SUN', sub: 'Skip', tone: 'coral' },
            { d: 'MON', sub: ans ? 'Day 2' : '?', tone: ans ? 'sage' : 'amber' },
          ])}
          <div class="hero ${ans ? 'c-sage' : 'c-amber'}">${ans ? 'MONDAY' : 'Day 2 is which day?'}</div>
        </div>`;
      } else {
        const ans = t >= 1154.04; // after H22 (1147.73–1153.73)
        setNote('Exam Date Drill', 1, '#E8B05C');
        setDock([{ text: 'ASKED IN EXAM · 4 Cycles', tone: 'amber', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          ${calStripSVG([
            { d: 'WED', sub: 'Spot', tone: 'amber' },
            { d: 'THU', sub: 'Hol', tone: 'coral' },
            { d: 'FRI', sub: 'Day 1', tone: ans ? 'sage' : 'slate' },
            { d: 'S-S', sub: 'Skip', tone: 'coral' },
            { d: 'MON', sub: ans ? 'Day 2' : '?', tone: ans ? 'sage' : 'amber' },
          ])}
          <div class="hero ${ans ? 'c-sage' : 'c-amber'}">${ans ? 'MONDAY' : 'Wed Spot + Thu Holiday?'}</div>
        </div>`;
      }
      return;
    }

    // Scene 3D (1162.80 – 1217.02s): Forward Contract Holiday Rule + H23 (1206.80-1209.80)
    if (t < 1217.02) {
      const sc = camScale(t, 1162.80, 1217.02, 1.03);
      if (t < 1199.04) {
        const pSud = tw(t, 1186.16, 0.45);
        setNote('Forward Due on Holiday', 1, '#E8B05C');
        setDock([{ text: 'Known ≥ 3 days: Back · Sudden: Forward', tone: 'amber', op: pSud }]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
          <div class="card-box hi-sage" style="flex:1;">
            <div class="tag32 c-sage">KNOWN ≥ 3 WORKING DAYS</div>
            <div class="hero c-sage" style="margin-top:10px;">← GO BACK</div>
            <div class="label c-ivory" style="text-align:center;">Preceding working day</div>
          </div>
          <div class="card-box hi-amber" style="flex:1;opacity:${Math.max(0.3, pSud).toFixed(3)}">
            <div class="tag32 c-amber">SUDDEN HOLIDAY</div>
            <div class="hero c-amber" style="margin-top:10px;">GO FORWARD →</div>
            <div class="label c-ivory" style="text-align:center;">Next working day</div>
          </div>
        </div>`;
      } else {
        const ans = t >= 1210.06; // after H23 (1206.80–1209.80)
        setNote('Apply the Rule', 1, '#E8B05C');
        setDock(ans ? [{ text: 'BEFORE · Known Early', tone: 'sage', op: 1 }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
          <div class="card-box hi-amber" style="width:940px;">
            <div class="keyline">Holiday announced a month ago</div>
          </div>
          ${ans ? `<div class="card-box hi-sage" style="width:940px;">
            <div class="hero c-sage">DELIVER BEFORE ←</div>
          </div>` : `<div class="label c-amber">Deliver before or after?</div>`}
        </div>`;
      }
      return;
    }

    // Scene 3E (1217.02 – 1392.49s): 4-Step Branch Calculator Case (H24, H25, H26, H27, H28)
    const sc = camScale(t, 1217.02, 1392.49, 1.028);
    if (t < 1261.82) {
      setNote('Branch Case · 13 Mar 2026', 1, '#E8B05C');
      setDock([{ text: 'Basic 12-digit calculator', tone: 'amber', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;">
        <div class="hero c-amber">Fri, 13 Mar 2026</div>
        <div class="card-box" style="width:960px;"><div class="label">1. Tom deal: USD 1,50,000 @ ₹84.40</div></div>
        <div class="card-box" style="width:960px;"><div class="label">2. Inverse of ₹84.40 · GBP 5,000 @ ₹108.20</div></div>
      </div>`;
    } else if (t < 1280.38) {
      const ans = t >= 1271.46; // after H24 (1267.18–1271.18)
      setNote('Step 1 · Settlement Date', 1, '#E8B05C');
      setDock(ans ? [{ text: 'Mon, 16 Mar 2026 (T+1)', tone: 'sage', op: 1 }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        ${calStripSVG([
          { d: '13 MAR', sub: 'Fri', tone: 'amber' },
          { d: '14 MAR', sub: 'Sat', tone: 'coral' },
          { d: '15 MAR', sub: 'Sun', tone: 'coral' },
          { d: '16 MAR', sub: ans ? 'TOM' : '?', tone: ans ? 'sage' : 'amber' },
        ])}
        <div class="hero ${ans ? 'c-sage' : 'c-amber'}">${ans ? 'Mon, 16 Mar 2026' : 'Tom deal settles when?'}</div>
      </div>`;
    } else if (t < 1313.10) {
      // H25: 1293.94 – 1303.94 -> Answer ONLY at 1303.94!
      const ans = t >= 1303.94;
      const lcd = ans ? '12660000' : (t >= 1291.5 ? '84.40' : '150000');
      const key = ans ? '=' : (t >= 1290.76 ? '×' : '');
      setNote('Step 2 · Importer Pays', 1, '#E8B05C');
      setDock(ans ? [{ text: '₹1,26,60,000', tone: 'sage', op: 1 }] : [{ text: '150000 × 84.40 = ?', tone: 'amber', op: 1 }]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
        ${calcHTML(lcd, key)}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
          <div class="label c-ivory">USD 1,50,000 × ₹84.40</div>
          ${ans ? `<div class="card-box hi-sage">
            <div class="hero c-sage" style="text-align:left;">₹1,26,60,000</div>
            <div class="tag32 c-ivory">1 Cr 26 L 60 K</div>
          </div>` : `<div class="card-box hi-amber"><div class="keyline c-amber" style="text-align:left;">Work it on calculator</div></div>`}
        </div>
      </div>`;
    } else if (t < 1345.32) {
      // H26: 1326.00 – 1334.00 -> Answer ONLY at 1334.00!
      const ans = t >= 1334.00;
      const lcd = ans ? '0.011848' : (t >= 1323.5 ? '84.40' : '1');
      const key = ans ? '=' : (t >= 1322.90 ? '÷' : '');
      setNote('Step 3 · Inverse Quote', 1, '#E8B05C');
      setDock(ans ? [{ text: '0.0118 USD/₹', tone: 'sage', op: 1 }] : [{ text: '1 ÷ 84.40 = ?', tone: 'amber', op: 1 }]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
        ${calcHTML(lcd, key)}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
          <div class="label c-ivory">Inverse of ₹84.40 / $</div>
          ${ans ? `<div class="card-box hi-sage">
            <div class="hero c-sage" style="text-align:left;">0.0118</div>
            <div class="tag32 c-ivory">0.011848 → 4 decimals</div>
          </div>` : `<div class="card-box hi-amber"><div class="keyline c-amber" style="text-align:left;">4 decimal places, no options</div></div>`}
        </div>
      </div>`;
    } else if (t < 1376.92) {
      // H27: 1359.96 – 1367.96 -> Answer ONLY at 1367.96!
      const ans = t >= 1367.96;
      const lcd = ans ? '541000' : (t >= 1357.2 ? '108.20' : '5000');
      const key = ans ? '=' : (t >= 1356.50 ? '×' : '');
      setNote('Step 4 · GBP to INR', 1, '#E8B05C');
      setDock(ans ? [{ text: '₹5,41,000', tone: 'sage', op: 1 }] : [{ text: '5000 × 108.20 = ?', tone: 'amber', op: 1 }]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
        ${calcHTML(lcd, key)}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
          <div class="label c-ivory">GBP 5,000 × ₹108.20</div>
          ${ans ? `<div class="card-box hi-sage">
            <div class="hero c-sage" style="text-align:left;">₹5,41,000</div>
            <div class="tag32 c-ivory">Direct conversion</div>
          </div>` : `<div class="card-box hi-amber"><div class="keyline c-amber" style="text-align:left;">Press 5000 × 108.20 =</div></div>`}
        </div>
      </div>`;
    } else {
      setNote('Chapter 3 Anchor', 1, '#62C79B');
      setDock([{ text: 'T+0 · T+1 · T+2 · >Spot', tone: 'sage', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});">
        <div class="hero c-amber">Value Dates Rule</div>
        <div class="keyline c-ivory">Known early ← Back · Sudden → Forward</div>
      </div>`;
    }
  };
})();
