// CH 6 (2133.50 – 2427.70s): 5 Mixed Questions (H41–H45) + 6 Past-Exam Questions (H46–H51)
(function() {
  const A = window.A00;
  const { tw, camScale, strikeSVG, calcHTML, setNote, setDock } = A;

  function qaCard(stage, sc, tag, qText, ansText, ansSub, showAns, dockText) {
    setNote(tag, 1, showAns ? '#62C79B' : '#E8B05C');
    setDock(showAns ? [{ text: dockText, tone: 'sage', op: 1 }] : [{ text: 'Answer before reveal', tone: 'amber', op: 1 }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;">
      <div class="card-box hi-amber" style="width:1000px;">
        <div class="keyline c-ivory">${qText}</div>
      </div>
      ${showAns ? `<div class="card-box hi-sage" style="width:1000px;">
        <div class="hero c-sage">${ansText}</div>
        ${ansSub ? `<div class="label c-ivory" style="text-align:center;margin-top:6px;">${ansSub}</div>` : ''}
      </div>` : `<div class="label c-amber">Say it out loud</div>`}
    </div>`;
  }

  A.renderers[6] = function(t, stage) {
    const sc = camScale(t, 2133.50, 2427.70, 1.028);

    // 5 Mixed Questions (H41–H45)
    if (t < 2152.20) {
      // H41: 2145.99 – 2148.99 -> answer at 2149.25
      qaCard(stage, sc, 'Mixed Q1 of 5', 'Travellers cheque in ₹, paid out in $ — Pocket?', 'YES · POCKET 2', 'Rupee paper, foreign pay', t >= 2149.25, 'Pocket 2');
      return;
    }
    if (t < 2163.50) {
      // H42: 2156.39 – 2159.39 -> answer at 2159.59
      qaCard(stage, sc, 'Mixed Q2 of 5', 'Deal on Friday, Tom — which day?', 'MONDAY', 'T+1 · Skip Sat & Sun', t >= 2159.59, 'Monday (T+1)');
      return;
    }
    if (t < 2176.00) {
      // H43: 2168.78 – 2171.78 -> answer at 2172.13
      qaCard(stage, sc, 'Mixed Q3 of 5', 'LERMS (dual rate) — which year?', '1992', 'Unified in March 1993', t >= 2172.13, '1992 · Dual Rate');
      return;
    }
    if (t < 2190.00) {
      // H44: 2183.49 – 2186.49 -> answer at 2186.73
      qaCard(stage, sc, 'Mixed Q4 of 5', 'Traders expect $ to rise — which factor?', 'SPECULATIVE', 'Market mood / expectations', t >= 2186.73, 'Speculative');
      return;
    }
    if (t < 2228.41) {
      // H45: 2199.17 – 2203.17 -> answer at 2203.35
      qaCard(stage, sc, 'Mixed Q5 · Trap', '₹ rates > $ rates → Forward Premium or Discount?', 'FORWARD DISCOUNT', 'Today: Lifts ₹ · Forward: Discount', t >= 2203.35, 'Two different questions');
      return;
    }

    // 6 Past-Exam Questions (H46–H51)
    if (t < 2260.45) {
      // H46: 2248.74 – 2252.74 -> answer at 2253.07
      qaCard(stage, sc, 'Exam Q1 · Statements', 'Moves rate gap: 1 RBI · 2 Money Mkt · 3 Global?', 'ALL THREE', 'Each shifts domestic or global rates', t >= 2253.07, 'ASKED IN EXAM · All 3');
      return;
    }
    if (t < 2294.59) {
      // H47: 2281.59 – 2286.59 -> answer at 2286.75
      const ans = t >= 2286.75;
      setNote('Exam Q2 · Watch NOT', 1, ans ? '#62C79B' : '#E67A68');
      setDock(ans ? [{ text: 'Statement 2 is NOT true', tone: 'sage', op: 1 }] : [{ text: 'Spot the false statement', tone: 'coral', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;">
        <div class="card-box" style="width:980px;opacity:${ans ? 0.5 : 1};"><div class="label">1. India uses direct quotation</div></div>
        <div class="card-box ${ans ? 'hi-coral' : 'hi-amber'}" style="width:980px;">
          <div class="label ${ans ? 'c-coral' : 'c-ivory'}">${ans ? `<span class="strike-wrap">2. Discount off buying only${strikeSVG(tw(t, 2286.75, 0.4))}</span>` : '2. Discount off buying only, not selling'}</div>
        </div>
        <div class="card-box" style="width:980px;opacity:${ans ? 0.5 : 1};"><div class="label">3. Higher ₹/$ = weaker ₹</div></div>
        ${ans ? `<div class="label c-sage">Deduct from BOTH buying & selling</div>` : ''}
      </div>`;
      return;
    }
    if (t < 2316.85) {
      // H48: 2303.79 – 2307.79 -> answer at 2307.99
      qaCard(stage, sc, 'Exam Q3 · Indirect', 'Quoted as USD / 1 unit: JPY · CHF · AUD?', 'AUSTRALIAN DOLLAR', 'GBP · EUR · AUD · NZD', t >= 2307.99, 'AUD = Indirect');
      return;
    }
    if (t < 2353.85) {
      // H49: 2331.47 – 2339.47 -> answer at 2339.77 (Story Calendar Strip SVG!)
      const ans = t >= 2339.77;
      setNote('Exam Q4 · Holiday Trap', 1, ans ? '#62C79B' : '#E67A68');
      setDock(ans ? [{ text: 'TUESDAY · Ignore Japan Hol', tone: 'sage', op: 1 }] : [{ text: 'USD/INR Thu Spot · Fri US · Mon JP', tone: 'amber', op: 1 }]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;">
        <svg width="1020" height="210" viewBox="0 0 1020 210">
          <rect x="10"  y="20" width="186" height="168" rx="14" fill="rgba(232,176,92,0.16)" stroke="#E8B05C" stroke-width="3.5"/>
          <text x="103" y="88" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="800">THU</text>
          <text x="103" y="148" text-anchor="middle" fill="#E8B05C" font-family="DMSans" font-size="32" font-weight="700">Spot</text>

          <rect x="212" y="20" width="186" height="168" rx="14" fill="rgba(230,122,104,0.14)" stroke="#E67A68" stroke-width="3.5"/>
          <text x="305" y="88" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="800">FRI</text>
          <text x="305" y="148" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="32" font-weight="700">US Hol</text>

          <rect x="414" y="20" width="186" height="168" rx="14" fill="rgba(230,122,104,0.14)" stroke="#E67A68" stroke-width="3.5"/>
          <text x="507" y="88" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="800">S-S</text>
          <text x="507" y="148" text-anchor="middle" fill="#E67A68" font-family="DMSans" font-size="32" font-weight="700">Wknd</text>

          <rect x="616" y="20" width="186" height="168" rx="14" fill="${ans ? 'rgba(98,199,155,0.20)' : '#1C252E'}" stroke="${ans ? '#62C79B' : '#E8B05C'}" stroke-width="3.5"/>
          <text x="709" y="88" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="800">MON</text>
          <text x="709" y="148" text-anchor="middle" fill="${ans ? '#62C79B' : '#E8B05C'}" font-family="DMSans" font-size="32" font-weight="700">${ans ? 'Day 1' : 'JP Hol'}</text>

          <rect x="818" y="20" width="186" height="168" rx="14" fill="${ans ? 'rgba(98,199,155,0.25)' : '#1C252E'}" stroke="${ans ? '#62C79B' : '#2F3E4D'}" stroke-width="3.5"/>
          <text x="911" y="88" text-anchor="middle" fill="#F5F0E6" font-family="DMSans" font-size="34" font-weight="800">TUE</text>
          <text x="911" y="148" text-anchor="middle" fill="${ans ? '#62C79B' : '#8D99A6'}" font-family="DMSans" font-size="32" font-weight="700">${ans ? 'SETTLE' : '?'}</text>
        </svg>
        <div class="hero ${ans ? 'c-sage' : 'c-amber'}">${ans ? 'TUESDAY (Ignore Japan)' : 'Settlement day?'}</div>
      </div>`;
      return;
    }
    if (t < 2382.99) {
      // H50: 2370.65 – 2374.65 -> answer at 2374.87
      qaCard(stage, sc, 'Exam Q5 · Risk Type', 'Subsidiary lower ₹ on balance sheet, no cash flow?', 'TRANSLATION RISK', 'Accounting restatement only', t >= 2374.87, 'Translation Risk');
      return;
    }

    // Exam Q6 (2382.99 – 2427.70s): Typed Numerical Calculator (H51 2402.51–2414.51 -> answer ONLY at 2414.69!)
    const ans = t >= 2414.69;
    const lcd = ans ? '16700000' : (t >= 2394.0 ? '83.50' : '200000');
    const key = ans ? '=' : (t >= 2393.0 ? '×' : '');
    setNote('Exam Q6 · Typed Numerical', 1, ans ? '#62C79B' : '#E8B05C');
    setDock(ans ? [{ text: 'Mon, 30 Mar 2026 · ₹1,67,00,000', tone: 'sage', op: 1 }] : [{ text: 'Fri 27 Mar · Tom · USD 2L @ ₹83.50', tone: 'amber', op: 1 }]);
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});">
      ${calcHTML(lcd, key)}
      <div style="flex:1;display:flex;flex-direction:column;gap:16px;">
        <div class="label c-ivory">Fri 27 Mar 2026 · Tom Deal</div>
        <div class="label c-amber">USD 2,00,000 × ₹83.50</div>
        ${ans ? `<div class="card-box hi-sage">
          <div class="keyline c-sage" style="text-align:left;">Mon, 30 Mar 2026</div>
          <div class="hero c-sage" style="text-align:left;">₹1,67,00,000</div>
        </div>` : `<div class="card-box hi-amber"><div class="keyline c-amber" style="text-align:left;">Date + Exact ₹ Amount?</div></div>`}
      </div>
    </div>`;
  };
})();
