// CH 4: Special LC Types & 5-Step Dubai Transferable LC Branch Case (609.987 - 1041.987)
// Strict <= 10 visible words per frame outside header/caption, zero spoilers in holds!
window.A08.renderers[4] = function(t, stage) {
  const A = window.A08;

  // N042 + HOLD (609.987 - 620.587): Recall — Bank buys docs & pays early? (NO SPOILER)
  if (t < 620.587) {
    const sc = A.camScale(t, 609.987, 620.587, 1.03);
    A.qaCard(stage, sc, 'Recall Check', 'Bank buys docs & pays early?', '', false, 'amber');
    return;
  }

  // N042a + HOLD (620.587 - 632.387): Negotiation -> Monthly reorders? (NO SPOILER in hold)
  if (t < 632.387) {
    const sc = A.camScale(t, 620.587, 632.387, 1.03);
    if (t < 622.2) {
      A.qaCard(stage, sc, 'Recall', 'Buys Docs Early', 'Negotiation', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Story 1', 'Same order every month · New LC?', '', false, 'amber');
    }
    return;
  }

  // N042b & N042c (632.387 - 651.087): Revolving LC (Time/Value · Cumulative/Non-cumulative)
  if (t < 651.087) {
    const sc = A.camScale(t, 632.387, 651.087, 1.03);
    const phase = t < 638.507 ? 0 : t < 644.5 ? 1 : 2;
    A.setNote('Special 1', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-ivory">Revolving LC</div>
        <div class="label c-sage" style="margin-top:8px;">${phase === 0 ? 'One LC refills itself' : phase === 1 ? 'By Time · or · By Value' : 'Cumulative vs Non-Cumulative'}</div>
      </div>
    </div>`;
    return;
  }

  // N043 + HOLD (651.087 - 658.527): Needs cash before shipment? (NO SPOILER)
  if (t < 658.527) {
    const sc = A.camScale(t, 651.087, 658.527, 1.03);
    A.qaCard(stage, sc, 'Story 2', 'Cash before shipment · Can LC help?', '', false, 'amber');
    return;
  }

  // N043a, N043b, N043c (658.527 - 696.687): Red Clause vs Green Clause
  if (t < 696.687) {
    const sc = A.camScale(t, 658.527, 696.687, 1.03);
    const phase = t < 664.0 ? 0 : t < 679.267 ? 1 : t < 688.5 ? 2 : 3;
    A.setNote(phase === 0 ? 'Red Clause' : phase === 1 ? 'Green Clause' : 'Core Hook', 1, phase === 0 ? '#E67A68' : '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box ${phase === 0 ? 'hi-coral' : 'hi-sage'}" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">${phase === 0 ? 'Red Clause · Pre-Ship Advance' : phase === 1 ? 'Green Clause · + Warehouse Receipt' : phase === 2 ? 'Asked Jun 23 → Dec 26' : 'Red = Advance · Green = + Warehouse'}</div>
        <div class="label c-amber" style="margin-top:8px;">${phase === 1 ? "Stored in bank's name" : phase === 0 ? 'Unsecured advance' : 'Exam favourite'}</div>
      </div>
    </div>`;
    return;
  }

  // N045 + HOLD (696.687 - 705.727): Who carries red-clause risk? (NO SPOILER)
  if (t < 705.727) {
    const sc = A.camScale(t, 696.687, 705.727, 1.03);
    A.qaCard(stage, sc, 'Risk Check', 'Red advance unpaid · Who bears risk?', '', false, 'amber');
    return;
  }

  // N045a (705.727 - 710.127): Issuing Bank & Applicant
  if (t < 710.127) {
    const sc = A.camScale(t, 705.727, 710.127, 1.03);
    A.qaCard(stage, sc, 'Red Risk', 'Bears Unpaid Advance', 'Issuing Bank & Buyer', true, 'coral');
    return;
  }

  // N046 + HOLD (710.127 - 723.827): Mumbai trader · Coimbatore mill · Dubai LC (NO SPOILER)
  if (t < 723.827) {
    const sc = A.camScale(t, 710.127, 723.827, 1.03);
    A.qaCard(stage, sc, 'Story 3', 'Mumbai trader · How does mill get paid?', '', false, 'amber');
    return;
  }

  // N047, N047a, N047b, N048 (723.827 - 755.967): Transferable LC rules
  if (t < 755.967) {
    const sc = A.camScale(t, 723.827, 755.967, 1.03);
    const phase = t < 734.387 ? 0 : t < 741.747 ? 1 : t < 748.507 ? 2 : 3;
    A.setNote('Transferable LC', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">${phase === 0 ? '1st → 2nd Beneficiary' : phase === 1 ? 'Transferred ONCE Only' : phase === 2 ? 'Cut Price/Dates · Raise Insurance %' : 'Substitute Invoice → Keep Margin'}</div>
        <div class="label c-sage" style="margin-top:8px;">${phase === 1 ? 'Multiple mills need partial shipments' : phase === 0 ? 'Must say transferable' : phase === 2 ? 'UCP 600 Art. 38' : 'Trader keeps difference'}</div>
      </div>
    </div>`;
    return;
  }

  // N048a (755.967 - 771.167): Art 39 Assignment of Proceeds
  if (t < 771.167) {
    const sc = A.camScale(t, 755.967, 771.167, 1.03);
    const money = t >= 764.0;
    A.setNote('Article 39', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-ivory">Assignment of Proceeds</div>
        <div class="label c-sage" style="margin-top:8px;">${money ? 'Money only · Never right to ship' : 'Works even if non-transferable'}</div>
      </div>
    </div>`;
    return;
  }

  // N049 + HOLD (771.167 - 783.227): Back-to-Back LC
  if (t < 783.227) {
    const sc = A.camScale(t, 771.167, 783.227, 1.03);
    A.setNote('Alternative', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-ivory">Back-to-Back LC</div>
        <div class="label c-amber" style="margin-top:8px;">Two separate credits</div>
      </div>
    </div>`;
    return;
  }

  // N050 & N050a (783.227 - 803.687): Standby LC — UCP 600 or ISP98
  if (t < 803.687) {
    const sc = A.camScale(t, 783.227, 803.687, 1.03);
    const rules = t >= 793.287;
    A.setNote('Standby LC', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-ivory">${rules ? 'UCP 600 · or · ISP98' : 'Standby LC'}</div>
        <div class="label c-sage" style="margin-top:8px;">${rules ? 'Acts like a guarantee' : 'Pays only on default'}</div>
      </div>
    </div>`;
    return;
  }

  // N051 & N051a (803.687 - 824.367): 2026 FEM Guarantees Regs — FEMA + Form GRN
  if (t < 824.367) {
    const sc = A.camScale(t, 803.687, 824.367, 1.03);
    const grn = t >= 813.187;
    A.setNote('2026 RBI Rules', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">${grn ? 'FEMA-Allowed + Quarterly Form GRN' : '2026 Guarantee Regulations'}</div>
        <div class="label c-amber" style="margin-top:8px;">${grn ? 'RBI quarterly return' : 'Old import standby limits gone'}</div>
      </div>
    </div>`;
    return;
  }

  // N052 + HOLD (824.367 - 831.927): Check 1 — Advance before shipment? (NO SPOILER)
  if (t < 831.927) {
    const sc = A.camScale(t, 824.367, 831.927, 1.03);
    A.qaCard(stage, sc, 'Check 1 / 3', 'Advance before shipment?', '', false, 'amber');
    return;
  }

  // N053 + HOLD (831.927 - 839.307): Red clause -> Check 2 (NO SPOILER in hold)
  if (t < 839.307) {
    const sc = A.camScale(t, 831.927, 839.307, 1.03);
    if (t < 833.4) {
      A.qaCard(stage, sc, 'Check 1', 'Pre-Ship Advance', 'Red Clause', true, 'coral');
    } else {
      A.qaCard(stage, sc, 'Check 2 / 3', "Secured by goods in bank's name?", '', false, 'amber');
    }
    return;
  }

  // N054 + HOLD (839.307 - 848.207): Green clause -> Check 3 (NO SPOILER in hold)
  if (t < 848.207) {
    const sc = A.camScale(t, 839.307, 848.207, 1.03);
    if (t < 840.9) {
      A.qaCard(stage, sc, 'Check 2', '+ Warehouse Receipt', 'Green Clause', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Check 3 / 3', 'Two separate credits · One backs other?', '', false, 'amber');
    }
    return;
  }

  // N055 (848.207 - 855.547): Back-to-Back
  if (t < 855.547) {
    const sc = A.camScale(t, 848.207, 855.547, 1.03);
    A.qaCard(stage, sc, 'Check 3', 'Two Credits', 'Back-to-Back LC', true, 'sage');
    return;
  }

  // N055a & N055b (855.547 - 891.887): Dubai $150,000 Transferable LC Branch Case Setup (exact word sync)
  if (t < 891.887) {
    const sc = A.camScale(t, 855.547, 891.887, 1.025);
    const phase = t < 862.227 ? 0 : t < 873.5 ? 1 : t < 883.7 ? 2 : t < 887.3 ? 3 : 4;
    A.setNote('Branch Case', 1, '#E8B05C');
    const title = phase === 0 ? 'Multi-Step Branch Case'
      : phase === 1 ? 'Dubai LC · $150,000'
      : phase === 2 ? 'Transferable · Partial Shipments OK'
      : phase === 3 ? 'Mill A: 6,000 × $12'
      : 'Mill B: 4,000 × $11.50';
    const sub = phase === 0 ? 'Derive middle numbers yourself'
      : phase === 1 ? '10,000 shirts @ $15'
      : phase === 2 ? 'South Bank Mumbai → 2 Mills'
      : phase === 3 ? 'Coimbatore · 2nd Beneficiary'
      : 'Coimbatore · 2nd Beneficiary';
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="keyline c-ivory">${title}</div>
        <div class="label c-amber" style="margin-top:8px;">${sub}</div>
      </div>
    </div>`;
    return;
  }

  // N055c + HOLD (891.887 - 901.267): Step 1 — Applicant & 1st Beneficiary? (NO SPOILER)
  if (t < 901.267) {
    const sc = A.camScale(t, 891.887, 901.267, 1.03);
    A.qaCard(stage, sc, 'Step 1 / 5', 'Who is Applicant · 1st Beneficiary?', '', false, 'amber');
    return;
  }

  // N055d (901.267 - 911.347): Step 1 Answer
  if (t < 911.347) {
    const sc = A.camScale(t, 901.267, 911.347, 1.03);
    const banks = t >= 906.2;
    A.qaCard(stage, sc, 'Step 1', banks ? 'Issuing & Advising' : 'Applicant & 1st Benef.', banks ? 'Dubai Bank · South Bank' : 'Dubai Importer · Mumbai Trader', true, 'sage');
    return;
  }

  // N055e + 12s HOLD (911.347 - 941.447): Step 2 Calculator — INPUTS ONLY during hold (ZERO SPOILER!)
  if (t < 941.447) {
    const sc = A.camScale(t, 911.347, 941.447, 1.02);
    const showB = t >= 920.5;
    const disp = showB ? '4000 × 11.5' : '6000 × 12';
    A.setNote('Step 2 / 5', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:460px;text-align:center;">
        <div class="label c-amber">Total Transferred?</div>
        <div class="keyline c-ivory" style="margin-top:10px;">Mill A + Mill B</div>
      </div>
      ${A.calcHTML(disp, '×')}
    </div>`;
    return;
  }

  // N055f (941.447 - 951.407): Step 2 Answer — $72,000 + $46,000 = $118,000
  if (t < 951.407) {
    const sc = A.camScale(t, 941.447, 951.407, 1.02);
    const total = t >= 946.5;
    A.setNote('Step 2', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:480px;text-align:center;">
        <div class="label c-sage">${total ? 'Total Transferred' : 'Mill A + Mill B'}</div>
        <div class="hero c-sage" style="margin-top:8px;">${total ? '$118,000' : '$72k + $46k'}</div>
      </div>
      ${A.calcHTML(total ? '118000' : '72000+46000', '=')}
    </div>`;
    return;
  }

  // N055g + 8s HOLD (951.407 - 972.687): Step 3 Margin Calculator — INPUTS ONLY during hold (ZERO SPOILER!)
  if (t < 972.687) {
    const sc = A.camScale(t, 951.407, 972.687, 1.02);
    A.setNote('Step 3 / 5', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:460px;text-align:center;">
        <div class="label c-amber">Trader's Margin?</div>
        <div class="keyline c-ivory" style="margin-top:10px;">$150k − $118k</div>
      </div>
      ${A.calcHTML('150000-118000', '-')}
    </div>`;
    return;
  }

  // N055h (972.687 - 980.947): Step 3 Answer — $32,000
  if (t < 980.947) {
    const sc = A.camScale(t, 972.687, 980.947, 1.02);
    A.setNote('Step 3', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:460px;text-align:center;">
        <div class="label c-sage">Trader's Margin</div>
        <div class="hero c-sage" style="margin-top:8px;">$32,000</div>
      </div>
      ${A.calcHTML('32000', '=')}
    </div>`;
    return;
  }

  // N055i + HOLD (980.947 - 994.067): Step 4 — Mill A onward transfer? (NO SPOILER)
  if (t < 994.067) {
    const sc = A.camScale(t, 980.947, 994.067, 1.03);
    A.qaCard(stage, sc, 'Step 4 / 5', 'Mill A transfers $20k onward · Allow?', '', false, 'amber');
    return;
  }

  // N055j (994.067 - 1010.727): Step 4 Answer — NO (only back to 1st beneficiary)
  if (t < 1010.727) {
    const sc = A.camScale(t, 994.067, 1010.727, 1.03);
    const back = t >= 1003.5;
    A.qaCard(stage, sc, 'Step 4', back ? 'Only Allowed Move' : 'Onward Transfer?', back ? 'Back to 1st Beneficiary Only' : 'NO · Transferred Once', true, 'coral');
    return;
  }

  // N055k + HOLD (1010.727 - 1026.927): Step 5 — Cancel on rumour? (NO SPOILER)
  if (t < 1026.927) {
    const sc = A.camScale(t, 1010.727, 1026.927, 1.03);
    A.qaCard(stage, sc, 'Step 5 / 5', 'Rumour of defects · Cancel LC now?', '', false, 'amber');
    return;
  }

  // N055l (1026.927 - 1041.987): Step 5 Answer — NO (Irrevocable + Docs pay)
  const sc = A.camScale(t, 1026.927, 1041.987, 1.03);
  const docs = t >= 1035.5;
  A.qaCard(stage, sc, 'Step 5', docs ? 'Core Rule' : 'Cancel Unilaterally?', docs ? 'Documents Pay, Never Goods' : 'NO · Irrevocable LC', true, 'coral');
};
