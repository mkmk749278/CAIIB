// CH 4: Three Quick Checks (862.794 - 917.914)
// Strict <= 10 visible words per frame outside header/caption!
window.A07.renderers[4] = function(t, stage) {
  const A = window.A07;

  // N51 (862.794 - 866.474)
  if (t < 866.474) {
    const sc = A.camScale(t, 862.794, 866.474, 1.03);
    A.setNote('Warm-Up', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:860px;text-align:center;">
        <div class="hero c-ivory">3 Quick Checks</div>
      </div>
    </div>`;
    return;
  }

  // N52 + HOLD (866.474 - 875.094)
  if (t < 875.094) {
    const sc = A.camScale(t, 866.474, 875.094, 1.03);
    A.qaCard(stage, sc, 'Q1 / 3', 'Most seller obligations?', '', false, 'amber');
    return;
  }

  // N53 (875.094 - 879.254)
  if (t < 879.254) {
    const sc = A.camScale(t, 875.094, 879.254, 1.03);
    A.qaCard(stage, sc, 'Q1', 'Most Seller Obligations', 'DDP', true, 'sage');
    return;
  }

  // N54 + HOLD (879.254 - 887.734)
  if (t < 887.734) {
    const sc = A.camScale(t, 879.254, 887.734, 1.03);
    A.qaCard(stage, sc, 'Q2 / 3', 'Replaced DAT in 2020?', '', false, 'amber');
    return;
  }

  // N55 (887.734 - 890.514)
  if (t < 890.514) {
    const sc = A.camScale(t, 887.734, 890.514, 1.03);
    A.qaCard(stage, sc, 'Q2', 'Replaced DAT', 'DPU', true, 'sage');
    return;
  }

  // N56 + HOLD (890.514 - 910.634)
  if (t < 910.634) {
    const sc = A.camScale(t, 890.514, 910.634, 1.03);
    A.qaCard(stage, sc, 'Q3 / 3', 'CIF $1,25,400 · Min cover?', '', false, 'amber');
    return;
  }

  // N57 (910.634 - 917.914)
  const sc = A.camScale(t, 910.634, 917.914, 1.03);
  const done = t >= 913.8;
  A.setNote('Q3 Answer', 1, '#62C79B');
  stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
    ${A.calcHTML(done ? '137940' : '125400 × 1.1', done ? '=' : '×')}
    <div class="card-box hi-sage" style="width:480px;text-align:center;">
      <div class="label c-sage">× 1.1</div>
      <div class="hero c-sage">$1,37,940</div>
    </div>
  </div>`;
};
