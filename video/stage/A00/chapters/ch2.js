// CH 2 (365.25 – 840.95s): Price, Direct/Indirect Quotes, Calculators, OTC Market, Arbitrage & Risks
(function() {
  const A = window.A00;
  const { tw, clamp, camScale, calcHTML, setNote, setDock } = A;

  A.renderers[2] = function(t, stage) {
    // Scene 2A (365.25 – 404.00s): Direct vs Indirect Quotes
    if (t < 404.00) {
      const p0 = tw(t, 365.36, 0.45);
      const pDir = tw(t, 385.48, 0.45);
      const pInd = tw(t, 390.30, 0.45);
      const sc = camScale(t, 365.25, 404.00, 1.03);
      setNote('Quotes', p0, '#E8B05C');
      setDock(t >= 394.0 ? [{ text: 'Exam · Dec 24 & 26', tone: 'amber', op: tw(t, 394.0, 0.4) }] : []);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
        <div style="display:flex;gap:30px;width:1040px;">
          <div class="card-box hi-sage" style="flex:1;opacity:${Math.max(0.35, pDir).toFixed(3)}">
            <div class="tag32 c-sage">DIRECT (INDIA)</div>
            <div class="hero c-ivory" style="text-align:left;">₹85 = $1</div>
          </div>
          <div class="card-box" style="flex:1;opacity:${Math.max(0.25, pInd).toFixed(3)}">
            <div class="tag32 c-amber">INDIRECT</div>
            <div class="hero c-ivory" style="text-align:left;">$ / ₹1</div>
          </div>
        </div>
      </div>`;
      return;
    }

    // Scene 2B (404.00 – 441.10s): Calculator Beat 1 — 1 ÷ 85 = 0.0117647 → 0.0118
    if (t < 441.10) {
      const sc = camScale(t, 404.00, 441.10, 1.028);
      let lcd = '0';
      let key = '';
      if (t >= 418.36) { lcd = '0.0117647'; key = '='; }
      else if (t >= 411.86) { lcd = '85'; key = '5'; }
      else if (t >= 409.60) { lcd = '1'; key = '÷'; }
      else if (t >= 408.00) { lcd = '1'; key = '1'; }

      const rounded = t >= 422.74;
      setNote('Inverse', 1, '#E8B05C');
      setDock(t >= 427.94 ? [{ text: '4 decimals', tone: 'amber', op: tw(t, 427.94, 0.4) }] : []);

      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${calcHTML(lcd, key)}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;">
          <div class="keyline" style="text-align:left;">1 ÷ 85</div>
          ${rounded ? `<div class="card-box hi-sage" style="opacity:${tw(t, 422.74, 0.35).toFixed(3)}">
            <div class="hero c-sage" style="text-align:left;">0.0118 USD/₹</div>
          </div>` : `<div class="card-box hi-amber"><div class="label c-amber">Direct: ₹85/$</div></div>`}
        </div>
      </div>`;
      return;
    }

    // Scene 2C (441.10 – 481.26s): 4 Indirect Currencies (GBP, EUR, AUD, NZD) + Cross Rate Triangle
    if (t < 481.26) {
      const sc = camScale(t, 441.10, 481.26, 1.03);
      if (t < 466.24) {
        const list = [
          { t: 447.24, c: 'GBP' },
          { t: 448.20, c: 'EUR' },
          { t: 449.04, c: 'AUD' },
          { t: 450.64, c: 'NZD' },
        ];
        setNote('4 Indirect', 1, '#E8B05C');
        setDock([{ text: 'USD / 1 unit', tone: 'amber', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
          <div style="display:flex;gap:22px;width:1060px;justify-content:center;">
            ${list.map(x => `<div class="card-box hi-amber" style="flex:1;text-align:center;opacity:${Math.max(0.22, tw(t, x.t, 0.35)).toFixed(3)}">
              <div class="hero c-amber">${x.c}</div>
            </div>`).join('')}
          </div>
        </div>`;
      } else {
        setNote('Cross Rate', 1, '#62C79B');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <svg width="860" height="290" viewBox="0 0 860 290">
            <line x1="170" y1="216" x2="430" y2="66" stroke="#E8B05C" stroke-width="5"/>
            <line x1="430" y1="66" x2="690" y2="216" stroke="#E8B05C" stroke-width="5"/>
            <line x1="210" y1="216" x2="650" y2="216" stroke="#62C79B" stroke-width="5" stroke-dasharray="14 10"/>
            <rect x="330" y="18" width="200" height="82" rx="16" fill="#1C252E" stroke="#E8B05C" stroke-width="3.5"/>
            <text x="430" y="72" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="38" font-weight="800">USD</text>
            <rect x="70" y="176" width="200" height="84" rx="16" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="170" y="230" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="38" font-weight="800">A</text>
            <rect x="590" y="176" width="200" height="84" rx="16" fill="#1C252E" stroke="#62C79B" stroke-width="3.5"/>
            <text x="690" y="230" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="38" font-weight="800">B</text>
          </svg>
          <div class="keyline c-sage">Built through USD</div>
        </div>`;
      }
      return;
    }

    // Scene 2D (481.26 – 525.30s): Direction Checks (H10 488.28-491.28, H11 508.53-511.53)
    if (t < 525.30) {
      const sc = camScale(t, 481.26, 525.30, 1.03);
      if (t < 501.38) {
        const ans = t >= 491.62;
        setNote('Direction', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:900px;">
            <div class="keyline">₹85.20 → ₹85.65</div>
          </div>
          ${ans ? `<div class="card-box hi-coral" style="width:900px;opacity:${tw(t, 491.62, 0.35).toFixed(3)}">
            <div class="hero c-coral">WEAKER ₹</div>
          </div>` : `<div class="label c-amber">Stronger or Weaker?</div>`}
        </div>`;
      } else {
        const ans = t >= 511.88;
        setNote('Importer', 1, '#E8B05C');
        setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:900px;">
            <div class="keyline">Importer pays $</div>
          </div>
          ${ans ? `<div class="card-box hi-sage" style="width:900px;opacity:${tw(t, 511.88, 0.35).toFixed(3)}">
            <div class="hero c-sage">STRONG ₹</div>
          </div>` : `<div class="label c-amber">Strong or Weak ₹?</div>`}
        </div>`;
      }
      return;
    }

    // Scene 2E (525.30 – 577.86s): Story SVG — OTC Global Sun Market (No Building)
    if (t < 577.86) {
      const p0 = tw(t, 525.30, 0.45);
      const pSun = tw(t, 553.42, 0.45);
      const sc = camScale(t, 525.30, 577.86, 1.03);
      const sunX = 110 + 740 * clamp((t - 553.42) / 14.0, 0, 1);

      setNote(t >= 565.90 ? 'India Hours' : 'OTC', p0, '#E8B05C');
      setDock([]);

      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        <svg width="980" height="285" viewBox="0 0 980 285" style="opacity:${p0.toFixed(3)}">
          <path d="M90 212 Q490 20 890 212" fill="none" stroke="#E8B05C" stroke-width="4" stroke-dasharray="10 10" opacity="${Math.max(0.25, pSun).toFixed(3)}"/>
          <circle cx="${sunX.toFixed(1)}" cy="${(212 - 150 * Math.sin(Math.PI * clamp((t - 553.42) / 14.0, 0, 1))).toFixed(1)}" r="20" fill="#E8B05C" opacity="${Math.max(0.3, pSun).toFixed(3)}"/>
          <rect x="40" y="180" width="200" height="84" rx="14" fill="#1C252E" stroke="#62C79B" stroke-width="3"/>
          <text x="140" y="232" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700">Sydney</text>
          <rect x="275" y="180" width="200" height="84" rx="14" fill="#1C252E" stroke="#62C79B" stroke-width="3"/>
          <text x="375" y="232" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700">Tokyo</text>
          <rect x="510" y="180" width="200" height="84" rx="14" fill="#232F3B" stroke="#E8B05C" stroke-width="3.5"/>
          <text x="610" y="232" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="32" font-weight="800">Mumbai</text>
          <rect x="745" y="180" width="200" height="84" rx="14" fill="#1C252E" stroke="#62C79B" stroke-width="3"/>
          <text x="845" y="232" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700">NY</text>
        </svg>
        <div class="keyline">${t >= 565.90 ? '<span class="c-amber">9 AM – 5 PM Mon–Fri</span>' : '24h Screens · OTC'}</div>
      </div>`;
      return;
    }

    // Scene 2F (577.86 – 646.86s): 6 Players, 5 Motives, Hedging vs Speculation (H12 638.60-641.60)
    if (t < 646.86) {
      const sc = camScale(t, 577.86, 646.86, 1.03);
      if (t < 598.26) {
        const players = ['RBI', 'Banks', 'Companies', 'Funds', 'Brokers', 'Individuals'];
        const idx = t < 588.80 ? 0 : t < 589.75 ? 1 : t < 590.80 ? 2 : t < 592.65 ? 3 : t < 595.50 ? 4 : 5;
        setNote('6 Players', 1, '#E8B05C');
        setDock([{ text: `${idx + 1} / 6`, tone: 'amber', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:780px;">
            <div class="hero c-amber">${players[idx]}</div>
          </div>
        </div>`;
      } else if (t < 619.14) {
        const motives = ['Trade', 'Investment', 'Hedging', 'Speculation', 'Arbitrage'];
        const idx = t < 613.20
          ? (t < 602.30 ? 0 : t < 604.05 ? 1 : t < 606.95 ? 2 : t < 608.80 ? 3 : 4)
          : (t < 614.65 ? 0 : t < 615.70 ? 1 : t < 616.50 ? 2 : t < 617.55 ? 3 : 4);
        setNote('5 Motives', 1, '#62C79B');
        setDock([{ text: `${idx + 1} / 5`, tone: 'sage', op: 1 }]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:760px;">
            <div class="hero c-sage">${motives[idx]}</div>
          </div>
        </div>`;
      } else {
        const isQ = t >= 629.90;
        const ans = t >= 642.04; // strictly after H12 (638.60–641.60)
        setNote('Motive', 1, '#E8B05C');
        setDock([]);
        if (!isQ) {
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
            <div class="card-box hi-sage" style="flex:1;">
              <div class="hero c-sage">Hedging</div>
              <div class="label c-ivory" style="text-align:center;">Protect</div>
            </div>
            <div class="card-box hi-coral" style="flex:1;">
              <div class="hero c-coral">Speculation</div>
              <div class="label c-ivory" style="text-align:center;">Bet</div>
            </div>
          </div>`;
        } else {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:940px;">
              <div class="keyline">Fixes $ rate for 3-month bill</div>
            </div>
            ${ans ? `<div class="card-box hi-sage" style="width:940px;opacity:${tw(t, 642.04, 0.35).toFixed(3)}">
              <div class="hero c-sage">HEDGING</div>
            </div>` : `<div class="label c-amber">Hedge or Speculate?</div>`}
          </div>`;
        }
      }
      return;
    }

    // Scene 2G (646.86 – 716.32s): Simple vs Compound Arbitrage + Calculator Beat 2 (₹1,500 profit)
    if (t < 716.32) {
      const sc = camScale(t, 646.86, 716.32, 1.03);
      if (t < 681.94) {
        const pComp = tw(t, 667.0, 0.45);
        setNote('Arbitrage', 1, '#62C79B');
        setDock([{ text: 'Simultaneous gain', tone: 'sage', op: 1 }]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box hi-sage" style="flex:1;">
            <div class="tag32 c-sage">2 CENTRES</div>
            <div class="hero c-ivory" style="text-align:left;">Simple</div>
          </div>
          <div class="card-box hi-amber" style="flex:1;opacity:${Math.max(0.3, pComp).toFixed(3)}">
            <div class="tag32 c-amber">3+ CURRENCIES</div>
            <div class="hero c-ivory" style="text-align:left;">Compound</div>
          </div>
        </div>`;
      } else {
        let lcd = '0';
        let key = '';
        if (t >= 711.98) { lcd = '1500'; key = '='; }
        else if (t >= 709.40) { lcd = '10000'; key = '×'; }
        else if (t >= 704.28) { lcd = '0.15'; key = '='; }
        else if (t >= 701.72) { lcd = '84.20'; key = '-'; }
        else if (t >= 699.84) { lcd = '84.35'; key = '5'; }

        setNote('Arbitrage', 1, '#62C79B');
        setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          ${calcHTML(lcd, key)}
          <div style="flex:1;display:flex;flex-direction:column;gap:16px;">
            <div class="label c-slate">₹84.20 → ₹84.35</div>
            ${t >= 711.98 ? `<div class="card-box hi-sage" style="opacity:${tw(t, 711.98, 0.35).toFixed(3)}">
              <div class="hero c-sage" style="text-align:left;">₹1,500 Profit</div>
            </div>` : `<div class="label c-amber">× 10,000 USD</div>`}
          </div>
        </div>`;
      }
      return;
    }

    // Scene 2H (716.32 – 764.12s): 3 Types of Forex Risk
    if (t < 764.12) {
      const sc = camScale(t, 716.32, 764.12, 1.03);
      const cur = t >= 755.70 ? 2 : t >= 746.20 ? 1 : 0;
      const risks = [
        { k: 'Transaction', d: 'Cash-flow loss' },
        { k: 'Translation', d: 'Balance-sheet restatement' },
        { k: 'Economic', d: 'Future earnings' },
      ];
      setNote('3 Risks', 1, '#E67A68');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:880px;">
          <div class="hero c-coral">${risks[cur].k} Risk</div>
          <div class="keyline c-ivory">${risks[cur].d}</div>
        </div>
      </div>`;
      return;
    }

    // Scene 2I (764.12 – 840.95s): Story SVG — Two Floors (Interbank + Merchant) + Checks H13, H14, H15
    const sc = camScale(t, 764.12, 840.95, 1.03);
    if (t < 784.54) {
      const pInt = tw(t, 770.00, 0.45);
      const pMerch = tw(t, 772.54, 0.45);
      setNote('Two Floors', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <svg width="960" height="330" viewBox="0 0 960 330">
          <rect x="60" y="20" width="840" height="126" rx="16" fill="${t >= 770.00 ? 'rgba(232,176,92,0.20)' : '#1C252E'}" stroke="#E8B05C" stroke-width="${t >= 770.00 ? 4.5 : 3}" opacity="${Math.max(0.25, pInt).toFixed(3)}"/>
          <text x="480" y="76" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="40" font-weight="800" opacity="${Math.max(0.25, pInt).toFixed(3)}">INTERBANK</text>
          <text x="480" y="122" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700" opacity="${Math.max(0.25, pInt).toFixed(3)}">Bank ↔ Bank</text>
          <path d="M480 148 L480 184" stroke="#62C79B" stroke-width="5"/>
          <rect x="60" y="186" width="840" height="126" rx="16" fill="#1C252E" stroke="#62C79B" stroke-width="3.5" opacity="${Math.max(0.3, pMerch).toFixed(3)}"/>
          <text x="480" y="242" text-anchor="middle" fill="#62C79B" font-family="DMSans" font-size="40" font-weight="800" opacity="${Math.max(0.3, pMerch).toFixed(3)}">MERCHANT</text>
          <text x="480" y="288" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="32" font-weight="700" opacity="${Math.max(0.3, pMerch).toFixed(3)}">Bank ↔ Customer</text>
        </svg>
      </div>`;
    } else if (t < 799.0) {
      const ans = t >= 795.22; // after H13 (791.97–794.97)
      setNote('Check', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:900px;"><div class="keyline">₹ → $ → € → ₹</div></div>
        ${ans ? `<div class="card-box hi-sage" style="width:900px;"><div class="hero c-sage">COMPOUND</div></div>` : `<div class="label c-amber">Simple or Compound?</div>`}
      </div>`;
    } else if (t < 809.72) {
      const ans = t >= 806.74; // after H14 (803.44–806.44)
      setNote('Check', 1, '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:900px;"><div class="keyline">Branch sells $ to student</div></div>
        ${ans ? `<div class="card-box hi-sage" style="width:900px;"><div class="hero c-sage">MERCHANT</div></div>` : `<div class="label c-amber">Interbank or Merchant?</div>`}
      </div>`;
    } else {
      const isCounter = t >= 821.15;
      const showFormula = t >= 826.15;
      const showAnchor = t >= 833.50;
      setNote(isCounter ? 'Counter Rate' : 'Shorthand', 1, showAnchor ? '#62C79B' : '#E8B05C');
      setDock(t >= 830.0 ? [{ text: 'Exam · Dec 25 & Jun 26', tone: 'amber', op: tw(t, 830.0, 0.4) }] : []);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        ${!isCounter ? `
          <div class="hero c-amber">USD mio</div>
          <div class="keyline c-ivory">USD in Millions</div>
        ` : showAnchor ? `
          <div class="card-box hi-sage" style="width:960px;opacity:${tw(t, 833.50, 0.45).toFixed(3)}">
            <div class="hero c-sage">Interbank + Margin</div>
            <div class="keyline c-ivory">Never Picked Randomly</div>
          </div>
        ` : `
          <div class="card-box hi-amber" style="width:960px;opacity:${tw(t, 821.15, 0.45).toFixed(3)}">
            <div class="hero c-amber">Counter Rate</div>
          </div>
          ${showFormula ? `<div class="card-box hi-sage" style="width:960px;opacity:${tw(t, 826.15, 0.45).toFixed(3)}">
            <div class="keyline c-sage">= Interbank + Margin</div>
          </div>` : ''}
        `}
      </div>`;
    }
  };
})();
