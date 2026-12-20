// Chapter 4: Option-Period Forwards (692.89 - 960.23)
window.A05.renderers[4] = function(t, stage) {
  const A = window.A05;
  const sc = A.camScale(t, 692.89, 960.23, 1.028);

  // N035 (692.89 - 701.45): Option period window
  if (t < 701.45) {
    A.setNote('Uncertain Delivery Day', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-amber">Option Period</div>
        <div class="keyline c-ivory" style="margin-top:10px;">Delivery Window</div>
      </div>
    </div>`;
    return;
  }

  // N037 (701.45 - 710.75): Max 1 month, customer chooses day
  if (t < 710.75) {
    A.setNote('Window Rules', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:440px;text-align:center;">
        <div class="hero c-amber">≤ 1 Month</div>
        <div class="label c-ivory" style="margin-top:8px;">First &amp; Last Dates</div>
      </div>
      <div class="card-box hi-sage" style="width:440px;text-align:center;">
        <div class="keyline c-sage">Customer Picks</div>
        <div class="label c-ivory" style="margin-top:8px;">Delivery Day</div>
      </div>
    </div>`;
    return;
  }

  // N037a (710.75 - 718.73): 2nd month vs 3rd month
  if (t < 718.73) {
    A.setNote('Month Windows', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;display:flex;justify-content:space-between;align-items:center;">
        <div class="keyline c-amber">2nd Month</div>
        <div class="keyline c-ivory">End M1 → End M2</div>
      </div>
      <div class="card-box hi-sage" style="width:920px;display:flex;justify-content:space-between;align-items:center;opacity:${A.tw(t, 714.5, 0.4)}">
        <div class="keyline c-sage">3rd Month</div>
        <div class="keyline c-ivory">End M2 → End M3</div>
      </div>
    </div>`;
    return;
  }

  // N038 (718.73 - 734.07): Hook: Bank's best date
  if (t < 734.07) {
    A.setNote('Core Hook', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hand-big c-amber">Bank's Best Date</div>
        ${A.underlineSVG(A.tw(t, 723.5, 0.5), '#E8B05C', 400)}
        <div class="keyline c-ivory" style="margin-top:10px;opacity:${A.tw(t, 727.5, 0.4)}">Sell High · Buy Low</div>
      </div>
    </div>`;
    return;
  }

  // N039 (734.07 - 740.91): Sell at premium -> last date
  if (t < 740.91) {
    A.setNote('Bank Selling · Premium', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">Sell At Premium</div>
        <div class="hero c-sage" style="margin-top:8px;">Last Date (Highest)</div>
      </div>
    </div>`;
    return;
  }

  // N040 (740.91 - 754.07): Buy at premium -> first date
  if (t < 754.07) {
    A.setNote('Bank Buying · Premium', 1, '#E8B05C');
    A.setDock(t >= 747.5 ? [{ text: 'Exam Convention', tone: 'amber', op: A.tw(t, 747.5, 0.4) }] : []);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">Buy At Premium</div>
        <div class="hero c-amber" style="margin-top:8px;">First Date (Lowest)</div>
      </div>
    </div>`;
    return;
  }

  // N041 + HOLD (754.07 - 772.65): Coimbatore importer date check
  if (t < 772.65) {
    A.qaCard(stage, sc, 'Coimbatore Importer', 'Bank Sells · 2nd Month · Prem', '', false);
    return;
  }

  // N042 (772.65 - 782.89): Last date, 86.01 + 0.12% TT selling
  if (t < 782.89) {
    A.setNote('Last Date · End M2', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-sage">Last Date (End M2)</div>
        <div class="keyline c-ivory" style="margin-top:10px;">86.01 + 0.12% Margin</div>
      </div>
    </div>`;
    return;
  }

  // N040a (782.89 - 817.97): All 4 cases + no mid-point trap
  if (t < 817.97) {
    if (t < 791.5) {
      A.setNote('At Premium', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:440px;text-align:center;">
          <div class="keyline c-sage">Sell: Last Date</div>
        </div>
        <div class="card-box hi-amber" style="width:440px;text-align:center;">
          <div class="keyline c-amber">Buy: First Date</div>
        </div>
      </div>`;
    } else if (t < 802.0) {
      A.setNote('At Discount', 1, '#E8B05C');
      stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:440px;text-align:center;">
          <div class="keyline c-amber">Buy: Last Date</div>
        </div>
        <div class="card-box hi-sage" style="width:440px;text-align:center;">
          <div class="keyline c-sage">Sell: First Date</div>
        </div>
      </div>`;
    } else {
      A.setNote('Exam Trap', 1, '#E67A68');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:920px;text-align:center;">
          <div class="hero c-coral"><span class="strike-wrap">Mid-Point${A.strikeSVG(A.tw(t, 803.0, 0.45))}</span></div>
          <div class="keyline c-ivory" style="margin-top:10px;">Customer Picks Day</div>
        </div>
      </div>`;
    }
    return;
  }

  // N043 + HOLD (817.97 - 834.03): Importer rate 86.01 * 1.0012 = 86.1132
  if (t < 834.03) {
    A.setNote('Importer Forward Rate', 1, '#62C79B');
    const showAns = t >= 824.5;
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
      <div class="card-box ${showAns ? 'hi-sage' : 'hi-amber'}" style="width:520px;text-align:center;">
        <div class="keyline c-ivory">86.01 × 1.0012</div>
        ${showAns ? `<div class="hero c-sage" style="margin-top:10px;">86.1132</div>` : `<div class="label c-amber" style="margin-top:10px;">= ?</div>`}
      </div>
      ${A.calcHTML(showAns ? '86.1132' : '86.01 × 1.0012', showAns ? '=' : '×')}
    </div>`;
    return;
  }

  // N044 + HOLD (834.03 - 850.69): 86.1132 * 50,000 = ₹43,05,660
  if (t < 850.69) {
    A.setNote('Rupee Cost · Fixed', 1, '#62C79B');
    const showAns = t >= 840.8;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">86.1132 × $50,000</div>
      </div>
      ${showAns ? `<div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-sage">₹43,05,660</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N044a (850.69 - 875.95): Interbank deal
  if (t < 875.95) {
    A.setNote('Interbank Forward', 1, '#E8B05C');
    const showAns = t >= 868.5;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">$20 Lakh × 83.7250</div>
        <div class="label c-amber" style="margin-top:6px;">Ignore Both Dates</div>
      </div>
      ${showAns ? `<div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">₹16,74,50,000</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N045 + HOLD (875.95 - 909.93): Exporter calculator challenge (zero spoiler)
  if (t < 909.93) {
    A.setNote('Your Turn · Exporter', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">Buy USD · 3rd Month · −0.08%</div>
        <div class="keyline c-amber" style="margin-top:10px;">2M: 85.96 · 3M: 86.14</div>
      </div>
      <div class="label c-slate">Run The Keys</div>
    </div>`;
    return;
  }

  // N046 (909.93 - 923.81): Reveal 85.8912
  if (t < 923.81) {
    A.setNote('Buy Prem → First Date', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">2M Bid: 85.96 × 0.9992</div>
      </div>
      ${t >= 921.1 ? `<div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-sage">85.8912</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N047 (923.81 - 931.13): Trap 86.0711
  if (t < 931.13) {
    A.setNote('Common Trap', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:900px;text-align:center;">
        <div class="hero c-coral"><span class="strike-wrap">86.0711${A.strikeSVG(A.tw(t, 926.5, 0.45))}</span></div>
        <div class="keyline c-ivory" style="margin-top:10px;">Used 3M Points · Trap</div>
      </div>
    </div>`;
    return;
  }

  // N048 + HOLD (931.13 - 939.37): Q1 Max option period
  if (t < 939.37) {
    A.qaCard(stage, sc, 'Quick Check 1', 'Max Option Period Length?', '', false);
    return;
  }

  // N049 + HOLD (939.37 - 951.91): A1 then Q2
  if (t < 951.91) {
    if (t < 941.5) {
      A.qaCard(stage, sc, 'Quick Check 1', 'Max Option Period?', '1 Month Max', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Quick Check 2', 'Buy At Discount: First or Last?', '', false);
    }
    return;
  }

  // N050 (951.91 - 960.23): A2 Last date
  A.qaCard(stage, sc, 'Quick Check 2', 'Buy At Discount?', 'Last Date · Lowest Rate', true, 'sage');
};
