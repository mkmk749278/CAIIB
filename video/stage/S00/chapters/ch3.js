// Chapter 3 (154.13–310.66s): N013–N020 · Six Promises (Centered Full-Stage Story-to-Chalkboard)
window.S00.renderers[3] = function(t, stage) {
  const { tw, clamp, camScale, draw, strikeSVG, underlineSVG, setNote, setDock } = window.S00;

  if (t < 167.00) {
    // 154.13–167.00s INTRO: Built on YouTube -> Six Promises
    const p1 = tw(t, 154.30, 0.7);
    const p2 = tw(t, 165.50, 0.6);
    const sc = camScale(t, 154.13, 167.00, 1.035);
    let dots = '';
    for (let i = 0; i < 6; i++) {
      const dp = tw(t, 157.5 + i * 1.1, 0.45);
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
  } else if (t < 187.55) {
    // 167.00–187.55s PROMISE 1 STORY: 100% Free on YouTube (centered full-stage)
    const p1   = tw(t, 167.17, 0.6);
    const p73  = tw(t, 173.60, 0.6);
    const p100 = tw(t, 175.75, 0.65);
    const pNo  = tw(t, 178.30, 0.65);
    const sc = camScale(t, 167.00, 187.55, 1.03);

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
  } else if (t < 202.55) {
    // 187.55–202.55s PROMISE 2 STORY: 4-Quadrant IIBF Syllabus Map lighting up
    const p1 = tw(t, 187.76, 0.6);
    const pA = tw(t, 193.20, 0.5);
    const pB = tw(t, 194.80, 0.5);
    const pC = tw(t, 196.40, 0.5);
    const pD = tw(t, 198.00, 0.5);
    const sc = camScale(t, 187.55, 202.55, 1.03);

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
  } else if (t < 232.50) {
    // 202.55–232.50s PROMISE 3 STORY -> BOARD: 2,000+ Recalls Funnel -> Exam Format Shifts
    const p1 = tw(t, 202.75, 0.6);
    const p2k = tw(t, 207.00, 0.7);
    const pRnd = tw(t, 219.90, 0.65);
    const pC1 = tw(t, 226.85, 0.55);
    const pC2 = tw(t, 228.05, 0.55);
    const pC3 = tw(t, 230.15, 0.55);
    const sc = camScale(t, 202.55, 232.50, 1.03);

    setNote('Promise 3', p1, '#E8B05C');

    if (t < 226.50) {
      const cardY = 60 + 130 * clamp((t - 207.0) / 10.0, 0, 1);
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

            <!-- Arrow to class box -->
            <line x1="410" y1="255" x2="540" y2="255" stroke="#62C79B" stroke-width="6"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pRnd)}"/>
            <polygon points="536,241 564,255 536,269" fill="#62C79B" opacity="${pRnd.toFixed(3)}"/>

            <!-- Right panel -->
            <rect x="580" y="74" width="420" height="220" rx="22" fill="#1C252E" stroke="#62C79B" stroke-width="4" opacity="${p2k.toFixed(3)}"/>
            <text x="790" y="160" text-anchor="middle" font-family="DMSans" font-size="44" font-weight="800" fill="#F5F0E6" opacity="${p2k.toFixed(3)}">RECALLED Qs</text>
            <text x="790" y="232" text-anchor="middle" font-family="DMSans" font-size="42" font-weight="700" fill="#62C79B" opacity="${pRnd.toFixed(3)}">EVERY CLASS</text>
          </svg>
        </div>
      `;
    } else {
      // 226.50–232.50s BOARD: 3 exam format shifts lighting up one by one
      const act = t >= 230.15 ? 3 : t >= 228.05 ? 2 : 1;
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
  } else if (t < 257.45) {
    // 232.50–257.45s PROMISE 4 STORY: RBI Calendar 31 Dec 2026 + Live Trap Card
    const p1 = tw(t, 232.71, 0.6);
    const pDec = tw(t, 238.45, 0.65);
    const pMay = tw(t, 242.30, 0.65);
    const pTrap = tw(t, 253.50, 0.65);
    const sc = camScale(t, 232.50, 257.45, 1.03);

    setNote('Promise 4', p1, '#62C79B');
    setDock([]);

    stage.innerHTML = `
      <div class="scene-split" style="transform:scale(${sc});">
        <!-- Calendar Date Plaque SVG -->
        <svg width="520" height="350" viewBox="0 0 520 350" style="display:block;flex:none;">
          <rect x="28" y="28" width="464" height="296" rx="24" fill="#1C252E" stroke="#E8B05C" stroke-width="4"/>
          <rect x="28" y="28" width="464" height="76" rx="20" fill="#E8B05C"/>
          <text x="260" y="80" text-anchor="middle" font-family="DMSans" font-size="38" font-weight="800" fill="#12171C">RBI</text>
          <text x="260" y="196" text-anchor="middle" font-family="DMSans" font-size="56" font-weight="800" fill="#F5F0E6" opacity="${pDec.toFixed(3)}">31 DEC 2026</text>
          <text x="260" y="274" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#62C79B" opacity="${pMay.toFixed(3)}">EXAM 2027</text>
        </svg>

        <!-- Trap card -->
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:22px;">
          <div class="card-box hi-coral" style="width:460px;text-align:center;opacity:${pTrap.toFixed(3)};">
            <div class="strike-wrap">
              <span class="keyline c-coral">OLD ✗</span>
              ${strikeSVG(pTrap)}
            </div>
          </div>
          <div class="card-box hi-sage" style="width:460px;text-align:center;opacity:${pTrap.toFixed(3)};">
            <span class="keyline c-sage">NOW ✓</span>
          </div>
        </div>
      </div>
    `;
  } else if (t < 277.50) {
    // 257.45–277.50s PROMISE 5 STORY: Large 12-Digit IIBF Basic Calculator SVG
    const p1 = tw(t, 257.69, 0.6);
    const pBr = tw(t, 268.85, 0.65);
    const pCalc = tw(t, 273.50, 0.65);
    const sc = camScale(t, 257.45, 277.50, 1.03);
    const litKey = Math.floor(clamp((t - 260.0) / 1.8, 0, 11));

    setNote('Promise 5', p1, '#62C79B');
    setDock([{ text: '12-DIGIT BASIC', tone: 'amber', op: pCalc }]);

    const keys = ['7','8','9','÷','4','5','6','×','1','2','3','='];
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
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:24px;">
          <div class="hero c-sage" style="opacity:${p1.toFixed(3)};">Plain English</div>
          <div class="keyline c-ivory" style="opacity:${pBr.toFixed(3)};">Indian branch</div>
        </div>
        <svg width="430" height="360" viewBox="0 0 430 360" style="display:block;flex:none;" opacity="${p1.toFixed(3)}">
          <rect x="28" y="12" width="374" height="336" rx="24" fill="#18212A" stroke="#E8B05C" stroke-width="4"/>
          <rect x="56" y="36" width="318" height="64" rx="10" fill="#101820" stroke="#62C79B" stroke-width="2.5"/>
          <text x="356" y="81" text-anchor="end" font-family="DMSans" font-size="38" font-weight="800" fill="#62C79B">85.40</text>
          ${ksvg}
        </svg>
      </div>
    `;
  } else if (t < 298.20) {
    // 277.50–298.20s PROMISE 6 STORY: 400+ bar struck in coral vs 73 Classes calm sage bar
    const p1 = tw(t, 277.74, 0.6);
    const pClean = tw(t, 288.25, 0.65);
    const p73 = tw(t, 292.95, 0.7);
    const sc = camScale(t, 277.50, 298.20, 1.03);
    const h400 = 260 * p1;
    const h73  = 110 * p73;

    setNote('Promise 6', p1, '#62C79B');
    setDock([{ text: 'ZERO FATIGUE', tone: 'sage', op: p1 }]);

    stage.innerHTML = `
      <div class="scene-wrap" style="transform:scale(${sc});">
        <svg width="1020" height="360" viewBox="0 0 1020 360" style="display:block;">
          <!-- Left towering 400+ bar -->
          <rect x="140" y="${(300 - h400).toFixed(1)}" width="240" height="${h400.toFixed(1)}" rx="14"
            fill="rgba(230,122,104,0.18)" stroke="#E67A68" stroke-width="4"/>
          <text x="260" y="190" text-anchor="middle" font-family="DMSans" font-size="60" font-weight="800" fill="#E67A68" opacity="${p1.toFixed(3)}">400+</text>
          <path d="M126 70 L394 270" stroke="#E67A68" stroke-width="9" stroke-linecap="round"
            pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(pClean)}"/>

          <!-- Right calm 73 bar -->
          <rect x="620" y="${(300 - h73).toFixed(1)}" width="240" height="${h73.toFixed(1)}" rx="14"
            fill="rgba(98,199,155,0.20)" stroke="#62C79B" stroke-width="4"/>
          <text x="740" y="160" text-anchor="middle" font-family="DMSans" font-size="76" font-weight="800" fill="#62C79B" opacity="${p73.toFixed(3)}">73</text>
          <text x="740" y="346" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#F5F0E6" opacity="${p73.toFixed(3)}">FOCUSED CLASSES</text>
        </svg>
      </div>
    `;
  } else {
    // 298.20–310.66s BOARD: Other papers membership -> BFM stays free
    const pOther = tw(t, 298.80, 0.6);
    const pFree  = tw(t, 308.80, 0.65);
    const sc = camScale(t, 298.20, 310.66, 1.035);

    setNote('For everyone', pFree, '#62C79B');
    stage.innerHTML = `
      <div class="scene-col" style="gap:24px;transform:scale(${sc});">
        <div class="keyline c-slate" style="opacity:${(pOther * (1 - 0.4 * pFree)).toFixed(3)};">Other papers · Small fee</div>
        <div class="hero c-sage" style="opacity:${pFree.toFixed(3)};">BFM stays free</div>
        <div style="opacity:${pFree.toFixed(3)};">${underlineSVG(pFree, '#62C79B', 480)}</div>
      </div>
    `;
  }
};
