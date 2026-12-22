/* A22 Chapter 6: Branch File, Exam Round, Memory Map & Close */
(function () {
  const UI = window.A22_UI;
  const scenes = window.A22_SCENES;

  // 6.1 Meena's 4-Job Branch File [N100a..N100i]
  scenes.push({
    chapter: 'Branch File',
    kicker: '4 Jobs',
    start: 1192.85,
    end: 1305.95,
    beats: [1197.84, 1223.28, 1231.64, 1256.82, 1271.46, 1283.62, 1287.76, 1300.46],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Desk',
          html: UI.svgFourDrawers(4, ['Job 1', 'Job 2', 'Job 3', 'Job 4'], ['FX-Retail', 'PA-CB', 'TReDS', 'UETR']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Job 1',
          kickerColor: 'amber',
          html: UI.calcScene('Excess?', [
            ['Sales', '$38k + $26k'],
            ['Free', '$50,000']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Job 1',
          kickerColor: 'sage',
          html: UI.calcScene('Excess', [
            ['Total', '$64,000'],
            ['− $50k', '$14,000']
          ], 1, '$14,000', 'sage'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Job 2',
          kickerColor: 'amber',
          html: UI.calcScene('OK?', [
            ['Order', '$32k × ₹85'],
            ['Cap', '₹25 Lakh']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Job 2',
          kickerColor: 'coral',
          html: UI.calcScene('Over', [
            ['INR', '₹27.20L'],
            ['Cap', '₹2.20L Over']
          ], 1, 'NO', 'coral'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Job 3',
          kickerColor: 'amber',
          html: UI.card('TReDS', 'Charge Insurance to Seller?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Job 3',
          kickerColor: 'sage',
          html: UI.card('TReDS', 'No · Never on Seller', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'Job 4',
          kickerColor: 'amber',
          html: UI.card('36-Char Code', 'Which Message Field?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      return {
        kicker: 'Job 4',
        kickerColor: 'sage',
        html: UI.card('UETR', 'Field 121', { hi: 'sage', big: true, valCol: 'sage' }),
        strip: ''
      };
    }
  });

  // 6.2 Four Exam-Style Questions [N100j..N100r]
  scenes.push({
    chapter: 'Exam Round',
    kicker: 'Exam',
    start: 1305.95,
    end: 1410.61,
    beats: [
      1309.98, 1316.14, 1320.22, 1331.56,
      1337.2, 1348.5, 1352.38, 1355.06, 1362.34,
      1367.38, 1375.9, 1378.96, 1389.24,
      1392.92, 1404.82
    ],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Exam',
          html: UI.card('Round', '4 Exam Questions', { hi: 'sky', big: true, valCol: 'sky' }),
          strip: ''
        };
      }
      if (s >= 1 && s <= 3) {
        const items = [
          { top: '1', mid: 'RPA', bot: 'Rules' },
          { top: '2', mid: 'AI', bot: 'Fixed?' },
          { top: '3', mid: 'RPA', bot: 'Loan?' }
        ];
        return {
          kicker: 'Q1',
          kickerColor: 'amber',
          html: UI.svgThreeOptions(items, inHold ? -1 : s - 1),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q1',
          kickerColor: 'sage',
          html: UI.card('Correct', 'Only 1', { hi: 'sage', big: true, valCol: 'sage', sub: 'AI learns · RPA fixed' }),
          strip: ''
        };
      }
      if (s >= 5 && s <= 8) {
        const opts = [
          { top: 'A', bot: '9 Months' },
          { top: 'B', bot: '₹10L Worth' },
          { top: 'C', bot: 'Closed 2021' },
          { top: 'D', bot: 'No Crypto' }
        ];
        return {
          kicker: 'Q2 · Not True',
          kickerColor: 'amber',
          html: UI.svgFourOptions(opts, inHold ? -1 : s - 5),
          strip: ''
        };
      }
      if (s === 9) {
        return {
          kicker: 'Q2',
          kickerColor: 'sage',
          html: UI.card('Not True', 'Closed in 2021', { hi: 'sage', big: true, valCol: 'sage', sub: 'On Tap since Sep 2022' }),
          strip: ''
        };
      }
      if (s >= 10 && s <= 12) {
        const items = [
          { top: '1', mid: 'Docs', bot: 'Digital' },
          { top: '2', mid: 'FX', bot: 'Faster' },
          { top: '3', mid: 'SWIFT', bot: 'Replaced?' }
        ];
        return {
          kicker: 'Q3',
          kickerColor: 'amber',
          html: UI.svgThreeOptions(items, inHold ? -1 : s - 10),
          strip: ''
        };
      }
      if (s === 13) {
        return {
          kicker: 'Q3',
          kickerColor: 'sage',
          html: UI.card('Correct', '1 and 2 Only', { hi: 'sage', big: true, valCol: 'sage', sub: 'Rails settle money' }),
          strip: ''
        };
      }
      if (s === 14) {
        return {
          kicker: 'Q4',
          kickerColor: 'amber',
          html: UI.card('Fortnightly Return', 'FX to RBI?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      return {
        kicker: 'Q4',
        kickerColor: 'sage',
        html: UI.card('Return', 'FETERS', { hi: 'sage', big: true, valCol: 'sage' }),
        strip: ''
      };
    }
  });

  // 6.3 6-Node Memory Map, Homework & Last 20s Safe Preview [N101..N105]
  scenes.push({
    chapter: 'Close',
    kicker: '6 Blocks',
    start: 1410.61,
    end: 1452.50,
    beats: [1423.64, 1433.42, 1442.04, 1444.8, 1449.9],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Map',
          kickerColor: 'amber',
          html: UI.svgFourDrawers(-1, ['? · ?', '?', '?', '? · ?'], ['1–2', '3', '4', '5–6']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '6 Blocks',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(4, ['ISO · gpi', 'Platforms', 'FinTech', 'DLT · Scale'], ['Msg', 'Rails', 'Channels', 'Risks']),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Homework',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Draw', '6-Step DLT', 'vs Paper', 'Mark', 'Rails', 'Money', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      // Last 20s safe box (1442.22..1462.22): strictly upper-center x:260..860, y+h <= 200
      if (s === 3) {
        return {
          kicker: 'Module A',
          kickerColor: 'sage',
          html: `<svg viewBox="0 0 1120 420" width="100%" height="100%" style="max-height:420px;">
            <rect data-card="1" x="260" y="14" width="600" height="186" rx="22" fill="#16382b" stroke="#62c79b" stroke-width="3"/>
            <text x="560" y="96" text-anchor="middle" fill="#f3f4f6" font-size="52" font-weight="800" font-family="DM Sans, sans-serif">Module A</text>
            <text x="560" y="160" text-anchor="middle" fill="#62c79b" font-size="40" font-weight="700" font-family="DM Sans, sans-serif">All topics done ✓</text>
          </svg>`,
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Next',
          kickerColor: 'amber',
          html: `<svg viewBox="0 0 1120 420" width="100%" height="100%" style="max-height:420px;">
            <rect data-card="1" x="260" y="14" width="600" height="186" rx="22" fill="#2c2415" stroke="#e8b05c" stroke-width="2.5"/>
            <text x="560" y="68" text-anchor="middle" fill="#e8b05c" font-size="36" font-weight="700" font-family="DM Sans, sans-serif">JOT DOWN</text>
            <text x="560" y="124" text-anchor="middle" fill="#f3f4f6" font-size="36" font-weight="800" font-family="DM Sans, sans-serif">3 Rule Changes</text>
            <text x="560" y="172" text-anchor="middle" fill="#c9b898" font-size="32" font-weight="600" font-family="DM Sans, sans-serif">that surprised you</text>
          </svg>`,
          strip: ''
        };
      }
      return {
        kicker: 'Next',
        kickerColor: 'sage',
        html: `<svg viewBox="0 0 1120 420" width="100%" height="100%" style="max-height:420px;">
          <rect data-card="1" x="260" y="14" width="600" height="186" rx="22" fill="#16382b" stroke="#62c79b" stroke-width="3"/>
          <text x="560" y="68" text-anchor="middle" fill="#62c79b" font-size="34" font-weight="700" font-family="DM Sans, sans-serif">NEXT CLASS</text>
          <text x="560" y="124" text-anchor="middle" fill="#f3f4f6" font-size="38" font-weight="800" font-family="DM Sans, sans-serif">Full Module Revision</text>
          <text x="560" y="172" text-anchor="middle" fill="#a7d7c2" font-size="32" font-weight="600" font-family="DM Sans, sans-serif">Whole Map · One Sitting</text>
        </svg>`,
        strip: ''
      };
    }
  });
})();
