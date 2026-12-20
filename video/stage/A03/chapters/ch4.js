// CH 4 · NO OPTIONS & CASE (801.65 – 1252.68)
(function() {
  const A = window.A03;

  A.renderers[4] = function(t, stage) {
    // 1) N052 (801.65 - 833.30): Typed-Box Era (HOLD 830.05-833.05)
    if (t < 833.30) {
      const sc = A.camScale(t, 801.65, 833.30, 1.024);
      if (t < 801.98) {
        A.setNote('Chapter 4', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="label c-slate">NO OPTIONS &amp; CASE</div>
        </div>`;
        return;
      }
      const s2 = t >= 813.0;
      const s3 = t >= 822.0;
      A.setNote(s3 ? '4 Decimals' : s2 ? 'Dec 2026' : 'No Options', 1, s3 ? '#E67A68' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:20px;position:relative;z-index:1;">
        <div class="card-box ${s3 ? 'hi-coral' : 'hi-amber'}" style="width:880px;text-align:center;">
          <div class="label c-amber">Typed Answer Box</div>
          <div class="hero c-ivory">${s3 ? '4 Decimals + Paise' : s2 ? '15–20 No-Option Qs' : 'No Four Options'}</div>
        </div>
      </div>`;
      return;
    }

    // 2) N052a - N052b (833.30 - 872.32): Typed Drill 1 — FCNR(B) $30,000 (HOLD 850.00-862.00)
    if (t < 872.32) {
      const sc = A.camScale(t, 833.30, 872.32, 1.024);
      const revRate = t >= 862.00;
      const revRs   = t >= 867.00;
      A.setNote(revRate ? 'Drill 1' : 'Typed Drill 1', 1, revRate ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box ${revRate ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
          <div class="label c-amber">FCNR(B) $30,000</div>
          <div class="keyline c-ivory">${revRate ? '85.3317' : '85.40 / 85.42 · 0.08%'}</div>
          <div class="hero ${revRs ? 'c-sage' : 'c-slate'}">${revRs ? '₹ 25,59,951' : '₹ ?'}</div>
        </div>
        ${A.calcHTML(revRs ? '2559951' : revRate ? '85.3317' : '85.40', revRs ? '=' : '×')}
      </div>`;
      return;
    }

    // 3) N052c - N052d (872.32 - 921.44): Typed Drill 2 — Returned Export Bill $20,000 (HOLD 900.22-912.22)
    if (t < 921.44) {
      const sc = A.camScale(t, 872.32, 921.44, 1.024);
      const showM   = t >= 884.0;
      const revRate = t >= 912.56;
      const revRs   = t >= 917.00;
      A.setNote(revRate ? 'TT Selling' : 'Typed Drill 2', 1, revRate ? '#E67A68' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box ${revRate ? 'hi-coral' : 'hi-amber'}" style="width:650px;text-align:center;">
          <div class="label c-coral">Unpaid · $20,000</div>
          <div class="keyline c-ivory">${revRate ? '85.7227' : showM ? 'Sum 1 Margins' : '85.60 / 85.62'}</div>
          <div class="hero ${revRs ? 'c-sage' : 'c-slate'}">${revRs ? '₹ 17,14,454' : '₹ ?'}</div>
        </div>
        ${A.calcHTML(revRs ? '1714454' : revRate ? '85.7227' : '85.62', revRs ? '=' : '×')}
      </div>`;
      return;
    }

    // 4) N052e - N053 (921.44 - 981.62): Typed Drill 3 — JPY 5,00,000 (HOLD 948.57-960.57)
    if (t < 981.62) {
      const sc = A.camScale(t, 921.44, 981.62, 1.024);
      if (t < 940.74) {
        const s2 = t >= 930.5;
        A.setNote('Watch Yen', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:880px;text-align:center;">
            <div class="label c-amber">Per 100 JPY</div>
            <div class="hero c-ivory">57.40 / 57.45</div>
            <div class="keyline c-sage">${s2 ? 'Divide ÷ 100 First' : 'Quoted Per 100'}</div>
          </div>
        </div>`;
        return;
      }
      if (t < 974.48) {
        const revRate = t >= 964.50;
        const revRs   = t >= 969.20;
        A.setNote(revRate ? 'Drill 3' : 'Typed Drill 3', 1, revRate ? '#62C79B' : '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
          <div class="card-box ${revRate ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
            <div class="label c-amber">JPY 5,00,000 Out</div>
            <div class="keyline c-ivory">${revRate ? '57.5362 × 5,000' : '57.45 · +0.15%'}</div>
            <div class="hero ${revRs ? 'c-sage' : 'c-slate'}">${revRs ? '₹ 2,87,681' : '₹ ?'}</div>
          </div>
          ${A.calcHTML(revRs ? '287681' : revRate ? '57.5362' : '57.45', revRs ? '=' : '×')}
        </div>`;
        return;
      }
      const pStrike = A.tw(t, 975.2, 0.7);
      A.setNote('Sanity Check', 1, '#E67A68');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:28px;position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:490px;text-align:center;">
          <div class="label c-coral">No ÷ 100</div>
          <div class="keyline c-coral"><span class="strike-wrap">₹ 2,87,68,100${A.strikeSVG(pStrike)}</span></div>
        </div>
        <div class="card-box hi-sage" style="width:450px;text-align:center;">
          <div class="label c-sage">Correct</div>
          <div class="keyline c-sage">₹ 2,87,681</div>
        </div>
      </div>`;
      return;
    }

    // 5) N053a - N053c (981.62 - 1035.08): Branch Case Study Setup (Repo 6% Distractor!)
    if (t < 1035.08) {
      const sc = A.camScale(t, 981.62, 1035.08, 1.024);
      if (t < 1000.18) {
        const s2 = t >= 990.5;
        A.setNote('Branch Case', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:880px;text-align:center;">
            <div class="hero c-amber">4-Question Case</div>
            <div class="label c-ivory">${s2 ? 'Ignore Distractors' : 'Derive Each Rate'}</div>
          </div>
        </div>`;
        return;
      }
      const strikeRepo = t >= 1029.16;
      const pStrike = strikeRepo ? A.tw(t, 1029.5, 0.7) : 0;
      const showM = t >= 1013.5;
      A.setNote(strikeRepo ? 'Ignore Repo' : 'Branch Desk', 1, strikeRepo ? '#E67A68' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
        <div class="scene-wrap" style="height:auto;gap:24px;">
          <div class="card-box hi-amber" style="width:620px;text-align:center;">
            <div class="label c-amber">USD Spot</div>
            <div class="keyline c-ivory">84.4000 / 84.4400</div>
          </div>
          <div class="card-box ${strikeRepo ? 'hi-coral' : ''}" style="width:300px;text-align:center;">
            <div class="label ${strikeRepo ? 'c-coral' : 'c-slate'}">Repo</div>
            <div class="keyline ${strikeRepo ? 'c-coral' : 'c-ivory'}"><span class="strike-wrap">6%${A.strikeSVG(pStrike)}</span></div>
          </div>
        </div>
        ${showM ? `<div class="card-box row hi-sage" style="width:944px;padding:14px 26px;">
          <div class="tag32 c-sage">TT 0.10%</div>
          <div class="tag32 c-coral">Bill +0.15%</div>
          <div class="tag32 c-amber">Buy 0.15%</div>
        </div>` : ''}
      </div>`;
      return;
    }

    // 6) Case Q1: N053d - N053e (1035.08 - 1082.54, HOLD 1047.14-1059.14)
    if (t < 1082.54) {
      const sc = A.camScale(t, 1035.08, 1082.54, 1.024);
      const revRate = t >= 1068.5;
      const revRs   = t >= 1076.0;
      const step    = t >= 1059.30;
      A.setNote(revRate ? 'Case Q1' : 'Case Q1', 1, revRate ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box ${revRate ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
          <div class="label c-sage">Inward · $15,000</div>
          <div class="keyline c-ivory">${revRate ? '84.3156' : step ? 'Bid × 0.999' : 'Rate & ₹?'}</div>
          <div class="hero ${revRs ? 'c-sage' : 'c-slate'}">${revRs ? '₹ 12,64,734' : '₹ ?'}</div>
        </div>
        ${A.calcHTML(revRs ? '1264734' : revRate ? '84.3156' : '84.4000', revRs ? '=' : '×')}
      </div>`;
      return;
    }

    // 7) Case Q2: N053f - N053g (1082.54 - 1135.04, HOLD 1096.13-1108.13)
    if (t < 1135.04) {
      const sc = A.camScale(t, 1082.54, 1135.04, 1.024);
      const step    = t >= 1108.34;
      const revRate = t >= 1118.5;
      const revRs   = t >= 1128.5;
      A.setNote('Case Q2', 1, revRate ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box ${revRate ? 'hi-sage' : 'hi-amber'}" style="width:650px;text-align:center;">
          <div class="label c-amber">Outward · $12,000</div>
          <div class="keyline c-ivory">${revRate ? '84.5244' : step ? 'Ask × 1.001' : '4 Dec & ₹?'}</div>
          <div class="hero ${revRs ? 'c-sage' : 'c-slate'}">${revRs ? '₹ 10,14,292.80' : '₹ ?'}</div>
        </div>
        ${A.calcHTML(revRs ? '1014292.8' : revRate ? '84.5244' : '84.4400', revRs ? '=' : '×')}
      </div>`;
      return;
    }

    // 8) Case Q3: N053h - N053i (1135.04 - 1209.16, HOLD 1147.67-1162.67)
    if (t < 1209.16) {
      const sc = A.camScale(t, 1135.04, 1209.16, 1.024);
      const step1   = t >= 1162.84;
      const step2   = t >= 1175.0;
      const revRate = t >= 1184.5;
      const trap    = t >= 1188.5 && t < 1199.0;
      const revRs   = t >= 1202.0;
      if (trap) {
        const pStrike = A.tw(t, 1191.5, 0.7);
        A.setNote('One-Step Trap', 1, '#E67A68');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:32px;position:relative;z-index:1;">
          <div class="card-box hi-coral" style="width:460px;text-align:center;">
            <div class="label c-coral">One-Step</div>
            <div class="hero c-coral"><span class="strike-wrap">84.6511${A.strikeSVG(pStrike)}</span></div>
          </div>
          <div class="card-box hi-sage" style="width:460px;text-align:center;">
            <div class="label c-sage">Two-Step</div>
            <div class="hero c-sage">84.6512</div>
          </div>
        </div>`;
        return;
      }
      A.setNote('Case Q3', 1, revRate ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box ${revRate ? 'hi-sage' : 'hi-coral'}" style="width:650px;text-align:center;">
          <div class="label c-coral">Import · $10,000</div>
          <div class="keyline c-ivory">${revRate ? '84.6512' : step2 ? '84.52444 × 1.0015' : step1 ? 'Ask × 1.0010' : '4 Dec & ₹?'}</div>
          <div class="hero ${revRs ? 'c-sage' : 'c-slate'}">${revRs ? '₹ 8,46,512' : '₹ ?'}</div>
        </div>
        ${A.calcHTML(revRs ? '846512' : revRate ? '84.6512' : step2 ? '84.52444' : '84.4400', revRs ? '=' : '×')}
      </div>`;
      return;
    }

    // 9) Case Q4: N053j - N053k (1209.16 - 1252.68, HOLD 1221.84-1233.84)
    const sc = A.camScale(t, 1209.16, 1252.68, 1.024);
    const revRate = t >= 1234.18;
    const revRs   = t >= 1246.0;
    A.setNote(revRate ? 'TT Selling' : 'Case Q4', 1, revRate ? '#E67A68' : '#E8B05C');
    A.setDock([]);
    stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
      <div class="card-box ${revRate ? 'hi-coral' : 'hi-amber'}" style="width:650px;text-align:center;">
        <div class="label c-coral">Unpaid · $8,000</div>
        <div class="keyline c-ivory">${revRate ? '84.5244' : 'Rate & ₹?'}</div>
        <div class="hero ${revRs ? 'c-sage' : 'c-slate'}">${revRs ? '₹ 6,76,195.20' : '₹ ?'}</div>
      </div>
      ${A.calcHTML(revRs ? '676195.2' : revRate ? '84.5244' : '8000', revRs ? '=' : '×')}
    </div>`;
  };
})();
