// CH 6 · EXAM DRILL & CLOSE (1335.57 – 1786.625)
(function() {
  const A = window.A04;

  function officerLogoSVG() {
    return `<svg width="56" height="56" viewBox="0 0 64 64" style="flex-shrink:0;">
      <polygon points="32,4 58,19 58,45 32,60 6,45 6,19" fill="none" stroke="#E8B05C" stroke-width="4"/>
      <polygon points="32,16 47,44 17,44" fill="none" stroke="#62C79B" stroke-width="3.5"/>
      <circle cx="32" cy="36" r="4" fill="#F5F0E6"/>
    </svg>`;
  }

  A.renderers[6] = function(t, stage) {
    // 1) N201 (1335.57 - 1345.13): 8 Past-Exam Questions Intro
    if (t < 1345.13) {
      const sc = A.camScale(t, 1335.57, 1345.13, 1.024);
      const s2 = t >= 1340.0;
      A.setNote('Exam Drill', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:900px;text-align:center;">
          <div class="hero c-amber">8 Past-Exam Qs</div>
          <div class="label c-ivory" style="margin-top:8px;">${s2 ? 'Pause When Needed' : 'Cross Rates Drill'}</div>
        </div>
      </div>`;
      return;
    }

    // 2) Q1 (1345.13 - 1366.47, HOLD 1357.24-1361.24)
    if (t < 1366.47) {
      const sc = A.camScale(t, 1345.13, 1366.47, 1.024);
      A.qaCard(stage, sc, 'Q1 · Concept', 'Method Via 3rd Currency?', 'Chain Rule → Cross Rate', t >= 1361.55, 'sage');
      return;
    }

    // 3) Q2 (1366.47 - 1395.37, HOLD 1382.19-1388.19)
    if (t < 1395.37) {
      const sc = A.camScale(t, 1366.47, 1395.37, 1.024);
      A.qaCard(stage, sc, 'Q2 · Statements', '1) 3rd Curr · 2) Direct OK · 3) 2 Links', '1 & 3 Only', t >= 1388.49, 'sage');
      return;
    }

    // 4) Q3 (1395.37 - 1441.39, HOLD 1423.10-1429.10)
    if (t < 1441.39) {
      const sc = A.camScale(t, 1395.37, 1441.39, 1.024);
      A.qaCard(stage, sc, 'Q3 · Watch NOT', 'Which Statement Is NOT Correct?', 'C · Never Bid ÷ Bid', t >= 1429.10, 'coral');
      return;
    }

    // 5) Q4 (1441.39 - 1490.78, HOLD 1462.31-1474.31)
    if (t < 1490.78) {
      const sc = A.camScale(t, 1441.39, 1490.78, 1.024);
      const ans = t >= 1474.62;
      A.qaCard(stage, sc, 'Q4 · No Options', '82.5445/6025 · 1.2212/2413 · GBP Bid?', '100.8033', ans, 'sage');
      return;
    }

    // 6) Q5 (1490.78 - 1534.17, HOLD 1515.10-1521.10)
    if (t < 1534.17) {
      const sc = A.camScale(t, 1490.78, 1534.17, 1.024);
      A.qaCard(stage, sc, 'Q5 · Spot The Slip', '105.2500 vs 105.1250 · GBP Bid?', '105.1250 (Bid × Bid)', t >= 1521.10, 'sage');
      return;
    }

    // 7) Q6 (1534.17 - 1584.28, HOLD 1556.16-1568.16)
    if (t < 1584.28) {
      const sc = A.camScale(t, 1534.17, 1584.28, 1.024);
      A.qaCard(stage, sc, 'Q6 · Branch Deal', 'Customer Sells £1,00,000 · ₹?', '105.2480 · ₹1,05,24,800', t >= 1568.39, 'sage');
      return;
    }

    // 8) Q7 (1584.28 - 1644.60, HOLD 1606.33-1620.33)
    if (t < 1644.60) {
      const sc = A.camScale(t, 1584.28, 1644.60, 1.024);
      A.qaCard(stage, sc, 'Q7 · Mini-Case', 'Importer Needs ¥10,00,000 · ₹?', '56.0667 · ₹5,60,667', t >= 1620.60, 'sage');
      return;
    }

    // 9) Q8 (1644.60 - 1683.80, HOLD 1661.27-1671.27)
    if (t < 1683.80) {
      const sc = A.camScale(t, 1644.60, 1683.80, 1.024);
      A.qaCard(stage, sc, 'Q8 · Last One', '1.2800/20 & 83.00/10 · GBP Bid?', '106.2400', t >= 1671.58, 'sage');
      return;
    }

    // 10) N047 - N050 (1683.80 - 1738.34): 4-Rule Board Read-Back
    // HOLDs: 1691.85, 1708.14, 1718.90, 1729.80
    if (t < 1738.34) {
      const sc = A.camScale(t, 1683.80, 1738.34, 1.024);
      if (t < 1705.20) {
        A.qaCard(stage, sc, 'Board Recall 1', 'Left Currency & Indirect Rule?', 'Base Left · Flip & Swap', t >= 1700.08, 'sage');
        return;
      }
      if (t < 1716.80) {
        A.qaCard(stage, sc, 'Board Recall 2', 'Dollar On Opposite Sides?', 'Multiply · Like With Like', t >= 1714.38, 'sage');
        return;
      }
      if (t < 1727.80) {
        A.qaCard(stage, sc, 'Board Recall 3', 'Dollar On Same Side?', 'Divide · Small Over Big', t >= 1725.13, 'sage');
        return;
      }
      A.qaCard(stage, sc, 'Board Recall 4', 'Chain Rule Hook?', 'Right Top · Left Below', t >= 1736.02, 'sage');
      return;
    }

    // 11) N051 - N052 (1738.34 - 1764.39): Tiruppur Payoff + Homework (HOLD 1760.13-1764.13)
    if (t < 1764.39) {
      const sc = A.camScale(t, 1738.34, 1764.39, 1.024);
      if (t < 1750.97) {
        A.setNote('Board Mastered', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="card-box hi-sage" style="width:920px;text-align:center;">
            <div class="hero c-sage">Tiruppur EUR / INR</div>
            <div class="label c-ivory" style="margin-top:8px;">Any Cross Or Chain In Seconds</div>
          </div>
        </div>`;
        return;
      }
      A.setNote('Homework', 1, '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:920px;text-align:center;">
          <div class="hero c-amber">100 JPY / INR</div>
          <div class="label c-ivory" style="margin-top:8px;">Check: Bid &lt; Ask?</div>
        </div>
      </div>`;
      return;
    }

    // 12) N053 - N054a (1764.39 - 1786.625): Final ~22s ALL inside .endscreen-safe!
    const scEnd = A.camScale(t, 1764.39, 1786.625, 1.02);
    A.setDock([]);
    if (t < 1773.86) {
      A.setNote('Next Class', 1, '#E8B05C');
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box hi-amber" style="width:600px;padding:18px 24px;text-align:center;">
          <div class="label c-amber">NEXT CLASS</div>
          <div class="keyline c-ivory" style="margin-top:8px;">Forward Rates</div>
        </div>
      </div>`;
    } else if (t < 1781.12) {
      A.setNote('Solid Work', 1, '#62C79B');
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box hi-sage" style="width:600px;padding:18px 24px;text-align:center;">
          <div class="label c-sage">SOLID WORK TODAY</div>
          <div class="keyline c-ivory" style="margin-top:8px;">Bid Below Ask</div>
        </div>
      </div>`;
    } else {
      A.setNote('', 0);
      stage.innerHTML = `<div class="endscreen-safe glow" style="transform:scale(${scEnd});">
        <div class="card-box hi-sage" style="width:580px;padding:20px 24px;text-align:center;">
          <div style="display:flex;align-items:center;justify-content:center;gap:14px;">
            ${officerLogoSVG()}
            <div class="hero c-ivory" style="font-size:52px;">OfficerOS</div>
          </div>
          <div class="label c-sage" style="margin-top:10px;">See you in the next class</div>
        </div>
      </div>`;
    }
  };
})();
