// CH 1: Warm-up & Read the Case (0.000 - 317.450)
window.A10.renderers[1] = function(t, stage) {
  const A = window.A10;

  // N001 (0.00 - 17.08): Rule-version opener + Chennai panic call
  if (t < 17.08) {
    const sc = A.camScale(t, 0, 17.08, 1.03);
    const call = t >= 4.0;
    const rule = t >= 11.9;
    A.setNote(rule ? 'One Case' : call ? 'Panic Call' : 'UCP 600 · ISP98', 1, '#E8B05C');
    A.setDock([{ text: '31 DEC 2026', tone: 'amber' }]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${call && !rule ? 'hi-coral' : 'hi-amber'}" style="width:940px;text-align:center;">
        <div class="hero ${call && !rule ? 'c-coral' : 'c-ivory'}">${rule ? 'No New Rules' : call ? '"Don\'t Pay!"' : 'Read the Case'}</div>
        <div class="label c-slate" style="margin-top:8px;">${rule ? 'Put rules to work' : call ? '$80k lathe · wrong model' : 'Trade Desk Case'}</div>
      </div>
    </div>`;
    return;
  }

  // N002 + HOLD (17.08 - 28.92): Quick check — Thursday arrival, how many days? (NO SPOILER)
  if (t < 28.92) {
    const sc = A.camScale(t, 17.08, 28.92, 1.025);
    A.setNote('Quick Check', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.clock5SVG({ filled: 0, tone: 'amber', title: 'Docs Arrive Thu', sub: 'How many days?' })}
    </div>`;
    return;
  }

  // N003 (28.92 - 41.74): 5 banking days + relay & calendar joined
  if (t < 41.74) {
    const sc = A.camScale(t, 28.92, 41.74, 1.025);
    const join = t >= 34.5;
    A.setNote(join ? 'Joined Up' : '5 Days ✓', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${join
        ? A.relaySVG({ active: 0, title: 'Relay + Clock', sub: 'One case · 5 Qs' })
        : A.clock5SVG({ filled: 5, tone: 'sage', title: '5 Banking Days ✓', sub: 'After presentation' })}
    </div>`;
    return;
  }

  // N004 (41.74 - 54.38): Exam weight — 6 of 7 cycles
  if (t < 54.38) {
    const sc = A.camScale(t, 41.74, 54.38, 1.03);
    const story = t >= 49.0;
    A.setNote('Exam Weight', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">${story ? 'Old Rules · Story' : '6 of 7 Cycles'}</div>
        <div class="label c-ivory" style="margin-top:8px;">${story ? 'Don\'t freeze on cases' : 'LCs tested as cases'}</div>
      </div>
    </div>`;
    return;
  }

  // N005 (54.38 - 56.84): Chapter 1 opener
  if (t < 56.84) {
    const sc = A.camScale(t, 54.38, 56.84, 1.03);
    A.setNote('Chapter 1', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-ivory">Read the Case</div>
        <div class="label c-amber" style="margin-top:8px;">Illustrative scenario</div>
      </div>
    </div>`;
    return;
  }

  // N006 (56.84 - 68.08): Anand Chennai, Mei Singapore, $80,000 CIF CNC lathe
  if (t < 68.08) {
    const sc = A.camScale(t, 56.84, 68.08, 1.025);
    const cif = t >= 63.0;
    A.setNote('Parties', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="keyline c-ivory">Anand (Chennai) · Mei (Singapore)</div>
        <div class="hero c-amber" style="margin-top:8px;">${cif ? '$80,000 · CIF' : 'CNC Lathe'}</div>
      </div>
    </div>`;
    return;
  }

  // N007 (68.08 - 77.74): Chennai bank opens irrevocable LC, UCP 600, negotiation Singapore
  if (t < 77.74) {
    const sc = A.camScale(t, 68.08, 77.74, 1.025);
    A.setNote('LC Terms', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.relaySVG({ active: 2, title: 'Issuing: Chennai', sub: 'UCP 600 · Negotiation' })}
    </div>`;
    return;
  }

  // N008 (77.74 - 82.16): Singapore bank adds confirmation
  if (t < 82.16) {
    const sc = A.camScale(t, 77.74, 82.16, 1.025);
    A.setNote('Confirmed', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.relaySVG({ active: 3, title: 'Confirming Bank', sub: 'Singapore negotiates' })}
    </div>`;
    return;
  }

  // N009 (82.16 - 94.68): B/L, invoice, 110% insurance; 14 May latest ship; 15 Jun expiry
  if (t < 94.68) {
    const sc = A.camScale(t, 82.16, 94.68, 1.025);
    const ship = t >= 88.8;
    const exp = t >= 92.2;
    A.setNote('Docs & Dates', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.dateStripSVG({
        states: ['idle', ship ? 'ship' : 'idle', 'idle', 'idle', 'idle', exp ? 'limit' : 'idle'],
        title: ship ? 'Ship 14 May · Exp 15 Jun' : 'B/L · Invoice · 110%',
        sub: exp ? '2027' : 'LC terms'
      })}
    </div>`;
    return;
  }

  // N009a + HOLD (94.68 - 107.24): CIF -> seller insures >= 110%
  if (t < 107.24) {
    const sc = A.camScale(t, 94.68, 107.24, 1.025);
    A.setNote('CIF Rule', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">CIF → ≥ 110%</div>
        <div class="label c-ivory" style="margin-top:8px;">Seller insures goods</div>
      </div>
    </div>`;
    return;
  }

  // N010 (107.24 - 115.98): 5-item checklist, Box 1: UCP 600 ✓
  if (t < 115.98) {
    const sc = A.camScale(t, 107.24, 115.98, 1.025);
    const tick = t >= 114.2;
    A.setNote('Checklist', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box ${tick ? 'hi-sage' : 'hi-amber'}" style="width:940px;text-align:center;">
        <div class="hero ${tick ? 'c-sage' : 'c-amber'}">${tick ? '1. UCP 600 ✓' : '5-Item Checklist'}</div>
        <div class="label c-ivory" style="margin-top:8px;">Before reading options</div>
      </div>
    </div>`;
    return;
  }

  // N011 + HOLD (115.98 - 124.36): Box 2 — who is the beneficiary? (NO SPOILER)
  if (t < 124.36) {
    const sc = A.camScale(t, 115.98, 124.36, 1.025);
    A.qaCard(stage, sc, 'Item 2', 'Who is the beneficiary?', '', false, 'amber');
    return;
  }

  // N012 (124.36 - 133.44): Mei beneficiary, Anand applicant, Chennai issuing, Singapore confirming/negotiating
  if (t < 133.44) {
    const sc = A.camScale(t, 124.36, 133.44, 1.025);
    const banks = t >= 129.6;
    A.setNote('Roles ✓', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.relaySVG({
        active: banks ? 3 : 4,
        title: banks ? 'Chennai → Singapore' : 'Mei = Beneficiary ✓',
        sub: banks ? 'Issuing · Confirming' : 'Anand = Applicant'
      })}
    </div>`;
    return;
  }

  // N012a (133.44 - 146.00): Advising bank — passes LC, checks apparent authenticity, no duty to pay
  if (t < 146.00) {
    const sc = A.camScale(t, 133.44, 146.00, 1.025);
    const noPay = t >= 143.0;
    A.setNote('Advising Bank', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.relaySVG({
        active: 0,
        advising: true,
        title: 'Advising Bank',
        sub: noPay ? 'No duty to pay' : 'Checks authenticity'
      })}
    </div>`;
    return;
  }

  // N012b (146.00 - 159.54): Dec 2025 roles case traps
  if (t < 159.54) {
    const sc = A.camScale(t, 146.00, 159.54, 1.025);
    const trap = t >= 151.5;
    A.setNote('Dec 2025', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="keyline c-coral">${trap ? 'Exporter = Applicant ✗' : 'Roles Exam Trap'}</div>
        <div class="label c-ivory" style="margin-top:10px;">${trap ? 'Advising guarantees ✗' : 'Watch bank roles'}</div>
      </div>
    </div>`;
    return;
  }

  // N013 (159.54 - 166.02): Box 3 — How is it paid? By negotiation, Singapore
  if (t < 166.02) {
    const sc = A.camScale(t, 159.54, 166.02, 1.025);
    A.setNote('Item 3', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">3. Negotiation ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Singapore pays Mei early</div>
      </div>
    </div>`;
    return;
  }

  // N013a (166.02 - 172.76): Mei ships Wed 12 May (on board)
  if (t < 172.76) {
    const sc = A.camScale(t, 166.02, 172.76, 1.025);
    A.setNote('Timeline', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.dateStripSVG({
        states: ['ship', 'limit', 'idle', 'idle', 'idle', 'limit'],
        title: 'Shipped 12 May',
        sub: 'Latest: 14 May'
      })}
    </div>`;
    return;
  }

  // N013b (172.76 - 181.64): Presented Mon 31 May to Singapore -> pays & forwards
  if (t < 181.64) {
    const sc = A.camScale(t, 172.76, 181.64, 1.025);
    A.setNote('Timeline', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.dateStripSVG({
        states: ['ship', 'limit', 'present', 'idle', 'idle', 'limit'],
        title: 'Presented 31 May',
        sub: 'Singapore pays'
      })}
    </div>`;
    return;
  }

  // N013c (181.64 - 193.76): Reach Chennai Thu 3 Jun; insurance dated 13 May!
  if (t < 193.76) {
    const sc = A.camScale(t, 181.64, 193.76, 1.025);
    const ins = t >= 187.1;
    A.setNote(ins ? 'Discrepancy!' : 'Chennai Desk', 1, ins ? '#E67A68' : '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.dateStripSVG({
        states: ['ship', 'limit', 'present', 'idle', ins ? 'warn' : 'limit', 'limit'],
        title: ins ? 'Insurance: 13 May ✗' : 'Chennai: Thu 3 Jun',
        sub: ins ? 'Day after ship' : 'Checker inspects'
      })}
    </div>`;
    return;
  }

  // N013d + HOLD (193.76 - 205.32): Anand phones — cheaper model, don't pay
  if (t < 205.32) {
    const sc = A.camScale(t, 193.76, 205.32, 1.025);
    A.setNote('Buyer Call', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">"Cheaper Model"</div>
        <div class="label c-ivory" style="margin-top:8px;">Anand: don't pay</div>
      </div>
    </div>`;
    return;
  }

  // N014 (205.32 - 221.58): Checklist Items 4 & 5 — three dates + what's asked
  if (t < 221.58) {
    const sc = A.camScale(t, 205.32, 221.58, 1.025);
    const item5 = t >= 216.0;
    A.setNote(item5 ? 'Item 5' : 'Item 4', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="keyline c-amber">${item5 ? '5. What Is Asked?' : '4. Three Dates'}</div>
        <div class="label c-ivory" style="margin-top:10px;">${item5 ? 'Read exact question' : '14 May · 15 Jun · +21d'}</div>
      </div>
    </div>`;
    return;
  }

  // N015 + HOLD (221.58 - 228.76): Check 1 — Did she ship in time? (NO SPOILER)
  if (t < 228.76) {
    const sc = A.camScale(t, 221.58, 228.76, 1.025);
    A.qaCard(stage, sc, 'Check 1', 'Shipped 12 May · Limit 14 May — OK?', '', false, 'amber');
    return;
  }

  // N016 + HOLD (228.76 - 241.66): Yes, shipment ✓; Check 2 — presentation 31 May in time? (NO SPOILER)
  if (t < 241.66) {
    const sc = A.camScale(t, 228.76, 241.66, 1.025);
    const q2 = t >= 231.8;
    if (!q2) {
      A.qaCard(stage, sc, 'Check 1', '12 May ≤ 14 May', 'Shipment ✓', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Check 2', 'Ship 12 May · Present 31 May — OK?', '', false, 'amber');
    }
    return;
  }

  // N017 (241.66 - 251.66): 12 + 21 = 33 -> 2 Jun; 31 May ✓
  if (t < 251.66) {
    const sc = A.camScale(t, 241.66, 251.66, 1.025);
    const jun2 = t >= 246.4;
    A.setNote('21 Days ✓', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.dateStripSVG({
        states: ['ship', 'limit', 'valid', jun2 ? 'limit' : 'idle', 'idle', 'limit'],
        title: jun2 ? 'Limit 2 Jun · 31 May ✓' : '12 + 21 = 2 Jun',
        sub: jun2 ? 'Before 15 Jun' : 'May has 31 days'
      })}
    </div>`;
    return;
  }

  // N018 (251.66 - 260.82): Reached Chennai 3 Jun — not stale! Nominated bank counts
  if (t < 260.82) {
    const sc = A.camScale(t, 251.66, 260.82, 1.025);
    A.setNote('Not Stale ✓', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:960px;text-align:center;">
        <div class="hero c-sage">Not Stale ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Nominated bank date counts</div>
      </div>
    </div>`;
    return;
  }

  // N017a (260.82 - 272.74): Two ceilings — 21 calendar days vs expiry, earlier wins
  if (t < 272.74) {
    const sc = A.camScale(t, 260.82, 272.74, 1.025);
    A.setNote('Two Ceilings', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="keyline c-ivory">21 Days | Expiry</div>
        <div class="hero c-amber" style="margin-top:8px;">Earlier Wins</div>
      </div>
    </div>`;
    return;
  }

  // N017b (272.74 - 288.34): Another exporter: ship 1 Jun, expiry 15 Jun, present 18 Jun -> REFUSED
  if (t < 288.34) {
    const sc = A.camScale(t, 272.74, 288.34, 1.025);
    const ref = t >= 283.0;
    A.setNote(ref ? 'Refused' : 'Expiry Trap', 1, ref ? '#E67A68' : '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.dateStripSVG({
        states: ['ship', 'idle', 'fail', ref ? 'fail' : 'warn', 'limit', 'idle'],
        title: ref ? '18 Jun Refused ✗' : 'Ship 1 Jun · Exp 15 Jun',
        sub: ref ? 'Expired 15 Jun' : '+21d = 22 Jun'
      })}
    </div>`;
    return;
  }

  // N017c (288.34 - 308.74): Jun 2026 case; 21 calendar vs 5 banking; closure vs force majeure
  if (t < 308.74) {
    const sc = A.camScale(t, 288.34, 308.74, 1.025);
    const fm = t >= 300.5;
    A.setNote(fm ? 'Closures' : 'Jun 2026', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box ${fm ? 'hi-coral' : 'hi-amber'}" style="width:960px;text-align:center;">
        <div class="keyline ${fm ? 'c-coral' : 'c-amber'}">${fm ? 'Closure → Next Day' : '21 Calendar · 5 Banking'}</div>
        <div class="label c-ivory" style="margin-top:10px;">${fm ? 'Force majeure → none' : 'Never mix clocks'}</div>
      </div>
    </div>`;
    return;
  }

  // N019 (308.74 - 317.45): Board takeaway — Checklist first, options second
  const sc = A.camScale(t, 308.74, 317.45, 1.03);
  A.setNote('Board Rule', 1, '#62C79B');
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
    <div class="card-box hi-sage" style="width:960px;text-align:center;">
      <div class="hero c-sage">Checklist First</div>
      <div class="label c-ivory" style="margin-top:8px;">Options second</div>
    </div>
  </div>`;
};
