(function (root) {
  const { C, step, heading, card, pauseRing, pauseQuestion, answerCard } = root.B04;

  function render(t) {
    // === PART A: COASTAL BANK CASE ===
    if (t < 1346.75) {
      const t96 = 1315.37, t96b = 1324.61, t97 = 1330.11, t97b = 1337.85;
      let out = heading('Case: Coastal Bank', t >= t96b ? 'Hold in two pairs' : 'Credit + Market Risk', step(t, t96));
      out += card({ x: 100, y: 175, w: 510, h: 180, head: 'Cash', big: '₹20 cr', tone: 'teal', p: step(t, t97) });
      out += card({ x: 670, y: 175, w: 510, h: 180, head: 'Bank Claims', big: '₹50 cr', tone: 'teal', p: step(t, t97 + 4.0) });
      out += card({ x: 100, y: 390, w: 510, h: 180, head: 'Home Loans', big: '₹60 cr', tone: 'gold', p: step(t, t97b) });
      out += card({ x: 670, y: 390, w: 510, h: 180, head: 'Company Loans', big: '₹160 cr', tone: 'gold', p: step(t, t97b + 3.5) });
      return out;
    }
    if (t < 1363.53) {
      return pauseQuestion({
        t, holdStart: 1353.14, holdDur: 10.0,
        title: 'Coastal Bank — Step 1',
        given: 'Cash 20 · Banks 50 · Home 60 · Company 160',
        lines: ['Find Credit RWA.', 'Pause and add them up.'],
        lineTimes: [1346.75, 1351.15],
      });
    }
    if (t < 1383.95) {
      const t99 = 1363.53;
      let out = heading('Step 1 — Credit RWA', '', 1);
      out += card({ x: 120, y: 145, w: 490, h: 115, head: 'Cash 20 × 0%', body: '= ₹0', tone: 'teal', p: step(t, t99) });
      out += card({ x: 670, y: 145, w: 490, h: 115, head: 'Banks 50 × 20%', body: '= ₹10 cr', tone: 'teal', p: step(t, 1366.29) });
      out += card({ x: 120, y: 280, w: 490, h: 115, head: 'Home 60 × 50%', body: '= ₹30 cr', tone: 'teal', p: step(t, 1370.19) });
      out += card({ x: 670, y: 280, w: 490, h: 115, head: 'Company 160 × 100%', body: '= ₹160 cr', tone: 'teal', p: step(t, 1373.91) });
      out += card({ x: 240, y: 425, w: 800, h: 185, head: 'Credit RWA', big: '₹200 crore', tone: 'gold', p: step(t, 1378.47) });
      return out;
    }
    if (t < 1408.73) {
      return pauseQuestion({
        t, holdStart: 1398.37, holdDur: 10.0,
        title: 'Coastal Bank — Step 2',
        given: 'Yesterday ₹2 cr · 60d avg ₹1.5 cr · m = 3',
        lines: ['Find market-risk charge & Market RWA.', 'Pause and work it out.'],
        lineTimes: [1392.81, 1396.77],
      });
    }
    if (t < 1423.13) {
      const t101 = 1408.73, t101b = 1415.95;
      let out = heading('Step 2 — Market RWA', '', 1);
      out += card({ x: 180, y: 165, w: 920, h: 145, head: '1.5 × 3 = ₹4.5 cr (> ₹2 cr)', body: 'Charge = ₹4.5 crore', tone: 'teal', p: step(t, t101) });
      out += card({ x: 220, y: 350, w: 840, h: 205, head: '4.5 × 12.5', big: '₹56.25 crore', tone: 'gold', p: step(t, t101b) });
      return out;
    }
    if (t < 1444.23) {
      return pauseQuestion({
        t, holdStart: 1433.76, holdDur: 10.0,
        title: 'Coastal Bank — Step 3',
        given: 'Credit 200 · Market 56.25 · T1 14 · T2 16',
        lines: ['Find Coastal Bank CRAR.', 'Pause and calculate.'],
        lineTimes: [1428.79, 1432.43],
      });
    }
    if (t < 1466.83) {
      const t103 = 1444.23, t103b = 1451.77, t103c = 1457.75;
      let out = heading('Step 3 — Final CRAR', '', 1);
      out += card({ x: 120, y: 150, w: 490, h: 205, head: 'Total RWA', big: '₹256.25 cr', body: '200 + 56.25', tone: 'teal', p: step(t, t103) });
      out += card({ x: 670, y: 150, w: 490, h: 205, head: 'Eligible Capital', big: '₹28 cr', body: 'T2 capped at 14', tone: 'teal', p: step(t, t103b) });
      out += card({ x: 240, y: 390, w: 800, h: 215, head: '28 ÷ 256.25', big: '10.93%', body: 'Above 8% min', tone: 'gold', p: step(t, t103c) });
      return out;
    }
    if (t < 1481.07) {
      const t104 = 1466.83;
      let out = heading('Two Slips to Avoid', '', 1);
      out += card({ x: 140, y: 185, w: 1000, h: 155, head: 'Slip 1: Counting ₹16 cr Tier 2', body: 'Cap Tier 2 at ₹14 cr', tone: 'coral', p: step(t, t104), strike: true, strikeP: step(t, t104 + 2.5) });
      out += card({ x: 140, y: 390, w: 1000, h: 155, head: 'Slip 2: Skipping × 12.5', body: 'Multiply charge by 12.5 first', tone: 'coral', p: step(t, t104 + 6.5), strike: true, strikeP: step(t, t104 + 8.5) });
      return out;
    }

    // === PART B: 9 EXAM QUESTIONS ===
    if (t < 1499.12) {
      return pauseQuestion({
        t, holdStart: 1495.12, holdDur: 4.0,
        title: 'Question 1 of 9',
        lines: ['Basel I: latent revaluation discount?'],
        lineTimes: [1486.63],
      });
    }
    if (t < 1510.63) {
      if (t < 1501.19) {
        return answerCard({ title: 'Question 1 Answer', answer: '55% Discount', tone: 'gold', t, t0: 1499.12 });
      }
      return pauseQuestion({
        t, holdStart: 1506.28, holdDur: 4.0,
        title: 'Question 2 of 9',
        lines: ['Which risk did 1996 add?'],
      });
    }
    if (t < 1521.75) {
      if (t < 1511.29) {
        return answerCard({ title: 'Question 2 Answer', answer: 'Market Risk', tone: 'teal', t, t0: 1510.63 });
      }
      return pauseQuestion({
        t, holdStart: 1517.48, holdDur: 4.0,
        title: 'Question 3 of 9',
        lines: ['Foundation IRB: bank estimates which input?'],
      });
    }
    if (t < 1538.29) {
      if (t < 1526.81) {
        return answerCard({ title: 'Question 3 Answer', answer: 'PD Only', detail: 'Supervisor gives rest', tone: 'gold', t, t0: 1521.75 });
      }
      return pauseQuestion({
        t, holdStart: 1533.94, holdDur: 4.0,
        title: 'Question 4 of 9',
        lines: ['Which accord pushed home-host cooperation?'],
      });
    }
    if (t < 1562.97) {
      if (t < 1539.13) {
        return answerCard({ title: 'Question 4 Answer', answer: 'Basel II', tone: 'gold', t, t0: 1538.29 });
      }
      return pauseQuestion({
        t, holdStart: 1554.74, holdDur: 8.0,
        title: 'Question 5 of 9',
        lines: ['Which statements are true?'],
        options: ['1. Basel I: credit only', '2. Basel II: op risk', '3. Tier 3: credit risk'],
        optionTimes: [1541.71, 1547.35, 1551.17],
      });
    }
    if (t < 1575.35) {
      if (t < 1567.19) {
        return answerCard({ title: 'Question 5 Answer', answer: '1 and 2 Only', detail: 'Tier 3 = market risk only', tone: 'gold', t, t0: 1562.97 });
      }
      return pauseQuestion({
        t, holdStart: 1571.14, holdDur: 4.0,
        title: 'Question 6 of 9',
        lines: ['Basel III start date in India?'],
      });
    }
    if (t < 1604.06) {
      if (t < 1578.61) {
        return answerCard({ title: 'Question 6 Answer', answer: '1 April 2013', tone: 'gold', t, t0: 1575.35 });
      }
      return pauseQuestion({
        t, holdStart: 1593.82, holdDur: 10.0,
        title: 'Question 7 of 9',
        given: 'Yesterday ₹9 cr · 60d avg ₹4 cr · Factor 3.2',
        lines: ['Find charge & Market RWA.'],
        lineTimes: [1588.63],
      });
    }
    if (t < 1635.05) {
      if (t < 1616.47) {
        return answerCard({ title: 'Question 7 Answer', answer: '₹12.8 cr · RWA ₹160 cr', detail: '4 × 3.2 = 12.8 · × 12.5 = 160', tone: 'teal', t, t0: 1604.06 });
      }
      return pauseQuestion({
        t, holdStart: 1628.88, holdDur: 6.0,
        title: 'Question 8 of 9',
        lines: ['Which is NOT part of Basel III?'],
        options: ['A. Leverage ratio', 'B. LCR', 'C. Tier 3 capital', 'D. Good-time buffer'],
        optionTimes: [1619.91, 1621.83, 1624.29, 1626.25],
      });
    }
    if (t < 1660.81) {
      if (t < 1638.51) {
        return answerCard({ title: 'Question 8 Answer', answer: 'C — Tier 3', detail: 'Removed by Basel III', tone: 'coral', t, t0: 1635.05 });
      }
      return pauseQuestion({
        t, holdStart: 1654.53, holdDur: 6.0,
        title: 'Question 9 of 9',
        lines: ['Op risk excludes which two?'],
        lineTimes: [1653.01],
        options: ['Internal processes', 'Outside events', 'Strategic risk', 'Reputational risk'],
        optionTimes: [1642.19, 1642.19 + 1.5, 1642.19 + 3.0, 1642.19 + 4.5],
      });
    }
    if (t < 1670.09) {
      return answerCard({
        title: 'Question 9 Answer',
        answer: 'Strategic & Reputational',
        detail: '7+ right = timeline locked',
        tone: 'gold', t, t0: 1660.81, detailT: 1663.39,
      });
    }

    // === PART C: 50-YEAR TIMELINE FROM MEMORY ===
    if (t < 1747.83) {
      const t114 = 1670.09, t114b = 1672.95, t114c = 1670.09;
      const t115 = 1680.33, t115b = 1693.65;
      const t116 = 1699.05, t116b = 1705.65;
      const t117 = 1711.65, t117b = 1721.49;
      const t118 = 1727.77;
      let out = heading('50 Years of Basel', t >= t114b ? 'Say each milestone aloud' : '', 1);
      out += card({ x: 70, y: 185, w: 215, h: 270, head: '1974', big: t >= t115 ? 'BCBS' : '?', body: t >= t115 ? 'Herstatt' : '', tone: t >= t115 ? 'gold' : 'dark', p: step(t, t114c) });
      out += card({ x: 300, y: 185, w: 215, h: 270, head: '1988', big: t >= t116 ? 'Basel I' : '?', body: t >= t116 ? '8% Credit' : '', tone: t >= t116 ? 'teal' : 'dark', p: step(t, t115b) });
      out += card({ x: 530, y: 185, w: 215, h: 270, head: '1996', big: t >= t117 ? 'Market' : '?', body: t >= t117 ? 'VaR ×12.5' : '', tone: t >= t117 ? 'teal' : 'dark', p: step(t, t116b) });
      out += card({ x: 760, y: 185, w: 215, h: 270, head: '2004', big: t >= t118 ? 'Basel II' : '?', body: t >= t118 ? '3 Pillars' : '', tone: t >= t118 ? 'gold' : 'dark', p: step(t, t117b) });
      out += card({ x: 990, y: 185, w: 220, h: 270, head: '2010', big: t >= t118 + 7.0 ? 'Basel III' : '?', body: t >= t118 + 7.0 ? 'India 2013' : '', tone: t >= t118 + 7.0 ? 'gold' : 'dark', p: step(t, t117b + 1.5) });
      if (t >= 1676.15 && t < 1680.15) out += pauseRing(t, 1676.15, 4.0);
      if (t >= 1694.76 && t < 1698.76) out += pauseRing(t, 1694.76, 4.0);
      if (t >= 1707.4 && t < 1711.4) out += pauseRing(t, 1707.4, 4.0);
      if (t >= 1723.77 && t < 1727.77) out += pauseRing(t, 1723.77, 4.0);
      return out;
    }

    // === PART D: FULL CLASS MIND MAP ===
    if (t < 1761.17) {
      const t120 = 1747.83;
      let out = heading('Basel Mind Map', '', step(t, t120));
      out += card({ x: 90, y: 165, w: 340, h: 165, head: '1974 BCBS', body: 'BIS · RBI adopts', tone: 'teal', p: step(t, t120) });
      out += card({ x: 470, y: 165, w: 340, h: 165, head: '1988 Basel I', body: '8% Credit', tone: 'gold', p: step(t, t120 + 2.0) });
      out += card({ x: 850, y: 165, w: 340, h: 165, head: '1996 Market', body: 'VaR × 12.5', tone: 'teal', p: step(t, t120 + 4.0) });
      out += card({ x: 180, y: 385, w: 420, h: 165, head: '2004 Basel II', body: '3 Pillars · 9%', tone: 'gold', p: step(t, t120 + 6.0) });
      out += card({ x: 680, y: 385, w: 420, h: 165, head: '2010 Basel III', body: 'Buffers · LCR/NSFR', tone: 'gold', p: step(t, t120 + 8.0) });
      return out;
    }

    // === PART E: PICTURE TO REMEMBER (LAST 20s SAFE ZONE: x 320-960, y 120-350) ===
    if (t < 1783.33) {
      const t121 = 1761.17, t121b = 1766.87, t122 = 1772.27;
      if (t >= t122) {
        return card({ x: 330, y: 125, w: 620, h: 215, head: 'Next Class Question', big: 'Who Checks?', body: "Who checks the bank?", tone: 'gold', p: step(t, t122) });
      }
      return card({ x: 330, y: 125, w: 620, h: 215, head: t >= t121b ? 'Name One Extra Risk' : 'Picture to Remember', big: 'Failure → Rule', body: 'Credit · Market · Op', tone: 'teal', p: step(t, t121) });
    }

    // === PART F: OFFICEROS END CARD (LAST 20s SAFE ZONE, NO LESSON CODE) ===
    const t123 = 1783.33, t123b = 1786.81;
    return card({
      x: 340, y: 125, w: 600, h: 215,
      head: 'OfficerOS',
      big: t >= t123b ? 'See you next class' : '50 Years of Basel',
      body: 'Pillars Two & Three',
      tone: 'gold',
      p: step(t, t123),
    });
  }

  root.B04_CH7 = render;
})(window);
