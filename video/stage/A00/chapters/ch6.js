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
    if (t < 2139.80) {
      const pDo = t >= 2136.92;
      setNote('5 Drills', 1, pDo ? '#62C79B' : '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="hero c-amber">5 Mixed Questions</div>
        ${pDo ? `<div class="card-box hi-sage" style="width:900px;opacity:${tw(t, 2136.92, 0.4).toFixed(3)}">
          <div class="keyline c-sage">Answer Each Before I Do</div>
        </div>` : `<div class="card-box" style="width:900px;"><div class="label c-ivory">Put It to Work</div></div>`}
      </div>`;
      return;
    }
    if (t < 2152.20) {
      const showAns = t >= 2149.25;
      const showAsk = t >= 2143.85;
      setNote('Q1', 1, showAns ? '#62C79B' : '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:960px;">
          <div class="keyline c-ivory">₹ cheque paid in $?</div>
        </div>
        ${showAns ? `<div class="card-box hi-sage" style="width:960px;">
          <div class="hero c-sage">YES · POCKET 2</div>
        </div>` : showAsk ? `<div class="card-box hi-amber" style="width:960px;opacity:${tw(t, 2143.85, 0.4).toFixed(3)}">
          <div class="keyline c-amber">FX? Which Pocket?</div>
        </div>` : `<div class="label c-slate">Read carefully</div>`}
      </div>`;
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
      const showAns = t >= 2203.85;
      const showPart2 = t >= 2196.65;
      setNote('Q5', 1, showAns ? '#62C79B' : '#E8B05C');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:960px;">
          <div class="keyline c-ivory">₹ rate > $ rate → Forward?</div>
        </div>
        ${showAns ? `<div class="card-box hi-sage" style="width:960px;">
          <div class="hero c-sage">${t >= 2214.00 ? 'TODAY ↑ · FWD DISCOUNT' : 'DISCOUNT'}</div>
        </div>` : showPart2 ? `<div class="card-box hi-amber" style="width:960px;opacity:${tw(t, 2196.65, 0.4).toFixed(3)}">
          <div class="keyline c-amber">Today vs Forward?</div>
        </div>` : `<div class="label c-slate">Think carefully</div>`}
      </div>`;
      return;
    }

    // 6 Past-Exam Questions (H46–H51)
    if (t < 2260.45) {
      const ans = t >= 2253.07;
      const ask = t >= 2245.60;
      const askHi = t >= 2249.50;
      const s2 = t >= 2236.50;
      const s3 = t >= 2242.65;
      setNote('Exam Q1', 1, ans ? '#62C79B' : '#E8B05C');
      setDock([]);
      stage.innerHTML = ans ? `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:940px;"><div class="label c-ivory">RBI · Money Mkt · Global</div></div>
        <div class="card-box hi-sage" style="width:940px;"><div class="hero c-sage">ALL THREE</div></div>
      </div>` : (ask ? `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
        <div style="display:flex;gap:24px;width:940px;">
          <div class="card-box hi-amber" style="flex:1;text-align:center;${!askHi ? 'background:rgba(232,176,92,0.18);' : ''}">
            <div class="hero c-amber">1 & 2?</div>
          </div>
          <div class="card-box hi-sage" style="flex:1;text-align:center;${askHi ? 'background:rgba(98,199,155,0.20);' : ''}">
            <div class="hero c-sage">ALL 3?</div>
          </div>
        </div>
        <div class="label c-ivory">${askHi ? 'Say your pick' : 'Which ones?'}</div>
      </div>` : `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        <div class="card-box ${!s2 ? 'hi-amber' : ''}" style="width:940px;"><div class="label c-ivory">1. RBI Policy</div></div>
        ${s2 ? `<div class="card-box ${!s3 ? 'hi-amber' : ''}" style="width:940px;"><div class="label c-ivory">2. Money Market</div></div>` : ''}
        ${s3 ? `<div class="card-box hi-amber" style="width:940px;opacity:${tw(t, 2242.65, 0.4).toFixed(3)}"><div class="label c-amber">3. Global Rates</div></div>` : ''}
      </div>`);
      return;
    }
    if (t < 2294.59) {
      const ans = t >= 2286.75;
      const s1Hi = t >= 2267.80 && t < 2271.30;
      const s2 = t >= 2271.30;
      const s2Hi = t >= 2274.30 && t < 2277.20;
      const s3 = t >= 2277.20;
      const askFalse = !ans && t >= 2281.50;
      setNote('Exam Q2', 1, ans ? '#62C79B' : '#E67A68');
      setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        <div class="card-box ${s1Hi ? 'hi-amber' : ''}" style="width:920px;opacity:${ans ? 0.45 : 1};${s1Hi ? 'background:rgba(232,176,92,0.18);' : ''}"><div class="label ${s1Hi ? 'c-amber' : 'c-ivory'}">1. Direct quote</div></div>
        ${s2 ? `<div class="card-box ${ans ? 'hi-coral' : (!s3 ? 'hi-amber' : '')}" style="width:920px;${ans ? 'background:rgba(230,122,104,0.20);' : (!s3 ? 'background:rgba(232,176,92,0.18);' : '')}">
          <div class="label ${ans ? 'c-coral' : (!s3 ? 'c-amber' : 'c-ivory')}">${ans ? `<span class="strike-wrap">2. Buying only${strikeSVG(tw(t, 2286.75, 0.4))}</span>` : '2. Buying only'}</div>
        </div>` : ''}
        ${s3 ? `<div class="card-box ${!ans && !askFalse ? 'hi-amber' : ''}" style="width:920px;opacity:${ans ? 0.45 : 1};${!ans && !askFalse ? 'background:rgba(232,176,92,0.16);' : ''}"><div class="label">3. High = weak</div></div>` : ''}
        ${askFalse ? `<div class="card-box hi-coral" style="width:920px;background:rgba(230,122,104,0.22);"><div class="keyline c-coral">Spot FALSE</div></div>` : ''}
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
    const hMid1 = !ans && t >= 2407.00 && t < 2411.00;
    const hMid2 = !ans && t >= 2411.00;
    const lcd = ans ? '16700000' : (t >= 2394.0 ? '83.50' : '200000');
    const key = (ans || hMid1) ? '=' : (t >= 2393.0 ? '×' : '');
    const q6Card = ans
      ? (t >= 2421.00 ? { cls: 'hi-sage',  bg: 'rgba(98,199,155,0.20)', hd: '₹1.67 Crore',    sub: 'Mon 30 Mar · Checked' }
                      : { cls: 'hi-sage',  bg: '',                     hd: '₹1,67,00,000',   sub: 'Mon 30 Mar 2026' })
      : (hMid2        ? { cls: 'hi-amber', bg: 'rgba(232,176,92,0.22)', hd: 'Say Both Aloud', sub: 'Date + ₹ Total' }
      : (hMid1        ? { cls: 'hi-sage',  bg: 'rgba(98,199,155,0.18)', hd: 'Press =',        sub: '2,00,000 × 83.50' }
      : (t >= 2403.00 ? { cls: 'hi-amber', bg: 'rgba(232,176,92,0.14)', hd: 'Pause & Punch',  sub: '2,00,000 × 83.50' }
      : (t >= 2398.00 ? { cls: 'hi-amber', bg: '',                     hd: 'Skip Sat–Sun',   sub: 'No Mon holiday' }
      : (t >= 2393.00 ? { cls: 'hi-amber', bg: '',                     hd: '× ₹83.50',       sub: 'USD 2,00,000' }
      : (t >= 2388.00 ? { cls: 'hi-amber', bg: '',                     hd: 'Tom · USD 2L',   sub: 'Rate: ₹83.50/$' }
                      : { cls: 'hi-amber', bg: '',                     hd: 'Fri 27 Mar',     sub: 'Typed numerical' }))))));
    setNote('Exam Q6', 1, ans ? '#62C79B' : '#E8B05C');
    setDock([]);
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
      ${calcHTML(lcd, key)}
      <div style="flex:1;display:flex;flex-direction:column;gap:16px;">
        <div class="card-box ${q6Card.cls}" style="${q6Card.bg ? `background:${q6Card.bg};` : ''}">
          <div class="hero ${(ans || hMid1) ? 'c-sage' : 'c-amber'}" style="text-align:left;">${q6Card.hd}</div>
          <div class="label c-ivory" style="text-align:left;">${q6Card.sub}</div>
        </div>
      </div>
    </div>`;
  };
})();
