// CH 4 · CHAIN RULE (653.70 – 890.59)
(function() {
  const A = window.A04;

  A.renderers[4] = function(t, stage) {
    // 0) Chapter intro transition (653.70 - 653.97)
    if (t < 653.97) {
      A.setNote('Chain Rule', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="gap:16px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:860px;text-align:center;">
          <div class="hero c-amber">Chain Rule</div>
        </div>
      </div>`;
      return;
    }

    // 1) N036 - N037b (653.97 - 704.13): Rings + Past Exams + Statement Trap
    if (t < 704.13) {
      const sc = A.camScale(t, 653.97, 704.13, 1.024);
      if (t < 668.39) {
        const s2 = t >= 655.91;
        A.setNote(s2 ? 'Linked Rings' : 'Longer Chains', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:920px;text-align:center;">
            <div class="hero c-amber">Chain Rule</div>
            <div class="label c-ivory" style="margin-top:8px;">${s2 ? 'Each Ring Holds The Next' : '2, 3, Or 4 Links'}</div>
          </div>
        </div>`;
        return;
      }
      if (t < 690.09) {
        A.setNote('Exam Tested', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:940px;text-align:center;">
            <div class="keyline c-sage">Jun 23 · Dec 23 · Dec 24</div>
            <div class="label c-ivory" style="margin-top:10px;">Indirect · Cross Rate · No Direct Quote</div>
          </div>
        </div>`;
        return;
      }
      const pStrike = A.tw(t, 695.0, 0.7);
      A.setNote('Statement Trap', 1, '#E67A68');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-coral" style="width:940px;text-align:center;">
          <div class="strike-wrap">
            <div class="keyline c-coral">Needs &gt; 3 Currencies</div>
            ${A.strikeSVG(pStrike)}
          </div>
          <div class="label c-sage" style="margin-top:10px;">False · 2 Links = Chain Rule</div>
        </div>
      </div>`;
      return;
    }

    // 2) N038 - N040f (704.13 - 745.90): 3-Link Chain GBP->EUR->USD->INR (HOLD 734.11-742.11)
    if (t < 745.90) {
      const sc = A.camScale(t, 704.13, 745.90, 1.024);
      if (t < 718.53) {
        A.setNote('Three Links', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:300px;text-align:center;">
            <div class="keyline c-ivory">£1 = €1.17</div>
          </div>
          <div class="card-box hi-amber" style="width:310px;text-align:center;">
            <div class="keyline c-ivory">€1 = $1.085</div>
          </div>
          <div class="card-box hi-amber" style="width:310px;text-align:center;">
            <div class="keyline c-ivory">$1 = ₹85.60</div>
          </div>
        </div>`;
        return;
      }
      if (t < 725.65) {
        A.setNote('End Matches Start', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:940px;text-align:center;">
            <div class="hero c-sage">GBP → EUR → USD → INR</div>
          </div>
        </div>`;
        return;
      }
      const rev = t >= 742.11;
      const lcd = rev ? '108.6649' : (t >= 731.2 ? '85.6' : t >= 729.0 ? '1.085' : '1.17');
      const key = rev ? '=' : (t >= 731.2 ? '6' : t >= 729.0 ? '×' : '7');
      A.setNote(rev ? '3-Link Solved' : 'Multiply Along Chain', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
        ${A.calcHTML(lcd, key)}
        <div class="card-box ${rev ? 'hi-sage' : 'hi-amber'}" style="width:520px;text-align:center;">
          <div class="label ${rev ? 'c-sage' : 'c-amber'}">GBP / INR</div>
          <div class="keyline c-ivory" style="margin-top:8px;">1.17 × 1.085 × 85.6</div>
          <div class="hero ${rev ? 'c-sage' : 'c-slate'}" style="margin-top:10px;">${rev ? '108.6649' : '?'}</div>
        </div>
      </div>`;
      return;
    }

    // 3) N040a - N040e (745.90 - 815.99): Right On Top / Left Below + 4-Link Practice (HOLD 779.15-794.15)
    if (t < 815.99) {
      const sc = A.camScale(t, 745.90, 815.99, 1.024);
      if (t < 759.47) {
        A.setNote('Chain Rule Hook', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:940px;text-align:center;">
            <div class="hero c-sage">Right Side On Top</div>
            <div class="label c-ivory" style="margin-top:8px;">Left Side Below</div>
          </div>
        </div>`;
        return;
      }
      if (t < 794.15) {
        const s2 = t >= 766.75;
        A.setNote('Your Turn · 4 Links', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="scene-wrap" style="gap:18px;">
            <div class="card-box" style="width:450px;text-align:center;">
              <div class="label c-ivory">£1 = €1.17</div>
              <div class="label c-amber" style="margin-top:6px;">€0.9217 = $1</div>
            </div>
            <div class="card-box ${s2 ? 'hi-amber' : ''}" style="width:450px;text-align:center;">
              <div class="label c-ivory">$1 = ¥149.5</div>
              <div class="label c-amber" style="margin-top:6px;">¥100 = ₹57.22</div>
            </div>
          </div>
          <div class="label c-slate">₹ For £1 · Your call</div>
        </div>`;
        return;
      }
      if (t < 804.48) {
        A.setNote('Right ÷ Left', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:960px;text-align:center;">
            <div class="keyline c-ivory">(1.17 × 149.5 × 57.22)</div>
            <div class="label c-amber" style="margin-top:8px;">÷ (0.9217 × 100)</div>
          </div>
        </div>`;
        return;
      }
      const trap = t >= 808.0;
      const pStrike = A.tw(t, 810.0, 0.7);
      A.setNote(trap ? 'Check Left Side' : '4-Link Solved', 1, trap ? '#E67A68' : '#62C79B');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
        <div class="card-box hi-sage" style="width:450px;text-align:center;">
          <div class="label c-sage">CORRECT</div>
          <div class="hero c-sage" style="margin-top:8px;">108.5889</div>
        </div>
        ${trap ? `<div class="card-box hi-coral" style="width:450px;text-align:center;">
          <div class="label c-coral">× 0.9217 TRAP</div>
          <div class="strike-wrap" style="margin-top:8px;">
            <div class="hero c-coral">92.2496</div>
            ${A.strikeSVG(pStrike)}
          </div>
        </div>` : ''}
      </div>`;
      return;
    }

    // 4) N041 - N042a (815.99 - 860.33): Reverse ₹5,00,000 -> GBP (HOLD 830.03-840.03 & 850.57-856.57)
    if (t < 860.33) {
      const sc = A.camScale(t, 815.99, 860.33, 1.024);
      const stepDiv = t >= 840.19;
      const rev = t >= 856.57;
      A.setNote(rev ? 'Pounds Received' : stepDiv ? 'Divide Rupees' : 'Think First', 1, rev ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box" style="width:940px;text-align:center;">
          <div class="keyline c-ivory">₹5,00,000 at ₹108.6649 / £</div>
        </div>
        <div class="card-box ${rev ? 'hi-sage' : stepDiv ? 'hi-amber' : ''}" style="width:940px;text-align:center;">
          <div class="hero ${rev ? 'c-sage' : stepDiv ? 'c-amber' : 'c-slate'}">${rev ? '£4,601.30' : stepDiv ? '5,00,000 ÷ 108.6649' : '£ ?'}</div>
        </div>
      </div>`;
      return;
    }

    // 5) N042b - N043 (860.33 - 890.59): 2 Quick Checks (HOLDs 866.01, 877.95) + 1-Line Summary
    const sc = A.camScale(t, 860.33, 890.59, 1.024);
    if (t < 872.00) {
      const ans = t >= 869.27;
      A.qaCard(stage, sc, 'Chain Check 1', 'What Joins Each Ring?', 'Same Currency', ans, 'sage');
      return;
    }
    if (t < 883.91) {
      const ans = t >= 880.95;
      A.qaCard(stage, sc, 'Chain Check 2', '100 Yen On Left · × or ÷?', 'Divide (Left Side)', ans, 'sage');
      return;
    }
    A.setNote('One Clean Line', 1, '#62C79B');
    A.setDock([]);
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Right Top · Left Below</div>
        <div class="label c-ivory" style="margin-top:8px;">Link The Rings</div>
      </div>
    </div>`;
  };
})();
