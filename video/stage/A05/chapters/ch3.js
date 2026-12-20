// Chapter 3: Interest Rate Parity (377.12 - 692.89)
window.A05.renderers[3] = function(t, stage) {
  const A = window.A05;
  const sc = A.camScale(t, 377.12, 692.89, 1.028);

  // N026 + HOLD (377.12 - 389.60): Why is USD dearer later?
  if (t < 389.60) {
    A.setNote('Last Class Question', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-amber">Why USD Dearer Later?</div>
        <div class="keyline c-ivory" style="margin-top:12px;opacity:${A.tw(t, 382.5, 0.4)}">Rupee Expected To Fall?</div>
      </div>
    </div>`;
    return;
  }

  // N027 (389.60 - 398.48): Interest rate gap
  if (t < 398.48) {
    A.setNote('Interest Rate Parity', 1, '#62C79B');
    const evens = t >= 396.6;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="label c-coral"><span class="strike-wrap">Rupee Fall${A.strikeSVG(A.tw(t, 390.2, 0.4))}</span></div>
      <div class="card-box ${evens ? 'hi-amber' : 'hi-sage'}" style="width:920px;text-align:center;">
        <div class="hero ${evens ? 'c-amber' : 'c-sage'}">${evens ? 'Forward Evens Gap' : 'Interest Rate Gap'}</div>
        <div class="keyline c-ivory" style="margin-top:10px;">INR Rate &gt; USD Rate</div>
      </div>
    </div>`;
    return;
  }

  // N028 (398.48 - 404.24): Borrow USD 4.5%, Earn INR 6.5%
  if (t < 404.24) {
    A.setNote('Arbitrage Logic', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:26px;position:relative;z-index:1;">
      <div class="card-box" style="width:420px;text-align:center;">
        <div class="label c-slate">Borrow USD</div>
        <div class="hero c-amber">4.5%</div>
      </div>
      <div class="card-box hi-sage" style="width:420px;text-align:center;">
        <div class="label c-sage">Earn INR</div>
        <div class="hero c-sage">6.5%</div>
      </div>
    </div>`;
    return;
  }

  // N028a (404.24 - 413.88): 2% free closed by premium
  if (t < 413.88) {
    A.setNote('No Free Arbitrage', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:900px;text-align:center;">
        <div class="hero c-coral"><span class="strike-wrap">2% Free${A.strikeSVG(A.tw(t, 408.0, 0.45))}</span></div>
        <div class="keyline c-ivory" style="margin-top:10px;">Premium Eats 2%</div>
      </div>
    </div>`;
    return;
  }

  // N029 (413.88 - 422.22): Given 3M IRP
  if (t < 422.22) {
    A.setNote('3-Month Parity', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">Spot 85.60 · 3 Months</div>
        <div class="keyline c-amber" style="margin-top:10px;">INR 6.5% · USD 4.5%</div>
      </div>
    </div>`;
    return;
  }

  // N029a (422.22 - 433.02): INR 1.625% -> 1.01625
  if (t < 433.02) {
    A.setNote('Quarter Year (3 / 12)', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">INR: 6.5% ÷ 4 = 1.625%</div>
        <div class="hero c-sage" style="margin-top:10px;">1.01625</div>
      </div>
    </div>`;
    return;
  }

  // N029b (433.02 - 441.24): USD 1.125% -> 1.01125
  if (t < 441.24) {
    A.setNote('Quarter Year (3 / 12)', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box" style="width:440px;text-align:center;">
        <div class="label c-slate">INR Growth</div>
        <div class="keyline c-ivory">1.01625</div>
      </div>
      <div class="card-box hi-amber" style="width:440px;text-align:center;">
        <div class="label c-amber">USD Growth</div>
        <div class="keyline c-amber">1.01125</div>
      </div>
    </div>`;
    return;
  }

  // N029c (441.24 - 446.12): Formula
  if (t < 446.12) {
    A.setNote('IRP Formula', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-amber">Fwd = Spot × INR ÷ USD</div>
      </div>
    </div>`;
    return;
  }

  // N030 + HOLD (446.12 - 463.64): Calc 85.6 * 1.01625 / 1.01125 = ?
  if (t < 463.64) {
    A.setNote('Press Along', 1, '#E8B05C');
    let lcd = '85.6', key = '';
    if (t >= 447.8 && t < 450.5) { lcd = '× 1.01625'; key = '×'; }
    else if (t >= 450.5 && t < 453.0) { lcd = '÷ 1.01125'; key = '÷'; }
    else if (t >= 453.0) { lcd = '= ?'; key = '='; }
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:520px;text-align:center;">
        <div class="keyline c-ivory">85.6 × 1.01625</div>
        <div class="keyline c-amber" style="margin-top:8px;">÷ 1.01125 = ?</div>
      </div>
      ${A.calcHTML(lcd, key)}
    </div>`;
    return;
  }

  // N030a (463.64 - 466.54): 86.0232 reveal
  if (t < 466.54) {
    A.setNote('3-Month Forward', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:880px;text-align:center;">
        <div class="hero c-sage">86.0232</div>
      </div>
    </div>`;
    return;
  }

  // N029d (466.54 - 491.86): 6-month IRP -> 87.55
  if (t < 491.86) {
    A.setNote('6-Month Scaling (6 / 12)', 1, '#E8B05C');
    const showAns = t >= 488.5;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">Spot 85.85 · 6M: 3% / 1%</div>
        <div class="label c-amber" style="margin-top:8px;opacity:${A.tw(t, 480.0, 0.4)}">85.85 × 1.03 ÷ 1.01</div>
      </div>
      ${showAns ? `<div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">87.55</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N031 + HOLD (491.86 - 499.14): Higher interest -> discount
  if (t < 499.14) {
    A.setNote('Key Rule', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hand-big c-sage">Higher Rate → Discount</div>
        <div class="label c-ivory" style="margin-top:10px;">INR Discount · USD Premium</div>
      </div>
    </div>`;
    return;
  }

  // N031a (499.14 - 507.03): Annualised % formula
  if (t < 507.03) {
    A.setNote('Annualised Premium %', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="keyline c-amber">(Fwd − Spot) ÷ Spot</div>
        <div class="keyline c-ivory" style="margin-top:10px;">× (12 ÷ m) × 100</div>
      </div>
    </div>`;
    return;
  }

  // N031b + HOLD (507.03 - 524.28): Calc annualised %
  if (t < 524.28) {
    A.setNote('Press Along', 1, '#E8B05C');
    let lcd = '86.0232 - 85.6', key = '-';
    if (t >= 510.5 && t < 513.0) { lcd = '÷ 85.6'; key = '÷'; }
    else if (t >= 513.0 && t < 515.5) { lcd = '× 4 × 100'; key = '×'; }
    else if (t >= 515.5) { lcd = '= ?'; key = '='; }
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:520px;text-align:center;">
        <div class="keyline c-ivory">(86.0232 − 85.6) ÷ 85.6</div>
        <div class="keyline c-amber" style="margin-top:8px;">× 4 × 100 = ?</div>
      </div>
      ${A.calcHTML(lcd, key)}
    </div>`;
    return;
  }

  // N031f + HOLD (524.28 - 531.44): 1.98%
  if (t < 531.44) {
    A.setNote('Annualised Premium', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:880px;text-align:center;">
        <div class="hero c-sage">1.98% p.a.</div>
        <div class="label c-ivory" style="margin-top:8px;">≈ 2% Interest Gap</div>
      </div>
    </div>`;
    return;
  }

  // N031h (531.44 - 545.04): Saudi Riyal past exam
  if (t < 545.04) {
    A.setNote('Past Exam · Non-USD', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-amber">Saudi Riyal (SAR)</div>
        <div class="keyline c-ivory" style="margin-top:10px;">Foreign Rate Higher</div>
      </div>
    </div>`;
    return;
  }

  // N031i (545.04 - 583.20): SAR 3M discount calc
  if (t < 583.20) {
    A.setNote('SAR 3M Parity', 1, '#E67A68');
    const showAns = t >= 571.5;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">Spot 22.90 · INR 5.75% · SAR 6.50%</div>
        <div class="label c-amber" style="margin-top:8px;opacity:${A.tw(t, 557.0, 0.4)}">22.90 × 1.014375 ÷ 1.01625</div>
      </div>
      ${showAns ? `<div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">22.8577 (22.86)</div>
        <div class="label c-ivory" style="margin-top:4px;">Forward Discount</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N031j (583.20 - 612.20): 12M rupee premium
  if (t < 612.20) {
    A.setNote('12-Month ₹ Premium', 1, '#62C79B');
    const showDiff = t >= 607.5;
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">85.85 × 1.0625 ÷ 1.0225</div>
        <div class="keyline c-amber" style="margin-top:8px;opacity:${A.tw(t, 603.5, 0.4)}">= 89.2084</div>
      </div>
      ${showDiff ? `<div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Premium: ₹3.36</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N031c + HOLD (612.20 - 631.80): Reverse IRP step 1
  if (t < 631.80) {
    A.setNote('Reverse IRP · Step 1', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">Spot 83.50 · 2.4% p.a. · 2M</div>
        <div class="hero c-amber" style="margin-top:10px;">2.4 ÷ 12 × 2 = ?</div>
      </div>
    </div>`;
    return;
  }

  // N031d + HOLD (631.80 - 643.86): 0.4% -> 83.5 * 1.004 = ?
  if (t < 643.86) {
    A.setNote('Reverse IRP · Step 2', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:520px;text-align:center;">
        <div class="label c-sage">2M Premium = 0.4%</div>
        <div class="keyline c-amber" style="margin-top:10px;">83.50 × 1.004 = ?</div>
      </div>
      ${A.calcHTML(t >= 635.0 ? '83.5 × 1.004 = ?' : '0.4%', t >= 635.0 ? '=' : '')}
    </div>`;
    return;
  }

  // N031g (643.86 - 646.85): 83.8340
  if (t < 646.85) {
    A.setNote('2-Month Forward', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:880px;text-align:center;">
        <div class="hero c-sage">83.8340</div>
      </div>
    </div>`;
    return;
  }

  // N031e (646.85 - 657.70): Free convertibility condition
  if (t < 657.70) {
    A.setNote('One Condition', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="keyline c-amber">Free Convertibility</div>
        <div class="label c-ivory" style="margin-top:10px;">INR: Demand Also Moves It</div>
      </div>
    </div>`;
    return;
  }

  // N032 + HOLD (657.70 - 668.64): Q1 0.24 / 0.20
  if (t < 668.64) {
    A.qaCard(stage, sc, 'Quick Check 1', 'Points 0.24 / 0.20: Prem or Disc?', '', false);
    return;
  }

  // N033 + HOLD (668.64 - 681.74): A1 then Q2
  if (t < 681.74) {
    if (t < 672.0) {
      A.qaCard(stage, sc, 'Quick Check 1', 'Points 0.24 / 0.20?', 'Discount · Big → Small', true, 'coral');
    } else {
      A.qaCard(stage, sc, 'Quick Check 2', 'Forward Discount: Higher or Lower Rate?', '', false);
    }
    return;
  }

  // N034 (681.74 - 692.89): A2 + Board recap
  A.setNote('Recap', 1, '#62C79B');
  const showRules = t >= 685.0;
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
    <div class="card-box hi-sage" style="width:920px;text-align:center;">
      <div class="keyline c-sage">${showRules ? 'Small→Big: Add · Big→Small: Cut' : 'Higher Rate → Discount'}</div>
    </div>
    ${showRules ? `<div class="card-box hi-amber" style="width:920px;text-align:center;">
      <div class="keyline c-amber">Premium = Interest Gap</div>
    </div>` : ''}
  </div>`;
};
