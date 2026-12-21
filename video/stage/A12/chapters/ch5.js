/* Chapter 5: Packing Credit T/F & 5 Past-Exam Drills (1125.18 - 1480.21s) */
(function () {
  'use strict';
  const { card, calcScene } = window.A12_UI;

  window.A12_SCENES.push(
    // 1125.18 - 1143.94: Policy check (hold 1131.53-1134.53) + Intro to 5 T/F
    {
      start: 1125.18, end: 1143.94,
      chapter: 'Ch 5 · Exam Cases',
      kicker: 'Check',
      beats: [1128.5, 1134.8, 1139.2],
      render: (t, s) => {
        if (s <= 2) {
          const rev = s >= 2;
          return {
            kicker: rev ? 'Answer' : 'Check',
            kickerColor: rev ? 'sage' : 'amber',
            html: `<div class="hero-panel ${rev ? 'hi-sage' : (s === 0 ? 'hi-sky' : 'hi-amber')}">
              <div class="c-lbl">Who Sets Day?</div>
              <div class="c-val big ${rev ? 'sage' : 'amber'}">${rev ? 'Bank Policy' : '?'}</div>
            </div>`,
            strip: rev ? 'Next: 5 T/F' : 'Today\'s Rule',
            stripHi: rev ? 'sage' : 'amber'
          };
        }
        return {
          kicker: 'Packing Credit',
          kickerColor: 'amber',
          html: `<div class="hero-panel hi-amber">
            <div class="chalk ivory">5 Statements</div>
            <div class="c-val big amber">True / False ?</div>
          </div>`,
          strip: 'Say First',
          stripHi: 'amber'
        };
      }
    },

    // 1143.94 - 1219.46: 5 Packing Credit T/F (holds: 1153.56, 1166.31, 1179.75, 1190.73, 1207.28)
    {
      start: 1143.94, end: 1219.46,
      chapter: 'Ch 5 · Packing Credit T/F',
      kicker: '1 / 5',
      beats: [
        1148.5, 1157.9, 1162.0,
        1170.6, 1175.0,
        1183.0, 1186.8,
        1195.0, 1200.5, 1204.0,
        1211.6, 1215.5
      ],
      render: (t, s) => {
        if (s <= 2) {
          const rev = s >= 2;
          return {
            kicker: rev ? '1 · TRUE' : '1 / 5',
            kickerColor: rev ? 'sage' : 'amber',
            html: `<div class="hero-panel ${rev ? 'hi-sage' : (s === 0 ? 'hi-sky' : 'hi-amber')}">
              <div class="c-lbl">Unclosed > 360d?</div>
              <div class="c-val big ${rev ? 'sage' : 'amber'}">${rev ? 'TRUE · Ab Initio' : 'T / F ?'}</div>
            </div>`,
            strip: rev ? 'Not Export' : 'From Start',
            stripHi: rev ? 'sage' : 'sky'
          };
        }
        if (s <= 4) {
          const rev = s >= 4;
          return {
            kicker: rev ? '2 · FALSE' : '2 / 5',
            kickerColor: rev ? 'coral' : 'amber',
            html: `<div class="hero-panel ${rev ? 'hi-coral' : 'hi-amber'}">
              <div class="c-lbl">No Export · Export Rate?</div>
              <div class="c-val big ${rev ? 'coral' : 'amber'}">${rev ? 'FALSE' : 'T / F ?'}</div>
            </div>`,
            strip: rev ? 'Domestic + Penal' : 'Rate?',
            stripHi: rev ? 'coral' : 'amber'
          };
        }
        if (s <= 6) {
          const rev = s >= 6;
          return {
            kicker: rev ? '3 · TRUE' : '3 / 5',
            kickerColor: rev ? 'sage' : 'sky',
            html: `<div class="hero-panel ${rev ? 'hi-sage' : 'hi-sky'}">
              <div class="c-lbl">Repaid By Bill?</div>
              <div class="c-val big ${rev ? 'sage' : 'amber'}">${rev ? 'TRUE' : 'T / F ?'}</div>
            </div>`,
            strip: rev ? 'Liquidation' : 'Packing Credit',
            stripHi: rev ? 'sage' : 'sky'
          };
        }
        if (s <= 9) {
          const rev = s >= 8;
          return {
            kicker: rev ? '4 · FALSE' : '4 / 5',
            kickerColor: rev ? 'coral' : 'amber',
            html: `<div class="hero-panel ${rev ? (s === 9 ? 'hi-sky' : 'hi-coral') : 'hi-amber'}">
              <div class="c-lbl">Running Acct · Anyone?</div>
              <div class="c-val big ${rev ? 'coral' : 'amber'}">${rev ? 'FALSE' : 'T / F ?'}</div>
            </div>`,
            strip: rev ? 'Track Record / EOU / SEZ' : 'No Order',
            stripHi: rev ? 'coral' : 'amber'
          };
        }
        const rev5 = s >= 11;
        return {
          kicker: rev5 ? '5 · FALSE' : '5 / 5',
          kickerColor: rev5 ? 'coral' : 'sky',
          html: `<div class="hero-panel ${rev5 ? (s === 12 ? 'hi-amber' : 'hi-coral') : 'hi-sky'}">
            <div class="c-lbl">RBI Fixes FOB/Cost?</div>
            <div class="c-val big ${rev5 ? 'coral' : 'amber'}">${rev5 ? 'FALSE' : 'T / F ?'}</div>
          </div>`,
          strip: rev5 ? 'RBI: Need-Based' : 'Limit Rule',
          stripHi: rev5 ? 'coral' : 'sky'
        };
      }
    },

    // 1219.46 - 1251.90: 2 Module checks (holds 1225.00 & 1236.07) + Past-exam intro
    {
      start: 1219.46, end: 1251.90,
      chapter: 'Ch 5 · Module Checks',
      kicker: 'Check 1',
      beats: [1228.3, 1232.2, 1240.3, 1246.1],
      render: (t, s) => {
        if (s <= 1) {
          const rev = s >= 1;
          return {
            kicker: rev ? '360d' : 'Check 1',
            kickerColor: rev ? 'sage' : 'amber',
            html: `<div class="hero-panel ${rev ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">Packing Credit Max?</div>
              <div class="c-val big ${rev ? 'sage' : 'amber'}">${rev ? '360 Days' : '?'}</div>
            </div>`,
            strip: 'Outer Limit',
            stripHi: rev ? 'sage' : 'amber'
          };
        }
        if (s <= 3) {
          const rev2 = s >= 3;
          return {
            kicker: rev2 ? 'TT Sell' : 'Check 2',
            kickerColor: rev2 ? 'coral' : 'sky',
            html: `<div class="hero-panel ${rev2 ? 'hi-coral' : 'hi-sky'}">
              <div class="c-lbl">Unshipped PCFC?</div>
              <div class="c-val big ${rev2 ? 'coral' : 'amber'}">${rev2 ? 'TT Selling' : '?'}</div>
            </div>`,
            strip: rev2 ? 'Buys Dollars' : 'PCFC',
            stripHi: rev2 ? 'coral' : 'sky'
          };
        }
        return {
          kicker: '5 Drills',
          kickerColor: 'amber',
          html: `<div class="hero-panel hi-amber">
            <div class="chalk ivory">Past-Exam Drills</div>
            <div class="c-val big amber">5 Questions</div>
          </div>`,
          strip: 'Fresh Numbers',
          stripHi: 'amber'
        };
      }
    },

    // 1251.90 - 1296.56: Q1 Demand Bill Rate (hold 1270.45-1280.45) -> 83.3175
    {
      start: 1251.90, end: 1296.56,
      chapter: 'Ch 5 · Drill Q1',
      kicker: 'Q1',
      beats: [1261.2, 1266.0, 1280.5, 1285.5],
      render: (t, s) => {
        const rev = s >= 3;
        const disp = s === 0 ? '83.40 / 83.50' : (s <= 2 ? '− 0.10%' : (s === 3 ? '83.3166' : '83.3175'));
        return {
          kicker: 'Q1',
          kickerColor: rev ? 'sage' : 'amber',
          html: calcScene(
            rev ? 'Tick' : 'Demand',
            [
              ['Buy', '83.40'],
              ['− 0.10%', rev ? '83.3166' : '?'],
              ['0.0025', rev ? '83.3175' : '?']
            ],
            s === 0 ? 0 : (s <= 3 ? 1 : 2),
            disp,
            rev ? 'sage' : 'amber'
          ),
          strip: rev ? '83.3175' : 'No Premium',
          stripHi: rev ? 'sage' : 'amber'
        };
      }
    },

    // 1296.56 - 1342.10: Q2 Crystallisation Debt (hold 1315.22-1327.22) -> ₹68,17,000
    {
      start: 1296.56, end: 1342.10,
      chapter: 'Ch 5 · Drill Q2',
      kicker: 'Q2',
      beats: [1306.0, 1327.3, 1332.5],
      render: (t, s) => {
        const rev = s >= 2;
        const disp = s === 0 ? '84.90 / 85.00' : (s === 1 ? '+ 0.25%' : (s === 2 ? '85.2125' : '₹68,17,000'));
        return {
          kicker: 'Q2',
          kickerColor: rev ? 'coral' : 'amber',
          html: calcScene(
            rev ? 'Debt' : 'Sell',
            [
              ['Sell', '85.00'],
              ['+ 0.25%', rev ? '85.2125' : '?'],
              ['× $80k', rev ? '₹68,17,000' : '?']
            ],
            s === 0 ? 0 : (s <= 2 ? 1 : 2),
            disp,
            rev ? 'coral' : 'amber'
          ),
          strip: rev ? '₹68,17,000' : 'TT Selling',
          stripHi: rev ? 'coral' : 'amber'
        };
      }
    },

    // 1342.10 - 1388.16: Q3 3 Statements (hold 1369.64-1375.64) -> Only 1
    {
      start: 1342.10, end: 1388.16,
      chapter: 'Ch 5 · Drill Q3',
      kicker: 'Q3',
      beats: [1352.5, 1360.0, 1375.9],
      render: (t, s) => {
        const rev = s >= 3;
        return {
          kicker: rev ? 'Q3 · Only 1' : 'Q3',
          kickerColor: rev ? 'sage' : 'amber',
          html: `<div class="grid-3">
            ${card('1', 'Cash Now', { size: 'tall', hi: rev ? 'sage' : (s === 0 ? 'sky' : ''), valColor: rev ? 'sage' : 'ivory' })}
            ${card('2', 'Fixed + NTP', { size: 'tall', hi: rev ? 'coral' : (s === 1 ? 'sky' : ''), valColor: rev ? 'coral' : 'ivory' })}
            ${card('3', 'INR → EDPMS', { size: 'tall', hi: rev ? 'coral' : (s === 2 ? 'sky' : ''), valColor: rev ? 'coral' : 'ivory' })}
          </div>`,
          strip: rev ? 'Only 1 Correct' : 'Which True?',
          stripHi: rev ? 'sage' : 'sky'
        };
      }
    },

    // 1388.16 - 1424.76: Q4 Pick NOT True (hold 1412.76-1418.76) -> C
    // All 4 option cards are 100% identical during hold, and total words <= 10!
    {
      start: 1388.16, end: 1424.76,
      chapter: 'Ch 5 · Drill Q4',
      kicker: 'Q4',
      beats: [1393.0, 1398.0, 1403.0, 1408.0, 1418.8],
      render: (t, s, inHold) => {
        const rev = s >= 5 && !inHold;
        const hiA = !inHold && s === 1 ? 'sky' : '';
        const hiB = !inHold && s === 2 ? 'sky' : '';
        const hiC = rev ? 'coral' : (!inHold && s === 3 ? 'sky' : '');
        const hiD = !inHold && s === 4 ? 'sky' : '';
        return {
          kicker: rev ? 'Q4 · C' : 'Q4 · False?',
          kickerColor: rev ? 'coral' : 'amber',
          html: `<div class="grid-4">
            ${card('A. Policy', 'Own', { size: 'compact', hi: hiA, valColor: 'ivory' })}
            ${card('B. Debt', 'TT Sell', { size: 'compact', hi: hiB, valColor: 'ivory' })}
            ${card('C. Collect', '30d', { size: 'compact', hi: hiC, valColor: rev ? 'coral' : 'ivory' })}
            ${card('D. Late', 'TT Buy', { size: 'compact', hi: hiD, valColor: 'ivory' })}
          </div>`,
          strip: rev ? 'No Advance' : '',
          stripHi: rev ? 'coral' : ''
        };
      }
    },

    // 1424.76 - 1480.21: Q5 90d Rate Sum (hold 1447.48-1459.48) -> 82.8750
    {
      start: 1424.76, end: 1480.21,
      chapter: 'Ch 5 · Drill Q5',
      kicker: 'Q5',
      beats: [1434.5, 1459.6, 1470.5],
      render: (t, s) => {
        const rev = s >= 2;
        const disp = s === 0 ? '82.60 + 0.40' : (s === 1 ? '− 0.15%' : (s === 2 ? '82.8755' : '82.8750'));
        return {
          kicker: 'Q5',
          kickerColor: rev ? 'sage' : 'amber',
          html: calcScene(
            rev ? 'Tick' : '90d',
            [
              ['Buy + 3m', '83.00'],
              ['− 0.15%', rev ? '82.8755' : '?'],
              ['0.0025', rev ? '82.8750' : '?']
            ],
            s === 0 ? 0 : (s <= 2 ? 1 : 2),
            disp,
            rev ? 'sage' : 'amber'
          ),
          strip: rev ? '82.8750' : 'Round 0.0025',
          stripHi: rev ? 'sage' : 'amber'
        };
      }
    }
  );
})();
