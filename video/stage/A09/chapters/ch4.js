// CH 4: The Date Calendar (658.070 - 1057.650)
window.A09.renderers[4] = function(t, stage) {
  const A = window.A09;

  // N056 + HOLD (658.07 - 666.57): Broker signing only as broker? (NO SPOILER)
  if (t < 666.57) {
    const sc = A.camScale(t, 658.07, 666.57, 1.03);
    A.qaCard(stage, sc, 'Quick Check', 'Broker signs only as broker — valid?', '', false, 'amber');
    return;
  }

  // N057 (666.57 - 676.63): Not accepted -> 3 dates on an LC
  if (t < 676.63) {
    const sc = A.camScale(t, 666.57, 676.63, 1.03);
    if (t < 670.2) {
      A.qaCard(stage, sc, 'Art. 28', 'Broker Only', 'Not Accepted ✗', true, 'coral');
    } else {
      A.setNote('Three Dates', 1, '#E8B05C');
      stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:310px;text-align:center;"><div class="keyline c-ivory">Latest Ship</div></div>
        <div class="card-box hi-amber" style="width:310px;text-align:center;"><div class="keyline c-amber">Expiry</div></div>
        <div class="card-box hi-sage" style="width:310px;text-align:center;"><div class="keyline c-sage">Ship + 21</div></div>
      </div>`;
    }
    return;
  }

  // N058 (676.63 - 692.45): Art. 14(c) 21 calendar days, earlier limit wins
  if (t < 692.45) {
    const sc = A.camScale(t, 676.63, 692.45, 1.03);
    const ear = t >= 686.0;
    A.setNote('Art. 14(c)', 1, '#E8B05C');
    A.setDock([{ text: '21 CALENDAR DAYS', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">21 Calendar Days</div>
        <div class="label c-ivory" style="margin-top:8px;">${ear ? 'Earlier limit always wins' : 'From shipment · Never past expiry'}</div>
      </div>
    </div>`;
    return;
  }

  // N059 + HOLD (692.45 - 705.85): Shipped Thu 4 Mar, expiry Sun 28 Mar -> last day? (NO SPOILER)
  if (t < 705.85) {
    const sc = A.camScale(t, 692.45, 705.85, 1.025);
    A.setNote('Count Days', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="scene-row" style="gap:28px;">
        <div class="card-box hi-amber" style="width:440px;text-align:center;">
          <div class="label c-slate">Shipped</div>
          <div class="keyline c-ivory">Thu 4 Mar</div>
        </div>
        <div class="card-box hi-amber" style="width:440px;text-align:center;">
          <div class="label c-slate">Expiry</div>
          <div class="keyline c-amber">Sun 28 Mar</div>
        </div>
      </div>
      <div class="label c-amber">Last day?</div>
    </div>`;
    return;
  }

  // N060 (705.85 - 710.63): Thu 25 Mar (4 + 21; 28 crossed out)
  if (t < 710.63) {
    const sc = A.camScale(t, 705.85, 710.63, 1.03);
    A.setNote('4 + 21 = 25', 1, '#62C79B');
    A.setDock([{ text: 'EARLIER WINS', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Thu 25 Mar</div>
        <div class="label c-ivory" style="margin-top:8px;">4 + 21 = 25 · Earlier than 28</div>
      </div>
    </div>`;
    return;
  }

  // N061 (710.63 - 719.37): Trap — late = stale
  if (t < 719.37) {
    const sc = A.camScale(t, 710.63, 719.37, 1.03);
    A.setNote('Stale Trap', 1, '#E67A68');
    A.setDock([{ text: 'TRAP', tone: 'coral' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Late = Stale</div>
        <div class="label c-ivory" style="margin-top:8px;">Past 21 days → Discrepant</div>
      </div>
    </div>`;
    return;
  }

  // N062 - N064 (719.37 - 745.09): Ship 11 Mar -> +21 = 1 Apr; Expiry Sun 28, Mon 29 holiday -> Tue 30 (Art. 29)
  if (t < 745.09) {
    const sc = A.camScale(t, 719.37, 745.09, 1.02);
    let states = ['ship','idle','idle','idle','idle','idle','idle'];
    let title = 'Ship 11 Mar → +21 = 1 Apr';
    let sub = 'Expiry 28 Mar comes first';
    let af = -1, at = -1;
    if (t >= 736.95) {
      states = ['idle','idle','expiry','closed','valid','idle','idle'];
      title = 'Art. 29 → Tue 30 Mar';
      sub = 'Next banking day';
      af = 2; at = 4;
      A.setNote('Art. 29 · Extension', 1, '#62C79B');
      A.setDock([{ text: 'ART. 29 · HOLIDAY EXTENDS', tone: 'sage' }]);
    } else if (t >= 727.77) {
      states = ['idle','idle','expiry','closed','idle','idle','idle'];
      title = 'Sun 28 Expiry · Mon 29 Holiday';
      sub = 'Bank closed';
      A.setNote('Bank Closed', 1, '#E8B05C');
    } else {
      A.setNote('Case 2', 1, '#E8B05C');
    }
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.calStripSVG({ states, arrowFrom: af, arrowTo: at, title, sub })}
    </div>`;
    return;
  }

  // N065 (745.09 - 753.95): Opening answer — holiday extends, latest shipment NEVER moves
  if (t < 753.95) {
    const sc = A.camScale(t, 745.09, 753.95, 1.03);
    A.setNote('Opening Answer', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:450px;text-align:center;">
        <div class="keyline c-sage">Expiry Extends ✓</div>
        <div class="tag32 c-ivory">Art. 29 holiday</div>
      </div>
      <div class="card-box hi-coral" style="width:450px;text-align:center;">
        <div class="keyline c-coral">Shipment Never Moves</div>
        <div class="tag32 c-ivory">Art. 29(c)</div>
      </div>
    </div>`;
    return;
  }

  // N065a (753.95 - 771.21): Dec 2026 exam pairing + twin traps
  if (t < 771.21) {
    const sc = A.camScale(t, 753.95, 771.21, 1.03);
    const p2 = t >= 762.5;
    A.setNote('Twin Exam Traps', 1, '#E67A68');
    A.setDock([{ text: 'ASKED DEC 2026', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">${p2 ? 'Shipment ≠ Extended' : 'Expiry Extends Only'}</div>
        <div class="label c-ivory" style="margin-top:8px;">Shipment stays fixed</div>
      </div>
    </div>`;
    return;
  }

  // N066 + N067 + HOLD (771.21 - 790.25): Cyclone Tue 16–Fri 19, Expiry Wed 17. Reopens Mon 22 — present? (NO SPOILER)
  if (t < 790.25) {
    const sc = A.camScale(t, 771.21, 790.25, 1.025);
    A.setNote('Cyclone Shutdown', 1, '#E67A68');
    const states = ['idle','storm','expiry','storm','storm','idle','idle'];
    const sub = t >= 781.85 ? 'Reopens Mon 22 — valid?' : 'Cyclone Tue 16–Fri 19';
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.calStripSVG({ states, title: 'Expiry Wed 17 Mar', sub })}
    </div>`;
    return;
  }

  // N068 (790.25 - 803.51): No! Art. 36 Force Majeure — no extension
  if (t < 803.51) {
    const sc = A.camScale(t, 790.25, 803.51, 1.03);
    A.setNote('Article 36', 1, '#E67A68');
    A.setDock([{ text: 'ART. 36 · FORCE MAJEURE', tone: 'coral' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">No Extension</div>
        <div class="label c-ivory" style="margin-top:8px;">Art. 36 · Force Majeure</div>
      </div>
    </div>`;
    return;
  }

  // N069 (803.51 - 808.95): Remedy — amend expiry
  if (t < 808.95) {
    const sc = A.camScale(t, 803.51, 808.95, 1.03);
    A.setNote('Remedy', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Amend Expiry</div>
        <div class="label c-ivory" style="margin-top:8px;">Issuing · Confirming · Beneficiary</div>
      </div>
    </div>`;
    return;
  }

  // N070 (808.95 - 818.19): Holiday 29 · Cyclone 36 · Shipment never moves
  if (t < 818.19) {
    const sc = A.camScale(t, 808.95, 818.19, 1.03);
    A.setNote('Lock the Pair', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:22px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:310px;text-align:center;">
        <div class="keyline c-sage">Holiday</div>
        <div class="tag32 c-ivory">Art. 29 ✓</div>
      </div>
      <div class="card-box hi-coral" style="width:310px;text-align:center;">
        <div class="keyline c-coral">Cyclone</div>
        <div class="tag32 c-ivory">Art. 36 ✗</div>
      </div>
      <div class="card-box hi-amber" style="width:310px;text-align:center;">
        <div class="keyline c-amber">Shipment</div>
        <div class="tag32 c-ivory">Never Moves</div>
      </div>
    </div>`;
    return;
  }

  // N071 (818.19 - 827.73): Art. 30(a) "about" = ±10%
  if (t < 827.73) {
    const sc = A.camScale(t, 818.19, 827.73, 1.03);
    A.setNote('Art. 30(a)', 1, '#E8B05C');
    A.setDock([{ text: 'ABOUT = ±10%', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero-xl c-amber">± 10%</div>
        <div class="label c-ivory" style="margin-top:6px;">"About" or "Approximately"</div>
      </div>
    </div>`;
    return;
  }

  // N072 (827.73 - 836.41): Art. 30(b) ±5% (not units); Art. 31 partial shipments ✓
  if (t < 836.41) {
    const sc = A.camScale(t, 827.73, 836.41, 1.03);
    A.setNote('Art. 30(b) & 31', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:450px;text-align:center;">
        <div class="keyline c-amber">± 5% Quantity</div>
        <div class="tag32 c-ivory">Not unit counts</div>
      </div>
      <div class="card-box hi-sage" style="width:450px;text-align:center;">
        <div class="keyline c-sage">Partial Ship ✓</div>
        <div class="tag32 c-ivory">Art. 31 allowed</div>
      </div>
    </div>`;
    return;
  }

  // N073 + HOLD (836.41 - 844.61): 21 days: calendar or banking? (NO SPOILER)
  if (t < 844.61) {
    const sc = A.camScale(t, 836.41, 844.61, 1.03);
    A.qaCard(stage, sc, 'Check 1 / 2', '21 days: calendar or banking?', '', false, 'amber');
    return;
  }

  // N074 + HOLD (844.61 - 859.89): Calendar ✓ -> Sun expiry, Mon holiday, Tue strike: more days? (NO SPOILER)
  if (t < 859.89) {
    const sc = A.camScale(t, 844.61, 859.89, 1.03);
    if (t < 847.2) {
      A.qaCard(stage, sc, 'Check 1', '21 Days', 'Calendar ✓', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Check 2 / 2', 'Mon holiday, Tue strike — extends?', '', false, 'amber');
    }
    return;
  }

  // N075 (859.89 - 871.45): No! Art. 36 force majeure (Jun 2025)
  if (t < 871.45) {
    const sc = A.camScale(t, 859.89, 871.45, 1.03);
    A.setDock([{ text: 'ASKED JUN 2025', tone: 'coral' }]);
    A.qaCard(stage, sc, 'Check 2', 'Strike = Force Majeure', 'No · Art. 36', true, 'coral');
    return;
  }

  // N075a (871.45 - 910.23): Branch Case — Coimbatore, $200,000 CIF, Mon 6 Oct, Expiry Sun 26 Oct, Mon 27 holiday
  if (t < 910.23) {
    const sc = A.camScale(t, 871.45, 910.23, 1.02);
    A.setNote('Branch Case', 1, '#E8B05C');
    A.setDock([{ text: '$200,000 CIF', tone: 'amber' }]);
    if (t < 879.0) {
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:940px;text-align:center;">
          <div class="hero c-amber">Coimbatore Export</div>
          <div class="label c-ivory" style="margin-top:8px;">$200,000 CIF · Confirmed LC</div>
        </div>
      </div>`;
    } else if (t < 886.0) {
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:940px;text-align:center;">
          <div class="hero c-sage">Shipped Mon 6 Oct</div>
          <div class="label c-ivory" style="margin-top:8px;">2025 · On-board date</div>
        </div>
      </div>`;
    } else if (t < 894.0) {
      stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
        <div class="card-box" style="width:440px;text-align:center;">
          <div class="tag32 c-slate">Shipped</div>
          <div class="keyline c-ivory">Mon 6 Oct</div>
        </div>
        <div class="card-box hi-amber" style="width:440px;text-align:center;">
          <div class="tag32 c-amber">Expiry</div>
          <div class="keyline c-amber">Sun 26 Oct</div>
        </div>
      </div>`;
    } else if (t < 902.0) {
      stage.innerHTML = `<div class="scene-row" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box" style="width:320px;text-align:center;">
          <div class="tag32 c-slate">Shipped</div>
          <div class="keyline c-ivory">Mon 6 Oct</div>
        </div>
        <div class="card-box hi-amber" style="width:320px;text-align:center;">
          <div class="tag32 c-slate">Expiry</div>
          <div class="keyline c-amber">Sun 26 Oct</div>
        </div>
        <div class="card-box hi-coral" style="width:320px;text-align:center;">
          <div class="tag32 c-slate">27 Oct</div>
          <div class="keyline c-coral">Holiday</div>
        </div>
      </div>`;
    } else {
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:940px;text-align:center;">
          <div class="hero c-coral">Sat & Sun Closed</div>
          <div class="label c-ivory" style="margin-top:8px;">Mon 27 Oct Holiday</div>
        </div>
      </div>`;
    }
    return;
  }

  // N075b + HOLD (910.23 - 934.65): Step 1 — last valid day to present? (NO SPOILER!)
  if (t < 934.65) {
    const sc = A.camScale(t, 910.23, 934.65, 1.025);
    A.qaCard(stage, sc, 'Step 1 / 3', 'Last valid day to present?', '', false, 'amber');
    return;
  }

  // N075c (934.65 - 961.61): 6+21=27, earlier=Sun 26, Mon 27 holiday -> Tue 28 Oct 2025 (Art. 29)
  if (t < 961.61) {
    const sc = A.camScale(t, 934.65, 961.61, 1.02);
    const ans = t >= 950.5;
    A.setNote('Step 1 · Art. 29', 1, '#62C79B');
    A.setDock([{ text: ans ? 'TUE 28 OCT 2025' : '6 + 21 = 27 vs 26', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      ${A.calStripSVG({
        states: ans ? ['idle','idle','expiry','closed','valid','idle','idle'] : ['ship','idle','expiry','closed','idle','idle','idle'],
        arrowFrom: ans ? 2 : -1,
        arrowTo: ans ? 4 : -1,
        title: ans ? 'Tue 28 Oct 2025' : 'Earlier = Sun 26 Oct',
        sub: ans ? 'Art. 29 · Holiday extends' : 'Mon 27 holiday',
      })}
    </div>`;
    return;
  }

  // N075d + HOLD (961.61 - 977.87): Step 2 — minimum insured amount? (CALC INPUT ONLY, NO SPOILER!)
  if (t < 977.87) {
    const sc = A.camScale(t, 961.61, 977.87, 1.025);
    A.setNote('Step 2 / 3', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-amber" style="flex:1;text-align:center;">
        <div class="keyline c-ivory">Min Insured Amount?</div>
        <div class="label c-amber" style="margin-top:8px;">$200,000 CIF × 110%</div>
      </div>
      ${A.calcHTML('200000 × 1.1', '×')}
    </div>`;
    return;
  }

  // N075e (977.87 - 991.25): $220,000 (Art. 28)
  if (t < 991.25) {
    const sc = A.camScale(t, 977.87, 991.25, 1.025);
    A.setNote('Step 2 · Art. 28', 1, '#62C79B');
    A.setDock([{ text: '$220,000 MINIMUM', tone: 'sage' }]);
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box hi-sage" style="flex:1;text-align:center;">
        <div class="hero c-sage">$220,000</div>
        <div class="label c-ivory" style="margin-top:8px;">110% of $200,000 CIF</div>
      </div>
      ${A.calcHTML('220,000', '=')}
    </div>`;
    return;
  }

  // N075f + HOLD (991.25 - 1021.57): Step 3 — presented Tue 28 Oct 2 PM, last refusal day? (NO SPOILER!)
  if (t < 1021.57) {
    const sc = A.camScale(t, 991.25, 1021.57, 1.025);
    A.qaCard(stage, sc, 'Step 3 / 3', 'Presented Tue 28 Oct 2 PM — last refusal day?', '', false, 'amber');
    return;
  }

  // N075g (1021.57 - 1057.65): Tue 4 Nov 2025 (Wed 29, Thu 30, Fri 31, skip Sat/Sun, Mon 3, Tue 4)
  const sc = A.camScale(t, 1021.57, 1057.65, 1.02);
  let filled = 1;
  let sub = 'Day 1: Wed 29 Oct';
  if (t >= 1044.0) { filled = 5; sub = 'Day 5: Tue 4 Nov 2025'; }
  else if (t >= 1039.5) { filled = 4; sub = 'Day 4: Mon 3 Nov'; }
  else if (t >= 1033.0) { filled = 3; sub = 'Day 3: Fri 31 Oct'; }
  else if (t >= 1028.5) { filled = 2; sub = 'Day 2: Thu 30 Oct'; }
  A.setNote('Step 3 · Art. 14(b)', 1, '#62C79B');
  A.setDock([{ text: filled === 5 ? 'TUE 4 NOV 2025' : 'SKIP SAT & SUN', tone: 'sage' }]);
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
    ${A.clock5SVG({ filled, tone: filled === 5 ? 'sage' : 'amber', title: '5 Banking Days', sub })}
  </div>`;
};
