// Chapter 3 (154.13–310.66s): N013–N020 · Six Promises (Centered Full-Stage Story-to-Chalkboard)
window.S00.renderers[3] = function(t, stage) {
  const { tw, clamp, camScale, draw, strikeSVG, underlineSVG, setNote, setDock } = window.S00;

  if (t < 176.04) {
    // 154.13–167.00s INTRO: Built on YouTube -> Six Promises
    const p1 = tw(t, 163.34, 0.7);
    const p2 = tw(t, 174.54, 0.6);
    const sc = camScale(t, 163.17, 176.04, 1.035);
    let dots = '';
    for (let i = 0; i < 6; i++) {
      const dp = tw(t, 166.54 + i * 1.1, 0.45);
      dots += `<circle cx="${260 + i * 112}" cy="290" r="22" fill="${dp > 0.5 ? '#E8B05C' : '#23303D'}" stroke="#E8B05C" stroke-width="3.5" opacity="${(0.35 + 0.65 * dp).toFixed(3)}"/>`;
    }
    setNote('Built from scratch', p1, '#62C79B');
    setDock([{ text: 'YOUTUBE · BFM', tone: 'amber', op: p1 }]);
    stage.innerHTML = `
      <div class="scene-wrap" style="transform:scale(${sc});">
        <svg width="1080" height="360" viewBox="0 0 1080 360" style="display:block;">
          <text x="540" y="130" text-anchor="middle" font-family="DMSans" font-size="68" font-weight="800" fill="#F5F0E6" opacity="${p1.toFixed(3)}">CAIIB BFM</text>
          <text x="540" y="216" text-anchor="middle" font-family="DMSans" font-size="56" font-weight="800" fill="#E8B05C" opacity="${p2.toFixed(3)}">SIX PROMISES</text>
          ${dots}
        </svg>
      </div>
    `;
  } else if (t < 196.59) {
    // 167.00–187.55s PROMISE 1 STORY: 100% Free on YouTube (centered full-stage)
    const p1   = tw(t, 176.21, 0.6);
    const p73  = tw(t, 182.64, 0.6);
    const p100 = tw(t, 184.79, 0.65);
    const pNo  = tw(t, 187.34, 0.65);
    const sc = camScale(t, 176.04, 196.59, 1.03);

    setNote('Promise 1', p1, '#62C79B');
    setDock([
      { text: '73 CLASSES', tone: 'sage', op: p73 }
    ]);

    stage.innerHTML = `
      <div class="scene-split" style="transform:scale(${sc});">
        <!-- Large YouTube open screen SVG -->
        <svg width="560" height="350" viewBox="0 0 560 350" style="display:block;flex:none;">
          <rect x="20" y="24" width="520" height="302" rx="26" fill="#1C252E" stroke="#62C79B" stroke-width="4.5"
            pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(p1)}"/>
          <circle cx="280" cy="145" r="64" fill="rgba(98,199,155,0.16)" stroke="#62C79B" stroke-width="4"/>
          <polygon points="262,115 262,175 316,145" fill="#62C79B"/>
          <text x="280" y="276" text-anchor="middle" font-family="DMSans" font-size="46" font-weight="800" fill="#62C79B" opacity="${p100.toFixed(3)}">100% FREE</text>
        </svg>

        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:24px;">
          <div class="hero c-ivory" style="opacity:${p73.toFixed(3)};">4 Modules</div>
          <div class="strike-wrap" style="opacity:${pNo.toFixed(3)};">
            <span class="keyline c-slate">₹15,000 fee</span>
            ${strikeSVG(pNo)}
          </div>
        </div>
      </div>
    `;
  } else if (t < 211.59) {
    // 187.55–202.55s PROMISE 2 STORY: 4-Quadrant IIBF Syllabus Map lighting up
    const p1 = tw(t, 196.80, 0.6);
    const pA = tw(t, 202.24, 0.5);
    const pB = tw(t, 203.84, 0.5);
    const pC = tw(t, 205.44, 0.5);
    const pD = tw(t, 207.04, 0.5);
    const sc = camScale(t, 196.59, 211.59, 1.03);

    setNote('Promise 2', p1, '#E8B05C');
    setDock([{ text: 'COMPLETE', tone: 'sage', op: pD }]);

    const quad = (x, y, lbl, p) => `
      <g opacity="${(0.25 + 0.75 * p).toFixed(3)}">
        <rect x="${x}" y="${y}" width="220" height="130" rx="16" fill="${p > 0.5 ? 'rgba(98,199,155,0.16)' : '#1C252E'}" stroke="${p > 0.5 ? '#62C79B' : '#3C4F63'}" stroke-width="3.5"/>
        <text x="${x + 110}" y="${y + 78}" text-anchor="middle" font-family="DMSans" font-size="42" font-weight="800" fill="${p > 0.5 ? '#62C79B' : '#8D99A6'}">${lbl}</text>
      </g>`;

    stage.innerHTML = `
      <div class="scene-split" style="transform:scale(${sc});">
        <svg width="520" height="340" viewBox="0 0 520 340" style="display:block;flex:none;">
          ${quad(24, 24, 'A ✓', pA)}
          ${quad(272, 24, 'B ✓', pB)}
          ${quad(24, 182, 'C ✓', pC)}
          ${quad(272, 182, 'D ✓', pD)}
        </svg>
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:20px;">
          <div class="hero c-amber" style="opacity:${p1.toFixed(3)};">Enough to pass</div>
        </div>
      </div>
    `;
  } else if (t < 241.54) {
    // 202.55–232.50s PROMISE 3 STORY -> BOARD: 2,000+ Recalls Funnel -> Exam Format Shifts
    const p1   = tw(t, 211.79, 0.6);
    const p2k  = tw(t, 216.04, 0.7);
    const pGap = tw(t, 222.54, 0.6);
    const pRnd = tw(t, 228.94, 0.65);
    const pC1  = tw(t, 235.89, 0.55);
    const pC2  = tw(t, 237.09, 0.55);
    const pC3  = tw(t, 239.19, 0.55);
    const sc = camScale(t, 211.59, 241.54, 1.03);

    setNote('Promise 3', p1, '#E8B05C');

    if (t < 235.54) {
      const cardY = 60 + 130 * clamp((t - 216.04) / 10.0, 0, 1);
      setDock([{ text: 'PAST-EXAM ROUND', tone: 'sage', op: pRnd }]);
      stage.innerHTML = `
        <div class="scene-wrap" style="transform:scale(${sc});">
          <svg width="1040" height="360" viewBox="0 0 1040 360" style="display:block;">
            <!-- Funnel shape -->
            <polygon points="80,46 480,46 340,210 220,210" fill="rgba(232,176,92,0.12)" stroke="#E8B05C" stroke-width="4"/>
            <rect x="220" y="210" width="120" height="90" rx="10" fill="#1C252E" stroke="#62C79B" stroke-width="4"/>
            <!-- Animated falling card inside funnel -->
            <rect x="242" y="${cardY.toFixed(1)}" width="76" height="44" rx="8" fill="#E8B05C" opacity="${p2k.toFixed(3)}"/>
            <text x="280" y="130" text-anchor="middle" font-family="DMSans" font-size="48" font-weight="800" fill="#F5F0E6" opacity="${p2k.toFixed(3)}">2,000+</text>

            <!-- Arrow to class boxes -->
            <line x1="410" y1="255" x2="540" y2="255" stroke="#62C79B" stroke-width="6"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pRnd)}"/>
            <polygon points="536,241 564,255 536,269" fill="#62C79B" opacity="${pRnd.toFixed(3)}"/>

            <!-- Right stacked tight cards (fixes 3:27.5 empty_box & adds 213.5s beat) -->
            <g opacity="${p2k.toFixed(3)}">
              <rect x="580" y="42" width="420" height="92" rx="18" fill="#1C252E" stroke="#E8B05C" stroke-width="4"/>
              <text x="790" y="102" text-anchor="middle" font-family="DMSans" font-size="42" font-weight="800" fill="#F5F0E6">RECALLED Qs</text>
            </g>
            <g opacity="${pGap.toFixed(3)}">
              <rect x="580" y="148" width="420" height="72" rx="16" fill="rgba(232,176,92,0.14)" stroke="#E8B05C" stroke-width="3"/>
              <text x="790" y="196" text-anchor="middle" font-family="DMSans" font-size="36" font-weight="700" fill="#E8B05C">GAPS FILLED ✓</text>
            </g>
            <g opacity="${pRnd.toFixed(3)}">
              <rect x="580" y="234" width="420" height="92" rx="18" fill="rgba(98,199,155,0.14)" stroke="#62C79B" stroke-width="4"/>
              <text x="790" y="294" text-anchor="middle" font-family="DMSans" font-size="42" font-weight="800" fill="#62C79B">EVERY CLASS</text>
            </g>
          </svg>
        </div>
      `;
    } else {
      // 226.50–232.50s BOARD: 3 exam format shifts lighting up one by one
      const act = t >= 239.19 ? 3 : t >= 237.09 ? 2 : 1;
      const box = (txt, p, idx) => {
        const dim = act > idx ? 0.5 : 1;
        return `<div class="card-box ${act === idx ? 'hi-amber' : ''}" style="width:700px;opacity:${(p * dim).toFixed(3)};text-align:center;">
          <span class="keyline ${act === idx ? 'c-amber' : ''}">${txt}</span>
        </div>`;
      };
      stage.innerHTML = `
        <div class="scene-col" style="gap:18px;transform:scale(${sc});">
          ${box('Case studies', pC1, 1)}
          ${box('3-statement Qs', pC2, 2)}
          ${box('No-option numericals', pC3, 3)}
        </div>
      `;
    }
  } else if (t < 266.49) {
    // 232.50–257.45s PROMISE 4 STORY: RBI Calendar 31 Dec 2026 + Live Trap Card
    const p1       = tw(t, 241.75, 0.55);
    const pDec     = tw(t, 247.49, 0.65);
    const pMay     = tw(t, 251.34, 0.65);
    const pFedai   = tw(t, 255.54, 0.55);
    const pOldRule = tw(t, 258.54, 0.55);
    const pTrap    = tw(t, 262.54, 0.65);
    const sc = camScale(t, 241.54, 266.49, 1.03);

    setNote('Promise 4', p1, '#62C79B');
    setDock([{ text: 'RBI · FEDAI', tone: 'amber', op: pFedai }]);

    stage.innerHTML = `
      <div class="scene-split" style="transform:scale(${sc});">
        <!-- Calendar Date Plaque SVG (populated immediately at 232.71s, fixes 3:52.5 empty_box & no_board_beat) -->
        <svg width="520" height="350" viewBox="0 0 520 350" style="display:block;flex:none;">
          <rect x="28" y="28" width="464" height="296" rx="24" fill="#1C252E" stroke="#E8B05C" stroke-width="4"/>
          <rect x="28" y="28" width="464" height="76" rx="20" fill="#E8B05C"/>
          <text x="260" y="80" text-anchor="middle" font-family="DMSans" font-size="38" font-weight="800" fill="#12171C">RBI RULES</text>
          ${t < 247.49
            ? `<text x="260" y="196" text-anchor="middle" font-family="DMSans" font-size="52" font-weight="800" fill="#F5F0E6" opacity="${p1.toFixed(3)}">TODAY'S CUT-OFF</text>`
            : `<text x="260" y="196" text-anchor="middle" font-family="DMSans" font-size="56" font-weight="800" fill="#F5F0E6" opacity="${pDec.toFixed(3)}">31 DEC 2026</text>`}
          <text x="260" y="274" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#62C79B" opacity="${pMay.toFixed(3)}">EXAM 2027</text>
        </svg>

        <!-- Trap card: OLD RULE appears at 249.5s, struck cleanly on "trap card" at 253.5s -->
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:22px;">
          <div class="card-box hi-coral" style="width:460px;text-align:center;opacity:${pOldRule.toFixed(3)};">
            <div class="strike-wrap">
              <span class="keyline c-coral">OLD RULE</span>
              ${strikeSVG(pTrap)}
            </div>
          </div>
          <div class="card-box hi-sage" style="width:460px;text-align:center;opacity:${pTrap.toFixed(3)};">
            <span class="keyline c-sage">NOW ✓</span>
          </div>
        </div>
      </div>
    `;
  } else if (t < 286.54) {
    // 257.45–277.50s PROMISE 5 STORY: Large 12-Digit IIBF Basic Calculator SVG (live LCD!)
    const p1    = tw(t, 266.73, 0.6);
    const pTerm = tw(t, 271.54, 0.6);
    const pBr   = tw(t, 277.89, 0.65);
    const pCalc = tw(t, 282.54, 0.65);
    const sc = camScale(t, 266.49, 286.54, 1.03);
    const litKey = Math.floor(clamp((t - 267.54) / 1.55, 0, 11));

    setNote('Promise 5', p1, '#62C79B');
    setDock([{ text: '12-DIGIT BASIC', tone: 'amber', op: pCalc }]);

    const keys = ['7','8','9','÷','4','5','6','×','1','2','3','='];
    // A basic calculator shows only digits: the operator keys leave the last number on the LCD,
    // × shows the running result (789 ÷ 456), = shows 789 ÷ 456 × 123 on 12 digits.
    const lcdStates = ['7','78','789','789','4','45','456','1.73026315789','1','12','123','212.822368421'];
    const lcdText = lcdStates[litKey] || '212.822368421';

    let ksvg = '';
    for (let i = 0; i < keys.length; i++) {
      const r = Math.floor(i / 4), c = i % 4;
      const isLit = i === litKey;
      ksvg += `
        <rect x="${56 + c * 82}" y="${124 + r * 68}" width="68" height="54" rx="10"
          fill="${isLit ? '#E8B05C' : '#23303D'}" stroke="${isLit ? '#F5F0E6' : '#3C4F63'}" stroke-width="2.5"/>
        <text x="${90 + c * 82}" y="${163 + r * 68}" text-anchor="middle" font-family="DMSans" font-size="34" font-weight="800"
          fill="${isLit ? '#12171C' : '#F5F0E6'}">${keys[i]}</text>`;
    }

    stage.innerHTML = `
      <div class="scene-split" style="transform:scale(${sc});">
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:20px;">
          <div class="hero c-sage" style="opacity:${p1.toFixed(3)};">Plain English</div>
          <div style="opacity:${pTerm.toFixed(3)};">${underlineSVG(pTerm, '#62C79B', 380)}</div>
          <div class="label c-amber" style="opacity:${(pTerm * (1 - 0.5 * pBr)).toFixed(3)};">First-time clear</div>
          <div class="keyline c-ivory" style="opacity:${pBr.toFixed(3)};">Indian branch</div>
        </div>
        <svg width="430" height="360" viewBox="0 0 430 360" style="display:block;flex:none;" opacity="${p1.toFixed(3)}">
          <rect x="28" y="12" width="374" height="336" rx="24" fill="#18212A" stroke="#E8B05C" stroke-width="4"/>
          <rect x="56" y="36" width="318" height="64" rx="10" fill="#101820" stroke="#62C79B" stroke-width="2.5"/>
          <text x="356" y="81" text-anchor="end" font-family="DMSans" font-size="38" font-weight="800" fill="#62C79B">${lcdText}</text>
          ${ksvg}
        </svg>
      </div>
    `;
  } else if (t < 307.24) {
    // 277.50–298.20s PROMISE 6 STORY: 400+ bar struck -> Calm & Scripted / Clean Board -> 73 Focused Classes
    const p1       = tw(t, 286.78, 0.6);
    const pClutter = tw(t, 290.24, 0.65);
    const pScript  = tw(t, 294.54, 0.65);
    const pClean   = tw(t, 297.29, 0.65);
    const p73      = tw(t, 301.99, 0.70);
    const sc = camScale(t, 286.54, 307.24, 1.03);
    const h400 = 240 * p1;
    const h73  = 118 * p73;

    setNote('Promise 6', p1, '#62C79B');
    setDock([{ text: 'ZERO FATIGUE', tone: 'sage', op: p1 }]);

    stage.innerHTML = `
      <div class="scene-wrap" style="transform:scale(${sc});">
        <svg width="1020" height="360" viewBox="0 0 1020 360" style="display:block;">
          <!-- Left towering 400+ bar, dimmed and crossed out on "no cluttered slides / marathons" -->
          <rect x="120" y="${(276 - h400).toFixed(1)}" width="240" height="${h400.toFixed(1)}" rx="14"
            fill="${pClutter > 0.3 ? 'rgba(35,48,61,0.45)' : 'rgba(230,122,104,0.28)'}" stroke="#E67A68" stroke-width="4"/>
          <text x="240" y="176" text-anchor="middle" font-family="DMSans" font-size="60" font-weight="800" fill="#E67A68" opacity="${(p1 * (1 - 0.35 * pClutter)).toFixed(3)}">400+</text>
          <path d="M108 52 L372 256" stroke="#E67A68" stroke-width="10" stroke-linecap="round"
            pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pClutter)}"/>
          <path d="M372 52 L108 256" stroke="#E67A68" stroke-width="10" stroke-linecap="round"
            pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pClutter)}"/>
          <g opacity="${pClutter.toFixed(3)}">
            <rect x="100" y="294" width="280" height="54" rx="12" fill="rgba(230,122,104,0.20)" stroke="#E67A68" stroke-width="3"/>
            <text x="240" y="333" text-anchor="middle" font-family="DMSans" font-size="32" font-weight="800" fill="#E67A68">NO MARATHONS</text>
          </g>

          <!-- Right side: Calm & Scripted (285.5s) + Clean Board (288.25s) -> swaps cleanly to 73 Focused Classes at 292.95s -->
          ${t < 301.99 ? `
            <g opacity="${pScript.toFixed(3)}">
              <rect x="520" y="44" width="420" height="114" rx="18" fill="rgba(98,199,155,0.16)" stroke="#62C79B" stroke-width="4"/>
              <text x="730" y="114" text-anchor="middle" font-family="DMSans" font-size="40" font-weight="800" fill="#F5F0E6">CALM &amp; SCRIPTED</text>
            </g>
            <g opacity="${pClean.toFixed(3)}">
              <rect x="520" y="180" width="420" height="114" rx="18" fill="rgba(98,199,155,0.24)" stroke="#62C79B" stroke-width="4"/>
              <text x="730" y="250" text-anchor="middle" font-family="DMSans" font-size="42" font-weight="800" fill="#62C79B">CLEAN BOARD</text>
            </g>
          ` : `
            <rect x="610" y="${(296 - h73).toFixed(1)}" width="240" height="${h73.toFixed(1)}" rx="14"
              fill="rgba(98,199,155,0.24)" stroke="#62C79B" stroke-width="4"/>
            <text x="730" y="260" text-anchor="middle" font-family="DMSans" font-size="68" font-weight="800" fill="#62C79B" opacity="${p73.toFixed(3)}">73</text>
            <text x="730" y="344" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#F5F0E6" opacity="${p73.toFixed(3)}">FOCUSED CLASSES</text>
          `}
        </svg>
      </div>
    `;
  } else {
    // 298.20–310.66s BOARD: Other papers membership -> Fraction of fee -> BFM stays free
    const pOther = tw(t, 307.84, 0.6);
    const pFrac  = tw(t, 312.24, 0.55);
    const pFree  = tw(t, 317.84, 0.65);
    const sc = camScale(t, 307.24, 319.70, 1.035);

    setNote('For everyone', pFree, '#62C79B');
    stage.innerHTML = `
      <div class="scene-col" style="gap:16px;transform:scale(${sc});">
        <div class="card-box" style="width:720px;text-align:center;opacity:${(pOther * (1 - 0.45 * pFree)).toFixed(3)};">
          <span class="keyline c-slate">Other CAIIB papers</span>
        </div>
        <div class="card-box hi-amber" style="width:720px;text-align:center;background:rgba(232,176,92,0.18);opacity:${(pFrac * (1 - 0.45 * pFree)).toFixed(3)};">
          <span class="label c-amber">Fraction of fee</span>
        </div>
        <div class="card-box hi-sage" style="width:760px;text-align:center;white-space:nowrap;background:rgba(98,199,155,0.20);opacity:${pFree.toFixed(3)};">
          <span class="hero c-sage">BFM stays free</span>
        </div>
      </div>
    `;
  }
};
