// CH 5 · EXAM DRILL & CLOSE (1427.62 – 1748.92)
(function() {
  const A = window.A02;

  function officerLogoSVG() {
    return `<svg width="56" height="56" viewBox="0 0 64 64" style="flex-shrink:0;">
      <polygon points="32,4 58,19 58,45 32,60 6,45 6,19" fill="none" stroke="#E8B05C" stroke-width="4"/>
      <polygon points="32,16 47,44 17,44" fill="none" stroke="#62C79B" stroke-width="3.5"/>
      <circle cx="32" cy="36" r="4" fill="#F5F0E6"/>
    </svg>`;
  }

  A.renderers[5] = function(t, stage) {
    // 1) N068 - N071b (1427.62 - 1502.12): Intro + Q1..Q4
    if (t < 1502.12) {
      const sc = A.camScale(t, 1427.62, 1502.12, 1.025);
      if (t < 1435.78) {
        const start = t >= 1428.00;
        const s2 = t >= 1432.50;
        A.setNote('Final Exam Round', 1, '#E8B05C');
        A.setDock([]);
        if (!start) {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
            <div class="label c-slate">CHAPTER 5 · EXAM DRILL</div>
          </div>`;
        } else {
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
            <div class="card-box ${s2 ? 'hi-sage' : 'hi-amber'}" style="width:860px;text-align:center;">
              <div class="hero c-amber">8 Past-Exam Questions</div>
              <div class="label c-ivory" style="margin-top:8px;">Mixed Formats</div>
            </div>
          </div>`;
        }
      } else if (t < 1450.58) {
        A.qaCard(stage, sc, 'Q1 / 8', 'Bank X ¥ at Bank Y · Bank Y writes', 'VOSTRO', t >= 1449.14, 'sage');
      } else if (t < 1462.62) {
        A.qaCard(stage, sc, 'Q2 / 8', 'London £ · Real-time gross', 'CHAPS', t >= 1461.58, 'sage');
      } else if (t < 1475.62) {
        A.qaCard(stage, sc, 'Q3 / 8', 'Approves correspondent FIRST?', 'Senior Management', t >= 1470.58, 'sage');
      } else {
        const ans = t >= 1494.42;
        const m2 = t >= 1497.94;
        if (!ans) {
          A.qaCard(stage, sc, 'Q4 / 8', 'Frankfurt ₹ with you + your € copy', '', false, 'sage');
        } else {
          A.setNote('Q4 / 8 · Answer', 1, '#62C79B');
          A.setDock([]);
          stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:24px;position:relative;z-index:1;">
            <div class="card-box ${!m2 ? 'hi-sage' : ''}" style="width:450px;text-align:center;">
              <div class="label c-slate">FRANKFURT ₹ HERE</div>
              <div class="hero c-sage" style="margin-top:8px;">VOSTRO</div>
            </div>
            <div class="card-box ${m2 ? 'hi-sage' : ''}" style="width:450px;text-align:center;opacity:${m2 ? 1 : 0.45};">
              <div class="label c-slate">OUR € COPY</div>
              <div class="hero c-sage" style="margin-top:8px;">MIRROR</div>
            </div>
          </div>`;
        }
      }
      return;
    }

    // 2) N071c - N071d (1502.12 - 1535.26): Q5 Statement check on MT 700 (HOLD 1520.89-1526.89)
    if (t < 1535.26) {
      const sc = A.camScale(t, 1502.12, 1535.26, 1.025);
      const ans = t >= 1527.08;
      const s1 = t >= 1505.26;
      const s2 = t >= 1510.64;
      const s3 = t >= 1514.54;
      A.setNote(ans ? 'Q5 · Only 1 Correct' : 'Q5 / 8 · MT 700', 1, ans ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      // Strictly neutral slate cards before 1527.08 (zero color leak!)
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:14px;position:relative;z-index:1;">
        <div class="card-box ${ans ? 'hi-sage' : ''}" style="width:860px;padding:10px 24px;display:flex;justify-content:space-between;opacity:${s1 ? 1 : 0.35};">
          <span class="label ${ans ? 'c-sage' : 'c-slate'}">1</span>
          <span class="label c-ivory">Issuing → Advising LC</span>
        </div>
        <div class="card-box ${ans ? 'hi-coral' : ''}" style="width:860px;padding:10px 24px;display:flex;justify-content:space-between;opacity:${s2 ? (ans ? 0.55 : 1) : 0.35};">
          <span class="label ${ans ? 'c-coral' : 'c-slate'}">2</span>
          <span class="label c-ivory">${ans ? 'Amend = MT 707 ✗' : 'Used to amend LC'}</span>
        </div>
        <div class="card-box ${ans ? 'hi-coral' : ''}" style="width:860px;padding:10px 24px;display:flex;justify-content:space-between;opacity:${s3 ? (ans ? 0.55 : 1) : 0.35};">
          <span class="label ${ans ? 'c-coral' : 'c-slate'}">3</span>
          <span class="label c-ivory">${ans ? 'SWIFT ≠ Cash ✗' : 'SWIFT debits Nostro'}</span>
        </div>
      </div>`;
      return;
    }

    // 3) N071e - N071h (1535.26 - 1578.76): Q6 ACU NOT Member (HOLD 1546.47) & Q7 Euro RTGS today (HOLD 1568.09)
    if (t < 1578.76) {
      const sc = A.camScale(t, 1535.26, 1578.76, 1.025);
      if (t < 1557.64) {
        const ans = t >= 1551.76;
        A.setNote(ans ? 'Q6 · Thailand' : 'Q6 / 8 · NOT ACU?', 1, ans ? '#E67A68' : '#E8B05C');
        A.setDock([]);
        const opts = ['Iran', 'Myanmar', 'Maldives', 'Thailand'];
        // Strictly neutral during question & hold!
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
          <div class="scene-split" style="gap:18px;flex-wrap:wrap;width:900px;justify-content:center;">
            ${opts.map((o, i) => {
              const isAns = i === 3;
              const cls = ans ? (isAns ? 'hi-coral' : '') : '';
              const op = ans && !isAns ? 0.45 : 1;
              return `<div class="card-box ${cls}" style="width:420px;text-align:center;opacity:${op};">
                <div class="keyline ${ans && isAns ? 'c-coral' : 'c-ivory'}">${o}</div>
              </div>`;
            }).join('')}
          </div>
        </div>`;
      } else {
        A.qaCard(stage, sc, 'Q7 / 8', 'Euro RTGS platform today?', 'T2 · Eurosystem', t >= 1571.74, 'sage');
      }
      return;
    }

    // 4) N071i - N071j (1578.76 - 1620.86): Q8 Typed Calculator (85.00 × 0.999 = 84.9150) (HOLD 1597.59-1609.59)
    if (t < 1620.86) {
      const sc = A.camScale(t, 1578.76, 1620.86, 1.025);
      const ans = t >= 1609.84;
      const holdMid = t >= 1603.00 && !ans;
      const mult = t >= 1612.82;
      A.setNote(ans ? 'Q8 · 84.9150' : 'Q8 · Typed', 1, ans ? '#62C79B' : '#E8B05C');
      A.setDock([]);
      stage.innerHTML = `<div class="scene-split" style="transform:scale(${sc});gap:36px;position:relative;z-index:1;">
        ${A.calcHTML(ans ? '84.9150' : (holdMid ? '85.00 × ?' : '85.00 / 85.04'), ans ? '=' : '×')}
        <div class="scene-col" style="gap:14px;width:540px;align-items:stretch;">
          <div class="card-box ${!ans ? (holdMid ? 'hi-amber' : '') : ''}" style="text-align:center;">
            <div class="keyline c-ivory">85.00 / 85.04 · TT 0.10%</div>
          </div>
          ${ans ? `<div class="card-box hi-sage" style="text-align:center;">
            <div class="hero c-sage">84.9150</div>
            ${mult ? `<div class="label c-slate" style="margin-top:6px;">85.00 × 0.999</div>` : ''}
          </div>` : `<div class="label c-slate" style="text-align:center;">TT Buying to 4 decimals</div>`}
        </div>
      </div>`;
      return;
    }

    // 5) N071k - N074 (1620.86 - 1700.98): 3-Part Whole-Board Readback (HOLDS 1629.07, 1650.35, 1675.43)
    if (t < 1700.98) {
      const sc = A.camScale(t, 1620.86, 1700.98, 1.025);
      if (t < 1646.58) {
        if (t < 1624.00) {
          A.setNote('Whole-Board Readback', 1, '#E8B05C');
          A.setDock([]);
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
            <div class="card-box hi-amber" style="width:860px;text-align:center;">
              <div class="hero c-amber">3-Part Readback</div>
              <div class="label c-ivory" style="margin-top:8px;">Say each part first</div>
            </div>
          </div>`;
        } else {
          const ans1 = t >= 1639.34;
          const mid1 = t >= 1631.50 && !ans1;
          A.qaCard(stage, sc, mid1 ? 'Your Call · 1 / 3' : 'Recap 1 / 3', mid1 ? 'Name all 3 + the hook' : '3 account names & hook?', 'Nostro · Vostro · Loro', ans1, 'sage');
        }
      } else if (t < 1672.90) {
        A.qaCard(stage, sc, 'Recap 2 / 3', 'Message vs settlement?', 'SWIFT ≠ Cash · Pipes Settle', t >= 1660.68, 'sage');
      } else {
        const ans = t >= 1685.08;
        const spd = t >= 1691.74;
        if (!ans) {
          A.qaCard(stage, sc, 'Recap 3 / 3', 'Why does TT beat bill rate?', '', false, 'sage');
        } else {
          A.setNote('Recap 3 / 3', 1, '#62C79B');
          A.setDock([]);
          stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
            <div class="card-box ${!spd ? 'hi-sage' : ''}" style="width:880px;text-align:center;">
              <div class="keyline c-sage">Bank Pays First → Wider Bill Rate</div>
            </div>
            <div class="card-box ${spd ? 'hi-amber' : ''}" style="width:880px;text-align:center;opacity:${spd ? 1 : 0.45};">
              <div class="keyline c-ivory">Inform Fast · Hourly · SRVA ₹</div>
            </div>
          </div>`;
        }
      }
      return;
    }

    // 6) N075 - N076 (1700.98 - 1721.58): Father's Receipt Callback + Sketch Homework
    if (t < 1721.58) {
      const sc = A.camScale(t, 1700.98, 1721.58, 1.025);
      if (t < 1714.32) {
        const r2 = t >= 1708.00;
        A.setNote('The Real Story', 1, '#62C79B');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box ${r2 ? 'hi-sage' : 'hi-amber'}" style="width:880px;text-align:center;">
            <div class="hero c-ivory">$ Stayed in New York</div>
            <div class="label c-sage" style="margin-top:8px;">SWIFT Instructed · Nostro Moved</div>
          </div>
        </div>`;
      } else {
        A.setNote('Before Next Class', 1, '#E8B05C');
        A.setDock([]);
        stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
          <div class="card-box hi-amber" style="width:880px;text-align:center;">
            <div class="keyline c-ivory">Sketch 3 Banks on a Page</div>
            <div class="label c-slate" style="margin-top:8px;">Label every side</div>
          </div>
        </div>`;
      }
      return;
    }

    // 7) N077 - N078a (1721.58 - 1748.92): Final ~27s inside .endscreen-safe!
    // Substantial beats every ~4.5s so Band 3 never stalls >= 6.0s; NO "A02" on end card.
    const scEnd = A.camScale(t, 1721.58, 1748.92, 1.02);
    A.setDock([]);
    if (t < 1726.00) {
      A.setNote('Next Class', 1, '#E8B05C');
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box" style="width:620px;padding:20px 26px;text-align:center;">
          <div class="label c-amber">NEXT CLASS</div>
          <div class="keyline c-ivory" style="margin-top:8px;">Full Forex Rate Sums</div>
        </div>
      </div>`;
    } else if (t < 1730.50) {
      A.setNote('Next Class', 1, '#E8B05C');
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box hi-amber" style="width:640px;padding:22px 28px;text-align:center;">
          <div class="label c-amber">RATES IN ACTION</div>
          <div class="keyline c-amber" style="margin-top:8px;">TT · Bill Buy · Bill Sell</div>
        </div>
      </div>`;
    } else if (t < 1735.00) {
      A.setNote('Your Edge', 1, '#62C79B');
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box hi-sage" style="width:620px;padding:20px 26px;text-align:center;">
          <div class="label c-sage">WHY EACH RATE DIFFERS</div>
          <div class="keyline c-ivory" style="margin-top:8px;">Accounts & Pipes First</div>
        </div>
      </div>`;
    } else if (t < 1739.50) {
      A.setNote('Well Done', 1, '#62C79B');
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box hi-amber" style="width:620px;padding:20px 26px;text-align:center;">
          <div class="label c-amber">GOOD WORK TODAY</div>
          <div class="keyline c-ivory" style="margin-top:8px;">Every Pipe Traced</div>
        </div>
      </div>`;
    } else if (t < 1744.00) {
      A.setNote('Well Done', 1, '#62C79B');
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box hi-sage" style="width:620px;padding:20px 26px;text-align:center;">
          <div class="label c-sage">TAKE A BREATHER</div>
          <div class="keyline c-ivory" style="margin-top:8px;">Close the Notebook</div>
        </div>
      </div>`;
    } else {
      A.setNote('', 0);
      stage.innerHTML = `<div class="endscreen-safe" style="transform:scale(${scEnd});">
        <div class="card-box hi-sage" style="width:600px;padding:22px 28px;text-align:center;">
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
