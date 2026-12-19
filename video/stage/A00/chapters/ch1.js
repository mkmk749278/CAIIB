// CH 1 (0.00 – 365.25s): Opening Counter Story + Chapter 1 (FEMA & 3 Pockets)
(function() {
  const A = window.A00;
  const { tw, clamp, camScale, strikeSVG, underlineSVG, setNote, setDock } = A;

  A.renderers[1] = function(t, stage) {
    // Scene 1A (0.00 – 17.50s): Story SVG — 11:00 AM Branch Counter (Hold H01 14.14–17.14)
    if (t < 17.50) {
      const p0 = tw(t, 0.0, 0.5);
      const pRec = tw(t, 5.66, 0.45);
      const pBrd = tw(t, 8.92, 0.45);
      const pQ = tw(t, 12.40, 0.45);
      const sc = camScale(t, 0.0, 17.50, 1.032);
      setNote(t >= 12.40 ? 'RBI?' : '11 AM', p0, '#E8B05C');
      setDock([]);

      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <svg width="620" height="390" viewBox="0 0 620 390" style="flex-shrink:0;opacity:${p0.toFixed(3)}">
          <rect x="24" y="258" width="572" height="106" rx="16" fill="#1C252E" stroke="#2F3E4D" stroke-width="3"/>
          <line x1="24" y1="286" x2="596" y2="286" stroke="#E8B05C" stroke-width="3" opacity="0.65"/>
          <rect x="330" y="24" width="256" height="156" rx="14" fill="#171F27" stroke="#E8B05C" stroke-width="3"/>
          <text x="458" y="72" text-anchor="middle" fill="#8D99A6" font-family="DMSans" font-size="32" font-weight="700">USD/INR</text>
          <text x="458" y="142" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="52" font-weight="800" opacity="${Math.max(0.35, pBrd).toFixed(3)}">₹85.65</text>
          <circle cx="150" cy="112" r="42" fill="#232F3B" stroke="#F5F0E6" stroke-width="3"/>
          <path d="M84 256 C84 186 216 186 216 256" fill="#232F3B" stroke="#F5F0E6" stroke-width="3"/>
          <g transform="translate(206, 128)" opacity="${Math.max(0.25, pRec).toFixed(3)}">
            <rect x="0" y="0" width="112" height="118" rx="10" fill="#232F3B" stroke="#62C79B" stroke-width="3"/>
            <text x="56" y="72" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="34" font-weight="800">85.20</text>
          </g>
          
        </svg>
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;align-items:flex-start;">
          <div style="display:flex;align-items:center;gap:14px;opacity:${p0.toFixed(3)}">
            <img src="./assets/officeros_mark.png" alt="" style="height:48px;width:auto;display:block;" />
            
          </div>
          <div class="keyline" style="text-align:left;opacity:${p0.toFixed(3)}"><span class="c-sage">₹85.20</span> → <span class="c-amber">₹85.65</span></div>
          ${pQ > 0.05 ? `<div class="card-box hi-amber" style="opacity:${pQ.toFixed(3)}">
            <div class="keyline c-amber" style="text-align:left;">Who changed it?</div>
          </div>` : ''}
        </div>
      </div>`;
      return;
    }

    // Scene 1B (17.50 – 49.20s): Opening Title Card + Exam Cut-off 31 Dec 2026
    if (t < 49.20) {
      const pTitle = tw(t, 17.50, 0.5);
      const pGoal = tw(t, 24.28, 0.45);
      const sc = camScale(t, 17.50, 49.20, 1.03);
      setNote(t >= 32.76 ? 'Exam' : 'A00', pTitle, '#E8B05C');
      setDock(t >= 44.94 ? [{ text: '31 Dec 2026', tone: 'sage', op: tw(t, 44.94, 0.4) }] :
              t >= 32.76 ? [{ text: 'Exam Focus', tone: 'amber', op: tw(t, 32.76, 0.4) }] : []);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div style="display:flex;align-items:center;gap:18px;opacity:${pTitle.toFixed(3)}">
          <img src="./assets/officeros_mark.png" alt="" style="height:56px;width:auto;display:block;" />
          <div class="label c-amber">OfficerOS</div>
        </div>
        <div class="hero" style="opacity:${pTitle.toFixed(3)}">Market Behind Counter</div>
        ${underlineSVG(tw(t, 18.2, 0.7), '#E8B05C', 520)}
        ${t >= 24.28 ? `<div class="card-box hi-sage" style="opacity:${pGoal.toFixed(3)};">
          <div class="keyline c-ivory">${t >= 42.50 ? 'Rules: <span class="c-sage">31 Dec 2026</span>' : 'Rates + Value Dates'}</div>
        </div>` : ''}
      </div>`;
      return;
    }

    // Scene 1C (49.20 – 73.22s): Ground Rule — Notebook & Pen Story SVG (Hold H02 70.95-72.95)
    if (t < 73.22) {
      const p0 = tw(t, 49.46, 0.45);
      const pAsk = tw(t, 58.56, 0.45);
      const pNb = tw(t, 64.00, 0.45);
      const sc = camScale(t, 49.20, 73.22, 1.03);
      setNote('Ground Rule', p0, '#E8B05C');
      setDock([]);

      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <svg width="460" height="350" viewBox="0 0 460 350" style="flex-shrink:0;opacity:${p0.toFixed(3)}">
          <rect x="44" y="42" width="310" height="266" rx="16" fill="#1C252E" stroke="#E8B05C" stroke-width="3.5"/>
          <line x1="94" y1="42" x2="94" y2="308" stroke="#E67A68" stroke-width="2.5" opacity="0.6"/>
          <line x1="116" y1="114" x2="322" y2="114" stroke="#2F3E4D" stroke-width="3"/>
          <line x1="116" y1="174" x2="322" y2="174" stroke="#2F3E4D" stroke-width="3"/>
          <line x1="116" y1="234" x2="280" y2="234" stroke="#2F3E4D" stroke-width="3"/>
          <text x="122" y="102" fill="#F5F0E6" font-family="Caveat" font-size="54" font-weight="700">Notes</text>
          <g transform="translate(${(382 - 22 * pNb).toFixed(1)}, 92) rotate(24)">
            <rect x="0" y="0" width="24" height="186" rx="8" fill="#62C79B"/>
            <polygon points="0,186 24,186 12,218" fill="#E8B05C"/>
          </g>
        </svg>
        <div style="flex:1;display:flex;flex-direction:column;gap:22px;">
          <div class="hero" style="text-align:left;opacity:${p0.toFixed(3)}">Class, <span class="c-amber">Not Movie</span></div>
          <div class="keyline c-sage" style="text-align:left;opacity:${Math.max(0.3, pAsk).toFixed(3)}">Stop · Answer · Check</div>
        </div>
      </div>`;
      return;
    }

    // Scene 1D (73.22 – 118.88s): College Fees Deal + Two Officers Debate (Hold H03 114.66-118.66)
    if (t < 118.88) {
      const p0 = tw(t, 73.22, 0.45);
      const pDeb = tw(t, 94.72, 0.45);
      const pO1 = tw(t, 101.52, 0.45);
      const pO2 = tw(t, 106.76, 0.45);
      const sc = camScale(t, 73.22, 118.88, 1.03);

      if (t < 94.72) {
        setNote('Simple Deal', p0, '#62C79B');
        setDock(t >= 83.22 ? [{ text: 'Foreign Exchange', tone: 'sage', op: tw(t, 83.22, 0.4) }] : []);
        const flow = clamp((t - 76.0) / 8.0, 0, 1);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <svg width="960" height="270" viewBox="0 0 960 270" style="opacity:${p0.toFixed(3)}">
            <rect x="30" y="56" width="260" height="156" rx="18" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="160" y="148" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="46" font-weight="800">₹ INR</text>
            <path d="M310 134 L650 134" stroke="#E8B05C" stroke-width="6" stroke-dasharray="14 10"/>
            <circle cx="${(330 + 300 * flow).toFixed(1)}" cy="134" r="18" fill="#E8B05C"/>
            <rect x="670" y="56" width="260" height="156" rx="18" fill="#1C252E" stroke="#E8B05C" stroke-width="3.5"/>
            <text x="800" y="148" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="46" font-weight="800">$ USD</text>
          </svg>
          <div class="keyline" style="opacity:${p0.toFixed(3)}">College Fees Remittance</div>
        </div>`;
      } else {
        setNote('Pick A / B', pDeb, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div style="display:flex;gap:32px;width:1040px;justify-content:center;">
            <div class="card-box hi-amber" style="flex:1;opacity:${Math.max(0.25, pO1).toFixed(3)}">
              <div class="tag32 c-amber">A</div>
              <div class="keyline" style="text-align:left;">RBI fixes daily</div>
            </div>
            <div class="card-box hi-coral" style="flex:1;opacity:${Math.max(0.25, pO2).toFixed(3)}">
              <div class="tag32 c-coral">B</div>
              <div class="keyline" style="text-align:left;">Bank picks rate</div>
            </div>
          </div>
        </div>`;
      }
      return;
    }

    // Scene 1E (118.88 – 134.72s): 4-Part Roadmap (active item bright, earlier dimmed)
    if (t < 134.72) {
      const p0 = tw(t, 118.88, 0.4);
      const sc = camScale(t, 118.88, 134.72, 1.028);
      const items = [
        { t: 126.0, txt: '1. FEMA' },
        { t: 128.4, txt: '2. Price' },
        { t: 130.6, txt: '3. Dates' },
        { t: 132.4, txt: '4. Rates' },
      ];
      let cur = 0;
      for (let i = 0; i < items.length; i++) if (t >= items[i].t) cur = i;
      setNote('Roadmap', p0, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        ${items.map((it, idx) => {
          const isCur = idx === cur;
          const op = isCur ? 1 : 0.25;
          const cls = isCur ? 'card-box hi-amber' : 'card-box';
          return `<div class="${cls}" style="width:760px;opacity:${op};">
            <div class="label ${isCur ? 'c-amber' : 'c-ivory'}">${it.txt}</div>
          </div>`;
        }).join('')}
      </div>`;
      return;
    }

    // Scene 1F (134.72 – 166.64s): London Draft Puzzle (Hold H04 147.33-150.33)
    if (t < 166.64) {
      const p0 = tw(t, 134.72, 0.45);
      const pQ = tw(t, 144.0, 0.45);
      const sc = camScale(t, 134.72, 166.64, 1.03);
      setNote('Puzzle', p0, '#E8B05C');
      setDock([]);

      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <svg width="520" height="320" viewBox="0 0 520 320" style="flex-shrink:0;opacity:${p0.toFixed(3)}">
          <rect x="20" y="36" width="480" height="248" rx="18" fill="#1C252E" stroke="#E8B05C" stroke-width="3.5"/>
          <text x="54" y="102" fill="#8D99A6" font-family="DMSans" font-size="32" font-weight="700">LONDON DRAFT</text>
          <line x1="54" y1="126" x2="466" y2="126" stroke="#2F3E4D" stroke-width="2.5"/>
          <text x="54" y="218" fill="#62C79B" font-family="DMSans" font-size="44" font-weight="800">Payable in ₹</text>
        </svg>
        <div style="flex:1;display:flex;flex-direction:column;gap:20px;">
          <div class="card-box hi-amber" style="opacity:${Math.max(0.3, pQ).toFixed(3)}">
            <div class="hero c-amber" style="text-align:left;">Foreign Exchange?</div>
          </div>
        </div>
      </div>`;
      return;
    }

    // Scene 1G (166.64 – 217.46s): FEMA 1999 vs FERA 1973 + Foreign Currency
    if (t < 217.46) {
      const pFema = tw(t, 168.74, 0.45);
      const pJune = tw(t, 174.10, 0.40); // aligned right on N018 @ 174.16s!
      const pFera = tw(t, 177.28, 0.45);
      const pStrike = tw(t, 181.50, 0.45);
      const sc = camScale(t, 166.64, 217.46, 1.03);

      if (t < 184.54) {
        setNote('FEMA', pFema, '#62C79B');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
          ${t >= 177.20 ? `<div class="card-box hi-coral" style="width:760px;opacity:${pFera.toFixed(3)}">
            <div class="keyline c-coral">
              <span class="strike-wrap">FERA 1973${strikeSVG(pStrike)}</span>
            </div>
          </div>` : ''}
          <div class="card-box hi-sage" style="width:760px;opacity:${pFema.toFixed(3)}">
            <div class="hero c-sage">FEMA 1999</div>
            ${t >= 174.10 ? `<div class="label c-ivory" style="text-align:center;opacity:${pJune.toFixed(3)}">June 2000 · Management</div>` : ''}
          </div>
        </div>`;
      } else {
        const pWider = tw(t, 193.68, 0.45);
        setNote('FEMA', tw(t, 184.54, 0.4), '#E8B05C');
        setDock(t >= 187.0 ? [{ text: 'Currency ≠ ₹', tone: 'amber', op: tw(t, 187.0, 0.4) }] : []);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
          <div class="hero">Foreign Currency</div>
          <div class="keyline c-amber">Notes · Cheques · Drafts · Cards</div>
          ${t >= 193.68 ? `<div class="card-box hi-sage" style="opacity:${pWider.toFixed(3)}">
            <div class="label c-sage">Wider than notes</div>
          </div>` : ''}
        </div>`;
      }
      return;
    }

    // Scene 1H (217.46 – 307.30s): Story SVG — The Coat & 3 Stitched Pockets + Puzzle Solved (Hold H05 276.20-279.20)
    if (t < 307.30) {
      const pCoat = tw(t, 217.46, 0.45);
      const solved = t >= 279.50; // STRICTLY after Hold H05 (276.20–279.20)
      const sc = camScale(t, 217.46, 307.30, 1.03);

      setNote(t >= 270.46 && !solved ? 'London ₹?' : '3 Pockets', pCoat, '#E8B05C');
      setDock([]);

      const isRecap = t >= 296.24;
      const activeP = isRecap
        ? (t >= 304.56 ? 3 : t >= 301.98 ? 2 : t >= 299.44 ? 1 : 0)
        : (t >= 263.00 ? 3 : t >= 239.50 ? 2 : t >= 228.18 ? 1 : 0);
      const pocketLabel = activeP === 1 ? 'P1 · FCY Balances' : activeP === 2 ? 'P2 · ₹ Paper, FX Pay' : activeP === 3 ? 'P3 · Abroad, ₹ Pay' : (isRecap ? '3 Short Names' : 'Foreign Exchange Coat');
      const p2Sub = (!isRecap && t < 263.00) ? (t >= 254.00 ? 'Paid in FX → Pocket 2' : (t >= 246.50 ? '₹ Paper → FX Payout' : '')) : '';
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <svg width="450" height="390" viewBox="0 0 460 390" style="flex-shrink:0;opacity:${pCoat.toFixed(3)}">
          <path d="M145 36 L230 78 L315 36 L395 106 L360 176 L324 152 L324 360 L136 360 L136 152 L100 176 L65 106 Z"
            fill="#1C252E" stroke="#E8B05C" stroke-width="4" stroke-linejoin="round"/>
          <text x="230" y="134" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="800">COAT</text>
          <rect x="158" y="164" width="144" height="52" rx="10"
            fill="${activeP === 1 ? 'rgba(98,199,155,0.34)' : '#171F27'}"
            stroke="${activeP === 1 ? '#62C79B' : '#2F3E4D'}" stroke-width="${activeP === 1 ? '4.5' : '2.5'}"/>
          <text x="230" y="201" text-anchor="middle" fill="${activeP === 1 ? '#62C79B' : '#6B7A8A'}" font-family="DMSans" font-size="32" font-weight="800">P1</text>
          <rect x="158" y="228" width="144" height="52" rx="10"
            fill="${activeP === 2 ? 'rgba(232,176,92,0.34)' : '#171F27'}"
            stroke="${activeP === 2 ? '#E8B05C' : '#2F3E4D'}" stroke-width="${activeP === 2 ? '4.5' : '2.5'}"/>
          <text x="230" y="265" text-anchor="middle" fill="${activeP === 2 ? '#E8B05C' : '#6B7A8A'}" font-family="DMSans" font-size="32" font-weight="800">P2</text>
          <rect x="158" y="292" width="144" height="52" rx="10"
            fill="${activeP === 3 ? 'rgba(98,199,155,0.34)' : '#171F27'}"
            stroke="${activeP === 3 ? '#62C79B' : '#2F3E4D'}" stroke-width="${activeP === 3 ? '4.5' : '2.5'}"/>
          <text x="230" y="329" text-anchor="middle" fill="${activeP === 3 ? '#62C79B' : '#6B7A8A'}" font-family="DMSans" font-size="32" font-weight="800">P3</text>
        </svg>
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
          ${t >= 270.46 && t < 296.24 ? `
            <div class="card-box hi-amber">
              <div class="keyline c-ivory" style="text-align:left;">London Draft (₹)</div>
            </div>
            ${solved ? `<div class="card-box hi-sage" style="opacity:${tw(t, 279.50, 0.35).toFixed(3)}">
              <div class="hero c-sage" style="text-align:left;">YES · P3</div>
            </div>` : `<div class="label c-amber">FX?</div>`}
          ` : `
            <div class="card-box ${activeP === 2 ? 'hi-amber' : 'hi-sage'}">
              <div class="hero ${activeP === 2 ? 'c-amber' : 'c-sage'}" style="text-align:left;">${pocketLabel}</div>
            </div>
            ${activeP === 2 && p2Sub ? `<div class="card-box hi-sage" style="opacity:${tw(t, t >= 254.00 ? 254.00 : 246.50, 0.4).toFixed(3)}">
              <div class="keyline c-ivory" style="text-align:left;">${p2Sub}</div>
            </div>` : ''}
          `}
        </div>
      </div>`;
      return;
    }

    // Scene 1I (307.30 – 365.25s): 3 Quick Checks (H06, H07, H08, H09)
    const sc = camScale(t, 307.30, 365.25, 1.03);
    if (t < 320.36) {
      const ans = t >= 316.80;
      setNote('Test 1', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:900px;">
          <div class="keyline">USD deposit in India</div>
        </div>
        ${ans ? `<div class="card-box hi-sage" style="width:900px;opacity:${tw(t, 316.80, 0.35).toFixed(3)}">
          <div class="hero c-sage">YES · Pocket 1</div>
        </div>` : `<div class="label c-amber">Which pocket?</div>`}
      </div>`;
    } else if (t < 339.36) {
      const ans = t >= 329.24;
      setNote('Test 2', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:900px;">
          <div class="keyline">Chennai → Mumbai ₹ Draft</div>
        </div>
        ${ans ? `<div class="card-box hi-coral" style="width:900px;opacity:${tw(t, 329.24, 0.35).toFixed(3)}">
          <div class="hero c-coral">NO · Domestic</div>
        </div>` : `<div class="label c-amber">Foreign exchange?</div>`}
      </div>`;
    } else if (t < 358.26) {
      const ans = t >= 348.64;
      setNote('Test 3', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:900px;">
          <div class="keyline">USD Cheque vs Note</div>
        </div>
        ${ans ? `<div class="card-box hi-sage" style="width:900px;opacity:${tw(t, 348.64, 0.35).toFixed(3)}">
          <div class="hero c-sage">BOTH · FEMA</div>
        </div>` : `<div class="label c-amber">Foreign currency?</div>`}
      </div>`;
    } else {
      setNote('Anchor', 1, '#62C79B');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="hero c-amber">Coat + 3 Pockets</div>
        <div class="keyline c-ivory">FCY · Balances · ₹→FX · Abroad→₹</div>
      </div>`;
    }
  };
})();
