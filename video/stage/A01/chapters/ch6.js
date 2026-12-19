// CH 6 · DRILL & CLOSE (1254.85 – 1537.043)
(function () {
  const A = window.A01;

  A.renderers[6] = function (t, stage) {
    // 1. N076m (1254.85 - 1262.56) Intro to 6 Past-Exam Questions
    if (t < 1262.56) {
      const sc = A.camScale(t, 1254.85, 1262.56, 1.025);
      A.setNote('Exam Drill', 1);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="hero c-amber">6 Exam Questions</div>
        <div class="keyline c-ivory">Answer in the pause</div>
      </div>`;
      return;
    }

    // 2. N076n - N076o (1262.56 - 1302.74, hold 1288.96 +6s) Q1 STRICTLY NEUTRAL DURING HOLD
    if (t < 1302.74) {
      const sc = A.camScale(t, 1262.56, 1302.74, 1.025);
      const ans = t >= 1295.22;
      A.setNote(ans ? 'Q1 · Answer C' : 'Q1 · NOT Correct?', 1, ans ? '#62C79B' : '#E8B05C');
      const opts = [
        { k: 'A', txt: 'Collection→TT-Buy' },
        { k: 'B', txt: 'LC→No-Flip' },
        { k: 'C', txt: 'FEDAI→Margin' },
        { k: 'D', txt: 'Forward→Wins' },
      ];
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;gap:12px;">
        ${opts.map(o => {
          const isC = o.k === 'C';
          const cls = ans && isC ? 'hi-sage' : '';
          const op = ans && !isC ? 0.42 : 1;
          return `<div class="card-box row ${cls}" style="width:920px;padding:12px 26px;opacity:${op};">
            <span class="label ${ans && isC ? 'c-sage' : 'c-amber'}">${o.k}</span>
            <span class="label ${ans && isC ? 'c-sage' : 'c-ivory'}">${o.txt}</span>
          </div>`;
        }).join('')}
      </div>`;
      return;
    }

    // 3. N076p - N076q (1302.74 - 1332.86, hold 1319.34 +6s) Q2 STRICTLY NEUTRAL DURING HOLD
    if (t < 1332.86) {
      const sc = A.camScale(t, 1302.74, 1332.86, 1.025);
      const ans = t >= 1325.60;
      const sp = ans ? A.tw(t, 1326.5, 0.5) : 0;
      A.setNote(ans ? 'Q2 · 1 & 2' : 'Q2 · Correct?', 1, ans ? '#62C79B' : '#E8B05C');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;gap:14px;">
        <div class="card-box row ${ans ? 'hi-sage' : ''}" style="width:940px;padding:14px 26px;">
          <span class="label ${ans ? 'c-sage' : 'c-amber'}">1</span>
          <span class="label c-ivory">TT nearer market</span>
        </div>
        <div class="card-box row ${ans ? 'hi-sage' : ''}" style="width:940px;padding:14px 26px;">
          <span class="label ${ans ? 'c-sage' : 'c-amber'}">2</span>
          <span class="label c-ivory">Bill-Buy lowest</span>
        </div>
        <div class="card-box row" style="width:940px;padding:14px 26px;opacity:${ans ? 0.55 : 1};">
          <span class="label c-amber">3</span>
          <span class="label c-ivory"><span class="strike-wrap">Bill-Sell=Ask+Margin${A.strikeSVG(sp)}</span></span>
        </div>
      </div>`;
      return;
    }

    // 4. N076r - N076s (1332.86 - 1354.78, hold 1343.00 +5s) Q3
    if (t < 1354.78) {
      const sc = A.camScale(t, 1332.86, 1354.78, 1.025);
      A.qaCard(stage, sc, 'Q3 · Cancel', 'Exporter cancels forward purchase', 'TT SELLING', t >= 1348.22, 'coral');
      return;
    }

    // 5. N076t - N076u (1354.78 - 1395.38, hold 1371.00 +12s) Q4 Typed Answer
    if (t < 1395.38) {
      const sc = A.camScale(t, 1354.78, 1395.38, 1.025);
      const ans = t >= 1383.30;
      A.setNote('Q4 · Typed', 1, ans ? '#62C79B' : '#E8B05C');
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});position:relative;z-index:1;">
        ${A.calcHTML(ans ? '845577' : '84.60 × ?', '=')}
        <div style="flex:1;display:flex;flex-direction:column;gap:14px;align-items:center;">
          <div class="tag32 c-slate">TT BUY 0.05%</div>
          <div class="keyline c-ivory">Inward $10,000</div>
          ${ans ? `<div class="hero c-sage">₹8,45,577</div>` : `<div class="label c-amber">₹ total?</div>`}
        </div>
      </div>`;
      return;
    }

    // 6. N076v - N076w (1395.38 - 1410.12, hold 1402.73 +4s) Q5
    if (t < 1410.12) {
      const sc = A.camScale(t, 1395.38, 1410.12, 1.025);
      A.qaCard(stage, sc, 'Q5 · Export', 'Bank negotiates bill today', 'BILL BUYING', t >= 1406.98, 'sage');
      return;
    }

    // 7. N076x - N076y (1410.12 - 1428.66, hold 1417.01 +5s) Q6
    if (t < 1428.66) {
      const sc = A.camScale(t, 1410.12, 1428.66, 1.025);
      A.qaCard(stage, sc, 'Q6 · Multiplier', 'Bill Sell +0.20% · Multiply by?', '× 1.002', t >= 1422.22, 'sage');
      return;
    }

    // 8. N077 (1428.66 - 1441.85, hold 1436.85 +5s) Recap Step 1
    if (t < 1441.85) {
      const sc = A.camScale(t, 1428.66, 1441.85, 1.025);
      A.qaCard(stage, sc, 'Recap · 1', 'First question at counter?', 'IN OR OUT', false, 'sage');
      return;
    }

    // 9. N078 (1441.85 - 1461.89, hold 1456.54 +5s) Reveal 1 + Step 2
    if (t < 1461.89) {
      const sc = A.camScale(t, 1441.85, 1461.89, 1.025);
      if (t < 1451.0) {
        A.qaCard(stage, sc, 'Step 1', 'B = Buying = Below', 'IN=BUY · OUT=SELL', true, 'sage');
      } else {
        A.qaCard(stage, sc, 'Recap · 2', 'TT or Bill?', 'TIMING / BURDEN', false, 'sage');
      }
      return;
    }

    // 10. N079 (1461.89 - 1486.45, hold 1481.14 +5s) Reveal 2 + Step 3
    if (t < 1486.45) {
      const sc = A.camScale(t, 1461.89, 1486.45, 1.025);
      if (t < 1472.0) {
        A.qaCard(stage, sc, 'Step 2', 'TT Instant · Bill Burden', 'COLLECTION=TT BUY', true, 'sage');
      } else {
        A.qaCard(stage, sc, 'Recap · 3', 'Sale cancelled on due date?', 'TT BUYING', false, 'sage');
      }
      return;
    }

    // 11. N080 (1486.45 - 1498.59) Reveal 3
    if (t < 1498.59) {
      const sc = A.camScale(t, 1486.45, 1498.59, 1.025);
      A.qaCard(stage, sc, 'Step 3', 'Undo = Flip on TT', 'TT BUYING', true, 'sage');
      return;
    }

    // 12. N080a (1498.59 - 1510.15) Mastery Summary
    if (t < 1510.15) {
      const sc = A.camScale(t, 1498.59, 1510.15, 1.025);
      A.setNote('Mastered', 1, '#62C79B');
      stage.innerHTML = `<div class="scene-wrap" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="card-box hi-sage" style="flex:1;align-items:center;padding:28px;"><div class="label c-sage">1 · Side</div></div>
        <div class="card-box hi-amber" style="flex:1;align-items:center;padding:28px;"><div class="label c-amber">2 · Ladder</div></div>
        <div class="card-box hi-coral" style="flex:1;align-items:center;padding:28px;"><div class="label c-coral">3 · Undo</div></div>
      </div>`;
      return;
    }

    // 13. N081 (1510.15 - 1517.00) 2-Minute Homework
    if (t < 1517.00) {
      const sc = A.camScale(t, 1510.15, 1517.00, 1.025);
      A.setNote('2-Minute Sketch', 1);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});position:relative;z-index:1;">
        <div class="hero c-amber">Draw 5-Rung Ladder</div>
        <div class="keyline c-ivory">From memory</div>
      </div>`;
      return;
    }

    // 14. FINAL 20 SECONDS (t >= 1517.00) STRICTLY INSIDE .endscreen-safe (y 120-350, x 320-960)
    A.setNote('', 0);
    A.setDock([]);

    // N082 part 1 (1517.00 - 1521.20) Next class teaser
    if (t < 1521.20) {
      stage.innerHTML = `<div class="endscreen-safe">
        <div class="tag32 c-amber">NEXT CLASS</div>
        <div class="hero c-ivory">The Nostro Account</div>
      </div>`;
      return;
    }

    // N082 part 2 (1521.20 - 1525.57) Follow the dollars across the sea
    if (t < 1525.57) {
      stage.innerHTML = `<div class="endscreen-safe glow">
        <div class="tag32 c-sage">ACROSS THE SEA</div>
        <div class="keyline c-ivory">Follow $ Into Nostro</div>
      </div>`;
      return;
    }

    // N083 sentence 1 (1525.57 - 1526.80) "Well done today."
    if (t < 1527.60) {
      stage.innerHTML = `<div class="endscreen-safe">
        <div class="hero c-sage">Well Done Today</div>
      </div>`;
      return;
    }

    // N083 sentence 2 (1526.80 - 1531.55) "Rest a little, and keep that five-rung ladder in your head."
    if (t < 1531.55) {
      stage.innerHTML = `<div class="endscreen-safe glow">
        <div class="tag32 c-amber">KEEP IN MIND</div>
        <div class="keyline c-ivory">The 5-Rung Ladder</div>
      </div>`;
      return;
    }

    // N083a (1531.55 - 1537.043) OfficerOS End Card (NO lesson code!)
    stage.innerHTML = `<div class="endscreen-safe glow">
      <div style="display:flex;align-items:center;gap:18px;">
        <img src="./assets/officeros_mark.png" alt="OfficerOS" style="width:68px;height:68px;border-radius:14px;"/>
        <div class="hero c-ivory">OfficerOS</div>
      </div>
      <div class="tag32 c-sage">See you in the next class</div>
    </div>`;
  };
})();
