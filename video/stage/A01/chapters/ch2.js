// CH 2 · THE RATE LADDER (235.40 – 438.64)
(function () {
  const A = window.A01;

  function ladderHTML(opts) {
    const rows = [
      { id: 'bs', name: 'Bill Selling', tone: 'coral', show: opts.showBill, hi: opts.topHi },
      { id: 'ts', name: 'TT Selling',   tone: 'coral', show: opts.showTT,   hi: false },
      { id: 'mk', name: 'Market',       tone: 'amber', show: opts.showMarket, dim: opts.dimMarket },
      { id: 'tb', name: 'TT Buying',    tone: 'sage',  show: opts.showTT,   hi: false },
      { id: 'bb', name: 'Bill Buying',  tone: 'sage',  show: opts.showBill, hi: opts.botHi },
    ];
    return `<div style="display:flex;flex-direction:column;gap:10px;width:760px;">
      ${rows.map((r, idx) => {
        if (!r.show) return `<div class="card-box" style="padding:10px 24px;opacity:0.15;"><div class="label c-slate">—</div></div>`;
        if (opts.blankAll) {
          return `<div class="card-box row" style="padding:10px 24px;">
            <span class="label c-ivory">Rung ${idx + 1}</span>
            <span class="label c-amber">?</span>
          </div>`;
        }
        const hiCls = r.hi ? (r.tone === 'coral' ? 'hi-coral' : 'hi-sage') : (r.id === 'mk' ? 'hi-amber' : '');
        const txtCls = r.tone === 'coral' ? 'c-coral' : r.tone === 'sage' ? 'c-sage' : 'c-amber';
        return `<div class="card-box row ${hiCls}" style="padding:10px 24px;opacity:${r.dim ? 0.45 : 1};">
          <span class="label ${txtCls}">${r.name}</span>
        </div>`;
      }).join('')}
    </div>`;
  }

  function spreadSVG() {
    return `<svg width="520" height="200" viewBox="0 0 520 200" style="flex-shrink:0;">
      <line x1="40" y1="114" x2="480" y2="114" stroke="#2F3E4D" stroke-width="6" stroke-linecap="round"/>
      <circle cx="140" cy="114" r="14" fill="#62C79B"/>
      <text x="140" y="172" text-anchor="middle" fill="#62C79B" font-family="DMSans,sans-serif" font-size="34" font-weight="800">85.40</text>
      <circle cx="380" cy="114" r="14" fill="#E67A68"/>
      <text x="380" y="172" text-anchor="middle" fill="#E67A68" font-family="DMSans,sans-serif" font-size="34" font-weight="800">85.42</text>
      <path d="M154 98 Q260 34 366 98" fill="none" stroke="#E8B05C" stroke-width="4.5" stroke-dasharray="8 6"/>
      <text x="260" y="52" text-anchor="middle" fill="#E8B05C" font-family="DMSans,sans-serif" font-size="34" font-weight="800">0.02</text>
    </svg>`;
  }

  function clocksSVG() {
    return `<svg width="420" height="200" viewBox="0 0 420 200" style="flex-shrink:0;">
      <rect x="20" y="30" width="160" height="140" rx="16" fill="#1C252E" stroke="#E8B05C" stroke-width="2.5"/>
      <text x="100" y="118" text-anchor="middle" fill="#E8B05C" font-family="DMSans,sans-serif" font-size="52" font-weight="800">₹</text>
      <path d="M188 100 L232 100" stroke="#62C79B" stroke-width="5" stroke-linecap="round"/>
      <polygon points="232,100 220,92 220,108" fill="#62C79B"/>
      <rect x="240" y="30" width="160" height="140" rx="16" fill="#1C252E" stroke="#62C79B" stroke-width="2.5"/>
      <text x="320" y="118" text-anchor="middle" fill="#62C79B" font-family="DMSans,sans-serif" font-size="52" font-weight="800">$</text>
    </svg>`;
  }

  A.renderers[2] = function (t, stage) {
    // 1. N021 (235.40 - 245.56)
    if (t < 245.56) {
      const sc = A.camScale(t, 235.40, 245.56, 1.025);
      A.setNote('Why 4 Rates?', 1);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="hero c-amber">2 Higher · 2 Lower</div>
        <div class="keyline c-ivory">Where do they start?</div>
      </div>`;
      return;
    }

    // 2. N023 (245.56 - 262.02, hold 257.79 +4s)
    if (t < 262.02) {
      const sc = A.camScale(t, 245.56, 262.02, 1.025);
      A.setNote('Interbank Screen', 1);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="tag32 c-slate">WHICH IS BANK BUYING?</div>
        <div style="display:flex;gap:32px;width:820px;">
          <div class="card-box" style="flex:1;align-items:center;padding:30px;">
            <div class="hero-xl c-ivory">85.40</div>
          </div>
          <div class="card-box" style="flex:1;align-items:center;padding:30px;">
            <div class="hero-xl c-ivory">85.42</div>
          </div>
        </div>
      </div>`;
      return;
    }

    // 3. N024 (262.02 - 274.52)
    if (t < 274.52) {
      const sc = A.camScale(t, 262.02, 274.52, 1.025);
      const askOn = t >= 268.0;
      A.setNote('Bid & Ask', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-sage" style="flex:1;height:270px;justify-content:center;align-items:center;">
          <div class="tag32 c-sage">BID · BUY</div>
          <div class="hero-xl c-sage">85.40</div>
        </div>
        <div class="card-box ${askOn ? 'hi-coral' : ''}" style="flex:1;height:270px;justify-content:center;align-items:center;opacity:${askOn ? 1 : 0.4};">
          <div class="tag32 c-coral">ASK · SELL</div>
          <div class="hero-xl c-coral">85.42</div>
        </div>
      </div>`;
      return;
    }

    // 4. N025 - N025a (274.52 - 292.94)
    if (t < 292.94) {
      const sc = A.camScale(t, 274.52, 292.94, 1.025);
      A.setNote('Spread', 1);
      if (t >= 279.46) A.setDock([{ text: 'ASKED IN EXAM · JUNE 2023', tone: 'amber', op: A.tw(t, 279.46, 0.5) }]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${spreadSVG()}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="hero c-amber">Ask − Bid</div>
          <div class="keyline c-ivory">2 paise</div>
        </div>
      </div>`;
      return;
    }

    // 5. N026 (292.94 - 312.26)
    if (t < 312.26) {
      const sc = A.camScale(t, 292.94, 312.26, 1.025);
      A.setNote('Merchant Ladder', 1);
      const showSteps = t >= 300.0;
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        ${ladderHTML({ showMarket: true, showTT: showSteps, showBill: false })}
      </div>`;
      return;
    }

    // 6. N027 (312.26 - 328.16)
    if (t < 328.16) {
      const sc = A.camScale(t, 312.26, 328.16, 1.025);
      A.setNote('Margin Rule', 1, '#62C79B');
      const strikeP = A.tw(t, 319.5, 0.55);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:920px;align-items:center;padding:24px;">
          <div class="hero c-sage">Bank Fixes Margin</div>
        </div>
        <div class="card-box" style="width:920px;align-items:center;padding:22px;">
          <div class="keyline c-slate"><span class="strike-wrap">FEDAI Fixes Margin${A.strikeSVG(strikeP)}</span></div>
        </div>
      </div>`;
      return;
    }

    // 7. N028 (328.16 - 339.12)
    if (t < 339.12) {
      const sc = A.camScale(t, 328.16, 339.12, 1.025);
      A.setNote('Timing', 1);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${clocksSVG()}
        <div style="flex:1;display:flex;flex-direction:column;gap:14px;align-items:center;">
          <div class="hero c-amber">Timing Decides</div>
          <div class="label c-ivory">Counter ₹ + Nostro $</div>
        </div>
      </div>`;
      return;
    }

    // 8. N029 - N029a (339.12 - 358.92)
    if (t < 358.92) {
      const sc = A.camScale(t, 339.12, 358.92, 1.025);
      A.setNote('TT = Instant', 1, '#62C79B');
      if (t < 353.52) {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="hero-xl c-sage">TT = Instant</div>
          <div class="keyline c-ivory">₹ and $ move together</div>
        </div>`;
      } else {
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
          ${ladderHTML({ showMarket: true, showTT: true, showBill: false })}
        </div>`;
      }
      return;
    }

    // 9. N030 - N031 (358.92 - 396.98)
    if (t < 396.98) {
      const sc = A.camScale(t, 358.92, 396.98, 1.025);
      A.setNote('Bill = Burden', 1);
      const showBoth = t >= 373.0;
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;gap:18px;">
        <div class="hero c-amber">Bill = Burden</div>
        ${A.underlineSVG(A.tw(t, 369.0, 0.6), '#E8B05C', 360)}
        <div style="display:flex;gap:24px;width:1020px;opacity:${showBoth ? 1 : 0.3};">
          <div class="card-box hi-sage" style="flex:1;align-items:center;text-align:center;">
            <div class="label c-sage">Bill Buying</div>
            <div class="tag32 c-ivory">Wait for $</div>
          </div>
          <div class="card-box hi-coral" style="flex:1;align-items:center;text-align:center;">
            <div class="label c-coral">Bill Selling</div>
            <div class="tag32 c-ivory">Trade docs</div>
          </div>
        </div>
      </div>`;
      return;
    }

    // 10. N032 (396.98 - 416.82) Full 5-rung ladder
    if (t < 416.82) {
      const sc = A.camScale(t, 396.98, 416.82, 1.025);
      A.setNote('5-Rung Ladder', 1);
      const dimMk = t >= 409.0;
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        ${ladderHTML({ showMarket: true, showTT: true, showBill: true, dimMarket: dimMk })}
      </div>`;
      return;
    }

    // 11. N033 (416.82 - 428.26, hold 423.03 +5s) STRICTLY NEUTRAL
    if (t < 428.26) {
      const sc = A.camScale(t, 416.82, 428.26, 1.025);
      A.setNote('Highest Rate?', 1);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        ${ladderHTML({ showMarket: true, showTT: true, showBill: true, blankAll: true })}
      </div>`;
      return;
    }

    // 12. N034 (428.26 - 438.64) Reveal extremes
    const sc = A.camScale(t, 428.26, 438.64, 1.025);
    A.setNote('Top & Bottom', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      ${ladderHTML({ showMarket: true, showTT: true, showBill: true, dimMarket: true, topHi: true, botHi: t >= 431.0 })}
    </div>`;
  };
})();
