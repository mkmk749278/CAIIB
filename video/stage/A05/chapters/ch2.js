// Chapter 2: Swap Points, Premium & Discount (222.54 - 377.12)
window.A05.renderers[2] = function(t, stage) {
  const A = window.A05;
  const sc = A.camScale(t, 222.54, 377.12, 1.028);

  // N021 (222.54 - 234.94): OTC + Forward = Spot +/- points
  if (t < 234.94) {
    A.setNote('OTC · Forward Pricing', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-amber">Spot ± Points</div>
        <div class="keyline c-ivory" style="margin-top:10px;opacity:${A.tw(t, 229.5, 0.4)}">0.36 = 36 Paise</div>
      </div>
    </div>`;
    return;
  }

  // N022 (234.94 - 243.32): Premium vs Discount
  if (t < 243.32) {
    A.setNote('Premium vs Discount', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:26px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:440px;text-align:center;">
        <div class="keyline c-sage">Premium</div>
        <div class="hero c-ivory" style="margin-top:8px;">Add (+)</div>
      </div>
      <div class="card-box hi-coral" style="width:440px;text-align:center;opacity:${A.tw(t, 238.5, 0.4)}">
        <div class="keyline c-coral">Discount</div>
        <div class="hero c-ivory" style="margin-top:8px;">Cut (−)</div>
      </div>
    </div>`;
    return;
  }

  // N023 (243.32 - 255.00): Small then big / Big then small
  if (t < 255.00) {
    A.setNote('Screen Rule', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hand-big c-sage">Small → Big · Add</div>
        ${A.underlineSVG(A.tw(t, 248.0, 0.45), '#62C79B', 380)}
      </div>
      <div class="card-box hi-coral" style="width:920px;text-align:center;opacity:${A.tw(t, 251.0, 0.4)}">
        <div class="hand-big c-coral">Big → Small · Cut</div>
      </div>
    </div>`;
    return;
  }

  // N023a (255.00 - 303.20): Decimal place trap (4-dec vs 2-dec)
  if (t < 303.20) {
    if (t < 271.0) {
      A.setNote('Decimal Place Trap', 1, '#E67A68');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:920px;text-align:center;">
          <div class="hero c-amber">Points: 28 / 32</div>
          <div class="keyline c-ivory" style="margin-top:10px;">Match Spot Decimals</div>
        </div>
      </div>`;
    } else if (t < 292.0) {
      A.setNote('4-Decimal Spot', 1, '#E8B05C');
      const showRes = t >= 285.5;
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box" style="width:940px;text-align:center;">
          <div class="keyline c-ivory">83.2500 / 83.3300</div>
          <div class="keyline c-amber" style="margin-top:8px;">+ 0.0028 / 0.0032 · <span class="strike-wrap c-coral">28p${A.strikeSVG(A.tw(t, 281.5, 0.4))}</span></div>
        </div>
        ${showRes ? `<div class="card-box hi-sage" style="width:940px;text-align:center;">
          <div class="hero c-sage">83.2528 / 83.3332</div>
        </div>` : ''}
      </div>`;
    } else {
      A.setNote('2-Decimal Spot', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:920px;text-align:center;">
          <div class="keyline c-ivory">82.50 / 82.52</div>
          <div class="hero c-sage" style="margin-top:10px;">45 / 50 = 45p / 50p</div>
        </div>
      </div>`;
    }
    return;
  }

  // N024 (303.20 - 312.50): Given spot + 2M points
  if (t < 312.50) {
    A.setNote('Press Along', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;display:flex;justify-content:space-between;align-items:center;">
        <div class="label c-slate">Spot</div>
        <div class="keyline c-ivory">85.60 / 85.62</div>
      </div>
      <div class="card-box hi-sage" style="width:900px;display:flex;justify-content:space-between;align-items:center;opacity:${A.tw(t, 308.0, 0.4)}">
        <div class="label c-slate">2M Points</div>
        <div class="keyline c-sage">0.36 / 0.39</div>
      </div>
    </div>`;
    return;
  }

  // N025 + HOLD (312.50 - 331.52): Bid 85.96, Ask = ?
  if (t < 331.52) {
    A.setNote('Small → Big · Add', 1, '#E8B05C');
    let lcd = '85.60', key = '';
    if (t >= 316.0 && t < 318.0) { lcd = '85.60 + 0.36'; key = '+'; }
    else if (t >= 318.0 && t < 321.0) { lcd = '85.96'; key = '='; }
    else if (t >= 321.0 && t < 323.5) { lcd = '85.62 + 0.39'; key = '+'; }
    else if (t >= 323.5) { lcd = '85.62 + 0.39 = ?'; key = '='; }
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
      <div class="scene-col" style="gap:16px;width:480px;">
        <div class="card-box hi-sage" style="width:100%;text-align:center;">
          <div class="label c-sage">Bid</div>
          <div class="keyline c-ivory">85.96</div>
        </div>
        <div class="card-box hi-amber" style="width:100%;text-align:center;">
          <div class="label c-amber">Ask</div>
          <div class="keyline c-amber">85.62 + 0.39 = ?</div>
        </div>
      </div>
      ${A.calcHTML(lcd, key)}
    </div>`;
    return;
  }

  // N025a (331.52 - 333.94): 86.01 reveal
  if (t < 333.94) {
    A.setNote('2-Month Forward', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="hero c-sage">85.96 / 86.01</div>
      </div>
    </div>`;
    return;
  }

  // N025b (333.94 - 377.12): Exam table traps (cash-to-spot + flat 5p margin)
  if (t < 354.5) {
    A.setNote('Exam Table Trap 1', 1, '#E67A68');
    A.setDock([{ text: '5 Recent Exam Cycles', tone: 'amber', op: 1 }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:920px;text-align:center;">
        <div class="hero c-coral"><span class="strike-wrap">Cash-to-Spot${A.strikeSVG(A.tw(t, 347.0, 0.5))}</span></div>
        <div class="keyline c-ivory" style="margin-top:10px;">Ignore For Forwards</div>
      </div>
    </div>`;
  } else {
    A.setNote('Flat Paise Margin (5p)', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="keyline c-sage">Export: Bid + Prem − 5p</div>
      </div>
      <div class="card-box hi-amber" style="width:940px;text-align:center;opacity:${A.tw(t, 369.5, 0.4)}">
        <div class="keyline c-amber">Import: Ask + Prem + 5p</div>
      </div>
    </div>`;
  }
};
