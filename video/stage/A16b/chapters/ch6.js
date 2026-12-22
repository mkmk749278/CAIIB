/* A16b Chapter 6: Full Branch Case, Past-Exam 5 & Closing (892.56 – 1272.684s) */
(function () {
  const UI = window.A16b_UI;
  const scenes = window.A16b_SCENES;

  // 6.1 Branch Case Step 1: Mr Rajesh Jar Total (892.56 – 977.08s) [N078a-N078f, HOLD 936.02..946.02]
  scenes.push({
    chapter: 'Branch Case',
    kicker: 'South Bank · Oct 2026',
    start: 892.56,
    end: 977.08,
    beats: [896.74, 913.22, 928.76, 946.27, 956.0, 966.62],
    render: (t, s, inHold) => {
      if (s === 0) return { kicker: 'Case', html: UI.svgForexCounter(0, 'Case', 'Oct 2026', { lTop: 'South Bank', lMid: 'Mr Rajesh', lBot: 'Resident', rMid: '3 Steps', rBot: 'Full Case' }), strip: '' };
      if (s === 1) {
        return {
          kicker: 'Already Used',
          html: `<div class="row-2">` +
            UI.card('Earlier FX', '$85,000', { hi: 'sky', valColor: 'sky' }) +
            UI.card('NRI Loan', '₹34L (@₹85)', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Mr Rajesh · Resident'
        };
      }
      if (s === 2 || s === 3 || inHold) {
        return {
          kicker: 'Step 1',
          kickerColor: 'amber',
          html: UI.calcScene('Jar Left?', [
            ['Earlier', '$85k + $40k'],
            ['Today', '$70k + $6.5k']
          ], 1, '?', 'amber'),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 4 || s === 5) {
        return {
          kicker: 'Step 1 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('Jar Remaining', [
            ['Used', '$201,500'],
            ['Left', '$48,500']
          ], 1, '$48,500', 'sage'),
          strip: '',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Singapore Stake',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Unlisted Tech', 'ODI ✓', { hi: 'sage', valColor: 'sage' }) +
          UI.card('Before Remit', 'Get UIN First', { hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // 6.2 Branch Case Step 2: Baghdad $6,500 (977.08 – 1021.18s) [N078g, HOLD 988.12..998.12, N078h]
  scenes.push({
    chapter: 'Branch Case',
    kicker: 'Step 2 · Baghdad',
    start: 977.08,
    end: 1021.18,
    beats: [983.0, 998.34, 1009.0],
    render: (t, s, inHold) => {
      if (s < 2 || inHold) {
        return {
          kicker: 'Step 2',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Baghdad', '$6,500', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Notes? Cash?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Iraq Exception ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Iraq Notes', '$5,000 Max', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Balance', '$1,500 Card/TC', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'No Cash ✗',
        kickerColor: 'coral',
        html: `<div class="row-2">` +
          UI.card('$6,500 × ₹85', '₹5,52,500', { hi: 'amber', valColor: 'amber' }) +
          UI.card('≥ ₹50,000', 'Bank Debit Only', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: 'No Rupee Cash',
        stripHi: 'coral'
      };
    }
  });

  // 6.3 Branch Case Step 3: Return & Sell-Back Cash (1021.18 – 1068.14s) [N078i, HOLD 1033.32..1043.32, N078j-N078k]
  scenes.push({
    chapter: 'Branch Case',
    kicker: 'Step 3 · Return',
    start: 1021.18,
    end: 1068.14,
    beats: [1043.50, 1054.32, 1061.0],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'Step 3',
          kickerColor: 'amber',
          html: UI.calcScene('Surrender?', [
            ['Notes', '$2,900'],
            ['TCs', '$450']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Step 3 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('Surrender in 180d', [
            ['Notes + TCs', '$3,350'],
            ['Keep', '−$2,000']
          ], 1, '$1,350', 'sage'),
          strip: '',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Sell-Back Cash Cap',
        kickerColor: 'coral',
        html: `<div class="row-2">` +
          UI.card('Cash Payout', 'Max $1,000', { hi: 'amber', valColor: 'amber' }) +
          UI.card('$1,350', 'Bank Credit ✓', { hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: '',
        stripHi: 'amber'
      };
    }
  });

  // 6.4 Past-Exam Round of 5 (1068.14 – 1180.88s) [N082a-N082k]
  scenes.push({
    chapter: 'Past Exam 5',
    kicker: 'Q1 of 5',
    start: 1068.14,
    end: 1180.88,
    beats: [1087.02, 1093.06, 1116.46, 1120.44, 1138.46, 1145.38, 1154.94, 1161.00, 1174.98],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1087)) {
        return { kicker: 'Q1', kickerColor: 'amber', html: `<div class="row-2">` + UI.card('NRI Sister', '₹5L Loan', { hi: 'sky' }) + UI.card('Interest · Term?', '?', { big: true, hi: 'amber', valColor: 'amber' }) + `</div>`, strip: '' };
      }
      if (s === 1) {
        return { kicker: 'Q1 ✓', kickerColor: 'sage', html: `<div class="row-3">` + UI.card('Interest', '0% Free', { hi: 'sage', valColor: 'sage' }) + UI.card('Period', '≥ 1 Year', { hi: 'amber', valColor: 'amber' }) + UI.card('Account', 'NRO', { hi: 'sky', valColor: 'sky' }) + `</div>`, strip: '0% · ≥1 Yr · NRO', stripHi: 'sage' };
      }
      if (s === 2 || (inHold && t < 1117)) {
        return { kicker: 'Q2', kickerColor: 'amber', html: `<div class="row-3">` + UI.card('1', 'Shares = Cap', { hi: 'sky' }) + UI.card('2', 'Bank Loan?', { hi: 'amber' }) + UI.card('3', 'Med > $250k', { hi: 'sky' }) + `</div>`, strip: '', stripHi: 'amber' };
      }
      if (s === 3) {
        return { kicker: 'Q2 ✓', kickerColor: 'sage', html: `<div class="row-2">` + UI.card('True', '1 and 3 ✓', { big: true, hi: 'sage', valColor: 'sage' }) + UI.card('False', 'No Bank Credit', { hi: 'coral', valColor: 'coral' }) + `</div>`, strip: '1 & 3 Only', stripHi: 'sage' };
      }
      if (s === 4 || (inHold && t < 1139)) {
        return { kicker: 'Q3', kickerColor: 'amber', html: `<div class="row-3">` + UI.card('A', 'London', { hi: 'sky' }) + UI.card('B', 'Moscow', { hi: 'amber' }) + UI.card('C', 'Tokyo', { hi: 'sky' }) + `</div>`, strip: '', stripHi: 'amber' };
      }
      if (s === 5) {
        return { kicker: 'Q3 ✓', kickerColor: 'sage', html: `<div class="row-2">` + UI.card('Answer', 'Moscow ✓', { big: true, hi: 'sage', valColor: 'sage' }) + UI.card('Rule', 'Russia / CIS Full', { hi: 'sky', valColor: 'sky' }) + `</div>`, strip: 'Russia · Iran · CIS', stripHi: 'sage' };
      }
      if (s === 6 || (inHold && t < 1155)) {
        return { kicker: 'Q4', kickerColor: 'amber', html: `<div class="row-2">` + UI.card('Haj Pilgrim', 'Cash Limit?', { hi: 'sky' }) + UI.card('Allowed', '?', { big: true, hi: 'amber', valColor: 'amber' }) + `</div>`, strip: '' };
      }
      if (s === 7) {
        return { kicker: 'Q4 ✓', kickerColor: 'sage', html: `<div class="row-2">` + UI.card('Haj Cash', 'Full', { hi: 'sage', valColor: 'sage' }) + UI.card('Or Limit', 'Haj Comm', { hi: 'sky', valColor: 'sky' }) + `</div>`, strip: '', stripHi: 'sage' };
      }
      if (s === 8 || inHold) {
        return { kicker: 'Q5', kickerColor: 'amber', html: `<div class="row-3">` + UI.card('A', 'Mo XBRL', { hi: 'coral' }) + UI.card('B', 'Mo CIMS', { hi: 'coral' }) + UI.card('C', 'Daily CIMS', { hi: 'amber' }) + `</div>`, strip: '', stripHi: 'amber' };
      }
      return { kicker: 'Q5 ✓', kickerColor: 'sage', html: `<div class="row-2">` + UI.card('Answer', 'Daily CIMS ✓', { big: true, hi: 'sage', valColor: 'sage' }) + UI.card('Due', 'Next Day · Nil', { hi: 'sky', valColor: 'sky' }) + `</div>`, strip: 'Daily on CIMS', stripHi: 'sage' };
    }
  });

  // 6.5 Four-Part Map Rebuild + Homework (1180.88 – 1252.6s) [N082l-N087]
  scenes.push({
    chapter: 'Map & Homework',
    kicker: 'Memory Map',
    start: 1180.88,
    end: 1252.6,
    beats: [1190.58, 1206.79, 1222.96, 1237.60, 1247.34],
    render: (t, s, inHold) => {
      if (s === 0) return { kicker: 'Part 1', kickerColor: 'amber', html: UI.svgFourNodes(['FEMA?', 'Capital', 'Reporting', 'Travel'], 0), strip: 'Say From Memory' };
      if (s === 1) return { kicker: 'Part 2', kickerColor: 'sage', html: UI.svgFourNodes(['4·6·10·13·15', 'Capital?', 'Reporting', 'Travel'], 1), strip: '', stripHi: 'sage' };
      if (s === 2) return { kicker: 'Part 3', kickerColor: 'sky', html: UI.svgFourNodes(['FEMA ✓', '4 Uses · ODI', 'Reporting?', 'Travel'], 2), strip: '', stripHi: 'sky' };
      if (s === 3) return { kicker: 'Part 4', kickerColor: 'amber', html: UI.svgFourNodes(['FEMA ✓', 'Capital ✓', 'Daily CIMS', 'Travel?'], 3), strip: '', stripHi: 'amber' };
      if (s === 4) return { kicker: 'Full Map ✓', kickerColor: 'sage', html: UI.svgFourNodes(['FEMA ✓', 'Capital ✓', 'CIMS ✓', '$3k·<50k·$2k'], 3), strip: '', stripHi: 'sage' };
      return {
        kicker: 'Homework',
        kickerColor: 'amber',
        html: UI.calcScene('Jar Left?', [
          ['Fees + ODI', '$60k + $40k'],
          ['NRI Loan', '+ $50k']
        ], 1, '?', 'amber'),
        strip: '',
        stripHi: 'amber'
      };
    }
  });
})();
