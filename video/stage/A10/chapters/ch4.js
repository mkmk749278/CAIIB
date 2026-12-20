// CH 4: Two Variants (804.370 - 979.300)
window.A10.renderers[4] = function(t, stage) {
  const A = window.A10;

  // N041 + HOLD (804.37 - 813.37): Change facts — complying docs, must issuer honour? (NO SPOILER)
  if (t < 813.37) {
    const sc = A.camScale(t, 804.37, 813.37, 1.025);
    A.qaCard(stage, sc, 'Chapter 4', 'Complying docs — must issuer honour?', '', false, 'amber');
    return;
  }

  // N042 (813.37 - 820.13): Yes ✓ + two favourite exam changes
  if (t < 820.13) {
    const sc = A.camScale(t, 813.37, 820.13, 1.025);
    A.qaCard(stage, sc, 'Variants', 'Complying Docs', 'Yes · Honour ✓', true, 'sage');
    return;
  }

  // N043 (820.13 - 827.23): Variant 1 — Mumbai trader, transferable LC $100k, partials allowed
  if (t < 827.23) {
    const sc = A.camScale(t, 820.13, 827.23, 1.025);
    A.setNote('Variant 1', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Transferable LC</div>
        <div class="label c-ivory" style="margin-top:8px;">$100k · partials allowed</div>
      </div>
    </div>`;
    return;
  }

  // N044 + HOLD (827.23 - 837.43): Pass $40k Surat + $45k Ludhiana — allowed? (NO SPOILER)
  if (t < 837.43) {
    const sc = A.camScale(t, 827.23, 837.43, 1.025);
    A.setNote('Variant 1', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.transferSVG({ showThird: false, title: 'Surat $40k + Ludhiana $45k', sub: 'Allowed?' })}
    </div>`;
    return;
  }

  // N045 (837.43 - 845.95): Yes! Partial drawings allowed + bank must consent
  if (t < 845.95) {
    const sc = A.camScale(t, 837.43, 845.95, 1.025);
    A.setNote('Allowed ✓', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.transferSVG({ showThird: false, title: 'Yes · Two Mills ✓', sub: 'Partials ✓ · bank consents' })}
    </div>`;
    return;
  }

  // N046 + HOLD (845.95 - 854.73): Ludhiana -> cotton supplier — allowed? (NO SPOILER)
  if (t < 854.73) {
    const sc = A.camScale(t, 845.95, 854.73, 1.025);
    A.setNote('Onward?', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.transferSVG({ showThird: true, blocked: false, title: 'Ludhiana → Supplier', sub: 'Allowed?' })}
    </div>`;
    return;
  }

  // N047 (854.73 - 862.77): No! Transferred once only; back to first beneficiary ✓
  if (t < 862.77) {
    const sc = A.camScale(t, 854.73, 862.77, 1.025);
    A.setNote('Once Only', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.transferSVG({ showThird: true, blocked: true, title: 'Onward Transfer ✗', sub: 'Back to trader ✓' })}
    </div>`;
    return;
  }

  // N048 (862.77 - 874.19): Variant 2 — Standby LC under ISP98, $50,000
  if (t < 874.19) {
    const sc = A.camScale(t, 862.77, 874.19, 1.025);
    A.setNote('Variant 2', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">Standby · ISP98</div>
        <div class="label c-ivory" style="margin-top:8px;">$50,000 · backs payment</div>
      </div>
    </div>`;
    return;
  }

  // N049 + HOLD (874.19 - 889.65): Signed dated default statement — does bank check default? (NO SPOILER)
  if (t < 889.65) {
    const sc = A.camScale(t, 874.19, 889.65, 1.025);
    A.qaCard(stage, sc, 'Variant 2', 'Signed default statement — check facts?', '', false, 'amber');
    return;
  }

  // N050 (889.65 - 899.53): No! Documentary & independent (ISP98 1.06, 4.17)
  if (t < 899.53) {
    const sc = A.camScale(t, 889.65, 899.53, 1.025);
    A.setNote('ISP98', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">No · Statement Pays</div>
        <div class="label c-ivory" style="margin-top:8px;">Documentary & independent</div>
      </div>
    </div>`;
    return;
  }

  // N051 (899.53 - 909.67): Refusal timing under ISP98 — business day
  if (t < 909.67) {
    const sc = A.camScale(t, 899.53, 909.67, 1.025);
    A.setNote('ISP98 Clock', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-amber">Business Day</div>
        <div class="label c-ivory" style="margin-top:8px;">Bank normally open</div>
      </div>
    </div>`;
    return;
  }

  // N052 (909.67 - 918.01): ISP98 5.01: <= 3 safe, > 7 late, 4-7 depends
  if (t < 918.01) {
    const sc = A.camScale(t, 909.67, 918.01, 1.025);
    A.setNote('Rule 5.01', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:960px;text-align:center;">
        <div class="hero c-sage">≤ 3 Safe · &gt; 7 Late</div>
        <div class="label c-ivory" style="margin-top:8px;">4–7 days: depends</div>
      </div>
    </div>`;
    return;
  }

  // N053 + HOLD (918.01 - 934.57): UCP 600 vs ISP98 side by side
  if (t < 934.57) {
    const sc = A.camScale(t, 918.01, 934.57, 1.025);
    A.setNote('UCP vs ISP', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="flex:1;text-align:center;">
        <div class="keyline c-amber">UCP 600</div>
        <div class="hero c-ivory" style="margin-top:8px;">Max 5</div>
      </div>
      <div class="card-box hi-sage" style="flex:1;text-align:center;">
        <div class="keyline c-sage">ISP98</div>
        <div class="hero c-ivory" style="margin-top:8px;">≤3 / &gt;7</div>
      </div>
    </div>`;
    return;
  }

  // N053a (934.57 - 946.13): ISP98 3.14 — closed on last day -> +30 calendar days after reopening
  if (t < 946.13) {
    const sc = A.camScale(t, 934.57, 946.13, 1.025);
    A.setNote('Rule 3.14', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">+30 Calendar Days</div>
        <div class="label c-ivory" style="margin-top:8px;">After reopening</div>
      </div>
    </div>`;
    return;
  }

  // N053b (946.13 - 954.95): Trap — standby gives neither next banking day nor hard limit
  if (t < 954.95) {
    const sc = A.camScale(t, 946.13, 954.95, 1.025);
    A.setNote('Trap', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="keyline c-coral">Standby Trap ✗</div>
        <div class="label c-ivory" style="margin-top:8px;">No next-day · no hard limit</div>
      </div>
    </div>`;
    return;
  }

  // N054 + HOLD (954.95 - 963.63): Drill 1 — Transferable LC: how many times? (NO SPOILER)
  if (t < 963.63) {
    const sc = A.camScale(t, 954.95, 963.63, 1.025);
    A.qaCard(stage, sc, 'Drill 1', 'Transferable LC — how many times?', '', false, 'amber');
    return;
  }

  // N055 + HOLD (963.63 - 972.39): Once ✓; Drill 2 — Standby issuer investigates default? (NO SPOILER)
  if (t < 972.39) {
    const sc = A.camScale(t, 963.63, 972.39, 1.025);
    if (t < 965.2) {
      A.qaCard(stage, sc, 'Drill 1', 'Transferable LC', 'Once ✓', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Drill 2', 'Standby issuer investigates default?', '', false, 'amber');
    }
    return;
  }

  // N056 (972.39 - 979.30): No, checks statement; change one fact, rerun checklist
  const sc = A.camScale(t, 972.39, 979.30, 1.03);
  A.setNote('Variant Rule', 1, '#62C79B');
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
    <div class="card-box hi-sage" style="width:940px;text-align:center;">
      <div class="hero c-sage">Statement Only ✓</div>
      <div class="label c-ivory" style="margin-top:8px;">Change fact → rerun checklist</div>
    </div>
  </div>`;
};
