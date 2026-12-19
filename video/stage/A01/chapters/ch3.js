// CH 3 · BUILD THE BOARD (438.64 – 681.35)
(function () {
  const A = window.A01;

  A.renderers[3] = function (t, stage) {
    // 1. N035 (438.64 - 475.94, hold 470.66 +5s)
    if (t < 475.94) {
      const sc = A.camScale(t, 438.64, 475.94, 1.025);
      if (t < 456.0) {
        A.setNote("Today's Margins", 1);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;gap:16px;">
          <div class="card-box row hi-coral" style="width:820px;"><span class="label c-coral">TT Selling</span><span class="label c-ivory">+0.10%</span></div>
          <div class="card-box row hi-sage" style="width:820px;"><span class="label c-sage">TT Buying</span><span class="label c-ivory">−0.05%</span></div>
          <div class="card-box row hi-amber" style="width:820px;"><span class="label c-amber">Both Bills</span><span class="label c-ivory">±0.15%</span></div>
        </div>`;
      } else {
        A.setNote('Multiplier Tip', 1);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          ${A.calcHTML('1 ± (m ÷ 100)', '×')}
          <div style="flex:1;display:flex;flex-direction:column;gap:18px;align-items:center;">
            <div class="hero c-amber">Skip % Key</div>
            <div class="keyline c-ivory">+0.10% → ×1.001</div>
            <div class="keyline c-sage">−0.05% → ×0.9995</div>
          </div>
        </div>`;
      }
      return;
    }

    // 2. N036 (475.94 - 496.40, hold 490.14 +6s) TT Selling calc
    if (t < 496.40) {
      const sc = A.camScale(t, 475.94, 496.40, 1.025);
      A.setNote('TT Selling', 1);
      const key = t >= 489.0 ? '=' : t >= 485.0 ? '×' : '';
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('85.42 × 1.001', key)}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="tag32 c-coral">ASK + 0.10%</div>
          <div class="hero c-ivory">85.42 × 1.001</div>
        </div>
      </div>`;
      return;
    }

    // 3. N037 (496.40 - 509.32) Reveal TT Selling
    if (t < 509.32) {
      const sc = A.camScale(t, 496.40, 509.32, 1.025);
      A.setNote('TT Selling', 1, '#E67A68');
      const showRound = t >= 503.0;
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('85.50542', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;align-items:center;">
          <div class="card-box hi-amber" style="width:100%;align-items:center;">
            <div class="tag32 c-amber">KEEP FULL</div>
            <div class="hero c-ivory">85.50542</div>
          </div>
          <div class="card-box hi-coral" style="width:100%;align-items:center;opacity:${showRound ? 1 : 0.25};">
            <div class="tag32 c-coral">BOARD</div>
            <div class="hero c-coral">85.5054</div>
          </div>
        </div>
      </div>`;
      return;
    }

    // 4. N038 (509.32 - 529.80, hold 523.80 +6s) TT Buying calc
    if (t < 529.80) {
      const sc = A.camScale(t, 509.32, 529.80, 1.025);
      A.setNote('TT Buying', 1);
      const key = t >= 522.0 ? '=' : '×';
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('85.40 × 0.9995', key)}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="tag32 c-sage">BID − 0.05%</div>
          <div class="hero c-ivory">85.40 × 0.9995</div>
        </div>
      </div>`;
      return;
    }

    // 5. N038a (529.80 - 532.78) Reveal TT Buying
    if (t < 532.78) {
      const sc = A.camScale(t, 529.80, 532.78, 1.025);
      A.setNote('TT Buying', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('85.3573', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="hero-xl c-sage">85.3573</div>
        </div>
      </div>`;
      return;
    }

    // 6. N039 (532.78 - 555.70, hold 543.70 +12s) Bill Buying YOUR TURN — HIDE multiplier & answer!
    if (t < 555.70) {
      const sc = A.camScale(t, 532.78, 555.70, 1.025);
      A.setNote('Bill Buying', 1);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('85.40 × ?', '×')}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="tag32 c-amber">BID − 0.15%</div>
          <div class="hero c-ivory">85.40 − 0.15%</div>
        </div>
      </div>`;
      return;
    }

    // 7. N040 (555.70 - 561.54) Reveal Bill Buying
    if (t < 561.54) {
      const sc = A.camScale(t, 555.70, 561.54, 1.025);
      A.setNote('Bill Buying', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('85.2719', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="keyline c-ivory">85.40 × 0.9985</div>
          <div class="hero-xl c-sage">85.2719</div>
        </div>
      </div>`;
      return;
    }

    // 8. N041 (561.54 - 584.90) Two sides built differently (<= 10 words)
    if (t < 584.90) {
      const sc = A.camScale(t, 561.54, 584.90, 1.025);
      A.setNote('Two Sides', 1);
      const sellHi = t >= 571.0;
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-sage" style="flex:1;height:280px;justify-content:center;align-items:center;text-align:center;">
          <div class="tag32 c-sage">BUYING</div>
          <div class="keyline c-ivory">Both off Bid</div>
        </div>
        <div class="card-box ${sellHi ? 'hi-coral' : ''}" style="flex:1;height:280px;justify-content:center;align-items:center;text-align:center;">
          <div class="tag32 c-coral">SELLING</div>
          <div class="keyline c-ivory">TT Sell + 0.15%</div>
        </div>
      </div>`;
      return;
    }

    // 9. N042 (584.90 - 603.32, hold 595.08 +8s) Bill Selling calc
    if (t < 603.32) {
      const sc = A.camScale(t, 584.90, 603.32, 1.025);
      A.setNote('Bill Selling', 1);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('85.50542 × 1.0015', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:16px;align-items:center;">
          <div class="tag32 c-coral">TT SELL + 0.15%</div>
          <div class="hero c-ivory">85.50542 × 1.0015</div>
        </div>
      </div>`;
      return;
    }

    // 10. N042a - N042b (603.32 - 632.82) Reveal Bill Selling + strike Ask trap
    if (t < 632.82) {
      const sc = A.camScale(t, 603.32, 632.82, 1.025);
      A.setNote('Bill Selling', 1, '#E67A68');
      if (t >= 615.92) A.setDock([{ text: 'ASKED IN EXAM · JUNE 2026', tone: 'amber', op: A.tw(t, 615.92, 0.5) }]);
      const strikeP = A.tw(t, 606.5, 0.55);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML('85.6337', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:18px;align-items:center;">
          <div class="card-box hi-coral" style="width:100%;align-items:center;">
            <div class="hero-xl c-coral">85.6337</div>
          </div>
          <div class="label c-slate">Trap: <span class="strike-wrap c-coral">85.5481${A.strikeSVG(strikeP)}</span></div>
        </div>
      </div>`;
      return;
    }

    // 11. N043 (632.82 - 639.12) Completed Monday Board
    if (t < 639.12) {
      const sc = A.camScale(t, 632.82, 639.12, 1.025);
      A.setNote('Monday Board', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;gap:12px;">
        <div class="card-box row hi-coral" style="width:820px;padding:12px 26px;"><span class="label c-coral">Bill Sell</span><span class="label c-ivory">85.6337</span></div>
        <div class="card-box row hi-coral" style="width:820px;padding:12px 26px;"><span class="label c-coral">TT Sell</span><span class="label c-ivory">85.5054</span></div>
        <div class="card-box row hi-sage"  style="width:820px;padding:12px 26px;"><span class="label c-sage">TT Buy</span><span class="label c-ivory">85.3573</span></div>
        <div class="card-box row hi-sage"  style="width:820px;padding:12px 26px;"><span class="label c-sage">Bill Buy</span><span class="label c-ivory">85.2719</span></div>
      </div>`;
      return;
    }

    // 12. N044 (639.12 - 649.36, hold 646.11 +3s) Check 1
    if (t < 649.36) {
      const sc = A.camScale(t, 639.12, 649.36, 1.025);
      A.qaCard(stage, sc, 'Check 1 / 2', 'Closer to market: TT or Bill?', 'TT RATES', false, 'sage');
      return;
    }

    // 13. N045 (649.36 - 663.96, hold 659.70 +4s) Reveal 1 + Check 2
    if (t < 663.96) {
      const sc = A.camScale(t, 649.36, 663.96, 1.025);
      if (t < 655.0) {
        A.qaCard(stage, sc, 'Check 1 / 2', 'Closer to market: TT or Bill?', 'TT RATES', true, 'sage');
      } else {
        A.qaCard(stage, sc, 'Check 2 / 2', 'Margin: FEDAI, RBI, or Bank?', 'THE BANK', false, 'sage');
      }
      return;
    }

    // 14. N046 (663.96 - 672.82) Reveal 2
    if (t < 672.82) {
      const sc = A.camScale(t, 663.96, 672.82, 1.025);
      A.qaCard(stage, sc, 'Check 2 / 2', 'Margin: FEDAI, RBI, or Bank?', 'THE BANK', true, 'sage');
      return;
    }

    // 15. N048 (672.82 - 681.35) CH 3 Anchor
    const sc = A.camScale(t, 672.82, 681.35, 1.025);
    A.setNote('CH 3 Anchor', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;align-items:center;padding:28px;gap:14px;">
        <div class="hero c-ivory">TT Nearest · Bill Burden</div>
        <div class="keyline c-coral">Bill Sell on TT Sell</div>
      </div>
    </div>`;
  };
})();
