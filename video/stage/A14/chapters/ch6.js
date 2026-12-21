/* Chapter 6: Quick Mix, Past-Exam Round, 5-Node Recall Map & Homework (1037.50 - 1298.30s) */
(function () {
  'use strict';
  const { card } = window.A14_UI;

  window.A14_SCENES.push(
    // 1037.50 - 1065.76: Quick Mix 1-3 (holds 1044.14, 1053.13, 1062.23)
    {
      start: 1037.50, end: 1065.76,
      chapter: 'Ch 6 · Exam Drill',
      kicker: 'Mix',
      beats: [1047.20, 1056.38, 1065.42],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Mix 1',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('5y Aval', 'No Recourse', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Tool', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Mix 2',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('1 ✓', 'Forfaiting', { size: 'tall', hi: 'sage', valColor: 'sage' })}
              ${card('20 · 90d', 'Tool?', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Mix 3',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('2 ✓', 'Factoring', { size: 'tall', hi: 'sage', valColor: 'sage' })}
              ${card('ECGC SAL', 'Gold?', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Done',
          kickerColor: 'sage',
          html: `<div class="grid-3">
            ${card('1', 'Forfaiting', { size: 'tall', hi: 'sage', valColor: 'sage' })}
            ${card('2', 'Factoring', { size: 'tall', hi: 'sage', valColor: 'sage' })}
            ${card('3', 'NO', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
          </div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
    },

    // 1065.76 - 1106.36: Past-Exam Q1 & Q2 (holds 1078.84 & 1096.97)
    {
      start: 1065.76, end: 1106.36,
      chapter: 'Ch 6 · Exam Drill',
      kicker: 'Past Qs',
      beats: [1071.58, 1083.08, 1085.14, 1101.22],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Drill',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('5 Qs', 'Mixed', { size: 'tall', hi: 'sky', valColor: 'sky' })}
              ${card('Numbers', 'Fresh', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            </div>`,
            strip: '',
            stripHi: 'sky'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Q1',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('1988 RBI', 'Factoring', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Group', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Q1',
            kickerColor: 'sage',
            html: `<div class="grid-2">
              ${card('1988', 'Kalyanasundaram', { size: 'tall', hi: 'sage', valColor: 'sage' })}
              ${card('Topic', 'Factoring', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            </div>`,
            strip: '',
            stripHi: 'sage'
          };
        }
        if (s === 3) {
          return {
            kicker: 'Q2',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('GIFT', 'IFSC', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Limit', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Q2',
          kickerColor: 'sage',
          html: `<div class="grid-2">
            ${card('IFSC', '3 Months', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
            ${card('Other', 'Next Mo.', { size: 'tall', hi: 'sky', valColor: 'sky' })}
          </div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
    },

    // 1106.36 - 1140.08: Past-Exam Q3 EEFC Statements (hold 1128.23-1134.23)
    {
      start: 1106.36, end: 1140.08,
      chapter: 'Ch 6 · Exam Drill',
      kicker: 'Q3',
      beats: [1114.00, 1120.50, 1134.46],
      render: (t, s) => {
        const ans = s >= 3;
        return {
          kicker: 'Q3',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="grid-3">
            ${card('1', 'Resident', { size: 'tall', hi: ans ? 'sage' : (s === 0 ? 'amber' : 'sky'), valColor: ans ? 'sage' : 'sky', sub: ans ? '✓' : '' })}
            ${card('2', '100%', { size: 'tall', hi: ans ? 'sage' : (s === 1 ? 'amber' : 'sky'), valColor: ans ? 'sage' : 'sky', sub: ans ? '✓' : '' })}
            ${card('3', 'Interest', { size: 'tall', hi: ans ? 'coral' : (s === 2 ? 'amber' : 'sky'), valColor: ans ? 'coral' : 'amber', sub: ans ? '✗' : '' })}
          </div>`,
          strip: ans ? '1 & 2 Only' : '',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 1140.08 - 1167.48: Past-Exam Q4 DDA Exception (hold 1156.78-1162.78)
    {
      start: 1140.08, end: 1167.48,
      chapter: 'Ch 6 · Exam Drill',
      kicker: 'Q4',
      beats: [1148.00, 1162.88],
      render: (t, s) => {
        const ans = s >= 2;
        return {
          kicker: 'Q4',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="grid-2x2">
            ${card('A', 'USD', { size: 'compact', hi: ans ? 'sage' : 'sky', valColor: ans ? 'sage' : 'sky' })}
            ${card('B', 'Any FC', { size: 'compact', hi: ans ? 'coral' : 'amber', valColor: ans ? 'coral' : 'amber' })}
            ${card('C', '0% Int', { size: 'compact', hi: ans ? 'sage' : 'sky', valColor: ans ? 'sage' : 'sky' })}
            ${card('D', 'CRR+SLR', { size: 'compact', hi: ans ? 'sage' : 'sky', valColor: ans ? 'sage' : 'sky' })}
          </div>`,
          strip: ans ? 'B Is False' : '',
          stripHi: ans ? 'coral' : 'amber'
        };
      }
    },

    // 1167.48 - 1199.06: Past-Exam Q5 Old vs Oct 2026 (hold 1183.36-1189.36)
    {
      start: 1167.48, end: 1199.06,
      chapter: 'Ch 6 · Exam Drill',
      kicker: 'Q5',
      beats: [1189.66, 1194.50],
      render: (t, s) => {
        const ans = s >= 1;
        return {
          kicker: 'Q5',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="grid-2">
            ${card('Oct 2026', ans ? '≤ ₹10L' : '?', { size: 'tall', hi: ans ? 'sage' : 'amber', valColor: ans ? 'sage' : 'amber', big: true })}
            ${card('Old Status', ans ? '10% / 5%' : '?', { size: 'tall', hi: ans ? 'coral' : '', valColor: ans ? 'coral' : 'amber', big: true })}
          </div>`,
          strip: '',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 1199.06 - 1271.98: 5-Node Recall Map (holds 1202.80, 1220.86, 1234.05, 1249.83, 1259.37)
    {
      start: 1199.06, end: 1271.98,
      chapter: 'Ch 6 · Recall Map',
      kicker: 'Map',
      beats: [1206.90, 1214.00, 1224.95, 1238.28, 1254.12, 1263.66],
      render: (t, s) => {
        const n1 = s >= 1;
        const n2 = s >= 3;
        const n3 = s >= 4;
        const n4 = s >= 5;
        const n5 = s >= 6;
        const labels = ['Factoring?', 'Factoring', 'Forfaiting?', 'Forfaiting', 'Gold', 'Status', 'Toolkit'];
        return {
          kicker: labels[Math.min(s, labels.length - 1)],
          kickerColor: n5 ? 'sage' : 'amber',
          html: `<div class="grid-2x2">
            ${card('1', n1 ? 'Factoring' : '?', { size: 'compact', hi: n1 ? 'sky' : 'amber', valColor: n1 ? 'sky' : 'amber' })}
            ${card('2', n2 ? 'Forfaiting' : '?', { size: 'compact', hi: n2 ? 'amber' : '', valColor: n2 ? 'amber' : 'amber' })}
            ${card('3', n4 ? 'Gold · 5★' : (n3 ? '3y · 20%' : '?'), { size: 'compact', hi: n3 ? 'sage' : '', valColor: n3 ? 'sage' : 'amber' })}
            ${card('4', n5 ? 'EEFC · DDA' : '?', { size: 'compact', hi: n5 ? 'coral' : '', valColor: n5 ? 'coral' : 'amber' })}
          </div>`,
          strip: '',
          stripHi: n5 ? 'sage' : 'amber'
        };
      }
    },

    // 1271.98 - 1298.30: Homework (Note 3) — transitions to OfficerOS End Card at 1278.5
    {
      start: 1271.98, end: 1298.30,
      chapter: 'Ch 6 · Homework',
      kicker: 'Homework',
      beats: [1275.50],
      render: (t, s) => {
        return {
          kicker: 'Homework',
          kickerColor: 'amber',
          html: `<div class="grid-3">
            ${card('Note 3', '$200k', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            ${card('Due', '540d', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            ${card('Rate', '6.4%', { size: 'tall', hi: 'sage', valColor: 'sage' })}
          </div>`,
          strip: '360d Year',
          stripHi: 'amber'
        };
      }
    }
  );
})();
