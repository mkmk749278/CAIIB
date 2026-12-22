/* A21 Chapter 5: FEDAI SRO, Operational Rules, Form A3 & Global Bodies (742.7 – 1058.1s) */
(function () {
  const UI = window.A21_UI;
  const scenes = window.A21_SCENES;

  // 5.1 FEDAI History & SRO Status (742.7 – 807.6s) [N080–N084, HOLD 752.10..755.28]
  scenes.push({
    chapter: 'FEDAI & SRO',
    kicker: 'Warm-up',
    start: 742.7,
    end: 807.6,
    beats: [748.0, 755.58, 763.18, 774.68, 788.54, 797.56],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: inHold ? 'Your Call' : 'Quick Recall',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('RBI Power', 'Inspect APs', { hi: 'sky', valColor: 'sky' }) +
            UI.card('FEMA Section?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Section 12',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Inspection', 'Section 12 ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Supervisor', 'RBI', { hi: 'sky', valColor: 'sky', sub: 'Not FEDAI' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'FEDAI',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Founded', '1958', { big: true, hi: 'sky', valColor: 'sky', sub: 'Not-for-Profit' }) +
            UI.card('Form', 'FX Dealers', { hi: 'sage', valColor: 'sage', sub: 'Assoc. of India' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Jun 2023',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Not FEDAI', 'Supervision', 'RBI Does It', 'Not FEDAI', 'Daily Rate', 'FBIL Does It', '#e67a68', '#e67a68'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Jan 2026',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('RBI Recognition', 'SRO ✓', { big: true, hi: 'sage', valColor: 'sage', sub: '14 Jan 2026' }) +
            UI.card('Covers', 'All ADs', { hi: 'sky', valColor: 'sky', sub: 'Self-Regulatory' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Role Split',
        kickerColor: 'amber',
        html: UI.svgThreeParty([
          { top: 'Supervises', mid: 'RBI', bot: 'Statutory', color: '#78bce8', bg: '#183044' },
          { top: 'SRO', mid: 'FEDAI', bot: 'Rules', color: '#62c79b', bg: '#173a2c' },
          { top: 'At ICC', mid: 'ICC India', bot: 'Represents', color: '#e8b05c', bg: '#2c2415' }
        ], 3),
        strip: ''
      };
    }
  });

  // 5.2 FEDAI 5 Jobs, Code & 10th Ed Rules (807.6 – 889.0s) [N086–N088e]
  scenes.push({
    chapter: 'FEDAI Rules',
    kicker: '5 Jobs',
    start: 807.6,
    end: 889.0,
    beats: [819.32, 829.28, 838.84, 848.22, 852.24, 862.98, 867.74, 879.94],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'FEDAI 5',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(4, ['Rules', 'Rates', 'Brokers', 'Train'], ['Forex', 'Month-End', 'Accredits', '+ Advise RBI']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Code of Conduct',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Annual', 'April', { hi: 'sage', valColor: 'sage', sub: 'Dealers Sign' }) +
            UI.card('Global', 'FX Code', { hi: 'sky', valColor: 'sky', sub: 'Register' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '10th Edition',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Updated', mid: 'Aug 2026', bot: '10th Edition', color: '#78bce8', bg: '#183044' },
            { top: 'Structure', mid: '8 Rules', bot: '5 Guidelines', color: '#e8b05c', bg: '#2c2415' },
            { top: 'Charges', mid: 'Own', bot: 'Fees', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Key Timings',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: 'Hours', mid: '9 to 5', bot: 'Market', color: '#78bce8', bg: '#183044' },
            { top: 'Overdue', mid: '3 Days', bot: 'Then Cancel', color: '#e8b05c', bg: '#2c2415' },
            { top: 'Inward', mid: '2 Days', bot: 'To Credit', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Late Credit',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Late Inward', '> 2 WD', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Bank Pays', 'SB + 2%', { big: true, hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Rule 7',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'Allowed', 'Accredited', 'FEDAI/RBI', 'Forbidden', 'Broker', 'As Principal ✗', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Deal Slip',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Every Deal', 'Confirmation', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Mandatory Clause', 'Subject to', { hi: 'sage', valColor: 'sage', sub: 'FEDAI Rules' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'Rule 8',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Late Delivery', 'Overnight + 2%', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('USD Example', 'SOFR + 2%', { hi: 'amber', valColor: 'amber', sub: 'Secured Overnight' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Old Note',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('right', 'Old Notes', 'Up to $10,000', 'At Once', 'Today', 'Bank Policy', 'Sets Amount', '#e67a68', '#62c79b'),
        strip: ''
      };
    }
  });

  // 5.3 Rule 4.6 Form A3 & Calculator Sum (889.0 – 936.9s) [N088f–N088j, HOLD 921.00..925.98]
  scenes.push({
    chapter: 'FEDAI Rule 4.6',
    kicker: 'Form A3',
    start: 889.0,
    end: 936.9,
    beats: [897.92, 905.88, 913.42, 926.28, 931.5],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Vostro Transfer',
          kickerColor: 'sky',
          html: UI.svgCounterFlow(1, 'Form A3', 'Beneficiary', {
            lTop: 'Remitting', lMid: 'Bank A', lBot: 'Vostro',
            mTop: 'Rule 4.6', mBot: 'Form A3',
            rMid: 'Bank B', rBot: 'Vostro'
          }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Delay Fine',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Reach Within', '5 WD', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('After 5 WD', '₹1,000 / day', { big: true, hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Claim Window',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Claim Within', '15 Days', { big: true, hi: 'sage', valColor: 'sage', sub: 'of Transfer' }) +
            UI.card('Late Claim', 'Cap ₹10,000', { big: true, hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: ''
        };
      }
      if (inHold || s === 3) {
        return {
          kicker: 'Sum',
          kickerColor: 'amber',
          html: UI.calcScene('Fine?', [
            ['Day 12', 'Free 5d'],
            ['Rate', '₹1,000/d']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.calcScene('Form A3 Fine', [
          ['12 − 5 = 7d', '7 × ₹1,000'],
          ['Late >15d Cap', 'Max ₹10,000']
        ], s === 4 ? 0 : 1, '₹7,000 ✓', 'sage'),
        strip: ''
      };
    }
  });

  // 5.4 Month-End Revaluation vs FBIL & 4 Global Referees (936.9 – 1011.0s) [N089–N095]
  scenes.push({
    chapter: 'Rates & Global Bodies',
    kicker: 'Revaluation',
    start: 936.9,
    end: 1011.0,
    beats: [946.06, 956.72, 966.66, 974.28, 985.28, 994.56, 1002.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Month-End',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('FEDAI', 'Month-End', { big: true, hi: 'sage', valColor: 'sage', sub: 'Last WD' }) +
            UI.card('Goal', 'Uniform', { hi: 'sky', valColor: 'sky', sub: 'Valuation' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Benchmark Split',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'FEDAI', 'Month-End', 'Revaluation', 'FBIL', 'Daily', '2018 ✓', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Global 1',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(0, ['BIS ✓', 'ICC', 'SWIFT', 'WB'], ['1930', 'Paris', 'Belgium', 'DC']),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'BIS and BCBS',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('BIS', 'Central Banks', { hi: 'sky', valColor: 'sky', sub: 'Basel' }) +
            UI.card('BCBS', '1974', { hi: 'sage', valColor: 'sage', sub: 'Hosted' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Global 2',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(1, ['BIS', 'ICC ✓', 'SWIFT', 'WB'], ['Basel', '1919', 'Belgium', 'DC']),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Global 3',
          kickerColor: 'amber',
          html: UI.svgFourDrawers(2, ['BIS', 'ICC', 'SWIFT ✓', 'WB'], ['Basel', 'Paris', '1973', 'DC']),
          strip: ''
        };
      }
      return {
        kicker: 'Global 4',
        kickerColor: 'sky',
        html: UI.svgFourDrawers(3, ['BIS', 'ICC', 'SWIFT', 'WB ✓'], ['Basel', 'Paris', 'Belgium', s === 6 ? '1944' : 'IBRD/IDA']),
        strip: ''
      };
    }
  });

  // 5.5 Pause Check 3 & Ch 3 Rule (1011.0 – 1058.1s) [N096–N099, HOLD 1020.22..1024.50, HOLD 1028.70..1031.72]
  scenes.push({
    chapter: 'Chapter 3 Check',
    kicker: 'Pause Check',
    start: 1011.0,
    end: 1058.1,
    beats: [1016.0, 1024.80, 1032.02, 1039.5, 1047.68, 1052.8],
    render: (t, s, inHold) => {
      if (inHold || s < 3) {
        return {
          kicker: inHold ? 'Your Call' : 'Referees Tested',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Q1', mid: 'ICC', bot: 'Who?' },
            { top: 'Q2', mid: 'FEDAI', bot: 'Rules?' },
            { top: 'Q3', mid: 'BCBS HQ', bot: 'Where?' }
          ], s < 1 ? 0 : (s === 1 ? 1 : 2)),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Answers ✓',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: 'Q1 ✓', mid: 'ICC India', bot: 'Represents', color: '#62c79b', bg: '#173a2c' },
            { top: 'Q2 ✓', mid: '8 Rules', bot: '10th Edition', color: '#62c79b', bg: '#173a2c' },
            { top: 'Q3 ✓', mid: 'Basel', bot: 'Switzerland', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Memory Line',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(4, ['Basel', 'Paris', 'Belgium', 'Washington'], ['BIS', 'ICC', 'SWIFT', 'WB']),
          strip: ''
        };
      }
      return {
        kicker: 'Simple Rule',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: 'FEDAI', mid: 'Rules', bot: 'Month-End', color: '#62c79b', bg: '#173a2c' },
          { top: 'FBIL', mid: 'Daily', bot: 'Benchmark', color: '#e8b05c', bg: '#2c2415' },
          { top: 'RBI', mid: 'Supervises', bot: 'Alone', color: '#78bce8', bg: '#183044' }
        ], s === 5 ? 1 : 3),
        strip: ''
      };
    }
  });
})();
