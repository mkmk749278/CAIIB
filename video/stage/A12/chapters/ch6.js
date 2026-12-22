/* Chapter 6: 5-Node Recall Board, Homework & Bridge to End Card (1480.21 - 1558.72s) */
(function () {
  'use strict';
  const { card } = window.A12_UI;

  window.A12_SCENES.push(
    // 1480.21 - 1550.77: 5-Node Recall (holds: 1484.75, 1498.91, 1510.43, 1522.95, 1535.95)
    {
      start: 1480.21, end: 1550.77,
      chapter: 'Ch 6 · Recall Map',
      kicker: 'Recall',
      beats: [
        1488.8, 1493.8,
        1503.0, 1506.8,
        1515.0, 1519.0,
        1527.0, 1531.5,
        1540.0, 1545.2
      ],
      render: (t, s) => {
        const n1 = s >= 1 ? 'Buy' : '?';
        const n2 = s >= 3 ? 'NTP' : (s >= 2 ? '?' : '—');
        const n3 = s >= 5 ? 'Due' : (s >= 4 ? '?' : '—');
        const n4 = s >= 7 ? 'Sell' : (s >= 6 ? '?' : '—');
        const n5 = s >= 9 ? 'EDPMS' : (s >= 8 ? '?' : '—');

        const h1 = s === 0 ? 'amber' : (s === 1 || s === 10 ? 'sage' : '');
        const h2 = s === 2 ? 'amber' : (s === 3 || s === 10 ? 'sage' : '');
        const h3 = s === 4 ? 'amber' : (s === 5 || s === 10 ? 'coral' : '');
        const h4 = s === 6 ? 'amber' : (s === 7 || s === 10 ? 'coral' : '');
        const h5 = s === 8 ? 'amber' : (s === 9 || s === 10 ? 'sage' : '');

        const strips = [
          '1 · Discount',
          'Bill Buying',
          '2 · Interest',
          'Sight + NTP',
          '3 · Overdue',
          'Past Due',
          '4 · Crystallise',
          'TT Selling',
          '5 · Late FX',
          'TT Buying',
          '5-Node Map'
        ];
        const stripHi = s % 2 === 1 || s === 10 ? 'sage' : 'amber';

        return {
          kicker: s === 10 ? 'Map' : `${Math.min(5, Math.floor(s / 2) + 1)} / 5`,
          kickerColor: s === 10 ? 'sage' : 'amber',
          html: `<div class="grid-5">
            ${card('1', n1, { size: 'tall', hi: h1, valColor: s >= 1 ? 'sage' : 'amber' })}
            ${card('2', n2, { size: 'tall', hi: h2, valColor: s >= 3 ? 'sage' : 'amber' })}
            ${card('3', n3, { size: 'tall', hi: h3, valColor: s >= 5 ? 'coral' : 'amber' })}
            ${card('4', n4, { size: 'tall', hi: h4, valColor: s >= 7 ? 'coral' : 'amber' })}
            ${card('5', n5, { size: 'tall', hi: h5, valColor: s >= 9 ? 'sage' : 'amber' })}
          </div>`,
          strip: strips[Math.min(strips.length - 1, s)],
          stripHi
        };
      }
    },

    // 1550.77 - 1558.72: Homework (TT selling = ₹87) -> hands off to End Card at 1558.72
    {
      start: 1550.77, end: 1558.72,
      chapter: 'Ch 6 · Homework',
      kicker: 'Homework',
      beats: [1554.5],
      render: (t, s) => ({
        kicker: s === 0 ? 'Homework' : 'Next',
        kickerColor: s === 0 ? 'amber' : 'sky',
        html: `<div class="hero-panel ${s === 0 ? 'hi-amber' : 'hi-sky'}">
          <div class="c-lbl">TT Sell = ₹87</div>
          <div class="c-val big ${s === 0 ? 'amber' : 'sky'}">Debt &amp; Loss ?</div>
        </div>`,
        strip: s === 0 ? '$100,000 × ₹87' : 'Importer Bill',
        stripHi: s === 0 ? 'amber' : 'sky'
      })
    }
  );
})();
