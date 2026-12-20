// CH 6: Past-Exam 5-Question Round, One-Card Recap & OfficerOS End Card (1033.354 - 1220.834)
// Strict <= 10 visible words per frame outside header/caption!
window.A07.renderers[6] = function(t, stage) {
  const A = window.A07;

  // N57j (1033.354 - 1038.814)
  if (t < 1038.814) {
    const sc = A.camScale(t, 1033.354, 1038.814, 1.03);
    A.setNote('Exam Round', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:860px;text-align:center;">
        <div class="hero c-ivory">5 Exam Questions</div>
      </div>
    </div>`;
    return;
  }

  // N57k + HOLD (1038.814 - 1048.954)
  if (t < 1048.954) {
    const sc = A.camScale(t, 1038.814, 1048.954, 1.03);
    A.qaCard(stage, sc, 'Q1 / 5', 'How many rules & groups?', '', false, 'amber');
    return;
  }

  // N57l (1048.954 - 1053.974)
  if (t < 1053.974) {
    const sc = A.camScale(t, 1048.954, 1053.974, 1.03);
    A.qaCard(stage, sc, 'Q1', 'Incoterms 2020', '11 Rules · 4 Groups', true, 'sage');
    return;
  }

  // N57m + HOLD (1053.974 - 1080.954)
  if (t < 1080.954) {
    const sc = A.camScale(t, 1053.974, 1080.954, 1.025);
    const s2 = t >= 1062.0;
    const s3 = t >= 1069.5;
    A.setNote('Q2 / 5', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:880px;padding:12px 22px;text-align:center;">
        <div class="label c-ivory">1. CIF → Dest. Risk</div>
      </div>
      <div class="card-box ${s2 ? 'hi-amber' : ''}" style="width:880px;padding:12px 22px;text-align:center;">
        <div class="label c-ivory">2. CIP → Clauses A</div>
      </div>
      <div class="card-box ${s3 ? 'hi-amber' : ''}" style="width:880px;padding:12px 22px;text-align:center;">
        <div class="label c-ivory">3. FAS → Air Cargo</div>
      </div>
    </div>`;
    return;
  }

  // N57n (1080.954 - 1088.754)
  if (t < 1088.754) {
    const sc = A.camScale(t, 1080.954, 1088.754, 1.03);
    A.qaCard(stage, sc, 'Q2', 'Correct Statement', 'Only 2', true, 'sage');
    return;
  }

  // N57o + HOLD (1088.754 - 1103.654)
  if (t < 1103.654) {
    const sc = A.camScale(t, 1088.754, 1103.654, 1.03);
    A.qaCard(stage, sc, 'Q3 / 5', 'NOT sea-only: FAS · FOB · CFR · FCA?', '', false, 'amber');
    return;
  }

  // N57p (1103.654 - 1106.154)
  if (t < 1106.154) {
    const sc = A.camScale(t, 1103.654, 1106.154, 1.03);
    A.qaCard(stage, sc, 'Q3', 'Any Mode', 'FCA', true, 'sage');
    return;
  }

  // N57q + HOLD (1106.154 - 1116.274)
  if (t < 1116.274) {
    const sc = A.camScale(t, 1106.154, 1116.274, 1.03);
    A.qaCard(stage, sc, 'Q4 / 5', 'Buyer clears export?', '', false, 'amber');
    return;
  }

  // N57r (1116.274 - 1121.214)
  if (t < 1121.214) {
    const sc = A.camScale(t, 1116.274, 1121.214, 1.03);
    A.qaCard(stage, sc, 'Q4', 'Buyer Export', 'EXW', true, 'sage');
    return;
  }

  // N57s + HOLD (1121.214 - 1135.674)
  if (t < 1135.674) {
    const sc = A.camScale(t, 1121.214, 1135.674, 1.03);
    A.qaCard(stage, sc, 'Q5 / 5', 'Container cargo · Better than FOB & CIF?', '', false, 'amber');
    return;
  }

  // N57t (1135.674 - 1142.174)
  if (t < 1142.174) {
    const sc = A.camScale(t, 1135.674, 1142.174, 1.03);
    A.qaCard(stage, sc, 'Q5', 'Container Pick', 'FCA & CIP', true, 'sage');
    return;
  }

  // N58 (1142.174 - 1152.374)
  if (t < 1152.374) {
    const sc = A.camScale(t, 1142.174, 1152.374, 1.03);
    const s2 = t >= 1147.0;
    A.setNote('Card 1/4', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="keyline c-ivory">${s2 ? 'Risk · Cost · Customs' : '3 Letters → 3 Answers'}</div>
      </div>
    </div>`;
    return;
  }

  // N59 (1152.374 - 1170.174)
  if (t < 1170.174) {
    const sc = A.camScale(t, 1152.374, 1170.174, 1.03);
    const cust = t >= 1162.5;
    const mode = t >= 1157.5;
    A.setNote('Card 2/4', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="keyline c-ivory">${cust ? 'EXW Export · DDP Import' : mode ? '4 Sea · 7 Any Mode' : 'E · F · C · D Road'}</div>
      </div>
    </div>`;
    return;
  }

  // N60 (1170.174 - 1177.374)
  if (t < 1177.374) {
    const sc = A.camScale(t, 1170.174, 1177.374, 1.03);
    A.setNote('Card 3/4', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:900px;text-align:center;">
        <div class="hero c-amber">C Rules: Baton ≠ Bill</div>
      </div>
    </div>`;
    return;
  }

  // N61 (1177.374 - 1189.074)
  if (t < 1189.074) {
    const sc = A.camScale(t, 1177.374, 1189.074, 1.03);
    const line = t >= 1183.5;
    A.setNote('Card 4/4', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="keyline c-ivory">${line ? 'CIF → C · CIP → A · 110%' : 'Only CIF & CIP · 110%'}</div>
      </div>
    </div>`;
    return;
  }

  // N61a (1189.074 - 1195.614)
  if (t < 1195.614) {
    const sc = A.camScale(t, 1189.074, 1195.614, 1.03);
    A.setNote('LC Desk', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:900px;text-align:center;">
        <div class="hero c-ivory">3 Letters · Clear</div>
      </div>
    </div>`;
    return;
  }

  // FINAL ~25s (1195.614 - 1220.834): STRICTLY .endscreen-safe, every sub-beat < 5.0s, ZERO lesson codes!
  A.setNote('', 0);
  A.setDock([]);

  // N62 (1195.614 - 1203.314): split at 1199.4
  if (t < 1203.314) {
    const glow = t >= 1199.4;
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="label c-amber">Next Class</div>
      <div class="keyline c-ivory">${glow ? 'UCP 600 Articles' : 'The Letter of Credit'}</div>
    </div>`;
    return;
  }

  // N62a (1203.314 - 1214.894): split at 1206.8, 1210.2, 1212.4 (covers sentence at 1211.63!)
  if (t < 1214.894) {
    const phase = t < 1206.8 ? 0 : t < 1210.2 ? 1 : t < 1212.4 ? 2 : 3;
    const glow = phase === 1 || phase === 3;
    stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
      <div class="label c-sage">${phase >= 2 ? 'Keep Both Markers' : "Tonight's Drill"}</div>
      <div class="keyline c-ivory">${phase === 0 ? 'Draw the Road' : phase === 1 ? 'Place All 11 Rules' : phase === 2 ? 'Red Baton · Risk' : 'Blue Line · Cost'}</div>
    </div>`;
    return;
  }

  // N62b (1214.894 - 1220.834): OfficerOS End Card — split at 1217.8, ZERO lesson codes!
  const glow = t >= 1217.8;
  stage.innerHTML = `<div class="endscreen-safe ${glow ? 'glow' : ''}">
    <img src="./assets/officeros_mark.png" alt="OfficerOS" style="width:68px;height:68px;border-radius:16px;"/>
    <div class="keyline c-ivory">See you in the next class</div>
    <div class="label c-amber">OfficerOS</div>
  </div>`;
};
