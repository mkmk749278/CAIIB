(function (root) {
  const { C, step, heading, card, barRow, pauseRing, pauseQuestion, answerCard } = root.B04;

  function render(t) {
    if (t < 423.36) {
      const t31 = 370.32, t31b = 373.62, t33 = 386.14, t34 = 400.74, t34b = 406.56, t35 = 409.76;
      if (t >= t35) {
        let out = heading('Risk-Weighted Assets', 'Each asset sits on its shelf', step(t, t35));
        out += card({ x: 150, y: 225, w: 430, h: 195, head: 'Govt Loan', big: 'Low Risk', tone: 'teal', p: step(t, t35) });
        out += card({ x: 700, y: 225, w: 430, h: 195, head: 'Company Loan', big: 'High Risk', tone: 'gold', p: step(t, t35 + 3.0) });
        out += pauseRing(t, 421.01, 2.0);
        return out;
      }
      let out = heading('Basel I — July 1988', t >= t31b ? '1980s thin capital → new rule' : '', step(t, t31));
      out += card({ x: 90, y: 175, w: 340, h: 215, head: 'Min CRAR', big: '8%', body: 'By end 1992', tone: 'gold', p: step(t, t33) });
      out += card({ x: 470, y: 175, w: 340, h: 215, head: 'Tier 1', big: '≥ 4%', body: 'Half of 8%', tone: 'teal', p: step(t, t33 + 5.0) });
      out += card({ x: 850, y: 175, w: 340, h: 215, head: 'Risk Covered', big: 'Credit', body: 'Credit only', tone: 'gold', p: step(t, t34) });
      if (t >= t34b) {
        out += card({ x: 240, y: 440, w: 800, h: 120, head: 'Market and operational risk: left out', tone: 'coral', p: step(t, t34b) });
      }
      return out;
    }

    if (t < 455.72) {
      const t36 = 423.36, t37 = 440.18, t37b = 444.26, t37c = 453.64;
      if (t >= t37) {
        let out = heading(t >= t37b ? 'CRAR — The Cooke Ratio' : 'The Capital Ratio', t >= t37c ? 'Always keep Capital on top' : '', step(t, t37));
        out += card({ x: 260, y: 190, w: 760, h: 165, head: 'Numerator', big: 'Capital', tone: 'gold', p: step(t, t37) });
        out += `<line x1="280" y1="382" x2="1000" y2="382" stroke="${C.cream}" stroke-width="6" stroke-linecap="round"/>`;
        out += card({ x: 260, y: 405, w: 760, h: 165, head: 'Denominator', big: 'RWA', tone: 'teal', p: step(t, t37 + 1.5) });
        return out;
      }
      let out = heading('Basel I Risk Weights', '', 1);
      out += barRow(90, 165, 560, 88, 0.04, 'Cash & Central Govt', '0%', 'teal', step(t, t36));
      out += barRow(90, 280, 560, 88, 0.20, 'Short-Term Banks', '20%', 'teal', step(t, 427.56));
      out += barRow(90, 395, 560, 88, 0.50, 'Home Loans', '50%', 'gold', step(t, 432.0));
      out += barRow(90, 510, 560, 88, 1.00, 'Company Loans', '100%', 'gold', step(t, 435.92));
      return out;
    }

    if (t < 494.28) {
      const t38 = 455.72, t39 = 469.18, t39b = 470.76, t39c = 473.06, t39d = 475.58, t39e = 479.46, t40 = 483.12;
      let out = heading('Worked CRAR Sum', 'Capital ₹14 cr', 1);
      out += card({ x: 140, y: 150, w: 1000, h: 86, head: t >= t39b ? 'Govt ₹50 cr × 0% = 0' : 'Govt ₹50 cr', tone: 'teal', p: step(t, t38 + 1.0), dim: t >= t40 });
      out += card({ x: 140, y: 252, w: 1000, h: 86, head: t >= t39c ? 'Home ₹80 cr × 50% = ₹40 cr' : 'Home ₹80 cr', tone: 'teal', p: step(t, t38 + 4.5), dim: t >= t40 });
      out += card({ x: 140, y: 354, w: 1000, h: 86, head: t >= t39d ? 'Company ₹100 cr × 100% = ₹100 cr' : 'Company ₹100 cr', tone: 'teal', p: step(t, t38 + 8.0), dim: t >= t40 });
      if (t >= t39e && t < t40) {
        out += card({ x: 260, y: 465, w: 760, h: 170, head: 'Total RWA', big: '₹140 crore', tone: 'gold', p: step(t, t39e) });
      }
      if (t >= t40) {
        out += card({ x: 220, y: 460, w: 840, h: 205, head: 'CRAR = 14 ÷ 140', big: '10%', body: 'Above 8% min', tone: 'gold', p: step(t, t40) });
      }
      return out;
    }

    if (t < 555.28) {
      const t41 = 494.28, t41b = 497.08, t42 = 510.64, t42a = 524.68;
      if (t >= t42a) {
        let out = heading('Four Caps on Tier 2', '', step(t, t42a));
        out += card({ x: 100, y: 155, w: 510, h: 205, head: '1. Total Tier 2', big: '≤ Tier 1', tone: 'gold', p: step(t, t42a + 2.0) });
        out += card({ x: 670, y: 155, w: 510, h: 205, head: '2. Sub Debt', big: '≤ 50% T1', tone: 'teal', p: step(t, t42a + 6.5) });
        out += card({ x: 100, y: 390, w: 510, h: 215, head: '3. Gen Provisions', big: '≤ 1.25%', body: 'Of RWA', tone: 'teal', p: step(t, t42a + 11.5) });
        out += card({ x: 670, y: 390, w: 510, h: 215, head: '4. Revaluation', big: '55% Off', body: '55% discount', tone: 'gold', p: step(t, t42a + 17.5) });
        return out;
      }
      let out = heading('Two Layers of Capital', '', 1);
      out += card({ x: 120, y: 170, w: 1040, h: 185, head: 'Tier 1 — Core Cushion', body: t >= t41b ? 'Equity · Reserves · PNCPS' : 'Core capital', tone: 'gold', p: step(t, t41), dim: t >= t42 });
      out += card({ x: 120, y: 385, w: 1040, h: 84, head: 'Tier 2 — Supplement', tone: 'teal', p: step(t, t42) });
      [['Provisions', 'General', 513.12], ['Hybrids', 'Debt + equity', 514.42], ['Revaluation', 'Reserves', 517.36], ['Sub debt', 'After deposits', 518.82]].forEach(([head, body, at], i) => {
        out += card({ x: 120 + i * 265, y: 485, w: 245, h: 125, head, body, tone: 'teal', p: step(t, at) });
      });
      return out;
    }

    if (t < 578.22) {
      return pauseQuestion({
        t, holdStart: 568.0, holdDur: 10.0,
        title: 'Your Turn — Pause & Solve',
        given: 'RWA ₹140 cr · Tier 1 ₹6 cr · Tier 2 ₹8 cr',
        lines: ['What is the eligible CRAR?', 'Pause and calculate.'],
        lineTimes: [556.34, 566.12],
      });
    }
    if (t < 598.12) {
      const t44 = 578.22, t45 = 591.12;
      let out = heading('Cap Tier 2 First', '', 1);
      out += card({ x: 140, y: 155, w: 460, h: 185, head: 'Trap: 14 ÷ 140', big: '10%', tone: 'coral', p: step(t, t44), strike: true, strikeP: step(t, t44 + 2.5), dim: true });
      out += card({ x: 680, y: 155, w: 460, h: 185, head: 'Tier 2 Capped', big: '₹12 cr', tone: 'teal', p: step(t, t44 + 4.5) });
      out += card({ x: 240, y: 380, w: 800, h: 220, head: 'CRAR = 12 ÷ 140', big: '8.57%', body: 'Cap Tier 2 first', tone: 'gold', p: step(t, t45) });
      return out;
    }

    if (t < 617.58) {
      const t46 = 598.12;
      let out = heading('Basel I Limits', '', 1);
      out += card({ x: 100, y: 165, w: 510, h: 160, head: 'Flat 100% Weight', body: 'All companies', tone: 'coral', p: step(t, 601.8) });
      out += card({ x: 670, y: 165, w: 510, h: 160, head: 'Credit Only', body: 'No market/op risk', tone: 'coral', p: step(t, 607.64) });
      out += card({ x: 100, y: 370, w: 510, h: 160, head: 'Little Credit', body: 'For spread/security', tone: 'dark', p: step(t, 609.86) });
      out += card({ x: 670, y: 370, w: 510, h: 160, head: 'Off-Book Shift', body: 'Assets moved out', tone: 'dark', p: step(t, 613.86) });
      return out;
    }

    if (t < 628.49) {
      return pauseQuestion({
        t, holdStart: 624.25, holdDur: 4.0,
        title: 'Quick Check — Basel I',
        lines: ['Risk weight for a top-rated company?'],
      });
    }
    if (t < 639.7) {
      return pauseQuestion({
        t, holdStart: 635.39, holdDur: 4.0,
        title: 'Quick Check — Basel I',
        given: 'Answer 1: 100%',
        lines: ['Subordinated debt cap as share of Tier 1?'],
        lineTimes: [631.62],
      });
    }
    return answerCard({
      title: 'Basel I Locked',
      answer: 'Half (50% of T1)',
      detail: '8% credit · T1 ≥ 4% · T2 ≤ T1',
      tone: 'gold', t, t0: 639.7, detailT: 640.44,
    });
  }

  root.B04_CH3 = render;
})(window);
