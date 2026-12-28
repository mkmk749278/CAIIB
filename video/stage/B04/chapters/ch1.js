(function (root) {
  const { C, step, heading, card, arrow, pauseRing, pauseQuestion } = root.B04;

  function render(t) {
    // Scene 1A: Herstatt 1974 (N001-N004)
    if (t < 82.3) {
      const t1 = 0.5, t1b = 5.46, t1c = 10.7;
      const t2 = 19.28, t2q = 27.2;
      const h2s = 28.98, h2d = 4.0;
      const t3 = 33.2, t3b = 34.14, t3c = 43.02;
      const t4 = 57.7;

      if (t >= h2s && t < 33.2) {
        return pauseQuestion({
          t, holdStart: h2s, holdDur: h2d,
          title: 'Herstatt Shut Down — 3:30 PM',
          lines: ['German marks paid in Frankfurt.', 'What happened to the US dollars?'],
          options: ['Paid later that day', 'Frozen in New York'],
        });
      }

      if (t >= t4) {
        let out = heading('Why Basel, Switzerland?', '', step(t, t4));
        out += card({ x: 120, y: 175, w: 460, h: 230, head: 'BIS', big: 'Basel', body: "Central banks' bank", tone: 'teal', p: step(t, t4) });
        out += arrow(595, 290, 685, 290, 'gold', step(t, t4 + 4.5));
        out += card({ x: 700, y: 175, w: 460, h: 230, head: 'Committee', big: 'BCBS', body: 'Meets in Basel', tone: 'gold', p: step(t, t4 + 6.0) });
        out += card({ x: 240, y: 455, w: 800, h: 115, head: 'Rules carry the town name', tone: 'dark', p: step(t, t4 + 12.0) });
        out += pauseRing(t, 77.93, 4.0);
        return out;
      }

      let out = heading('Bankhaus Herstatt — 1974', '', step(t, t1));
      out += card({ x: 100, y: 165, w: 420, h: 225, head: 'Frankfurt 3:30 PM', big: 'DM Paid', body: 'Settled', tone: 'gold', p: step(t, t1b) });
      out += arrow(530, 277, 745, 277, t >= t3 ? 'coral' : 'teal', step(t, t1c), t >= t3 ? 'FROZEN' : 'Same day');
      out += card({
        x: 760, y: 165, w: 420, h: 225,
        head: 'New York 10:30 AM',
        big: t >= t3 ? 'No USD' : 'USD Due',
        body: t >= t3 ? 'Frozen' : 'Due later',
        tone: t >= t3 ? 'coral' : 'teal',
        p: step(t, t1c),
        strike: t >= t3b,
        strikeP: step(t, t3b, 0.35),
      });
      if (t >= t2 && t < t3) {
        out += card({
          x: 220, y: 440, w: 840, h: 130,
          head: t >= t2q ? 'What happened to those dollars?' : 'Supervisor shut Herstatt down',
          tone: 'coral', p: step(t, t >= t2q ? t2q : t2),
        });
      }
      if (t >= t3c) {
        out += card({ x: 120, y: 410, w: 470, h: 120, head: 'FX Failure', body: 'Herstatt Risk', tone: 'coral', p: step(t, t3c) });
      }
      if (t >= 50.0) {
        out += card({ x: 640, y: 410, w: 520, h: 120, head: 'G10 (1974)', body: 'Set up BCBS', tone: 'gold', p: step(t, 50.0) });
      }
      return out;
    }

    // Scene 1B: Warm-Up Sums (N005-N007)
    if (t < 132.26) {
      if (t < 94.84) {
        return pauseQuestion({
          t, holdStart: 89.55, holdDur: 5.0,
          title: 'Warm-Up Sum 1',
          given: 'Values: 8, 10, 12',
          lines: ['Find the standard deviation.'],
          lineTimes: [85.1],
        });
      }
      if (t < 108.74) {
        const t5a = 94.84;
        let out = heading('Standard Deviation: 8, 10, 12', '', 1);
        out += card({ x: 180, y: 145, w: 920, h: 115, head: 'Mean = 10', body: 'Squared deviations: 4 + 0 + 4 = 8', tone: 'dark', p: step(t, t5a + 1.5), dim: t >= t5a + 7 });
        out += card({ x: 180, y: 280, w: 920, h: 115, head: 'Variance = 8 ÷ 3', body: '2.6667', tone: 'teal', p: step(t, t5a + 5.5), dim: t >= t5a + 9 });
        out += card({ x: 280, y: 420, w: 720, h: 180, head: 'Square Root', big: '1.63', tone: 'gold', p: step(t, t5a) });
        return out;
      }
      if (t < 118.16) {
        return pauseQuestion({
          t, holdStart: 112.85, holdDur: 5.0,
          title: 'Warm-Up Sum 2',
          given: 'Daily: 0.5% · 250 trading days',
          lines: ['What is the annual volatility?'],
        });
      }
      const t6a = 118.16, t7 = 126.34;
      let out = heading('Root-of-Time Scaling', '', 1);
      out += card({ x: 180, y: 155, w: 920, h: 125, head: '√250 = 15.81', body: '15.81 × 0.5%', tone: 'teal', p: step(t, t6a + 1.5), dim: t >= t7 });
      out += card({ x: 280, y: 315, w: 720, h: 190, head: 'Annual Volatility', big: '7.91%', tone: 'gold', p: step(t, t6a) });
      if (t >= t7) {
        out += card({ x: 240, y: 540, w: 800, h: 105, head: 'Keep √time for market risk', tone: 'teal', p: step(t, t7) });
      }
      return out;
    }

    // Scene 1C: Roadmap + Core Pattern (N008-N015)
    if (t < 144.4) {
      const t8 = 132.26;
      let out = heading('What You Will Master Today', '', step(t, t8));
      out += card({ x: 110, y: 165, w: 500, h: 160, head: '1. Why Regulate', body: 'Safety & stability', tone: 'teal', p: step(t, t8 + 0.5) });
      out += card({ x: 670, y: 165, w: 500, h: 160, head: '2. Basel Accords', body: 'I, 1996, II, III', tone: 'gold', p: step(t, t8 + 3.0) });
      out += card({ x: 110, y: 370, w: 500, h: 160, head: '3. India Dates', body: 'RBI adoption', tone: 'gold', p: step(t, t8 + 5.5) });
      out += card({ x: 670, y: 370, w: 500, h: 160, head: '4. Two Sums', body: 'CRAR & VaR charge', tone: 'teal', p: step(t, t8 + 8.0) });
      return out;
    }
    const t15 = 144.4, t15b = 150.16;
    let out = heading('One Pattern Across 50 Years', '', step(t, t15));
    out += card({ x: 140, y: 225, w: 420, h: 215, head: 'First', big: 'Failure', tone: 'coral', p: step(t, t15) });
    out += arrow(575, 332, 705, 332, 'gold', step(t, t15 + 2.5));
    out += card({ x: 720, y: 225, w: 420, h: 215, head: 'Then', big: 'Rule', tone: 'gold', p: step(t, t15b) });
    return out;
  }

  root.B04_CH1 = render;
})(window);
