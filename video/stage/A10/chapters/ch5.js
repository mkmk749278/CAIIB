// CH 5: Exam Round & Close (979.300 - 1271.577)
window.A10.renderers[5] = function(t, stage) {
  const A = window.A10;

  // N057 (979.30 - 989.53): Back to Anand — goods ✗, waiver ✓
  if (t < 989.53) {
    const sc = A.camScale(t, 979.30, 989.53, 1.025);
    A.setNote('Anand', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-coral">Stop Over Lathe ✗</div>
        <div class="label c-sage" style="margin-top:10px;">Refuse waiver ✓</div>
      </div>
    </div>`;
    return;
  }

  // N058 + HOLD (989.53 - 1002.51): Quick mix 1 — Confirming bank paid complying, issuer fails, recover? (NO SPOILER)
  if (t < 1002.51) {
    const sc = A.camScale(t, 989.53, 1002.51, 1.025);
    A.qaCard(stage, sc, 'Mix 1', 'Issuer fails after confirming pays — recover?', '', false, 'amber');
    return;
  }

  // N059 + HOLD (1002.51 - 1015.97): No (without recourse); Quick mix 2 — add 2nd discrepancy day 4? (NO SPOILER)
  if (t < 1015.97) {
    const sc = A.camScale(t, 1002.51, 1015.97, 1.025);
    if (t < 1005.6) {
      A.qaCard(stage, sc, 'Mix 1', 'Confirming Bank', 'No · Without Recourse', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Mix 2', 'Notice Day 3 — add on Day 4?', '', false, 'amber');
    }
    return;
  }

  // N060 (1015.97 - 1019.01): No — one notice, every discrepancy
  if (t < 1019.01) {
    const sc = A.camScale(t, 1015.97, 1019.01, 1.03);
    A.qaCard(stage, sc, 'Mix 2', 'Art. 16', 'No · One Notice ✓', true, 'sage');
    return;
  }

  // N060a (1019.01 - 1024.63): Past-exam round intro — 4 questions
  if (t < 1024.63) {
    const sc = A.camScale(t, 1019.01, 1024.63, 1.03);
    A.setNote('Exam Round', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="hero c-amber">4 Exam Questions</div>
        <div class="label c-ivory" style="margin-top:8px;">Fresh scenarios</div>
      </div>
    </div>`;
    return;
  }

  // N060b + HOLD (1024.63 - 1057.07): Q1 — 3 statements (NO SPOILER!)
  if (t < 1057.07) {
    const sc = A.camScale(t, 1024.63, 1057.07, 1.02);
    const s2 = t >= 1040.4;
    const s3 = t >= 1044.1;
    A.setNote('Q1 / 4', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;">
        <div class="label c-ivory">1. Ahmedabad = issuing</div>
      </div>
      <div class="card-box ${s2 ? 'hi-amber' : ''}" style="width:960px;opacity:${s2 ? '1' : '0.3'};">
        <div class="label c-ivory">2. Exporter = applicant</div>
      </div>
      <div class="card-box ${s3 ? 'hi-amber' : ''}" style="width:960px;opacity:${s3 ? '1' : '0.3'};">
        <div class="label c-ivory">3. Frankfurt = advising</div>
      </div>
    </div>`;
    return;
  }

  // N060c (1057.07 - 1065.87): Q1 Answer — 1 & 3 Only
  if (t < 1065.87) {
    const sc = A.camScale(t, 1057.07, 1065.87, 1.03);
    A.qaCard(stage, sc, 'Q1 Answer', 'Exporter = Beneficiary', '1 & 3 Only ✓', true, 'sage');
    return;
  }

  // N060d + HOLD (1065.87 - 1086.35): Q2 — Shipped 10 Oct, expiry 28 Oct, last date? (NO SPOILER)
  if (t < 1086.35) {
    const sc = A.camScale(t, 1065.87, 1086.35, 1.025);
    A.qaCard(stage, sc, 'Q2 / 4', 'Ship 10 Oct · Exp 28 Oct — last date?', '', false, 'amber');
    return;
  }

  // N060e (1086.35 - 1093.99): Q2 Answer — 28 Oct (10 + 21 = 31 Oct, expiry comes first)
  if (t < 1093.99) {
    const sc = A.camScale(t, 1086.35, 1093.99, 1.03);
    A.qaCard(stage, sc, 'Q2 Answer', '10 + 21 = 31 Oct', '28 October ✓', true, 'sage');
    return;
  }

  // N060h + HOLD (1093.99 - 1124.71): Q3 — Arrive Tue 3 Nov, waiver asked Thu 5 Nov, Sat/Sun shut (NO SPOILER)
  if (t < 1124.71) {
    const sc = A.camScale(t, 1093.99, 1124.71, 1.025);
    A.setNote('Q3 / 4', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.clock5SVG({ filled: 0, tone: 'amber', title: 'Arrive 3 Nov · Waiver 5 Nov', sub: 'Last day?' })}
    </div>`;
    return;
  }

  // N060i (1124.71 - 1137.81): Q3 Answer — Tue 10 Nov! Wed 4, Thu 5, Fri 6, Mon 9, Tue 10
  if (t < 1137.81) {
    const sc = A.camScale(t, 1124.71, 1137.81, 1.025);
    const filled = t >= 1135.8 ? 5 : t >= 1134.7 ? 4 : t >= 1133.3 ? 3 : t >= 1132.0 ? 2 : t >= 1130.0 ? 1 : 5;
    A.setNote('Q3 Answer', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.clock5SVG({
        filled,
        tone: 'sage',
        title: 'Tue 10 Nov ✓',
        sub: '4 · 5 · 6 · 9 · 10 Nov'
      })}
    </div>`;
    return;
  }

  // N060j + HOLD (1137.81 - 1161.03): Q4 — ISP98 standby closed Fri, reopens Mon 12 Oct, days? (NO SPOILER)
  if (t < 1161.03) {
    const sc = A.camScale(t, 1137.81, 1161.03, 1.025);
    A.qaCard(stage, sc, 'Q4 / 4', 'ISP98 closed last day — how many days?', '', false, 'amber');
    return;
  }

  // N060k (1161.03 - 1170.23): Q4 Answer — 30 Calendar Days!
  if (t < 1170.23) {
    const sc = A.camScale(t, 1161.03, 1170.23, 1.03);
    A.qaCard(stage, sc, 'ISP98 3.14', 'After Reopening', '30 Calendar Days ✓', true, 'sage');
    return;
  }

  // N060l - N064 (1170.23 - 1245.67): 4-Node Closing Board Recap (4 holds: ZERO spoilers!)
  // Node 1 Hold: 1174.27 + 5.3 = 1179.57
  if (t < 1179.79) {
    const sc = A.camScale(t, 1170.23, 1179.79, 1.025);
    A.qaCard(stage, sc, 'Recap 1', 'Node 1: Case checklist?', '', false, 'amber');
    return;
  }
  if (t < 1187.80) {
    const sc = A.camScale(t, 1179.79, 1187.80, 1.025);
    A.qaCard(stage, sc, 'Recap 1', 'Checklist First', 'UCP · Banks · Pay · Dates · Ask', true, 'sage');
    return;
  }

  // Node 2 Hold: 1189.35 + 4.4 = 1193.75
  if (t < 1193.89) {
    const sc = A.camScale(t, 1187.80, 1193.89, 1.025);
    A.qaCard(stage, sc, 'Recap 2', 'Node 2: Stop payment?', '', false, 'amber');
    return;
  }
  if (t < 1199.00) {
    const sc = A.camScale(t, 1193.89, 1199.00, 1.025);
    A.qaCard(stage, sc, 'Recap 2', 'Stop Payment', 'Court · Fraud Only', true, 'sage');
    return;
  }

  // Node 3 Hold: 1202.33 + 5.3 = 1207.63
  if (t < 1207.83) {
    const sc = A.camScale(t, 1199.00, 1207.83, 1.025);
    A.qaCard(stage, sc, 'Recap 3', 'Node 3: Waiver, loss, 2 ships?', '', false, 'amber');
    return;
  }
  if (t < 1216.80) {
    const sc = A.camScale(t, 1207.83, 1216.80, 1.025);
    A.qaCard(stage, sc, 'Recap 3', 'Clock Runs · Carry Loss', 'Own 21d · One Expiry', true, 'sage');
    return;
  }

  // Node 4 Hold: 1218.29 + 5.3 = 1223.59
  if (t < 1223.85) {
    const sc = A.camScale(t, 1216.80, 1223.85, 1.025);
    A.qaCard(stage, sc, 'Recap 4', 'Node 4: Transfer & ISP98?', '', false, 'amber');
    return;
  }
  if (t < 1245.67) {
    const sc = A.camScale(t, 1223.85, 1245.67, 1.025);
    const isp = t >= 1235.2;
    const ucp = t >= 1230.2 && !isp;
    A.setNote('Recap 4 ✓', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:960px;text-align:center;">
        <div class="hero c-sage">${isp ? 'ISP98: ≤3 / >7 / +30d' : ucp ? 'UCP: 5d · Next Day' : 'Once · Statement'}</div>
        <div class="label c-ivory" style="margin-top:8px;">${isp ? '30 calendar days' : ucp ? '5 banking days' : 'Standby pays on statement'}</div>
      </div>
    </div>`;
    return;
  }

  // =========================================================================
  // END-SCREEN SAFE ZONE (1245.670 - 1271.577)
  // Strictly inside .endscreen-safe (y 120-350, x 320-960)
  // Exact beat sync at N065 (1245.67), N066 (1251.61), N067 (1259.57)
  // Every sub-beat < 4.5s, ZERO lesson codes on screen!
  // =========================================================================
  A.setDock([]);

  // N065 (1245.67 - 1251.61): Homework (2 sub-beats < 3.0s)
  if (t < 1251.61) {
    const glow = t >= 1248.4;
    A.setNote('Homework', 1, '#E8B05C');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-amber">Case Drill</div>
      <div class="label c-ivory">Change one fact · write Q</div>
    </div>`;
    return;
  }

  // N066 (1251.61 - 1259.57): Next class (2 sub-beats < 4.0s, ZERO lesson codes!)
  if (t < 1259.57) {
    const glow = t >= 1255.4;
    A.setNote('Up Next', 1, '#62C79B');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-sage">Next Class</div>
      <div class="label c-ivory">Exporter Pre-Shipment Setup</div>
    </div>`;
    return;
  }

  // N067a (1259.57 - 1266.73): Wrap-up (sub-beats at 1260.4 & 1263.5 so every sentence has visible change!)
  if (t < 1266.73) {
    const glow = (t >= 1260.4 && t < 1263.5) || t >= 1265.2;
    A.setNote('Stay Sharp', 1, '#E8B05C');
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="keyline c-amber">Checklist On Desk</div>
      <div class="label c-ivory">Every long case breaks open</div>
    </div>`;
    return;
  }

  // N067b (1266.73 - 1271.577): OfficerOS End Card (2 sub-beats < 2.5s, ZERO lesson codes!)
  const glow = t >= 1269.1;
  A.setNote('', 0);
  stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
    <img src="./assets/officeros_mark.png" alt="OfficerOS" style="width:68px;height:68px;border-radius:14px;display:block;"/>
    <div class="keyline c-ivory">See you in the next class</div>
    <div class="tag32 c-amber">OfficerOS</div>
  </div>`;
};
