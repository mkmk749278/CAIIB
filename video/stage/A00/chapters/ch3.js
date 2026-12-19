// CH 3 (840.95 – 1392.49s): Value Dates, Calendar Strips, Holiday Traps, Forward Rule & 4-Step Calculator Case
(function() {
  const A = window.A00;
  const { tw, camScale, strikeSVG, calcHTML, setNote, setDock } = A;

  function calStripSVG(days) {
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
      return `<g transform="translate(${gx}, 20)">
        <rect x="0" y="0" width="${w}" height="170" rx="14" fill="${fill}" stroke="${col}" stroke-width="3.5"/>
        <text x="${w/2}" y="74" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="800">${x.d}</text>
        ${x.sub ? `<text x="${w/2}" y="136" text-anchor="middle" fill="${col === '#2F3E4D' ? '#8D99A6' : col}" font-family="DMSans" font-size="32" font-weight="700">${x.sub}</text>` : ''}
      </g>`;
    }).join('');
    return `<svg width="1040" height="210" viewBox="0 0 1040 210">${cells}</svg>`;
  }

  A.renderers[3] = function(t, stage) {
    // Scene 3A (840.95 – 880.04s): Story SVG — Friday Exporter at Counter (H16 852.93-855.93, H17 876.87-879.87)
    if (t < 880.04) {
      const sc = camScale(t, 840.95, 880.04, 1.03);
      setNote(t >= 856.30 ? 'Friday Spot' : 'Value Dates', 1, '#E8B05C');
      setDock([]);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        ${calStripSVG([
          { d: 'FRI', sub: 'Deal', tone: 'amber' },
          { d: 'SAT', sub: '', tone: 'slate' },
          { d: 'SUN', sub: '', tone: 'slate' },
          { d: 'MON', sub: '?', tone: t >= 868.92 ? 'amber' : 'slate' },
          { d: 'TUE', sub: '?', tone: t >= 868.92 ? 'amber' : 'slate' },
        ])}
        <div class="keyline">${t >= 868.92 ? 'Mon or Tue?' : 'When money moves'}</div>
      </div>`;
      return;
    }

    // Scene 3B (880.04 – 1003.38s): FEDAI 4 Value Dates + H18 (924.47-927.47) + Trap Strike + Notebook H19 (999.38-1003.38)
    if (t < 1003.38) {
      const sc = camScale(t, 880.04, 1003.38, 1.03);
      if (t >= 921.18 && t < 935.36) {
        const ans = t >= 927.78;
        setNote('Mon Spot', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          ${calStripSVG([
            { d: 'MON', sub: 'Deal', tone: 'amber' },
            { d: 'TUE', sub: '+1', tone: ans ? 'sage' : 'slate' },
            { d: 'WED', sub: ans ? 'SPOT' : '?', tone: ans ? 'sage' : 'amber' },
          ])}
          <div class="hero ${ans ? 'c-sage' : 'c-amber'}">${ans ? 'WED (T+2)' : 'Spot day?'}</div>
        </div>`;
        return;
      }
      if (t >= 935.36 && t < 958.50) {
        const pStrike = tw(t, 940.46, 0.45);
        const struck = t >= 940.46;
        const showFalse = t >= 941.05;
        const showRight = t >= 942.50;
        setNote('Exam Trap', 1, '#E67A68');
        setDock(showFalse ? [{ text: 'TRAP', tone: 'coral', op: 1 }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
          <div class="card-box hi-coral" style="width:820px;${struck ? 'background:rgba(230,122,104,0.22);' : ''}">
            <div class="hero c-coral"><span class="strike-wrap">Spot = Today${strikeSVG(pStrike)}</span></div>
            ${showFalse && !showRight ? `<div class="label c-coral" style="margin-top:8px;">FALSE</div>` : ''}
          </div>
          ${showRight ? `<div class="card-box hi-sage" style="width:820px;opacity:${tw(t, 942.50, 0.45).toFixed(3)}">
            <div class="hero c-sage">Spot = T+2</div>
          </div>` : ''}
        </div>`;
        return;
      }

      const rows = [
        { k: 'Cash',    v: 'T+0', t0: 909.74 },
        { k: 'Tom',     v: 'T+1', t0: 913.48 },
        { k: 'Spot',    v: 'T+2', t0: 917.44 },
        { k: 'Forward', v: '>Spot', t0: 959.28 },
      ];
      setNote(t >= 979.96 ? 'Notebook' : 'FEDAI', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:12px;position:relative;z-index:1;">
        ${rows.map(r => `<div class="card-box row ${t >= r.t0 ? 'hi-amber' : ''}" style="width:760px;opacity:${Math.max(0.35, tw(t, r.t0, 0.4)).toFixed(3)}">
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
        const solved = t >= 1036.38;
        const showT = t < 1027.76 ? (t >= 1014.0) : solved;
        setNote('Skip Sat/Sun', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          ${calStripSVG([
            { d: 'FRI', sub: '', tone: 'amber' },
            { d: 'SAT', sub: '', tone: 'coral' },
            { d: 'SUN', sub: '', tone: 'coral' },
            { d: 'MON', sub: '+1', tone: 'sage' },
            { d: 'TUE', sub: showT ? 'SPOT' : '?', tone: showT ? 'sage' : 'amber' },
          ])}
          <div class="hero ${showT ? 'c-sage' : 'c-amber'}">${showT ? 'TUESDAY' : 'Which day?'}</div>
        </div>`;
      } else if (t < 1082.74) {
        const land = t >= 1080.95;
        setNote('Trap 1', 1, '#E67A68');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          ${calStripSVG([
            { d: '4M', sub: '', tone: 'amber' },
            { d: '5M', sub: 'IN', tone: 'coral' },
            { d: '6-7', sub: '', tone: 'coral' },
            { d: '8M', sub: 'US', tone: 'coral' },
            { d: '9M', sub: land ? 'TOM' : '?', tone: land ? 'sage' : 'slate' },
          ])}
          <div class="keyline ${land ? 'c-sage' : 'c-amber'}">${land ? 'Tue · 9 May' : 'Both Countries Open'}</div>
        </div>`;
      } else if (t < 1116.06) {
        const showEU = t >= 1098.35;
        const ignoreEU = t >= 1102.06;
        const land = t >= 1111.60;
        setNote('Distractor', 1, '#E67A68');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          ${calStripSVG([
            { d: '1F', sub: '', tone: 'amber' },
            { d: '2F', sub: '+1', tone: 'sage' },
            { d: '3F', sub: 'US', tone: 'coral' },
            { d: '4-5', sub: '', tone: 'coral' },
            { d: '6F', sub: land ? '+2' : (showEU ? 'EU' : '?'), tone: land ? 'sage' : (showEU ? 'amber' : 'slate') },
          ])}
          <div class="keyline ${land ? 'c-sage' : 'c-amber'}">${land ? 'Mon · 6 Feb' : (ignoreEU ? 'Ignore EU Holiday' : (showEU ? '6 Feb · EU Holiday?' : 'USD / INR Spot'))}</div>
        </div>`;
      } else if (t < 1129.28) {
        const ans = t >= 1126.50;
        setNote('Spot Drill', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          ${calStripSVG([
            { d: 'THU', sub: 'Deal', tone: 'amber' },
            { d: 'FRI', sub: '+1', tone: 'sage' },
            { d: 'SAT', sub: '', tone: 'coral' },
            { d: 'SUN', sub: '', tone: 'coral' },
            { d: 'MON', sub: ans ? '+2' : '?', tone: ans ? 'sage' : 'amber' },
          ])}
          <div class="hero ${ans ? 'c-sage' : 'c-amber'}">${ans ? 'MONDAY' : 'Day 2?'}</div>
        </div>`;
      } else {
        const ans = t >= 1154.04;
        setNote('Exam Drill', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          ${calStripSVG([
            { d: 'WED', sub: '', tone: 'amber' },
            { d: 'THU', sub: 'Hol', tone: 'coral' },
            { d: 'FRI', sub: '+1', tone: ans ? 'sage' : 'slate' },
            { d: 'S-S', sub: '', tone: 'coral' },
            { d: 'MON', sub: ans ? '+2' : '?', tone: ans ? 'sage' : 'amber' },
          ])}
          <div class="hero ${ans ? 'c-sage' : 'c-amber'}">${ans ? 'MONDAY' : 'Day 2?'}</div>
        </div>`;
      }
      return;
    }

    // Scene 3D (1162.80 – 1217.02s): Forward Contract Holiday Rule + H23 (1206.80-1209.80)
    if (t < 1217.02) {
      const sc = camScale(t, 1162.80, 1217.02, 1.03);
      if (t < 1199.04) {
        const pSud = tw(t, 1186.16, 0.45);
        setNote('Forward Holiday', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-sage" style="flex:1;">
            <div class="tag32 c-sage">KNOWN ≥ 3 DAYS</div>
            <div class="hero c-sage">← BACK</div>
          </div>
          <div class="card-box hi-amber" style="flex:1;opacity:${Math.max(0.3, pSud).toFixed(3)}">
            <div class="tag32 c-amber">SUDDEN</div>
            <div class="hero c-amber">FORWARD →</div>
          </div>
        </div>`;
      } else {
        const ans = t >= 1210.06;
        setNote('Apply', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:900px;">
            <div class="keyline">Known 1 month ago</div>
          </div>
          ${ans ? `<div class="card-box hi-sage" style="width:900px;">
            <div class="hero c-sage">BEFORE ←</div>
          </div>` : `<div class="label c-amber">Before or after?</div>`}
        </div>`;
      }
      return;
    }

    // Scene 3E (1217.02 – 1392.49s): 4-Step Branch Calculator Case (H24, H25, H26, H27, H28)
    const sc = camScale(t, 1217.02, 1392.49, 1.028);
    if (t < 1261.82) {
      setNote('Branch Case', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
        <div class="hero c-amber">Fri 13 Mar 2026</div>
        <div class="card-box" style="width:880px;"><div class="label">Tom · USD 1.5L @ ₹84.40</div></div>
      </div>`;
    } else if (t < 1280.38) {
      const ans = t >= 1271.46;
      setNote('Step 1', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        ${calStripSVG([
          { d: '13M', sub: 'Fri', tone: 'amber' },
          { d: '14M', sub: '', tone: 'coral' },
          { d: '15M', sub: '', tone: 'coral' },
          { d: '16M', sub: ans ? 'TOM' : '?', tone: ans ? 'sage' : 'amber' },
        ])}
        <div class="hero ${ans ? 'c-sage' : 'c-amber'}">${ans ? 'Mon 16 Mar' : 'Tom settles?'}</div>
      </div>`;
    } else if (t < 1313.10) {
      const ans = t >= 1303.94;
      const lcd = ans ? '12660000' : (t >= 1291.5 ? '84.40' : '150000');
      const key = ans ? '=' : (t >= 1290.76 ? '×' : '');
      setNote('Step 2', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${calcHTML(lcd, key)}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
          <div class="label c-ivory">1,50,000 × ₹84.40</div>
          ${ans ? `<div class="card-box hi-sage">
            <div class="hero c-sage" style="text-align:left;">₹1,26,60,000</div>
          </div>` : `<div class="card-box hi-amber"><div class="keyline c-amber" style="text-align:left;">Calculate</div></div>`}
        </div>
      </div>`;
    } else if (t < 1345.32) {
      const ans = t >= 1334.00;
      const lcd = ans ? '0.011848' : (t >= 1323.5 ? '84.40' : '1');
      const key = ans ? '=' : (t >= 1322.90 ? '÷' : '');
      const card3 = ans
        ? (t >= 1339.50 ? { cls: 'hi-sage', txt: '0.0118 USD/₹', sub: 'Rounded to 4 dec' }
                        : { cls: 'hi-sage', txt: '0.0118', sub: '1 ÷ 84.40' })
        : (t >= 1328.50 ? { cls: 'hi-amber', txt: 'Press =', sub: '4 decimals' }
        : (t >= 1323.00 ? { cls: 'hi-amber', txt: 'Punch 84.40', sub: 'Direct → Indirect' }
        : (t >= 1318.00 ? { cls: 'hi-amber', txt: '1 ÷ 84.40', sub: 'Inverse quote' }
                        : { cls: 'hi-amber', txt: '4 decimals', sub: 'Indirect quote' })));
      setNote('Step 3', 1, ans ? '#62C79B' : '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${calcHTML(lcd, key)}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
          <div class="card-box ${card3.cls}">
            <div class="hero ${ans ? 'c-sage' : 'c-amber'}" style="text-align:left;">${card3.txt}</div>
            <div class="label c-ivory" style="text-align:left;">${card3.sub}</div>
          </div>
        </div>
      </div>`;
    } else if (t < 1376.92) {
      const ans = t >= 1367.96;
      const showRule = t >= 1371.20;
      const midHold = !ans && t >= 1364.80;
      const lcd = ans ? '541000' : (t >= 1357.2 ? '108.20' : '5000');
      const key = (ans || midHold) ? '=' : (t >= 1356.50 ? '×' : '');
      const card4 = ans
        ? { cls: 'hi-sage', txt: '₹5,41,000', sub: 'GBP 5,000' }
        : (midHold      ? { cls: 'hi-sage',  txt: 'Say ₹ Aloud', sub: '5,000 × 108.20' }
        : (t >= 1362.00 ? { cls: 'hi-amber', txt: 'Press =',     sub: 'Rupee amount' }
        : (t >= 1356.50 ? { cls: 'hi-amber', txt: '× ₹108.20',   sub: 'GBP rate' }
        : (t >= 1351.00 ? { cls: 'hi-amber', txt: 'GBP 5,000',   sub: 'Punch amount' }
                        : { cls: 'hi-amber', txt: 'Step 4',      sub: '5,000 × ₹108.20' }))));
      setNote('Step 4', 1, ans ? '#62C79B' : '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${calcHTML(lcd, key)}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
          <div class="card-box ${card4.cls}" style="${midHold ? 'background:rgba(98,199,155,0.18);' : ''}">
            <div class="hero ${(ans || midHold) ? 'c-sage' : 'c-amber'}" style="text-align:left;">${card4.txt}</div>
            <div class="label c-ivory" style="text-align:left;">${card4.sub}</div>
          </div>
          ${showRule ? `<div class="card-box hi-amber" style="background:rgba(232,176,92,0.16);opacity:${tw(t, 1371.20, 0.45).toFixed(3)};">
            <div class="keyline c-amber" style="text-align:left;">FCY × Direct Rate = ₹</div>
          </div>` : ''}
        </div>
      </div>`;
    } else {
      setNote('Anchor', 1, '#62C79B');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="hero c-amber">T+0 · T+1 · T+2</div>
        <div class="keyline c-ivory">Known ← Back · Sudden → Forward</div>
      </div>`;
    }
  };
})();
