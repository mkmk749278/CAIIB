(function (root) {
  const { C, step, heading, card, arrow, pauseRing, pauseQuestion, answerCard } = root.B04;

  function render(t) {
    if (t < 168.18) {
      return pauseQuestion({
        t, holdStart: 163.83, holdDur: 4.0,
        title: 'Why Regulate Banks?',
        lines: ['A failed shop hurts its owner.', 'Why is a bank different?'],
        lineTimes: [159.6, 162.36],
      });
    }

    if (t < 201.72) {
      const t17 = 168.18, t17b = 169.58, t17c = 174.06, t17d = 176.62;
      const t18 = 180.6, t18b = 182.4, t18c = 186.86;
      const t19 = 190.78, t19b = 193.98, t19c = 198.34;
      let out = heading('Three Reasons to Regulate', '', 1);
      out += card({
        x: 140, y: 150, w: 1000, h: 135,
        head: t >= t17d ? '1. Protect Depositors' : (t >= t17b ? '1. Other People Money' : '1. Reason One'),
        body: t >= t17c ? 'Thin capital · public deposits' : (t >= t17b ? 'Runs on deposits' : 'Why regulate'),
        tone: 'gold', p: step(t, t17), dim: t >= t18,
      });
      out += card({
        x: 140, y: 315, w: 1000, h: 135,
        head: '2. Contagion',
        body: t >= t18c ? 'Crosses borders in hours' : (t >= t18b ? 'Runs spread quickly' : 'Doubt spreads'),
        tone: 'coral', p: step(t, t18), dim: t >= t19,
      });
      out += card({
        x: 140, y: 480, w: 1000, h: 135,
        head: t >= t19c ? '3. Systemic Risk' : '3. Payment System',
        body: t >= t19b ? 'Pipes stop → trade stops' : 'Runs through banks',
        tone: 'teal', p: step(t, t19),
      });
      return out;
    }

    if (t < 229.1) {
      const t20 = 201.72, t20b = 205.56, t20c = 209.16, t20d = 212.08;
      const t21 = 215.9, t21b = 222.54;
      let out = heading('Fixed vs Risk-Based Rules', '', 1);
      out += card({
        x: 100, y: 195, w: 460, h: 245,
        head: 'Old: Fixed Rules',
        body: t >= t20d ? 'Blind to risk' : (t >= t20b ? 'Fixed ratios & rates' : 'Controlled'),
        tone: t >= t21 ? 'coral' : 'dark',
        p: step(t, t20),
        dim: t >= t21,
        strike: t >= t20c,
        strikeP: step(t, t20c, 0.4),
      });
      out += arrow(575, 317, 705, 317, 'gold', step(t, t21));
      out += card({
        x: 720, y: 195, w: 460, h: 245,
        head: t >= t21b ? 'All of Basel' : 'Risk-Based Rules',
        big: 'More Risk',
        body: 'More Capital',
        tone: 'gold',
        p: step(t, t21),
      });
      out += pauseRing(t, 225.86, 3.0);
      return out;
    }

    if (t < 262.7) {
      const t22 = 229.1, t22b = 230.76, t22c = 234.56, t22d = 240.58;
      const t22a = 247.44, t22a2 = 251.32, t22a3 = 253.9, t23 = 256.76, t23b = 257.98;
      let out = heading('The Rule-Writers: BCBS', t >= t23 ? 'Basel, Switzerland' : '', step(t, t22));
      out += card({ x: 90, y: 165, w: 340, h: 215, head: 'Members', big: '45', body: 'Institutions', tone: 'teal', p: step(t, t22d) });
      out += card({ x: 470, y: 165, w: 340, h: 215, head: 'Jurisdictions', big: '28', body: 'From G10', tone: 'teal', p: step(t, t22b) });
      out += card({ x: 850, y: 165, w: 340, h: 215, head: 'BIS Founded', big: '1930', body: 'Basel', tone: 'gold', p: step(t, t22a) });
      if (t >= t22c && t < t22a2) {
        out += card({ x: 240, y: 425, w: 800, h: 135, head: 'Aim: Global Stability', body: 'Strengthen banking supervision', tone: 'gold', p: step(t, t22c) });
      }
      if (t >= t22a2) {
        out += card({
          x: 240, y: 425, w: 800, h: 175,
          head: t >= t23b ? 'Rules named after this town' : 'India Member',
          big: t >= t23b ? 'Basel' : (t >= t22a3 ? 'RBI' : 'India'),
          tone: 'gold', p: step(t, t22a2),
        });
      }
      return out;
    }

    if (t < 274.68) {
      return pauseQuestion({
        t, holdStart: 270.46, holdDur: 4.0,
        title: 'Common Misconception',
        lines: ['BCBS announces a new rule today.', 'Does it become law in India immediately?'],
        lineTimes: [262.7, 265.7],
        options: ['Yes — binding at once', 'No — only via RBI'],
      });
    }

    if (t < 291.68) {
      const t25 = 274.68, t25b = 277.64, t25c = 283.34, t25d = 274.68;
      let out = heading('BCBS Has No Power of Law', '', 1);
      out += card({ x: 180, y: 165, w: 920, h: 120, head: 'Instant law in India', tone: 'coral', p: 1, strike: t >= 275.40, strikeP: step(t, 275.40, 0.35), dim: t >= 275.40 });
      out += card({
        x: 180, y: 335, w: 920, h: 205,
        head: t >= t25c ? 'Binds When RBI Writes Directions' : 'Minimum Standards Only',
        big: 'RBI Adopts',
        body: t >= t25c ? 'RBI may set stricter norms' : 'Local rules required',
        tone: 'gold', p: step(t, t25b),
      });
      return out;
    }

    if (t < 339.2) {
      const t26 = 291.68, t26b = 292.74, t26c = 295.94;
      const t27 = 305.18, t27b2 = 317.98, t27a = 321.74, t27b = 332.8, t27b_2 = 334.92;
      let out = heading('Concordat & Core Principles', t >= t27b2 ? 'Rules for supervisors' : '', 1);
      out += card({
        x: 90, y: 165, w: 520, h: 175,
        head: '1975 Basel Concordat',
        body: t >= t26c ? 'Home & Host split' : 'Supervision split',
        tone: 'teal', p: step(t, t26b), dim: t >= t27a,
      });
      out += card({
        x: 670, y: 165, w: 520, h: 210,
        head: 'Core Principles',
        big: '29',
        body: '25 → 29 (2012 & 2024)',
        tone: 'gold', p: step(t, t27), dim: t >= t27b,
      });
      if (t >= t27 + 9.0 && t < t27a) {
        out += card({ x: 220, y: 405, w: 840, h: 120, head: 'Rules for Supervisors', body: 'Not for banks', tone: 'teal', p: step(t, t27 + 9.0) });
      }
      if (t >= t27a) {
        out += card({ x: 90, y: 410, w: 520, h: 155, head: 'Principle 13', body: 'Home–Host relationships', tone: 'gold', p: step(t, t27a) });
      }
      if (t >= t27b) {
        out += card({
          x: 670, y: 410, w: 520, h: 155,
          head: 'Principle 10 (Trap)',
          body: t >= t27b_2 ? 'Supervisory reports' : 'Not home-host',
          tone: 'coral', p: step(t, t27b),
        });
      }
      return out;
    }

    if (t < 349.64) {
      return pauseQuestion({
        t, holdStart: 345.41, holdDur: 4.0,
        title: 'Quick Check',
        lines: ['A new Basel standard comes out today.', 'Does it bind your bank tomorrow?'],
      });
    }
    if (t < 359.14) {
      return pauseQuestion({
        t, holdStart: 354.89, holdDur: 4.0,
        title: 'Quick Check',
        given: '1. Not until RBI adopts it',
        lines: ['How many Core Principles guide supervisors today?'],
        lineTimes: [351.9],
      });
    }
    return answerCard({
      title: 'Foundation Locked',
      answer: '29 Core Principles',
      detail: 'More risk = more capital · RBI adopts',
      tone: 'gold', t, t0: 359.14, detailT: 360.3,
    });
  }

  root.B04_CH2 = render;
})(window);
