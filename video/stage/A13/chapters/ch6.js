/* Chapter 6: 7 Past-Exam Drills, 4-Node Recall Map & Homework (1075.75 - 1372.095s) */
(function () {
  'use strict';
  const { card, calcScene } = window.A13_UI;

  window.A13_SCENES.push(
    // 1075.75 - 1095.85: Intro + Q1 Definition (hold 1087.83-1091.83)
    {
      start: 1075.75, end: 1095.85,
      chapter: 'Ch 6 · Exam Drills',
      kicker: '7 Drills',
      beats: [1081.8, 1092.2],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Exam Round',
            kickerColor: 'sky',
            html: `<div class="hero-panel hi-sky">
              <div class="c-lbl">Past-Exam</div>
              <div class="c-val big sky">7 Questions</div>
            </div>`,
            strip: 'Mixed Formats',
            stripHi: 'sky'
          };
        }
        const ans = s >= 2;
        return {
          kicker: ans ? 'Q1 · Answer' : 'Q1',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="hero-panel ${ans ? 'hi-sage' : 'hi-amber'}">
            <div class="c-lbl">Retire Bill</div>
            <div class="c-val big ${ans ? 'sage' : 'amber'}">${ans ? 'Pay For Docs' : '?'}</div>
          </div>`,
          strip: ans ? 'Importer Pays Bank' : 'Definition',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 1095.85 - 1129.00: Q2 Statement Check (hold 1114.94-1120.94)
    {
      start: 1095.85, end: 1129.00,
      chapter: 'Ch 6 · Exam Drills',
      kicker: 'Q2',
      beats: [1103.5, 1109.5, 1121.3],
      render: (t, s, inHold) => {
        const ans = s >= 3;
        return {
          kicker: ans ? '1 & 2' : 'Q2',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="grid-3">
            ${card('S1', ans ? '✓' : 'Supplier', { size: 'tall', hi: ans ? 'sage' : (inHold ? '' : (s === 0 ? 'sky' : '')), valColor: ans ? 'sage' : '' })}
            ${card('S2', ans ? '✓' : 'Bank', { size: 'tall', hi: ans ? 'sage' : (inHold ? '' : (s === 1 ? 'sky' : '')), valColor: ans ? 'sage' : '' })}
            ${card('S3', ans ? '✗' : 'EXIM', { size: 'tall', hi: ans ? 'coral' : (inHold ? '' : (s === 2 ? 'sky' : '')), valColor: ans ? 'coral' : '' })}
          </div>`,
          strip: ans ? 'EXIM = Exports' : 'Which Correct?',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 1129.00 - 1173.80: Q3 Pick Not True (hold 1157.85-1163.85) — all 4 identical in hold!
    {
      start: 1129.00, end: 1173.80,
      chapter: 'Ch 6 · Exam Drills',
      kicker: 'Q3',
      beats: [1138.0, 1144.5, 1150.5, 1164.15],
      render: (t, s, inHold) => {
        const ans = s >= 4;
        return {
          kicker: ans ? 'D False' : 'Q3',
          kickerColor: ans ? 'coral' : 'amber',
          html: `<div class="grid-2">
            ${card('A', ans ? '✓' : 'BoE', { size: 'compact', hi: ans ? 'sage' : (inHold ? '' : (s === 0 ? 'sky' : '')), valColor: ans ? 'sage' : '' })}
            ${card('B', ans ? '✓' : 'EDI', { size: 'compact', hi: ans ? 'sage' : (inHold ? '' : (s === 1 ? 'sky' : '')), valColor: ans ? 'sage' : '' })}
            ${card('C', ans ? '✓' : '5d', { size: 'compact', hi: ans ? 'sage' : (inHold ? '' : (s === 2 ? 'sky' : '')), valColor: ans ? 'sage' : '' })}
            ${card('D', ans ? '✗' : 'Indiv.', { size: 'compact', hi: ans ? 'coral' : (inHold ? '' : (s === 3 ? 'sky' : '')), valColor: ans ? 'coral' : '' })}
          </div>`,
          strip: ans ? 'Business Only' : 'Not True?',
          stripHi: ans ? 'coral' : 'amber'
        };
      }
    },

    // 1173.80 - 1224.75: Q4 $40k 4-Decimal Calc (hold 1197.01-1209.01)
    {
      start: 1173.80, end: 1224.75,
      chapter: 'Ch 6 · Exam Drills',
      kicker: 'Q4',
      beats: [1209.1, 1217.5],
      render: (t, s) => {
        const rateDone = s >= 1;
        const rsDone = s >= 2;
        return {
          kicker: rateDone ? 'Q4 · Answer' : 'Q4 · $40k',
          kickerColor: rateDone ? 'sage' : 'amber',
          html: calcScene(rsDone ? 'Rupees' : 'Rate', [
            ['Sell', '84.55×1.0015'],
            ['Bill', '×1.0020']
          ], 1, rsDone ? '₹33,93,848' : (rateDone ? '84.8462' : '?'), rateDone ? 'sage' : 'amber'),
          strip: rsDone ? '84.8462 × $40k' : '84.50/84.55',
          stripHi: rateDone ? 'sage' : 'amber'
        };
      }
    },

    // 1224.75 - 1245.10: Q5 Shipbuilder Steel Plates (hold 1234.51-1238.51)
    {
      start: 1224.75, end: 1245.10,
      chapter: 'Ch 6 · Exam Drills',
      kicker: 'Q5',
      beats: [1238.8],
      render: (t, s) => {
        const ans = s >= 1;
        return {
          kicker: ans ? 'Q5 · Answer' : 'Q5',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="hero-panel ${ans ? 'hi-sage' : 'hi-amber'}">
            <div class="c-lbl">Shipbuilder</div>
            <div class="c-val big ${ans ? 'sage' : 'amber'}">${ans ? '≤ 3 Years' : '?'}</div>
          </div>`,
          strip: ans ? 'Shipyard Exception' : 'Steel Plates',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 1245.10 - 1267.70: Q6 Airline $120M (hold 1253.63-1257.63)
    {
      start: 1245.10, end: 1267.70,
      chapter: 'Ch 6 · Exam Drills',
      kicker: 'Q6',
      beats: [1257.9],
      render: (t, s) => {
        const ans = s >= 1;
        return {
          kicker: ans ? 'Q6 · Answer' : 'Q6',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="hero-panel ${ans ? 'hi-sage' : 'hi-amber'}">
            <div class="c-lbl">Airline · $120M</div>
            <div class="c-val big ${ans ? 'sage' : 'amber'}">${ans ? 'Yes ≤ $150M' : '?'}</div>
          </div>`,
          strip: ans ? '$150M Cap' : 'Auto Route?',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 1267.70 - 1303.50: Q7 Forward Trap (hold 1286.59-1291.59)
    {
      start: 1267.70, end: 1303.50,
      chapter: 'Ch 6 · Exam Drills',
      kicker: 'Q7',
      beats: [1279.0, 1291.7],
      render: (t, s, inHold) => {
        const ans = s >= 2;
        return {
          kicker: ans ? 'Forward' : 'Q7',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="grid-3">
            ${card('Fwd', '86.10', { size: 'tall', hi: ans ? 'sage' : (inHold ? '' : (s === 0 ? 'sky' : '')), valColor: ans ? 'sage' : 'amber', big: true })}
            ${card('Bill', '86.80', { size: 'tall', hi: inHold ? '' : (s === 1 ? 'sky' : '') })}
            ${card('TT', '86.65', { size: 'tall', hi: '' })}
          </div>`,
          strip: ans ? '86.10 · No Flip' : 'Which Rate?',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 1303.50 - 1362.51: 4-Node Recall Map (holds 1308.69, 1322.48, 1336.97, 1351.18)
    {
      start: 1303.50, end: 1362.51,
      chapter: 'Ch 6 · Recall Map',
      kicker: 'Recall',
      beats: [
        1313.15, 1319.5,
        1326.8, 1334.0,
        1341.3, 1348.5,
        1355.55, 1359.5
      ],
      render: (t, s) => {
        const n1 = s >= 1 ? 'Contract' : '?';
        const n2 = s >= 3 ? 'Bill Sell' : (s >= 2 ? '?' : '—');
        const n3 = s >= 5 ? '3y/Cycle' : (s >= 4 ? '?' : '—');
        const n4 = s >= 7 ? 'IDPMS' : (s >= 6 ? '?' : '—');

        const h1 = s === 0 ? 'amber' : (s === 1 || s === 8 ? 'sage' : '');
        const h2 = s === 2 ? 'amber' : (s === 3 || s === 8 ? 'coral' : '');
        const h3 = s === 4 ? 'amber' : (s === 5 || s === 8 ? 'sky' : '');
        const h4 = s === 6 ? 'amber' : (s === 7 || s === 8 ? 'sage' : '');

        const strips = [
          '1 · Paying',
          'Contract · IIBX',
          '2 · Retiring',
          'Never Flips',
          '3 · Credit',
          'BM + 300',
          '4 · Proof',
          'BoE · ₹10L',
          '4-Node Map'
        ];
        const stripHi = s % 2 === 1 || s === 8 ? 'sage' : 'amber';

        return {
          kicker: s === 8 ? 'Map' : `${Math.min(4, Math.floor(s / 2) + 1)}/4`,
          kickerColor: s === 8 ? 'sage' : 'amber',
          html: `<div class="grid-4">
            ${card('1', n1, { size: 'tall', hi: h1, valColor: s >= 1 ? 'sage' : 'amber' })}
            ${card('2', n2, { size: 'tall', hi: h2, valColor: s >= 3 ? 'coral' : 'amber' })}
            ${card('3', n3, { size: 'tall', hi: h3, valColor: s >= 5 ? 'sky' : 'amber' })}
            ${card('4', n4, { size: 'tall', hi: h4, valColor: s >= 7 ? 'sage' : 'amber' })}
          </div>`,
          strip: strips[Math.min(strips.length - 1, s)],
          stripHi
        };
      }
    },

    // 1362.51 - 1372.095: Homework -> hands off to OfficerOS End Card at 1372.095
    {
      start: 1362.51, end: 1372.095,
      chapter: 'Ch 6 · Homework',
      kicker: 'Homework',
      beats: [1367.5],
      render: (t, s) => ({
        kicker: s === 0 ? 'Homework' : 'Interest',
        kickerColor: s === 0 ? 'amber' : 'sky',
        html: `<div class="hero-panel ${s === 0 ? 'hi-amber' : 'hi-sky'}">
          <div class="c-lbl">$50k × 86.20</div>
          <div class="c-val big ${s === 0 ? 'amber' : 'sky'}">${s === 0 ? 'Debt ?' : '30d · 10.95%'}</div>
        </div>`,
        strip: s === 0 ? 'Bill Sell 86.20' : 'Work Out',
        stripHi: s === 0 ? 'amber' : 'sky'
      })
    }
  );
})();
