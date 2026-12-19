// CH 6 (2133.50 – 2427.70s): 5 Mixed Questions (H41–H45) + 6 Past-Exam Questions (H46–H51)
(function() {
  const A = window.A00;
  const { tw, camScale, strikeSVG, calcHTML, setNote, setDock } = A;

  function qaCard(stage, sc, tag, qText, ansText, showAns) {
    setNote(tag, 1, showAns ? '#62C79B' : '#E8B05C');
    setDock([]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;">
        <div class="keyline c-ivory">${qText}</div>
      </div>
      ${showAns ? `<div class="card-box hi-sage" style="width:960px;">
        <div class="hero c-sage">${ansText}</div>
      </div>` : `<div class="label c-amber">Answer aloud</div>`}
    </div>`;
  }

  A.renderers[6] = function(t, stage) {
    const sc = camScale(t, 2133.50, 2427.70, 1.028);

    // 5 Mixed Questions (H41–H45)
    if (t < 2152.20) {
      qaCard(stage, sc, 'Q1', '₹ cheque paid in $?', 'YES · POCKET 2', t >= 2149.25);
      return;
    }
    if (t < 2163.50) {
      qaCard(stage, sc, 'Q2', 'Friday Tom settles?', 'MONDAY (T+1)', t >= 2159.59);
      return;
    }
    if (t < 2176.00) {
      qaCard(stage, sc, 'Q3', 'LERMS year?', '1992', t >= 2172.13);
      return;
    }
    if (t < 2190.00) {
      qaCard(stage, sc, 'Q4', 'Traders expect $ ↑?', 'SPECULATIVE', t >= 2186.73);
      return;
    }
    if (t < 2228.41) {
      // Aligned right on N159 @ 2203.934s!
      qaCard(stage, sc, 'Q5', '₹ rate > $ rate → Forward?', 'DISCOUNT', t >= 2203.85);
      return;
    }

    // 6 Past-Exam Questions (H46–H51)
    if (t < 2260.45) {
      qaCard(stage, sc, 'Exam Q1', 'RBI · Money Mkt · Global?', 'ALL THREE', t >= 2253.07);
      return;
    }
    if (t < 2294.59) {
      const ans = t >= 2286.75;
      setNote('Exam Q2', 1, ans ? '#62C79B' : '#E67A68');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        <div class="card-box" style="width:920px;opacity:${ans ? 0.45 : 1};"><div class="label">1. Direct</div></div>
        <div class="card-box ${ans ? 'hi-coral' : 'hi-amber'}" style="width:920px;">
          <div class="label ${ans ? 'c-coral' : 'c-ivory'}">${ans ? `<span class="strike-wrap">2. Buying only${strikeSVG(tw(t, 2286.75, 0.4))}</span>` : '2. Buying only'}</div>
        </div>
        <div class="card-box" style="width:920px;opacity:${ans ? 0.45 : 1};"><div class="label">3. High = weak</div></div>
      </div>`;
      return;
    }
    if (t < 2316.85) {
      qaCard(stage, sc, 'Exam Q3', 'Indirect: JPY · CHF · AUD?', 'AUD', t >= 2307.99);
      return;
    }
    if (t < 2353.85) {
      const ans = t >= 2339.77;
      setNote('Exam Q4', 1, ans ? '#62C79B' : '#E67A68');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
        <svg width="1020" height="205" viewBox="0 0 1020 205">
          <rect x="10"  y="16" width="186" height="168" rx="14" fill="rgba(232,176,92,0.16)" stroke="#E8B05C" stroke-width="3.5"/>
          <text x="103" y="84" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="800">THU</text>
          <text x="103" y="144" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="32" font-weight="700">Spot</text>

          <rect x="212" y="16" width="186" height="168" rx="14" fill="rgba(230,122,104,0.14)" stroke="#E67A68" stroke-width="3.5"/>
          <text x="305" y="84" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="800">FRI</text>
          <text x="305" y="144" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="32" font-weight="700">US</text>

          <rect x="414" y="16" width="186" height="168" rx="14" fill="rgba(230,122,104,0.14)" stroke="#E67A68" stroke-width="3.5"/>
          <text x="507" y="114" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="34" font-weight="800">S-S</text>

          <rect x="616" y="16" width="186" height="168" rx="14" fill="${ans ? 'rgba(98,199,155,0.20)' : '#1C252E'}" stroke="${ans ? '#62C79B' : '#E8B05C'}" stroke-width="3.5"/>
          <text x="709" y="84" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="800">MON</text>
          <text x="709" y="144" text-anchor="middle" fill="${ans ? '#62C79B' : '#E8B05C'}" font-family="DMSans" font-size="32" font-weight="700">${ans ? '+1' : 'JP'}</text>

          <rect x="818" y="16" width="186" height="168" rx="14" fill="${ans ? 'rgba(98,199,155,0.25)' : '#1C252E'}" stroke="${ans ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5"/>
          <text x="911" y="114" text-anchor="middle" fill="${ans ? '#62C79B' : '#8D99A6'}" font-family="DMSans" font-size="34" font-weight="800">TUE</text>
        </svg>
        <div class="hero ${ans ? 'c-sage' : 'c-amber'}">${ans ? 'TUESDAY' : 'Settles?'}</div>
      </div>`;
      return;
    }
    if (t < 2382.99) {
      qaCard(stage, sc, 'Exam Q5', 'Balance-sheet restatement only?', 'TRANSLATION', t >= 2374.87);
      return;
    }

    // Exam Q6 (2382.99 – 2427.70s): Typed Numerical Calculator (H51 2402.51–2414.51 -> answer ONLY at 2414.69!)
    const ans = t >= 2414.69;
    const lcd = ans ? '16700000' : (t >= 2394.0 ? '83.50' : '200000');
    const key = ans ? '=' : (t >= 2393.0 ? '×' : '');
    setNote('Exam Q6', 1, ans ? '#62C79B' : '#E8B05C');
    setDock([]);
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
      ${calcHTML(lcd, key)}
      <div style="flex:1;display:flex;flex-direction:column;gap:16px;">
        <div class="label c-amber">2,00,000 × ₹83.50</div>
        ${ans ? `<div class="card-box hi-sage">
          <div class="label c-sage" style="text-align:left;">Mon 30 Mar</div>
          <div class="hero c-sage" style="text-align:left;">₹1,67,00,000</div>
        </div>` : `<div class="card-box hi-amber"><div class="keyline c-amber" style="text-align:left;">Fri 27 Mar · Tom</div></div>`}
      </div>
    </div>`;
  };
})();
