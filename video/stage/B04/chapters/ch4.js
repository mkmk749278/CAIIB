(function (root) {
  const { C, step, heading, card, pauseRing, pauseQuestion, answerCard } = root.B04;

  function render(t) {
    if (t < 660.35) {
      return pauseQuestion({
        t, holdStart: 655.96, holdDur: 4.0,
        title: 'What Basel I Left Out',
        lines: ['Which two risks had no capital charge in 1988?'],
      });
    }

    if (t < 691.33) {
      const t51 = 660.35, t51b = 662.65, t51c = 668.79, t51d = 673.01;
      const t52 = 677.29, t52b = 682.81;
      let out = heading('1996 Market Risk Amendment', '', 1);
      out += card({ x: 120, y: 170, w: 480, h: 215, head: 'Missing in 1988', body: t >= t51c ? 'Price losses: no capital' : (t >= t51b ? 'Trading grew fast' : 'Market & Operational'), tone: 'coral', p: step(t, t51), dim: t >= t52 });
      out += card({ x: 680, y: 170, w: 480, h: 215, head: 'Jan 1996', big: 'Market Risk', body: t >= t52 ? 'Effective end 1997' : 'Amended accord', tone: 'teal', p: step(t, t51d) });
      if (t >= t52b) {
        out += card({ x: 240, y: 430, w: 800, h: 120, head: 'Exam Note: July 2024', body: '1996 → Market Risk', tone: 'gold', p: step(t, t52b) });
      }
      return out;
    }

    if (t < 739.21) {
      if (t >= 730.64 && t < 734.97) {
        return pauseQuestion({
          t, holdStart: 730.64, holdDur: 4.0,
          title: 'Scaling 1-Day VaR',
          lines: ['How do you scale 1-day VaR to 10 days?'],
        });
      }
      if (t >= 734.97) {
        return answerCard({
          title: 'Root-of-Time Rule',
          answer: 'Multiply by √10',
          detail: '1-day VaR × √10',
          tone: 'teal', t, t0: 734.97,
        });
      }
      const t53 = 691.33, t53b = 702.87, t54 = 706.37, t55 = 723.19, t55b = 728.19;
      let out = heading('Internal Models — VaR', '', step(t, t53));
      out += card({ x: 90, y: 165, w: 340, h: 220, head: 'Confidence', big: '99%', body: 'One-tailed daily', tone: 'teal', p: step(t, t53 + 3.0) });
      out += card({ x: 470, y: 165, w: 340, h: 220, head: 'Horizon', big: '10 Days', body: 'Trading days', tone: 'gold', p: step(t, t54 + 5.0) });
      out += card({ x: 850, y: 165, w: 340, h: 220, head: 'History', big: '≥ 1 Yr', body: 'Updated quarterly', tone: 'teal', p: step(t, t54 + 9.0) });
      if (t >= t53b && t < t55) {
        out += card({ x: 240, y: 430, w: 800, h: 115, head: 'Standardised Method', body: 'If no approved model', tone: 'dark', p: step(t, t53b) });
      }
      if (t >= t55) {
        out += card({ x: 220, y: 430, w: 840, h: 120, head: t >= t55b ? 'Scale 1-day to 10-day: how?' : '1-day VaR scaled to 10 days', tone: 'gold', p: step(t, t55) });
      }
      return out;
    }

    if (t < 783.21) {
      const t57 = 739.21, t58 = 752.71, t58b = 765.93, t59 = 768.59;
      let out = heading('Daily Market-Risk Charge', '', step(t, t57));
      out += card({ x: 100, y: 150, w: 480, h: 195, head: 'Higher of A', big: 'Yesterday VaR', tone: 'teal', p: step(t, t57 + 2.5), dim: t >= t59 + 7.0 });
      out += card({ x: 700, y: 150, w: 480, h: 195, head: 'Or B', big: '60d Avg × m', body: 'm ≥ 3', tone: 'gold', p: step(t, t57 + 6.0), dim: t >= t59 + 7.0 });
      if (t >= t58) {
        out += card({ x: 100, y: 375, w: 480, h: 175, head: t >= t58b ? 'Floor: m ≥ 3' : 'Back-Testing Plus', body: 'Up to +1 for misses', tone: 'coral', p: step(t, t58), dim: t >= t59 + 7.0 });
      }
      if (t >= t59) {
        out += card({ x: 700, y: 375, w: 480, h: 175, head: t >= t59 + 7.0 ? 'Charge × 12.5 = RWA' : 'To Market RWA', big: '× 12.5', body: t >= t59 + 7.0 ? 'Sits with credit RWA' : '1 ÷ 8% = 12.5', tone: t >= t59 + 7.0 ? 'gold' : 'teal', p: step(t, t59) });
      }
      return out;
    }

    if (t < 798.07) {
      return pauseQuestion({
        t, holdStart: 793.8, holdDur: 4.0,
        title: 'Worked Market-Risk Sum',
        lines: ['Yesterday ₹6 cr · 60d avg ₹5 cr · Factor 3', 'First: 5 × 3 gives what?'],
        lineTimes: [784.93, 791.29],
      });
    }
    if (t < 811.87) {
      const t61 = 798.07, t61b = 799.45, t61c = 805.31;
      let out = heading('Worked Market-Risk Result', '', 1);
      out += card({ x: 160, y: 160, w: 960, h: 130, head: t >= t61b ? 'Higher of ₹6 cr & ₹15 cr' : '5 × 3 = ₹15 crore', body: t >= t61b ? 'Charge = ₹15 crore' : 'Compare with ₹6 cr', tone: 'teal', p: step(t, t61) });
      out += card({ x: 220, y: 335, w: 840, h: 215, head: 'Market RWA = 15 × 12.5', big: '₹187.5 crore', tone: 'gold', p: step(t, t61c) });
      return out;
    }

    if (t < 836.03) {
      return pauseQuestion({
        t, holdStart: 825.55, holdDur: 10.0,
        title: 'Your Turn — Bad Day',
        lines: ['Yesterday ₹20 cr · 60d avg ₹5 cr · Factor 3.4', 'What is the market-risk charge?', 'Pause and calculate.'],
        lineTimes: [814.73, 821.33, 823.49],
      });
    }
    if (t < 847.39) {
      const t63 = 836.03, t63b = 836.96, t63c = 840.27, t63d = 843.39;
      let out = heading('Bad Trading Day Result', '', 1);
      out += card({ x: 180, y: 165, w: 920, h: 125, head: '5 × 3.4 = ₹17 cr', body: t >= t63c ? 'Higher of 20 and 17' : '60-day scaled', tone: 'teal', p: step(t, t63b) });
      out += card({ x: 240, y: 335, w: 800, h: 215, head: t >= t63d ? 'Yesterday Wins' : 'Market Charge', big: '₹20 crore', tone: 'gold', p: step(t, t63) });
      return out;
    }

    if (t < 878.67) {
      const t64 = 847.39, t64b = 851.71, t65 = 865.57, t65b = 872.43;
      let out = heading('Tier 3 Capital (1996)', '', step(t, t64));
      out += card({
        x: 140, y: 165, w: 1000, h: 185,
        head: 'Short-Term Sub Debt (≥ 2 yrs)',
        body: t >= t64b ? 'Market risk only · ≤ 250% T1' : '1996 addition',
        tone: t >= t65 ? 'coral' : 'teal',
        p: step(t, t64),
        strike: t >= t65,
        strikeP: step(t, t65, 0.4),
      });
      if (t >= t65) {
        out += card({ x: 180, y: 400, w: 920, h: 155, head: 'Removed by Basel III', body: t >= t65b ? 'Never covered credit risk' : 'Gone today', tone: 'coral', p: step(t, t65) });
      }
      return out;
    }

    if (t < 892.69) {
      return pauseQuestion({
        t, holdStart: 887.42, holdDur: 5.0,
        title: 'Quick Check — 1996',
        lines: ['1. Lowest multiplication factor?', '2. Which risk could Tier 3 cover?'],
      });
    }
    return answerCard({
      title: '1996 Market Risk Locked',
      answer: 'Factor 3 · Market Only',
      detail: 'max(Yesterday, 60d avg × ≥3) × 12.5',
      tone: 'teal', t, t0: 892.69, detailT: 895.19,
    });
  }

  root.B04_CH4 = render;
})(window);
