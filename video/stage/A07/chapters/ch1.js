// CH 1: Opening, Tiruppur Container Story, What Incoterms Do & Don't Do (0.00 - 266.20)
// Strict <= 10 visible words per frame outside header/caption!
window.A07.renderers[1] = function(t, stage) {
  const A = window.A07;

  // N00a (0.00 - 7.84)
  if (t < 7.84) {
    const sc = A.camScale(t, 0.0, 7.84, 1.03);
    const storm = t >= 3.8;
    A.setNote('OfficerOS', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
      <div class="card-box ${storm ? 'hi-coral' : 'hi-amber'}" style="width:900px;text-align:center;">
        <div class="label ${storm ? 'c-coral' : 'c-amber'}">${storm ? 'Container Overboard' : 'Three Letters'}</div>
        <div class="hero c-ivory">${storm ? 'Whose Loss?' : 'C · I · F'}</div>
      </div>
    </div>`;
    return;
  }

  // N00b (7.84 - 12.66)
  if (t < 12.66) {
    const sc = A.camScale(t, 7.84, 12.66, 1.03);
    A.setNote('Desk Prep', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      ${A.calcHTML('× 1.1', '×')}
      <div class="card-box hi-sage" style="width:480px;text-align:center;">
        <div class="label c-sage">One Job</div>
        <div class="keyline c-ivory">110% Cover</div>
      </div>
    </div>`;
    return;
  }

  // N00c (12.66 - 20.70)
  if (t < 20.70) {
    const sc = A.camScale(t, 12.66, 20.70, 1.03);
    const s2 = t >= 16.5;
    A.setNote('Branch Desk', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="label c-amber">Export · Import</div>
        <div class="keyline c-ivory">${s2 ? 'Right Place to Start' : 'Your Trade Desk'}</div>
      </div>
    </div>`;
    return;
  }

  // N00d (20.70 - 34.30)
  if (t < 34.30) {
    const sc = A.camScale(t, 20.70, 34.30, 1.03);
    const s2 = t >= 27.5;
    A.setNote('Exam Topic', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="hero c-ivory">Incoterms 2020</div>
      </div>
      <div class="card-box ${s2 ? 'hi-sage' : ''}" style="width:880px;text-align:center;">
        <div class="keyline c-sage">${s2 ? 'Dec 2023 Full Case' : 'Almost Every Paper'}</div>
      </div>
    </div>`;
    return;
  }

  // N00e (34.30 - 39.04)
  if (t < 39.04) {
    const sc = A.camScale(t, 34.30, 39.04, 1.03);
    A.setNote('Whole Map', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:420px;text-align:center;">
        <div class="hero c-amber">11</div>
        <div class="label c-ivory">Rules</div>
      </div>
      <div class="card-box hi-sage" style="width:420px;text-align:center;">
        <div class="hero c-sage">1</div>
        <div class="label c-ivory">Road</div>
      </div>
    </div>`;
    return;
  }

  // N01 (39.04 - 52.60)
  if (t < 52.60) {
    const sc = A.camScale(t, 39.04, 52.60, 1.03);
    const lc = t >= 45.8;
    A.setNote('Case', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:300px;text-align:center;">
        <div class="label c-amber">Seller</div>
        <div class="keyline c-ivory">Tiruppur</div>
      </div>
      <div class="card-box ${lc ? 'hi-sage' : ''}" style="width:300px;text-align:center;">
        <div class="label c-sage">${lc ? 'Under LC' : 'Deal'}</div>
        <div class="hero c-ivory">$48,000</div>
      </div>
      <div class="card-box" style="width:300px;text-align:center;">
        <div class="label c-slate">Buyer</div>
        <div class="keyline c-ivory">Rotterdam</div>
      </div>
    </div>`;
    return;
  }

  // N02 (52.60 - 65.44)
  if (t < 65.44) {
    const sc = A.camScale(t, 52.60, 65.44, 1.03);
    const ul = A.tw(t, 56.0, 1.2);
    A.setNote('Contract & LC', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">CIF Rotterdam</div>
        <div class="label c-ivory">Incoterms 2020</div>
        ${A.underlineSVG(ul, '#E8B05C', 480)}
      </div>
    </div>`;
    return;
  }

  // N03 (65.44 - 74.82)
  if (t < 74.82) {
    const sc = A.camScale(t, 65.44, 74.82, 1.03);
    const bl = t >= 70.0;
    A.setNote('Shipped', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
      <div class="card-box" style="width:290px;text-align:center;">
        <div class="keyline c-ivory">Tiruppur</div>
      </div>
      <div class="card-box hi-amber" style="width:300px;text-align:center;">
        <div class="keyline c-amber">Chennai Ship</div>
      </div>
      <div class="card-box ${bl ? 'hi-sage' : ''}" style="width:310px;text-align:center;">
        <div class="keyline c-sage">${bl ? 'Bill of Lading' : 'Loaded'}</div>
      </div>
    </div>`;
    return;
  }

  // N04 (74.82 - 86.10)
  if (t < 86.10) {
    const sc = A.camScale(t, 74.82, 86.10, 1.03);
    const lost = t >= 79.5;
    A.setNote('2 Days Later', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:900px;text-align:center;">
        <div class="label c-coral">Storm at Sea</div>
        <div class="hero c-ivory">${lost ? '$48,000 Lost' : 'Overboard'}</div>
      </div>
    </div>`;
    return;
  }

  // N05 (86.10 - 93.10)
  if (t < 93.10) {
    const sc = A.camScale(t, 86.10, 93.10, 1.03);
    A.setNote('Next Morning', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="label c-amber">CIF · $48,000 LC</div>
        <div class="keyline c-ivory">Paid? Whose Loss?</div>
      </div>
    </div>`;
    return;
  }

  // N06 + HOLD (93.10 - 103.94)
  if (t < 103.94) {
    const sc = A.camScale(t, 93.10, 103.94, 1.03);
    A.qaCard(stage, sc, 'Pause', 'Under CIF, whose loss?', '', false, 'amber');
    A.setDock([{ text: 'Seller or Buyer?', tone: 'amber', op: 1 }]);
    return;
  }

  // N06a (103.94 - 116.74)
  if (t < 116.74) {
    const sc = A.camScale(t, 103.94, 116.74, 1.03);
    const trap = t >= 110.5;
    A.setNote('The Trap', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;text-align:center;">
        <div class="hero c-amber">C · I · F</div>
        <div class="label c-ivory">Cost · Insurance · Freight</div>
      </div>
      ${trap ? `<div class="label c-coral">Feels Like Seller's Loss</div>` : ''}
    </div>`;
    return;
  }

  // N06b (116.74 - 123.60)
  if (t < 123.60) {
    const sc = A.camScale(t, 116.74, 123.60, 1.03);
    A.setNote('Wait…', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:880px;text-align:center;">
        <div class="label c-sage">Once On Board</div>
        <div class="keyline c-ivory">Buyer's Problem?</div>
      </div>
    </div>`;
    return;
  }

  // N07 (123.60 - 137.48)
  if (t < 137.48) {
    const sc = A.camScale(t, 123.60, 137.48, 1.03);
    const after = t >= 131.0;
    A.setNote('Answer', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="hero c-sage">Buyer's Risk</div>
      </div>
      <div class="card-box ${after ? 'hi-amber' : ''}" style="width:900px;text-align:center;">
        <div class="keyline c-ivory">${after ? 'On Board · Chennai' : 'Risk Moves at Shipment'}</div>
      </div>
    </div>`;
    return;
  }

  // N08 (137.48 - 150.82)
  if (t < 150.82) {
    const sc = A.camScale(t, 137.48, 150.82, 1.03);
    const ins = t >= 144.0;
    A.setNote('Split', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:440px;text-align:center;">
        <div class="label c-amber">Seller Pays</div>
        <div class="keyline c-ivory">Freight + Insurance</div>
      </div>
      <div class="card-box ${ins ? 'hi-sage' : ''}" style="width:440px;text-align:center;">
        <div class="label c-sage">Protects</div>
        <div class="keyline c-ivory">${ins ? 'The Buyer' : 'Buyer\'s Sea Risk'}</div>
      </div>
    </div>`;
    return;
  }

  // N09 (150.82 - 169.74)
  if (t < 169.74) {
    const sc = A.camScale(t, 150.82, 169.74, 1.03);
    const ucp = t >= 161.0;
    const docs = t >= 155.5;
    A.setNote('LC Bank', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="keyline c-ivory">${docs ? 'B/L · Invoice · Policy' : 'Complying Documents'}</div>
      </div>
      <div class="card-box ${ucp ? 'hi-sage' : ''}" style="width:900px;text-align:center;">
        <div class="keyline c-sage">${ucp ? 'UCP 600 Art 5 · Bank Pays' : 'Documents Match → Pays'}</div>
      </div>
    </div>`;
    return;
  }

  // N10 (169.74 - 180.50)
  if (t < 180.50) {
    const sc = A.camScale(t, 169.74, 180.50, 1.03);
    const claim = t >= 174.5;
    A.setNote('Result', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:440px;text-align:center;">
        <div class="label c-sage">Seller</div>
        <div class="keyline c-ivory">Paid via LC</div>
      </div>
      <div class="card-box ${claim ? 'hi-amber' : ''}" style="width:440px;text-align:center;">
        <div class="label c-amber">Buyer</div>
        <div class="keyline c-ivory">${claim ? 'Claims Insurer' : 'Gets Policy'}</div>
      </div>
    </div>`;
    return;
  }

  // N10a (180.50 - 190.80)
  if (t < 190.80) {
    const sc = A.camScale(t, 180.50, 190.80, 1.03);
    const p = A.tw(t, 185.0, 1.0);
    A.setNote('Common Slip', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:880px;text-align:center;">
        <div class="keyline c-ivory" style="position:relative;display:inline-block;">Seller Carries Sea Risk ${A.strikeSVG(p)}</div>
      </div>
    </div>`;
    return;
  }

  // N11 (190.80 - 205.72)
  if (t < 205.72) {
    const sc = A.camScale(t, 190.80, 205.72, 1.03);
    const ex = t >= 199.0;
    A.setNote('ICC Rules', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="keyline c-ivory">3 Letters · Place · Version</div>
      </div>
      ${ex ? `<div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="keyline c-sage">CIF · Rotterdam · 2020</div>
      </div>` : ''}
    </div>`;
    return;
  }

  // N12 (205.72 - 217.48)
  if (t < 217.48) {
    const sc = A.camScale(t, 205.72, 217.48, 1.03);
    const step = t < 209.5 ? 1 : t < 213.2 ? 2 : 3;
    A.setNote('3 Answers', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box ${step >= 1 ? 'hi-sage' : ''}" style="width:285px;text-align:center;">
        <div class="keyline c-sage">1 · Risk</div>
      </div>
      <div class="card-box ${step >= 2 ? 'hi-amber' : ''}" style="width:285px;text-align:center;">
        <div class="keyline c-amber">2 · Cost</div>
      </div>
      <div class="card-box ${step >= 3 ? 'hi-sage' : ''}" style="width:285px;text-align:center;">
        <div class="keyline c-sage">3 · Customs</div>
      </div>
    </div>`;
    return;
  }

  // N13 (217.48 - 230.88)
  if (t < 230.88) {
    const sc = A.camScale(t, 217.48, 230.88, 1.03);
    const step = t < 221.5 ? 1 : t < 225.5 ? 2 : 3;
    A.setNote('NOT Decided', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box ${step >= 1 ? 'hi-coral' : ''}" style="width:285px;text-align:center;">
        <div class="keyline c-coral">Price</div>
      </div>
      <div class="card-box ${step >= 2 ? 'hi-coral' : ''}" style="width:285px;text-align:center;">
        <div class="keyline c-coral">Payment</div>
      </div>
      <div class="card-box ${step >= 3 ? 'hi-coral' : ''}" style="width:285px;text-align:center;">
        <div class="keyline c-coral">Ownership</div>
      </div>
    </div>`;
    return;
  }

  // N14 (230.88 - 244.18)
  if (t < 244.18) {
    const sc = A.camScale(t, 230.88, 244.18, 1.03);
    const ver = t >= 237.5;
    A.setNote('Not Law', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="keyline c-ivory">${ver ? 'Always State Version (2020)' : 'Contractual Only'}</div>
      </div>
    </div>`;
    return;
  }

  // N15 (244.18 - 258.38)
  if (t < 258.38) {
    const sc = A.camScale(t, 244.18, 258.38, 1.03);
    const exam = t >= 251.5;
    A.setNote('Active Version', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="hero c-ivory">Incoterms 2020</div>
        <div class="label c-sage">${exam ? 'Exam Answer Today' : 'Effective 1 Jan 2020'}</div>
      </div>
    </div>`;
    return;
  }

  // N15a (258.38 - 266.20)
  const sc = A.camScale(t, 258.38, 266.20, 1.03);
  A.setNote('Key Idea', 1, '#E8B05C');
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
    <div class="card-box hi-amber" style="width:860px;text-align:center;">
      <div class="hero c-amber">Risk ≠ Cost</div>
    </div>
  </div>`;
};
