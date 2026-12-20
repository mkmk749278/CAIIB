// CH 5: Branch Case Study — Coimbatore Pump Maker CIP Hamburg (917.914 - 1033.354)
// Strict <= 10 visible words per frame outside header/caption!
window.A07.renderers[5] = function(t, stage) {
  const A = window.A07;

  // N57a (917.914 - 934.254)
  if (t < 934.254) {
    const sc = A.camScale(t, 917.914, 934.254, 1.03);
    const icd = t >= 927.5;
    A.setNote('Branch Case', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:300px;text-align:center;">
        <div class="keyline c-ivory">Coimbatore</div>
        <div class="label c-amber">Pumps</div>
      </div>
      <div class="card-box ${icd ? 'hi-sage' : ''}" style="width:320px;text-align:center;">
        <div class="keyline c-sage">CIP Hamburg</div>
        <div class="label c-amber">${icd ? 'ICD Handover' : 'Under LC'}</div>
      </div>
      <div class="card-box" style="width:280px;text-align:center;">
        <div class="keyline c-ivory">Hamburg</div>
      </div>
    </div>`;
    return;
  }

  // N57b + HOLD (934.254 - 953.174)
  if (t < 953.174) {
    const sc = A.camScale(t, 934.254, 953.174, 1.03);
    A.qaCard(stage, sc, 'Step 1', '€31,000 + €1,800 + €200 = CIP?', '', false, 'amber');
    return;
  }

  // N57c (953.174 - 959.174)
  if (t < 959.174) {
    const sc = A.camScale(t, 953.174, 959.174, 1.03);
    A.qaCard(stage, sc, 'Step 1', 'CIP Price', '€33,000', true, 'sage');
    return;
  }

  // N57d + HOLD (959.174 - 977.294)
  if (t < 977.294) {
    const sc = A.camScale(t, 959.174, 977.294, 1.03);
    A.qaCard(stage, sc, 'Step 2', 'CIP €33,000 · Cover & Clause?', '', false, 'amber');
    return;
  }

  // N57e (977.294 - 989.154)
  if (t < 989.154) {
    const sc = A.camScale(t, 977.294, 989.154, 1.03);
    const cl = t >= 982.5;
    A.setNote('Step 2', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:440px;text-align:center;">
        <div class="hero c-sage">€36,300</div>
        <div class="label c-ivory">× 1.1</div>
      </div>
      <div class="card-box ${cl ? 'hi-amber' : ''}" style="width:440px;text-align:center;">
        <div class="hero c-amber">Clauses A</div>
        <div class="label c-ivory">Wide Cover</div>
      </div>
    </div>`;
    return;
  }

  // N57f + HOLD (989.154 - 999.834)
  if (t < 999.834) {
    const sc = A.camScale(t, 989.154, 999.834, 1.03);
    A.qaCard(stage, sc, 'Step 3', 'Dropped at ICD after handover · Risk?', '', false, 'amber');
    return;
  }

  // N57g (999.834 - 1008.334)
  if (t < 1008.334) {
    const sc = A.camScale(t, 999.834, 1008.334, 1.03);
    A.qaCard(stage, sc, 'Step 3', 'CIP · First Carrier', 'Buyer\'s Risk', true, 'sage');
    return;
  }

  // N57h + HOLD (1008.334 - 1022.314)
  if (t < 1022.314) {
    const sc = A.camScale(t, 1008.334, 1022.314, 1.03);
    A.qaCard(stage, sc, 'Step 4', 'Policy dated 2 days late · Pass?', '', false, 'coral');
    return;
  }

  // N57i (1022.314 - 1033.354)
  const sc = A.camScale(t, 1022.314, 1033.354, 1.03);
  A.qaCard(stage, sc, 'Step 4', 'UCP 600 Art 28', 'NO · Discrepant', true, 'coral');
};
